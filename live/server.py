#!/usr/bin/env python3
"""connect-live — the relay behind a shared Only Connect table.

It holds no game logic at all. A room is a roster, whoever currently holds the
controls, and the game file everyone is playing. Every action a client sends is
fanned out to everyone in the room, and each client applies it to its own copy
of the game — so the table stays in step without the server knowing the rules.

Standard library only, deliberately: this box has no node installed, and a
relay this small does not deserve a dependency.
"""

import json
import os
import re
import secrets
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

PORT = int(os.environ.get("LIVE_PORT", "8130"))
HOST = os.environ.get("LIVE_HOST", "127.0.0.1")
ROOM_TTL = 12 * 3600      # an empty room is forgotten after this long
PING_EVERY = 15           # seconds; keeps proxies from closing the stream

ROLES = ("gm", "team0", "team1", "watch")
ROOMS = {}
ROOMS_LOCK = threading.Lock()


def new_code():
    alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"   # no vowels, no lookalikes
    while True:
        code = "".join(secrets.choice(alphabet) for _ in range(4))
        if code not in ROOMS:
            return code


class Client:
    """One open event stream, with a queue the room can post into."""

    def __init__(self, cid, role):
        self.id = cid
        self.role = role
        self.queue = []
        self.cond = threading.Condition()

    def push(self, event, data):
        with self.cond:
            self.queue.append((event, data))
            self.cond.notify_all()

    def drain(self, timeout):
        with self.cond:
            if not self.queue:
                self.cond.wait(timeout)
            out = self.queue[:]
            del self.queue[:]
            return out


class Room:
    def __init__(self, code, game, creator_role, creator_id=None):
        self.code = code
        self.game = game
        self.clients = {}
        self.creator = creator_id
        self.controller = creator_role
        self.gm_role = creator_role if creator_role == "gm" else None
        self.seq = 0
        self.touched = time.time()
        self.lock = threading.Lock()

    def add(self, cid, role):
        with self.lock:
            client = Client(cid, role)
            self.clients[cid] = client
            self.touched = time.time()
            return client

    def drop(self, cid):
        with self.lock:
            self.clients.pop(cid, None)
            self.touched = time.time()

    def broadcast(self, event, data, skip=None):
        """Everyone but the sender: the sender applies its own action locally,
        so echoing it back would apply it twice."""
        with self.lock:
            targets = [c for c in self.clients.values() if c.id != skip]
        for client in targets:
            client.push(event, data)

    def free_role(self, want):
        """The seat a device actually gets.

        Two devices asking for the same seat is the usual accident — both
        launchers offer "Game master" — and refusing the second leaves it
        playing a private game with nobody any the wiser. So a taken seat is
        swapped for a free one and the device is told which it got.
        """
        taken = {c.role for c in self.clients.values()}
        if want not in taken:
            return want, None
        if want == "gm":
            for alt in ("team0", "team1", "watch"):
                if alt not in taken:
                    return alt, want
        if want in ("team0", "team1"):
            other = "team1" if want == "team0" else "team0"
            if other not in taken:
                return other, want
        return "watch", want

    def roster(self):
        with self.lock:
            counts = {}
            for client in self.clients.values():
                counts[client.role] = counts.get(client.role, 0) + 1
            return {
                "controller": self.controller,
                "gmRole": self.gm_role,
                "roles": counts,
                "seq": self.seq,
            }

    def may_give_control(self, cid):
        """Who may move the controls.

        The host does it — it is the host that watches the turn and publishes
        the hand-over — so it has to be able to give the controls *back* to
        itself. `may_act` deliberately does not allow that, or the host could
        play every turn; without this, the host hands the controls over once and
        can never take them back.
        """
        with self.lock:
            client = self.clients.get(cid)
            if client is None:
                return None
            if self.creator and cid == self.creator:
                return client
            if client.role == self.controller:
                return client
            if self.gm_role and client.role == self.gm_role:
                return client
            return None

    def may_act(self, cid):
        """Whoever holds the controls may play; a game master always may."""
        with self.lock:
            client = self.clients.get(cid)
            if client is None:
                return None
            if client.role == self.controller:
                return client
            if self.gm_role and client.role == self.gm_role:
                return client
            return None

    def take_control(self, role):
        with self.lock:
            self.controller = role
            self.touched = time.time()
            return self.controller

    def bump(self):
        with self.lock:
            self.seq += 1
            self.touched = time.time()
            return self.seq


