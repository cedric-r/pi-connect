# How it works

Three layers: a **spec** (a JSON file), a **game state** (the position, and every rule that turns
one position into the next), and the **interface** (React). The live table's relay imports the
middle layer and nothing else, which is why the table and the browser can never disagree about
what a move means.

```
games/*.json  ──parseGame──▶  GameData  ──▶  GameState  ──▶  React components
                                              ▲
                                              └── live/relay.mjs (the table, headless)
```

## The game state

`src/js/game/GameState.js` is the whole of the game. It is immutable: every move returns a **new**
state, which is what lets the relay hold a game, a browser render one, and a late joiner replay
into the same position.

| field | |
|---|---|
| `game` | the parsed spec (`GameData`): the rounds, the clues, `meta` |
| `stage` | which round is on screen: connections, sequences, wall, vowels |
| `substage` | where inside it: `MAIN`, `SECONDARY`, `BUZZED`, `CATEGORY`, `CHOOSE` |
| `puzzleIndex`, `clueIndex` | which puzzle, and how far into it |
| `turn` | which team has the go |
| `timer` | the clock (`TimerUI`) |
| `wall` | the wall's own state: selected tiles, groups found, strikes, the lockout, the connections already asked for |
| `teams`, `scoreLog` | the scores, and every award in the order it happened |
| `played`, `chosen` | which puzzles have been played, and which the current round has offered |

Everything the interface asks about the position is a **predicate on it** rather than a flag
somewhere else — `isNextEnabled`, `isPrevEnabled`, `isCorrectWrongEnabled`,
`isLeftRightEnabled`, `isAnswerBoxEnabled`, `isPuzzleFinished`, `isStageComplete`,
`isGameComplete`, `isWallTimeUp`, `isVowelsTimeUp`. A button is enabled exactly when the game says
the move is legal, and the relay asks the same questions, so a device cannot ask for something the
position does not allow.

## The move

`src/js/game/Actions.js` is the single place a move becomes the next position:

```js
applyAction(game, name, args)  →  { game, verdict, known }
```

`known` is false for an action this build does not implement. `verdict` is set only for the moves
that are *judged* rather than mechanical — a typed answer, or naming the connection behind a wall
group — and it is worked out from the position **before** the move, so the caller can say what was
scored. The relay passes its own verdict back in, so every device marks an answer the same way and
a device that sends a verdict of its own is ignored.

## The rules that matter

- **The turn moves once per question**, whichever way the question ends: the team that did not
  choose this one chooses the next. A missed question passes across once, not twice.
- **A right answer returns to the board by itself.** The solution goes in the verdict, because the
  reveal does not stay up. A missed question keeps its answer on screen instead, since that is the
  part worth reading.
- **Every round starts with Team 1** — a round is never begun by whoever happened to hold the
  controls.
- **The wall is one team's** from its first tile to its last bonus. The hand-over is on *leaving*
  the wall, not on the fourth group: moving it there lets the other team name the connections and
  take the points. The connections are asked for only once the wall is over — solved, or out of
  time.
- **The vowels round** opens on its category (it has no chooser), runs one clock for the whole
  round, ends a question the moment it is marked, and ends itself when the clock runs out. A
  finished round does not move: Next, Prev, Back and Turn all go dead with it.
- **A round with no chooser must be given its clock.** A round with a chooser takes its clock when a
  puzzle is chosen; the vowels round has none, so the constructor gives it one, and the first clue
  starts it.

## Scoring

`getIncScore(teamId, points, label)` writes the score and appends to `scoreLog` with the round and
what the award was for. That log is what the **Scores** screen shows. Points from previous games
travel in `meta.carried`, so `getRunningTotals()` is the whole sitting and `getTotals()` is the game
in front of them.

## The clock

`TimerUI` holds a length, a start and a stop, and can be typed into by hand. Time-based rules are
applied by a chain that has to be run **whole**:

```js
state.getUpdateCurrTime().getUpdateTimer().getUpdateWrongGuessPenalty()
```

The browser drives it from its animation frame; the relay, which has no frames, runs it before
every move. Ticking only part of the chain silently freezes whatever the missing part guards — a
wall whose half-second lockout is never cleared cannot be touched by anyone.

## The interface

`src/js/components/Main.jsx` is the launcher, the board, the toolbar, the answer box, the scores,
and the live client; one component per round sits beside it (`Wall`, `Connections`, `Vowels`,
`Choose`, `TeamCard`, `Tile`). The launcher chooses a game, the rounds to play, the teams, the skill
level, whether there is a game master, and the live table's seat — and folds all of that into the
spec before starting, so what plays is what the launcher described.

The live client is a thin shell over the same code: it opens an event stream, applies the moves the
table broadcasts, and posts its own; every decision about what is allowed stays in the game state.

## The relay

`live/relay.mjs` is deliberately small. It holds a room — the spec, the game, the move log, the
seats, who holds the controls — and it plays each move through `applyAction` before broadcasting
anything. See [live-table.md](live-table.md) for what it enforces and the protocol.
