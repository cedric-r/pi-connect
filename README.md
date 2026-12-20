# Pi Connect — the house copy

A browser game engine for the *Only Connect* rounds, and the copy that runs the household's games
at **[connect.raguenaud.org](https://connect.raguenaud.org)**.

Four rounds — **Connections**, **Sequences**, the **Wall** and **Missing Vowels** — played by one
team solving the puzzles or two teams head to head, on one device or on two at the same table.
A game is a plain JSON file: write it, publish it, send the link. No rebuild.

> **This copy has left home.** It began as
> [krawthekrow/pi-connect](https://github.com/krawthekrow/pi-connect), which has not been touched
> since 2024 and whose maintainer has long since moved on. Nothing here is sent upstream, and the
> code is MIT as upstream's was. What follows is what this copy adds.

## What this copy adds

| | |
|---|---|
| **The household's way of playing** | Automatic by default (no game master needed), a right answer returns to the board by itself, every round starts with Team 1, and the wall is one team's from its first tile to its last bonus. |
| **Typed answers** | Connections, sequences and vowels can be answered by typing instead of by ear, and the answer is graded in free English — filler dropped, order ignored, `accepts` lists for other wordings. |
| **Skill levels** | `easy` / `standard` / `hard` name a bundle of wall clock, wrong guesses allowed, and whether Reveal may finish a wall. |
| **A live table** | Two devices, one game, in real time. The **table** holds the game and enforces the rules: a move that is illegal is refused and never reaches the other screen, and grading is done by the table, so no device can mark its own work right. |
| **Missing Vowels, properly** | Two teams racing on one clock: a named buzzer on each device, a question that ends by itself when it is marked, one 2:30 clock for the whole round, and the round ending when the clock does. |
| **Running totals** | The points carry from one game into the next, so the number on screen is the whole sitting. |
| **A manual** | [documentation/manual.md](documentation/manual.md), rendered into the app as *How to play* — every button, every round, and what happens at the end. |
| **Publishing without a rebuild** | `tools/publish-game.sh` drops a game into `games/published/` on the server, and the launcher picks it up. |
| **A build stamp** | Every build names the commit it came from, shown beside the title and in the launcher. Two devices showing the same stamp are running the same code — the fastest way to kill "it works on the desktop but not the phone". |

## Documentation

| | |
|---|---|
| [documentation/manual.md](documentation/manual.md) | **How to play** — the player's manual, the same text the app serves at `/manual.html` |
| [documentation/games.md](documentation/games.md) | Writing a game: the spec format, the traps, and publishing it |
| [documentation/live-table.md](documentation/live-table.md) | Two devices at one table: the relay, the seats, and what the table enforces |
| [documentation/architecture.md](documentation/architecture.md) | How it works: the game state machine, the shared modules, the protocol |
| [documentation/development.md](documentation/development.md) | Building, testing, deploying, and the traps that cost the most time |
| [CHANGELOG.md](CHANGELOG.md) | What this copy changed, and why |

## Quick start

```bash
npm install
npm run build          # writes the site into docs/
npx http-server docs   # or any static server — the app is plain files
```

Open it, press **Config** in the launcher, and pick a game. The two games in `games/` are the
sample wall and the practice game; `tools/publish-game.sh` adds more without a rebuild.

The relay (the live table) is a second bundle:

```bash
npx webpack --config webpack.relay.js   # writes build-relay/relay.cjs
node build-relay/relay.cjs              # listens on 127.0.0.1:8130
```

## Deploying

The site is static files plus one Node service, both on vps4:

```bash
bash deploy/deploy.sh        # build → /var/www/connect.raguenaud.org, with cache headers
bash deploy/deploy-live.sh   # bundle the relay → /opt/connect-live, restart connect-live.service
```

`deploy.sh` is for the app, `deploy-live.sh` only for the relay. Both are idempotent, and both are
covered in [documentation/development.md](documentation/development.md) along with the vhost and the password file.

## Layout

```
src/js/game/          the engine — GameState, Actions, GameData, Mechanics, TimerUI
src/js/components/    the interface — Main (launcher, board, live client), and one panel per round
src/static/           manual.html, the fonts, and anything else served beside the bundle
live/relay.mjs        the live table's authority, bundled into build-relay/relay.cjs
games/                the bundled games, and games/published/ for the ones published on the server
tools/                publish-game.sh, and build-manual.mjs (documentation/manual.md → the page the app serves)
deploy/               the deploy scripts and the Apache vhosts
documentation/        the prose: the manual, and the notes on games, the live table, the design and the build
docs/                 the built site — webpack's output, wiped and rebuilt on every build
```

## Licence

MIT, as upstream's was. The engine is krawthekrow's work; everything described above as *this copy*
was added here.
