// ---------------------------------------------------------------------------
// relay.mjs — the live table, and the authority for a game in progress.
//
// It holds the game itself and applies every move before anyone else sees it,
// using the very same game modules the browser plays with (GameState.js and
// Actions.js), so there is nothing to keep in step and no rule written twice.
// A move that changes nothing — answering out of turn, marking your own answer
// correct, reopening a puzzle already played, awarding yourself points — is
// refused here and never broadcast. Each device then plays the accepted moves
// in order, so every screen shows the same game, including one that joins late.
//
// It is bundled into one file by webpack (see webpack.relay.js), so the server
// needs a Node runtime and nothing else: no npm, no node_modules.
//
// Environment: LIVE_HOST (default 127.0.0.1), LIVE_PORT (default 8130).
// ---------------------------------------------------------------------------
import http from 'node:http';
import crypto from 'node:crypto';

import GameState from '../src/js/game/GameState.js';
import parseGame from '../src/js/game/ParseGame.js';
import { applyAction } from '../src/js/game/Actions.js';

const HOST = process.env.LIVE_HOST || '127.0.0.1';
const PORT = parseInt(process.env.LIVE_PORT || '8130', 10);
const ROLES = ['gm', 'team0', 'team1', 'watch'];
// 0, 1, I and O are left out: they are the characters people mistype.
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROOM_TTL = 600 * 1000;
const PING_EVERY = 15000;
const MAX_BODY = 2 * 1024 * 1024;
const ROLE_NAMES = { gm: 'the game master', team0: 'Team 1', team1: 'Team 2',
	watch: 'a watcher' };

const ROOMS = new Map();

function newCode() {
	for (;;) {
		let code = '';
		for (let i = 0; i < 4; i++)
			code += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
		if (!ROOMS.has(code))
			return code;
	}
}

function log(...parts) {
	console.log(parts.join(' '));
}

// ------------------------------------------------------------------- clients
class Client {
	constructor(id, role) {
		this.id = id;
		this.role = role;
		this.events = [];
		this.wake = null;
	}

	push(event, data) {
		this.events.push([event, data]);
		if (this.wake) {
			const wake = this.wake;
			this.wake = null;
			wake();
		}
	}

	// Wait for something to send, or for the ping interval to pass.
	drain(timeout) {
		if (this.events.length > 0)
			return Promise.resolve(this.take());
		return new Promise((resolve) => {
			const timer = setTimeout(() => {
				this.wake = null;
				resolve([]);
			}, timeout);
			this.wake = () => {
				clearTimeout(timer);
				resolve(this.take());
			};
		});
	}

	take() {
		const out = this.events;
		this.events = [];
		return out;
	}
}

// --------------------------------------------------------------------- rooms
class Room {
	constructor(code, spec, creatorRole, creatorId) {
		this.code = code;
		this.spec = spec;
		this.state = new GameState(parseGame(spec));
		// Every accepted move, so a device joining later replays the game and
		// arrives in step rather than at the beginning.
		this.log = [];
		this.clients = new Map();
		this.creator = creatorId;
		this.creatorRole = creatorRole;
		this.controller = creatorRole;
		this.gmRole = creatorRole === 'gm' ? 'gm' : null;
		this.seq = 0;
		this.touched = Date.now();
	}

	roster() {
		const roles = {};
		for (const client of this.clients.values())
			roles[client.role] = (roles[client.role] || 0) + 1;
		return { controller: this.controller, gmRole: this.gmRole,
			roles: roles, seq: this.seq };
	}

	broadcast(event, data, skip) {
		for (const client of this.clients.values()) {
			if (client.id !== skip)
				client.push(event, data);
		}
	}

	// The seat a device actually gets. Two devices asking for the same seat is
	// the usual accident — both launchers offer the game master — and refusing
	// the second leaves it playing a private game, so a taken seat is swapped.
	freeRole(want, isCreator) {
		const taken = new Set();
		for (const client of this.clients.values())
			taken.add(client.role);
		// The seat the host opened the table in belongs to the host. A device
		// joining before the host's own stream has connected would otherwise
		// take Team 1 off the player who set the table up.
		if (!isCreator && this.creatorRole)
			taken.add(this.creatorRole);
		if (!taken.has(want))
			return [want, null];
		if (want === 'gm') {
			for (const alt of ['team0', 'team1', 'watch'])
				if (!taken.has(alt))
					return [alt, want];
		}
		if (want === 'team0' || want === 'team1') {
			const other = want === 'team0' ? 'team1' : 'team0';
			if (!taken.has(other))
				return [other, want];
		}
		return ['watch', want];
	}