class Handler(BaseHTTPRequestHandler):
    server_version = "connect-live/1"
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        pass

    # ------------------------------------------------------------------ helpers
    def send_json(self, code, body):
        payload = json.dumps(body).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(payload)

    def read_json(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            return {}
        if length <= 0:
            return {}
        try:
            return json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            return {}

    def room_or_error(self, code):
        room = ROOMS.get((code or "").upper())
        if room is None:
            self.send_json(404, {"error": "no such table"})
        return room

    # --------------------------------------------------------------------- GET
    def do_GET(self):
        url = urlparse(self.path)
        if url.path == "/live/health":
            return self.send_json(200, {"ok": True, "rooms": len(ROOMS)})
        if url.path == "/live/events":
            return self.events(parse_qs(url.query))
        return self.send_json(404, {"error": "not found"})

    def events(self, query):
        room = self.room_or_error((query.get("room") or [""])[0])
        if room is None:
            return
        cid = (query.get("id") or [""])[0]
        role = (query.get("role") or ["watch"])[0]
        if role not in ROLES:
            role = "watch"
        with room.lock:
            known = cid in room.clients
            moved = None
            if not known:
                role, moved = room.free_role(role)
        with room.lock:
            client = room.clients.get(cid)
            if client is None:
                cid = cid or secrets.token_hex(8)
                client = Client(cid, role)
                room.clients[cid] = client
            else:
                client.role = role
            room.touched = time.time()
        client.push("hello", {
            "id": cid, "role": role, "code": room.code,
            "controller": room.controller, "gmRole": room.gm_role,
            "movedFrom": moved,
        })
        print("table %s: %s is %s%s" % (
            room.code, cid, role,
            " (asked for %s)" % moved if moved else ""), flush=True)
        client.push("game", room.game)
        client.push("roster", room.roster())

        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Connection", "keep-alive")
        self.end_headers()
        room.broadcast("roster", room.roster())
        try:
            while True:
                events = client.drain(PING_EVERY)
                if not events:
                    self.wfile.write(b": ping\n\n")
                    self.wfile.flush()
                    continue
                for event, data in events:
                    chunk = "event: %s\ndata: %s\n\n" % (event, json.dumps(data))
                    self.wfile.write(chunk.encode("utf-8"))
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, OSError):
            pass
        finally:
            room.drop(cid)
            room.broadcast("roster", room.roster())
            print("table %s: %s left, roles now %s" % (
                room.code, cid, room.roster().get("roles")), flush=True)

    # -------------------------------------------------------------------- POST
    def do_POST(self):
        url = urlparse(self.path)
        body = self.read_json()
        if url.path == "/live/create":
            return self.create(body)
        if url.path == "/live/action":
            return self.action(body)
        if url.path == "/live/control":
            return self.control(body)
        if url.path == "/live/lookup":
            return self.lookup(body)
        return self.send_json(404, {"error": "not found"})

    def create(self, body):
        game = body.get("game")
        if not isinstance(game, dict):
            return self.send_json(400, {"error": "no game to play"})
        role = body.get("role") or "gm"
        if role not in ROLES:
            role = "gm"
        wanted = str(body.get("code") or "").strip().upper()
        with ROOMS_LOCK:
            if wanted:
                if not re.match(r"^[A-Z0-9]{3,6}$", wanted):
                    return self.send_json(400, {
                        "error": "a code is three to six letters or digits"})
                if wanted in ROOMS:
                    return self.send_json(409, {
                        "error": "the code %s is already in use" % wanted})
                code = wanted
            else:
                code = new_code()
            host_id = secrets.token_hex(8)
            room = Room(code, game, role, host_id)
            ROOMS[code] = room
        self.send_json(200, {
            "room": code,
            "id": host_id,
            "role": role,
            "controller": room.controller,
            "gmRole": room.gm_role,
        })

    def action(self, body):
        room = self.room_or_error(body.get("room"))
        if room is None:
            return
        who = room.may_act(body.get("id"))
        if who is None:
            return self.send_json(403, {"error": "not yours to play"})
        name = body.get("action")
        if not isinstance(name, str) or not name:
            return self.send_json(400, {"error": "no action"})
        args = body.get("args")
        if not isinstance(args, list):
            args = []
        seq = room.bump()
        room.broadcast("action", {
            "seq": seq, "from": who.role, "action": name, "args": args,
        }, skip=who.id)
        self.send_json(200, {"seq": seq})

    def lookup(self, body):
        """Is there a table with this code? The joiner asks before it opens a
        stream, so a mistyped code gets an answer instead of silence."""
        room = self.room_or_error(body.get("room"))
        if room is None:
            return
        info = room.roster()
        info["ok"] = True
        info["code"] = room.code
        self.send_json(200, info)

    def control(self, body):
        room = self.room_or_error(body.get("room"))
        if room is None:
            return
        if room.may_give_control(body.get("id")) is None:
            print("table %s: %s may not move the controls (controller is %s)"
                  % (room.code, body.get("id"), room.controller), flush=True)
            return self.send_json(403, {"error": "not yours to give"})
        role = body.get("to")
        if role not in ROLES:
            return self.send_json(400, {"error": "unknown role"})
        room.take_control(role)
        room.broadcast("roster", room.roster())
        print("table %s: controls -> %s" % (room.code, role), flush=True)
        self.send_json(200, {"controller": role})


def janitor():
    while True:
        time.sleep(600)
        now = time.time()
        with ROOMS_LOCK:
            for code, room in list(ROOMS.items()):
                if not room.clients and now - room.touched > ROOM_TTL:
                    ROOMS.pop(code, None)


if __name__ == "__main__":
    threading.Thread(target=janitor, daemon=True).start()
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    server.daemon_threads = True
    print("connect-live on %s:%d" % (HOST, PORT), flush=True)
    server.serve_forever()
