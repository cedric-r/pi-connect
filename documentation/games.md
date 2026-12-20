# Writing a game

A game is one JSON file. Write it, publish it, send the link — no rebuild, no code change.

```bash
cd /home/cedric/workspace/connect/pi-connect
tools/publish-game.sh mygame.json --name "Christmas wall" --desc "One wall, solo" --skill easy
# → https://connect.raguenaud.org/?game=games/published/mygame.json
```

The launcher lists it as well. `tools/publish-game.sh --list` shows what is published, and
`--remove <slug>` takes one down.

## The shape of a file

```json
{
  "meta": { "stages": ["wall"], "teams": 1, "skill": "standard", "gm": false },
  "connections": [
    { "solution": "Terms for zero", "data": ["LOVE", "GOOSE-EGG", "ZIP", "NIL"], "accepts": ["nothing"] }
  ],
  "sequences": [
    { "solution": "DELTA", "data": ["ALPHA", "BRAVO", "CHARLIE", "DELTA"] }
  ],
  "walls": [
    { "groups": [
      { "solution": "Poker terms", "data": ["CRAB", "DEUCE", "BULLET", "COWBOY"] },
      { "solution": "Flying —",     "data": ["ACE", "BUTTRESS", "FISH", "FOX"] },
      { "solution": "Made of rubber", "data": ["ELASTIC BAND", "SQUASH BALL", "PUCK", "CONDOM"] },
      { "solution": "Terms for zero", "data": ["LOVE", "GOOSE-EGG", "ZIP", "NIL"] }
    ] }
  ],
  "vowels": [
    { "desc": "European capitals", "data": ["PARIS", "LONDON", "ROME", "MADRID"] }
  ]
}
```

Any round may be omitted or empty. A clue may be a plain string or an object —
`{ "text": … }`, `{ "image": … }`, `{ "audio": … }`, `{ "html": … }`.

## `meta`

| field | what it does |
|---|---|
| `stages` | Which rounds are played, by name: `["wall"]`, `["connections","wall","vowels"]`. Omit for every round the file has. **This is how you make a wall-only game.** |
| `teams` | `1` for one team solving the puzzles, `2` for head to head. Default `2`. (`singleTeam: true` is the older spelling.) |
| `skill` | `easy`, `standard` or `hard` — see below. Default `standard`. |
| `gm` | `true` to have a game master who approves answers with the tick and cross. **Absent means automatic** — the usual case: no host, and the typed answer is what counts. |
| `wallCategoryBonus` | Points for naming the connection behind a wall group. Default `2`; `0` turns it off. |
| `connectionsTimeLimit`, `sequencesTimeLimit` | The clock for a question, in milliseconds. Default 40 s. |
| `wallsTimeLimit` | The wall's clock, in ms. If omitted, the skill level's clock applies — and a level chosen in the launcher drops this field on purpose. |
| `vowelsTimeLimit` | The vowels round's clock, in ms. Default 2.5 minutes, for the whole round. |
| `carried` | `[n, n]` — the points from the games played before this one. The app sets this when it hands over; you should not. |
| `disableShuffleConnections`, `disableShuffleSequences`, `disableShuffleWalls` | Keep the puzzles in the order the file gives them. The live table turns all three on, so both devices deal the same game. |

## Skill levels

| | wall clock | wrong guesses | counted from | Reveal |
|---|---|---|---|---|
| `easy` | 5:00 | 5 | the second group found | finishes the wall |
| `standard` | 2:30 | 3 | the second group found | finishes the wall |
| `hard` | 1:30 | 2 | the first attempt | will not finish it |

## The four rounds

### Connections

Four clues and the one thing that links them, turned over one at a time with **Next**: worth
5 → 3 → 2 → 1 as they come. `solution` is **the theme** — what the team has to say to score.
`accepts` lists other wordings that count.

### Sequences

Four items in order, of which only three are ever turned over: the fourth stays a **?** and the
answer is whatever belongs in it. **`solution` is that fourth item, not the theme** — `DELTA`, not
"NATO alphabet". `tools/publish-game.sh` refuses to publish a sequence whose `solution` is not its
own fourth clue, because every published game had this wrong until it did.

### The Wall

Sixteen tiles, four groups of four. `groups` gives the groups; the app lays them out. The layout
can be pinned with `perm` — sixteen tile indices, in the order they are shown — which the live
table does so both devices see the same board.

A group's `solution` is the connection behind it, which is worth the bonus points once the wall is
over. Each group must be **exact and exclusive**: check the whole domain for a fifth candidate
before committing a rule, or the wall has two right answers.

### Missing Vowels

A category is announced, then a run of consonants with the vowels taken out, and the team says the
words. **Exactly four words a category** — the round reads four and moves on, so a fifth is
unreachable.

```json
{ "desc": "Shakespeare plays", "data": ["HAMLET", "MACBETH", "OTHELLO", "TEMPEST"] }
```

The app strips the vowels itself, at random spacing. To fix the spacing, give a clue object
instead: `{ "clue": "H ML T", "solution": "HAMLET" }`. The live table writes the clues into the
spec before the table opens, so both devices show the same spacing.

## Deep links

| | |
|---|---|
| `/?game=games/published/mygame.json` | open a game straight away |
| `/?game=…&stages=wall` | and only that round |
| `/?game=…&teams=1` | and one team |

The launcher's **Rounds to play** and **Teams** do the same thing by hand, and both override the
file.

## Making a game without writing JSON

[pi-connect-maker](https://github.com/cedric-r/pi-connect-maker) (a fork of upstream's) builds a
game file from a friendlier form and understands image and audio clues. `tools/publish-game.sh`
reads specs with the maker, so it accepts what the maker accepts, and it is idempotent — an
already-built game file works too.