	// Who may play: whoever holds the controls, and a game master.
	mayAct(id) {
		const client = this.clients.get(id);
		if (!client)
			return null;
		if (client.role === this.controller)
			return client;
		if (this.gmRole && client.role === this.gmRole)
			return client;
		return null;
	}

	// Who may move the controls. The host does it — it watches the turn — so it
	// must be able to give them back to itself, which mayAct deliberately does
	// not allow or the host could play every turn.
	mayGiveControl(id) {
		const client = this.clients.get(id);
		if (!client)
			return null;
		if (this.creator && id === this.creator)
			return client;
		if (client.role === this.controller)
			return client;
		if (this.gmRole && client.role === this.gmRole)
			return client;
		return null;
	}

	takeControl(role) {
		this.controller = role;
		this.touched = Date.now();
	}

	// Hand the table on to the next game in the launcher's list. Only the host
	// asks for this, and only when the game it is playing is finished; the table
	// does the rest, so every device moves together. The move log starts again —
	// nothing in it belongs to the new game — and the controls go back to the
	// first team, which is who plays the new game's first question.
	advance(spec) {
		if (!spec || typeof spec !== 'object')
			return { error: 'no game to play' };
		let next = null;
		try {
			next = new GameState(parseGame(spec));
		} catch (err) {
			return { error: 'that game could not be read' };
		}
		this.spec = spec;
		this.state = next;
		this.log = [];
		this.seq += 1;
		this.controller = (next.getNumTeams() > 1) ? 'team0' :
			(this.gmRole || 'team0');
		this.touched = Date.now();
		this.broadcast('nextgame', spec);
		this.broadcast('replay', { actions: [] });
		this.broadcast('roster', this.roster());
		log(`table ${this.code}: next game — ` +
			`${next.getEnabledStages().length} round(s), ` +
			`controls -> ${this.controller}`);
		return { seq: this.seq };
	}

	// Apply a move. This is the whole point of the relay: nothing is broadcast
	// until it has been played here, and a move that changes nothing is refused.
	act(client, name, args) {
		const judged = (name === 'answer' || name === 'connection');
		const given = judged ?
			String((args || [])[0] == null ? '' : args[0]) : null;
		// Let the clock catch up first, so an expired wall refuses a click.
		// The time-based parts of the state move on their own, and the browser
		// drives them from its animation frame. The relay has no frames, so it
		// catches up here, before every move — and it must catch up on *all* of
		// them: `getUpdateWrongGuessPenalty` clears the wall's half-second
		// lockout after a wrong guess, and a relay that only ticked the clock
		// kept that lock forever and refused every later click. A wall nobody
		// can touch is what the household hit.
		this.state = this.state.getUpdateCurrTime()
			.getUpdateTimer().getUpdateWrongGuessPenalty();
		const before = this.state;
		const result = applyAction(before, name, judged ? [given] : args);
		if (!result.known)
			return { error: 'unknown action ' + name };
		if (result.game === before)
			return { error: 'that move is not allowed here' };
		this.state = result.game;
		this.seq += 1;
		// The judged moves go out with the relay's own verdict, never the one a
		// device sent.
		const sent = judged ?
			[given, result.verdict.ok, result.verdict.message] : (args || []);
		this.log.push({ action: name, args: sent });
		log(`table ${this.code}: ${client.role} played ${name}` +
			(judged ? ` (${result.verdict.ok ? 'right' : 'wrong'})` : '') +
			`, turn ${this.state.turn},` +
			` scores ${JSON.stringify(this.state.getTotals())}`);
		this.broadcast('action', { seq: this.seq, from: client.role,
			action: name, args: sent }, client.id);
		// The controls follow the turn, and the table moves them itself.
		// This was left to the host's browser and it did not happen: a buzz
		// from the team without the controls took the question while the
		// controls stayed put, so the team that had just buzzed could not
		// type its answer — and the other team could answer for it. Two
		// teams take it in turns; a one-team game keeps them on the game
		// master's seat, or on the playing team's.
		const want = (this.state.getNumTeams() > 1) ?
			(this.state.turn === 0 ? 'team0' : 'team1') :
			(this.gmRole || 'team0');
		if (want !== this.controller) {
			this.takeControl(want);
			// The move goes out first: a device that heard the roster
			// before the move would still be holding the old position.
			this.broadcast('roster', this.roster());
			log(`table ${this.code}: controls -> ${want}`);
		}
		this.touched = Date.now();
		return { seq: this.seq, verdict: result.verdict };
	}
}

