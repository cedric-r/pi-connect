# Two devices at one table

Two people, two devices, one game — in real time, over the internet, with the rules enforced where
they cannot be edited.

The app on its own is a static page: two devices playing "together" that way would each be playing
their own private game, and whichever of them said it had scored would be believed. So a table has
a **referee**: a small Node service, `live/relay.mjs`, that holds the game and plays every move
itself before anyone is told about it.

## Opening and joining

1. One device opens the site and presses **Open a table**, choosing the seat it will sit in.
2. The table gets a **code** — four characters from an alphabet with no look-alikes
   (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`), and the launcher says it. Any code can be asked for
   instead, which is what makes a table easy to find again.
3. The other device presses **Join** with that code.

Seats are `Team 1`, `Team 2`, `Game master` and `Watch only`.

- **The seat the host opened the table in belongs to the host.** A device that joins before the
  host's own stream has connected would otherwise take Team 1 off the player who set the table up.
- **A taken seat is swapped, not refused.** Two devices asking for the same seat is the usual
  accident — both launchers offer the game master — and refusing the second leaves it playing a
  private game. The joiner is given a free seat and told which.

## What the table enforces

The relay imports **the same modules the browser plays with** — `GameState`, `Actions`,
`ParseGame` — so there is one definition of what a move means and no chance of the two drifting.

| | |
|---|---|
| **A move is played by the table first** | Nothing is broadcast until the table has played it. A move that changes nothing is refused (`409`) and never reaches the other screen. |
| **The controls** | The team whose turn it is holds them; a game master may also play. Everyone else watches. The host may move the controls to whoever should have them. |
| **The buzz** | A buzz is a race, not a privilege of the turn, so **either team seat may send one** — and the buzz belongs to the seat that pressed it, never to the team the device asked for. The game itself then decides whether the round allows a buzz at all. |
| **Grading** | A typed answer is graded by the table, which broadcasts **its own verdict**. A device that claims five points is not believed, and the other device is told what the table decided. |
| **The clock** | The whole time-based chain runs before every move — the clock, and the wall's wrong-guess lockout. Ticking only part of it silently freezes whatever the missing part guards. A move arriving after a round's clock has run out is refused. |
| **The next game** | Only the host can hand the table on (`advance`), and the table does the rest: it swaps the game, clears the log, and puts the controls back on Team 1, so both devices move together. |
| **Joining late** | Every accepted move is kept, so a device that joins mid-game replays them and arrives in step rather than at the beginning. |

## The protocol

Everything is JSON over HTTP; the stream is server-sent events.

| | |
|---|---|
| `GET /live/health` | `{"ok":true,"rooms":n}` |
| `GET /live/events?room=&id=&role=` | the stream. Events: `hello`, `roster`, `game`, `nextgame`, `action`, `replay`, `refused` |
| `POST /live/create` | `{game, role, code?}` → `{room, id, role, controller, gmRole}` |
| `POST /live/join` | `{room, role}` → the seats in use |
| `POST /live/lookup` | `{room}` → `{ok, controller, gmRole, roles}` |
| `POST /live/action` | `{room, id, action, args}` — `choose`, `next`, `prev`, `back`, `turn`, `reveal`, `buzz`, `answer`, `connection`, `wallClick`, `skipConnection`, `startTimer`, `stopTimer`, `resetTimer`, `timer`, and `advance` (host only) |
| `POST /live/control` | `{room, id, to}` — the host, the holder or the game master may move the controls |

A device's identity comes from the stream's `hello` event, not from the reply to `create` or
`join`: a script that assumes otherwise will find itself told it may not play.

## Running it

```bash
npx webpack --config webpack.relay.js   # → build-relay/relay.cjs
node build-relay/relay.cjs              # → 127.0.0.1:8130
```

On the server, `deploy/deploy-live.sh` bundles the relay, installs the Node runtime once into
`/opt/connect-live/node` (nothing else on the box uses it), copies the bundle to
`/opt/connect-live/relay.cjs` and restarts `connect-live.service`. Apache proxies `/live/` to it
behind the site's password, so the table is only reachable by people who can reach the site.

```bash
ssh jeeves-vps4 'systemctl status connect-live'
ssh jeeves-vps4 'journalctl -u connect-live -f'    # every move, with the turn and the scores
```

The journal is the fastest way to see what a table actually did: each accepted move is logged with
who played it, the turn it left behind and the scores.

`LIVE_PORT` moves the relay off 8130 — which is how the local test scripts run several tables at
once.

## The same service publishes games

The relay has a second job. `tools/publish-game.sh` publishes over ssh, which is fine from this
machine and no use to an agent that has no ssh; so the relay also answers `/api/games`, behind the
site's own password, and writes what it is given into `games/published/`. It can do that because
`www-data` is in the `webdeploy` group, which owns that directory.

It is the same process, the same bundle and the same deploy. The whole API is described in
`games.md`, and it describes itself at `GET /api`.
