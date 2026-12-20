# Changelog

What this house copy changed, and why. The engine is
[krawthekrow/pi-connect](https://github.com/krawthekrow/pi-connect) (MIT); everything below was
added here, on top of that. Commit hashes are from this repository — `git show <hash>` has the
long version of each.

## The fork, and a place to play it

- Forked the engine, and gave it a home: **connect.raguenaud.org** on vps4, behind a shared
  password, with a Let's Encrypt certificate. (`ac64733`, `70a963d`, `fd9facc`)
- **Deploy scripts** for the site and the vhosts, and **agent game publishing**: a game is a JSON
  file dropped into `games/published/`, and the launcher picks it up without a rebuild. (`70a963d`)
- **Play a subset of rounds, and single-team games** — a game can be one wall, and one person can
  solve it. Bundled games and a launcher. (`ac64733`)
- **A build stamp** beside the title, naming the commit the build came from. (`83a3ef1`)
- Phones were running yesterday's bundle: the html, js and json now revalidate, and the script URL
  is stamped with the bundle's hash. (`90c339b`)

## Playing the household's way

- **The turn moves once per question**, and the rounds alternate. (`eab0a33`, `697f3cc`)
- **A right answer returns to the board by itself** — the team that did not choose this question is
  on the controls the moment it is marked, and nobody presses Turn. Every round starts with the
  first team. (`0f8c772`)
- **The wall is one team's** from its first tile to its last bonus: the hand-over is on *leaving*
  the wall, not on the fourth group, or the other team names the connections and takes the points.
  (`1fb8cc8`)
- **The wall's connections are named only once the wall is over** — solved, or out of time.
  (`db1858b`)
- **Automatic by default**: a game with no game master is the normal case, not a special one.
  (`db1858b`)
- **A finished game hands over** to the next one in the launcher's list, through the table, so both
  devices move together. (`3b50abc`, `0f8c772`)
- **Running totals**: the points carry from one game into the next. (`a9d55fb`)

## Answering

- **A typed answer box** on connections, sequences and vowels, graded in free English: filler words
  dropped, order ignored, `accepts` lists for other wordings. (`5b60092`, `a1adbc4`)
- **The answer box belongs to the player on turn**, not only to the game master. (`8beddca`)
- **The verdict says what the player offered**, on every device — and never gives the answer away
  to the team that still has the question. (`e65e437`)
- The verdict line wraps instead of running off a phone screen. (`48676f4`)
- **A sequence's answer is its fourth item**, not the theme that links the four: `DELTA`, not "NATO
  alphabet". `tools/publish-game.sh` now refuses to publish one that gets this wrong. (`8785dce`,
  `c001c9f`)

## The wall

- **Skill levels** — `easy`, `standard`, `hard`: the wall's clock, how many wrong guesses it allows
  and whether Reveal may finish it. (`ab8ed24`)
- The wall stays four columns on a phone. (`4f86f64`)
- The wall's clock running out says so on screen, and the wall stops answering. (`55a24d3`)

## Missing Vowels

- **A two-team round of missing vowels**: the category, the clue, the race, and the answer.
  (`89d6a9b`)
- **One buzzer per device, named for the team sitting at it.** It used to be two unlabelled arrows
  on every screen, so pressing the wrong one handed the question to the other team — and the buzz
  never took the controls with it, so the team that had just buzzed could not answer while the
  other team could answer for it. (`242ab75`)
- **The round is timed to two and a half minutes** — one clock for the whole round, not one per
  category. It had no clock at all before this. (`1dc2b78`)
- **A marked question moves on by itself**: the next clue, the next category, or the end of the
  round. A Next press after every answer was costing the teams clock time. A question that ends
  unanswered prints the answer in the verdict, because the board has moved on. (`73300bb`)
- **The clock ends the round**, and that is what ends the game: the clue that was up is shown with
  its answer, buzzing and marking go dead, and nothing moves the finished round — not Next, not
  Back, not Turn. (`a9d55fb`, `23cfb17`)
- A finished category used to be recorded as the *next* one, so the first was never counted and the
  round could never complete. (`73300bb`)

## Two devices at one table

- **Game master or automatic, and live tables across devices.** (`8b8acda`)
- Live tables got a chosen code, and a wrong code says so instead of failing silently. (`3fcc061`)
- **The relay owns the game**: the rules are enforced where they cannot be edited, so a device
  cannot mark its own answer right, and a move that changes nothing is refused. (`ae29d0c`)
- **A taken seat is swapped, not refused** — a second device asking for the game master's seat was
  quietly playing a game of its own. (`3b3b4f2`)
- **The host can take the controls back.** (`25fd801`)
- The relay must run the **whole** time-based chain before every move: ticking only part of it kept
  the wall's wrong-guess lockout forever, and no player could touch the wall. (`55a24d3`)
- A buzz belongs to the seat that pressed it, and the controls follow the turn. (`242ab75`)

## The manual

- **A how-to-play manual**, served at `/manual.html` and linked from the launcher, and kept as
  [documentation/manual.md](documentation/manual.md) — one source, rendered into the page the app serves. (`ab8ed24`)
- It has been corrected every time it was wrong, which is the point of keeping it in the
  repository: what the table holds rather than the device (`794ed1e`), either team may buzz
  (`76e02d7`), the round is timed (`ef626da`), there is nothing to press between clues
  (`73300bb`), and the points carry across games (`4dd0a9f`).

## Documentation

- The documentation was rewritten as Markdown — this changelog, the [README](README.md) and the
  `docs/` set — and the project was detached from upstream, with everything on `main`.

## A password, in public

- **The player manual carried the site's password, in a public repository, from `ab8ed24` until
  20 December 2026** — and so did the two copies the build makes of it (`src/static/manual.html`,
  `docs/manual.html`). It is out of the tree, the page is rebuilt and redeployed, and **the
  password itself has been changed**: taking a leaked password out of the files is not enough once
  it has been read. The manual now says the password is the household's own and is deliberately not
  written down. A scan of the tree and the whole history found nothing else — no tokens, no keys.
  The lesson is in the skill: when adding anything here, read it once as a stranger would, because
  it goes on the internet.