// ---------------------------------------------------------------------- http
function sendJson(res, code, body) {
	const text = JSON.stringify(body);
	res.writeHead(code, { 'Content-Type': 'application/json',
		'Cache-Control': 'no-store', 'Content-Length': Buffer.byteLength(text) });
	res.end(text);
}

function readJson(req) {
	return new Promise((resolve) => {
		let size = 0;
		const parts = [];
		req.on('data', (chunk) => {
			size += chunk.length;
			if (size > MAX_BODY) {
				req.destroy();
				resolve(null);
				return;
			}
			parts.push(chunk);
		});
		req.on('end', () => {
			try {
				resolve(JSON.parse(Buffer.concat(parts).toString('utf8')));
			} catch (err) {
				resolve(null);
			}
		});
		req.on('error', () => resolve(null));
	});
}

function roomFor(code, res) {
	const room = ROOMS.get(String(code || '').toUpperCase());
	if (!room) {
		sendJson(res, 404, { error: 'no such table' });
		return null;
	}
	return room;
}

async function create(req, res) {
	const body = await readJson(req);
	if (!body || typeof body.game !== 'object' || body.game === null)
		return sendJson(res, 400, { error: 'no game to play' });
	let role = body.role;
	if (!ROLES.includes(role))
		role = 'gm';
	const wanted = String(body.code || '').trim().toUpperCase();
	let code = wanted;
	if (code) {
		if (!/^[A-Z0-9]{3,6}$/.test(code))
			return sendJson(res, 400,
				{ error: 'a code is three to six letters or digits' });
		if (ROOMS.has(code))
			return sendJson(res, 409,
				{ error: `the code ${code} is already in use` });
	} else {
		code = newCode();
	}
	const id = crypto.randomBytes(8).toString('hex');
	const room = new Room(code, body.game, role, id);
	ROOMS.set(code, room);
	log(`table ${code}: opened by ${id} as ${role}`);
	sendJson(res, 200, { room: code, id: id, role: role,
		controller: room.controller, gmRole: room.gmRole });
}

async function action(req, res) {
	const body = await readJson(req);
	if (!body)
		return sendJson(res, 400, { error: 'no body' });
	const room = roomFor(body.room, res);
	if (!room)
		return;
	// Handing the table on to the next game is the host's job, and it is not a
	// move: it replaces the game rather than playing it.
	if (String(body.action || '') === 'advance') {
		if (body.id !== room.creator) {
			log(`table ${room.code}: ${body.id} may not change the game`);
			return sendJson(res, 403, { error: 'not yours to change' });
		}
		const moved = room.advance(body.args ? body.args[0] : null);
		if (moved.error) {
			log(`table ${room.code}: refused the next game — ${moved.error}`);
			return sendJson(res, 409, { error: moved.error });
		}
		return sendJson(res, 200, { seq: moved.seq });
	}
	// A buzz is a race between the teams rather than a move by whoever holds
	// the controls, so either team at the table may send one: whichever the
	// relay hears first takes the question, and the game itself refuses a buzz
	// that the round does not allow.
	if (String(body.action || '') === 'buzz') {
		const client = room.clients.get(body.id);
		if (!client || (client.role !== 'team0' && client.role !== 'team1')) {
			log(`table ${room.code}: ${body.id} may not buzz`);
			return sendJson(res, 403, { error: 'not yours to buzz' });
		}
		// The buzz belongs to the seat that pressed, never to what the
		// device asked for: a device must not buzz for the other team.
		const result = room.act(client, 'buzz',
			[client.role === 'team1' ? 1 : 0]);
		if (result.error) {
			log(`table ${room.code}: refused buzz from ${client.role}` +
				` — ${result.error}`);
			return sendJson(res, 409, { error: result.error });
		}
		return sendJson(res, 200, { seq: result.seq });
	}
	const who = room.mayAct(body.id);
	if (!who) {
		log(`table ${room.code}: ${body.id} is not allowed to play`);
		return sendJson(res, 403, { error: 'not yours to play' });
	}
	const result = room.act(who, String(body.action || ''), body.args || []);
	if (result.error) {
		log(`table ${room.code}: refused ${body.action} from ${who.role}` +
			` — ${result.error}`);
		return sendJson(res, 409, { error: result.error });
	}
	sendJson(res, 200, { seq: result.seq });
}

async function control(req, res) {
	const body = await readJson(req);
	if (!body)
		return sendJson(res, 400, { error: 'no body' });
	const room = roomFor(body.room, res);
	if (!room)
		return;
	if (!room.mayGiveControl(body.id)) {
		log(`table ${room.code}: ${body.id} may not move the controls` +
			` (controller is ${room.controller})`);
		return sendJson(res, 403, { error: 'not yours to give' });
	}
	if (!ROLES.includes(body.to))
		return sendJson(res, 400, { error: 'unknown role' });
	room.takeControl(body.to);
	room.broadcast('roster', room.roster());
	log(`table ${room.code}: controls -> ${body.to}`);
	sendJson(res, 200, { controller: body.to });
}

async function lookup(req, res) {
	const body = await readJson(req);
	if (!body)
		return sendJson(res, 400, { error: 'no body' });
	const room = roomFor(body.room, res);
	if (!room)
		return;
	sendJson(res, 200, Object.assign({ ok: true, code: room.code },
		room.roster()));
}

function events(req, res, query) {
	const room = roomFor(query.get('room'), res);
	if (!room)
		return;
	let role = query.get('role') || 'watch';
	if (!ROLES.includes(role))
		role = 'watch';
	let id = query.get('id') || '';
	let moved = null;
	const known = id && room.clients.has(id);
	if (!known) {
		[id, moved] = [id || crypto.randomBytes(8).toString('hex'), null];
		const [seat, from] = room.freeRole(role, id === room.creator);
		role = seat;
		moved = from;
	}
	const client = new Client(id, role);
	room.clients.set(id, client);
	room.touched = Date.now();

	res.writeHead(200, { 'Content-Type': 'text/event-stream',
		'Cache-Control': 'no-store', 'Connection': 'keep-alive',
		'X-Accel-Buffering': 'no' });

	client.push('hello', { id: id, role: role, code: room.code,
		controller: room.controller, gmRole: room.gmRole, movedFrom: moved });
	client.push('game', room.spec);
	client.push('replay', { actions: room.log });
	client.push('roster', room.roster());
	log(`table ${room.code}: ${id} is ${role}` +
		(moved ? ` (asked for ${moved})` : '') +
		`, roles now ${JSON.stringify(room.roster().roles)}`);
	room.broadcast('roster', room.roster(), id);

	let closed = false;
	const close = () => {
		if (closed)
			return;
		closed = true;
		room.clients.delete(id);
		room.broadcast('roster', room.roster());
		log(`table ${room.code}: ${id} left, roles now ` +
			JSON.stringify(room.roster().roles));
	};
	req.on('close', close);
	res.on('close', close);

	(async () => {
		for (;;) {
			const pending = await client.drain(PING_EVERY);
			if (closed)
				return;
			if (pending.length === 0) {
				res.write(': ping\n\n');
				continue;
			}
			for (const [event, data] of pending) {
				if (closed)
					return;
				res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
			}
		}
	})().catch(() => close());
}

const server = http.createServer((req, res) => {
	const url = new URL(req.url, 'http://localhost');
	const path = url.pathname;
	if (req.method === 'GET' && path === '/live/health')
		return sendJson(res, 200, { ok: true, rooms: ROOMS.size });
	if (req.method === 'GET' && path === '/live/events')
		return events(req, res, url.searchParams);
	if (req.method === 'POST') {
		if (path === '/live/create')
			return create(req, res).catch(() => sendJson(res, 500, {}));
		if (path === '/live/action')
			return action(req, res).catch(() => sendJson(res, 500, {}));
		if (path === '/live/control')
			return control(req, res).catch(() => sendJson(res, 500, {}));
		if (path === '/live/lookup')
			return lookup(req, res).catch(() => sendJson(res, 500, {}));
	}
	sendJson(res, 404, { error: 'not found' });
});

setInterval(() => {
	const now = Date.now();
	for (const [code, room] of ROOMS) {
		if (room.clients.size === 0 && now - room.touched > ROOM_TTL) {
			ROOMS.delete(code);
			log(`table ${code}: forgotten (idle)`);
		}
	}
}, 60000).unref();

server.listen(PORT, HOST, () => {
	log(`connect-live on ${HOST}:${PORT}`);
});
