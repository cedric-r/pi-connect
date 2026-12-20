# Pi Connect — how to play

[← back to the games](./)

A house copy of the *Only Connect* rounds. Any game can be played whole or as a single round, by one team or two.

## Getting in

The site lives at **https://connect.raguenaud.org** and asks for a password the moment you arrive. Your browser will remember it after the first time.

| User | `connect` |
| --- | --- |
| Password | the household’s own — the one Cedric gave you. It is not written down here: this repository is public. |

If you ever land on a page that only says *401 Unauthorized*, the browser has forgotten the password: reload, or open the site in a private window to be asked again.

## Before you start — the launcher

Everything opens on the launcher. Nothing is running yet; this is where you set the game up.

| Game | A list of the games on the site. Click one to choose it. The chosen one is highlighted, and the round and team boxes below are filled in to match it. |
| --- | --- |
| Load from a file | Open a game file from your own computer (a `.json` file). Nothing is uploaded anywhere — the page reads it in the browser. |
| Load from a URL | The same, but from a web address. |
| Rounds to play | Tick or untick **Connections**, **Sequences**, **Wall** and **Vowels**. A game can be one round on its own — the Brooklyn wall, say. Unticking is how you play “just the wall”. |
| Teams | **One team** to solve the puzzles on your own; **Two teams** for head to head, with buzzers. |
| Skill level | How hard the wall should be — see the next section. “As the game file asks” leaves the game’s own choice alone. |
| Coin toss | Click it to settle who goes first. The result is shown next to the link, and the winning side’s team card glows. |
| Start | Begin. **Cancel** closes the launcher and leaves you where you were. |

> **How to play** — the link in the top-right of the launcher — opens this page. You can get back to the launcher at any time with the `Config` button.

## Skill levels

The level changes the *wall*: how long its clock runs, how many wrong guesses it allows, and whether the Reveal button may finish it for you. The level in force is shown on screen, next to the timer, while you play.

| Level | Clock | Wrong guesses | They start counting | Reveal |
| --- | --- | --- | --- | --- |
| `Easy` | 5:00 | five | once two groups are found | finishes the wall |
| `Standard` | 2:30 | three | once two groups are found | finishes the wall |
| `Hard` | 1:30 | two | from the very first guess | does not finish it |

On **Hard** the wall has to be solved: `Reveal` stays greyed out until the last group is in. On the other levels it completes the wall and stops the clock — useful when you have had enough and want to see the answers.

## The screen while you play

Three bands, top to bottom:

1. **The team cards.** One per team. The name is editable — click it and type. The big number is the score, and it can be typed over directly, or nudged with the little <kbd>+</kbd> and <kbd>−</kbd>. The card of whichever team is playing glows.
2. **The puzzle.** The wall of sixteen tiles, four clues, a vowel category, or the panel that asks you which puzzle you want next.
3. **The toolbar.** Every control, described below.

## The buttons, one by one

| Button | What it does |
| --- | --- |
| `Start` | Starts the clock for the puzzle in front of you. It becomes **Stop** while the clock is running. |
| `Stop` | Pauses the clock. Press **Start** again to carry on where you left off. |
| `Reset` | Puts the clock back to this round’s full time and clears any typing in the timer box. |
| `0:00` | The clock itself, and it is also a box: type a time such as `1:30` to set the clock to that amount, which is handy for giving a team “the last minute”. It turns red when time is up. |
| `✓` | Marks the answer you have just heard as *right*. It adds the points and reveals the answer. |
| `✗` | Marks it *wrong*. In a two-team round this hands the puzzle to the other team; in a solo game it reveals the answer. |
| `Check` | Grades what has been typed in the answer box and does exactly what ✓ or ✗ would have done. See [Typing the answer](#typing). |
| `Prev` | Back a clue within the puzzle (clues are revealed one at a time). |
| `Next` | Forward a clue, or on to the next round once the round is done. |
| `Back` | Abandons this puzzle and returns to the panel where you choose which puzzle to play next. On a wall it also passes the turn. |
| `Config` | Reopens the launcher: change the game, the rounds, the teams, the skill level — or start a different game altogether. |
| `Turn` | Swaps which team is playing — and once the round is finished it moves the game on to the next round instead, since there is nothing left to swap. Only in a two-team game; the glowing card shows whose turn it is. |
| `Scores` | What each team has won so far, round by round, with running totals. See [Keeping score](#scores). |
| `Reveal` | Shows the answer. On a wall it fills in every group you have not found yet (except on Hard, where it is not available until the wall is finished). |
| `◄ ►` | The two buzzer buttons, in a two-team vowel round: the first team to buzz presses their side, and the arrows decide who answers. |

## Finishing a round, and finishing the game

Once a round has been played, its tile on the chooser is greyed out *and* cannot be opened again — so the board always shows exactly what is left.

**Every round starts with the first team.** The last round’s go does not carry over into the next one, so a round is never started by whoever happened to be holding the controls.

When every round of a game is done, the scores are the board and the game is over.

**A game that ends on the vowels board stops there.** The missing vowels is the last round, so its clock running out is the end of the game: the totals go up, and nothing else starts — not another game, not a button offering one.

A game that ends at its chooser — the wall, the connections — hands on to the next game in the launcher's list by itself, so the last answer stays up long enough to be read. The number of teams and the skill level carry over, and the rounds come from that next game's own file. `Config` opens the launcher either way, and is how another game is chosen.

## With a game master, or automatic

A game is played one of two ways, and the launcher says which. **Automatic is the default**, and it is what most games use.

| `Automatic` | No game master. The **✓** and **✗** buttons are hidden — nobody marks their own answer — and the answer box is the only way to answer. The wall still marks itself, as it always did. |
| --- | --- |
| `With a game master` | Someone runs the table and judges the answers: they press **✓** or **✗** on what they hear. The answer box is there too, if they would rather have it graded for them. Ask for this in the launcher, or with `gm` in the game's file. |

When there is no game master, the badge beside the timer reads *Automatic*, so it is clear why the tick and cross are missing.

At a live table the answer box belongs to **whoever holds the controls** as well as to the game master, because two teams on two devices cannot hear each other: the player on turn types their answer, and the game master marks it if they would rather.

## Playing on two devices

A game can be played across two devices, in step: one runs the table, the other follows it live.

1. On the first device, open the launcher and find **Live table**. Say who you are — **Game master**, **Team 1**, **Team 2** or **Watch only** — then press **Open a table**. It answers with a four-letter code.
2. On the second device, open the site, type that code into the box and press **Join**, saying who you are there.

**The device that opens the table is Player 1.** Its seat is its own from the moment the table is made, so a second device cannot take it — and Team 1 is what both launchers offer by default.

If the seat you ask for is already taken you are given a free one and told which: ask to be the game master at a table that has one and you arrive as **Team 1**; ask for Team 1 when the player who opened the table has it and you arrive as **Team 2**. Nothing is refused, so a device is never left playing a game of its own without anyone noticing.

From then on both devices show the same game, and the second moves as the first plays. A badge beside the timer shows the table's code and one of **your go**, **judging** or **watching**.

- **The rounds alternate.** The controls belong to the team whose turn it is, so whoever has just played a question steps back and the other team picks the next one from the board — win, lose, or a question both teams missed. Play as **Team 1** and **Team 2**, one on each device, to take turns.
- **A right answer hands the board over by itself.** Nobody presses `Turn`: the team that did not answer is on the controls the moment the answer is marked, looking at the chooser with that question greyed out.
- **Every round starts with Team 1.** When a round finishes and the next one begins, the controls go back to the first team.
- **A finished game hands on to the next one at the table.** The host's device asks the table for the next game and the table gives it to everyone at once, with the controls back on Team 1 — so no device is left playing the old game.
- **A finished wall hands over too.** Four groups in, and the next pick belongs to the other team, exactly as answering a connection does.
- **A game master judges rather than plays.** Their badge reads **judging**, and the tick, the cross and the answer box are theirs while the teams' buttons stay greyed. If the game asks for a game master and none has joined, the team on turn marks its own work so the game cannot stall.
- **Everyone else watches.** Their buttons grey out and the answer box goes read-only, so nobody plays another team's turn by accident and no second opinion creeps in.
- The clock, the scores, the wall and the reveal all travel with it.

**The table holds the game, not your device.** Every move is played on the server first, with the same rules your device uses, and only then sent to everyone. So a move that the game does not allow — answering out of turn, marking before anything has been asked, opening a puzzle that is not there — is refused and never reaches the other screen, and a typed answer is graded by the table itself rather than by the device that sent it. A device that joins in the middle of a game is caught up with the moves already played, so it arrives in step.

**Leave** in the launcher steps away from the table; closing the tab does the same. The table carries on without you.

## Typing the answer

On **Connections**, **Sequences** and **Vowels** — the rounds whose answer is a phrase — a box appears under the puzzle. Type the answer into it and press <kbd>Enter</kbd>, or press `Check`. There is no box on the wall: that round is solved by clicking tiles.

At a live table the box is live for the player whose turn it is, and for the game master. If it is greyed out, the controls are with the other player.

Checking does exactly what the host's ✓ or ✗ would have done:

- **Acceptable** — the team scores what the clue in front of them was worth, and the answer appears.
- **Not acceptable** — the puzzle passes across to the other team in a head-to-head game, or is revealed in a one-team game.

Either way the verdict says **what was offered** — *You said “hogworts houses”* — as well as whether it counted, and at a live table every device is told it, so the other team sees what was answered as plainly as the player does. When an answer is right but not in the game’s own words, the verdict gives that wording too.

The clock stops the moment you check, so there is no need to pause first. If you want to stop and think without answering, `Stop` is the pause — it becomes `Start` again and carries on from where it was.

### What counts as acceptable

The box is deliberately forgiving, because answers are given in ordinary English and not read off a card:

- Capitals, accents, punctuation and spacing do not matter, so `hogwarts houses` is accepted for *Hogwarts houses*.
- Neither do the little words — *the*, *a*, *of*, *in*, *and* and their like — so `houses of hogwarts` is accepted as well.
- **Word order does not matter**, and a plural or a single typo inside a word is forgiven: `hogworts house` counts for *Hogwarts houses*.
- A real part of the answer counts on its own — `kings of france` for *The French kings called Louis* — and a word or two of your own on top does no harm: `it's the hogwarts houses obviously` is accepted too.

What it will not do is take a word that means something else: `inward` is not accepted for *outward*, however close the two look. Where a connection genuinely has another wording, the game file can list it in `accepts` and the box will take that as well.

> **The host always has the last word.** `✓` and `✗` still work exactly as before, so anything the box gets wrong can be overruled on the spot. The verdict stays on screen until the next clue or puzzle.

## The wall

Sixteen tiles, four hidden groups of four. This is the round that needs no host: everything happens on the tiles.

### Playing it

**One player, all the way through.** The wall is not passed back and forth like the other rounds: whoever starts it plays it to the end, and at a live table the controls stay with them while the other team watches. The groups go in, then the same player names the connections behind them, and leaving the wall is what hands it on. If the clock runs out first the screen says so, `Reveal` shows the groups you did not get, and you still name what you can before handing it over.

1. **Click four tiles** that you think belong together. They go dark as you pick them.
2. **If the four are a group**, the row locks and turns its own colour, and the tiles you have left **reflow upwards** to fill the space, keeping their order. You score for each group found. The group’s name is printed under its own row, once you have named the connection behind it — see *Naming the wall’s connections* below.
3. **If they are not**, the four tiles clear again after a moment so you can try something else. A wrong guess does not hand the wall over: **the wall belongs to one player until it is solved or the clock runs out**.
4. **Keep going** until all four groups are in. Finding the third group also hands you the fourth: there is only one set of four left.

### The lives

Once the lives row appears under the wall, each wrong guess costs one. They are drawn as π symbols; a wrong guess turns one into a red ✗. When the last one goes, the wall is over and the clock stops. How many you get, and when they start counting, is the skill level.

The bar beside the lives is the clock draining. When it empties, the tiles stop responding.

### The four colours

Each solved group keeps its own colour, so you can see at a glance which rows are settled:

<span class="swatch" style="background:#28a745"></span>first &nbsp;<span class="swatch" style="background:#dc3545"></span>second &nbsp;<span class="swatch" style="background:#ffc107"></span>third &nbsp;<span class="swatch" style="background:#17a2b8"></span>fourth

> **No host needed.** Because the wall scores itself, it is the round to play when you just want to sit down and solve something. One team, one wall, no talking over the top of anyone.

## Naming the wall's connections

Every group the wall resolves — whether you found it yourself or it was filled in for you — is worth a bonus if you can say what the connection is. **The box only appears once the wall is over**: when the last group is in, or when the clock has run out, whichever comes first. Then it asks for them one at a time — type the connection and press <kbd>Enter</kbd> or `Check`.

**A few words will do.** A connection is a phrase — "Heist episodes with no number" — not a sentence to be reproduced, and anything close is taken: word order does not matter, a plural or a single typo is forgiven, and any other wording the game lists counts too.

**They are the wall-player’s to name.** The wall is not passed between teams: whoever played it stays on it through the groups *and* the connections behind them, and the turn only moves when they leave the wall with `Back` or `Turn`. At a live table the other team watches, and the bonus goes to the team that found the group.

The bonus is **2 points** a category. A game can change that with `wallCategoryBonus` in its file, and setting it to 0 turns the bonus off altogether.

**Each group is explained under its own tiles.** The row being asked for is ringed, so the question and the four tiles it is about are seen together, and the moment the connection has been named — or passed on — it is printed under that row. That is the wall explaining itself, group by group. Nothing is given away early: a row stays unnamed until it has been asked for.

**A game that is only the wall ends on the wall.** The wall is not taken away when it is solved, which is what used to leave a solo wall with nothing to explain the groups on: it stays on screen while the four connections are named, and when the last one is in the totals go underneath it rather than in place of it. `Scores` still has the full tally, and `Config` opens the launcher.

Nothing is lost by guessing: a wrong connection costs nothing, and `Skip` moves the wall on to the next group if you would rather not be asked.

## Keeping score

The number on each team card is that team's running total. `Scores` in the toolbar opens the full tally: every award in the order it happened, with the round it came from and what it was for. That is the record of how the game went, and where any lead came from.

**The points carry across games.** When a game ends, what each team won is added to the sitting's total and travels into the next game, so the figure you are reading is the whole sitting and not just the game in front of you. `Scores` shows both: this game's tally, and *all games* beside it. The launcher says what the sitting stands at, and **Start a new sitting** clears it and begins the count again.

The totals on the team cards can still be typed over by hand if the host needs to correct one; the scoreboard records what the game itself awarded.

## Connections and Sequences

Four clues and the one thing that links them. The clues are turned over one at a time with `Next`, and the value falls as they come: **5 → 3 → 2 → 1**. The number printed above a clue is what answering *now* is worth.

**Nothing is ever typed.** The team says their answer out loud and the host marks it:

| `✓` | Right. The team scores what the clue they answered at was worth, the answer appears underneath, and the clock stops. |
| --- | --- |
| `✗` | Wrong. In a two-team game the *same* puzzle passes across to the other team — the clues stay as they are and they get one go; a second ✗ reveals the answer. In a one-team game there is nobody to pass to, so it simply reveals the answer and stops the clock. |

**Sequences** work the same way, except only three of the four items are ever turned over: the fourth slot stays a **?**, and the answer is whatever belongs in it.

> **A right answer ends the question and the game goes straight back to that round’s chooser** — a grid of hieroglyph tiles, one per puzzle, the ones already answered greyed out — with the go on the other team, who pick the next one. There is nothing to press. The connection you have just got is printed beside the board, which is what the reveal would have shown you.
>
> A question the teams *miss* stays on screen with the answer revealed, because that is the part worth reading; `Turn` (or `Back`) takes you to the chooser from there. Once the answer is up the clock has stopped and `Next` goes dead.

## Vowels

A category is announced, then a run of consonants with the vowels taken out; the team has to say the words. A wrong answer hands the rest to the other team.

**The round is timed to two and a half minutes** — one clock for all six categories, not a fresh one each. It starts when the first clue goes up and runs on through the round, so the time you spend on one category is time you do not have for the next.

**There is nothing to press between clues.** A question that has been marked is over, and the next clue goes up by itself — so the clock is never spent on a button. A question nobody gets ends the same way, and what the answer was is printed on the line with it. The only press in the round is `Next`, to take a category from its announcement to its first clue.

**When the clock reaches zero the round is over.** The clue that was up is shown with its answer, and there is nothing more to buzz or to type: the board becomes the scores — each team's points, and the total over every game played in this sitting. **That is the end of the game.** The missing vowels is the last round, so nothing follows it: no other game starts, and there is nothing to press. `Config` opens the launcher when you want another game.

**At a live table each device gets one buzzer, named for the team sitting at it — `Buzz — Team 1` on one screen, `Buzz — Team 2` on the other — and it appears with the clue.** Both teams are live for it at the same moment and it is a race, not a privilege of the turn: press it the instant you know, and the table decides which team pressed first. The team that wins the buzz takes the question — the controls move to their device, so that is where the answer box is — and the other team cannot answer for them.

Playing on one device, with no table, the two arrows `◄` and `►` are the two teams’ buzzers: the left one for Team 1, the right one for Team 2.

## One team or two

| One team | No buzzers, no turn, no passing: you are solving the puzzles. Wrong answers simply reveal the answer and move on. The score is still kept, so you can try the same wall again and compare. |
| --- | --- |
| Two teams | Head to head. The glowing card is the team in play, a right answer hands the chooser to the other team, every round starts with Team 1, and a wrong answer passes the puzzle across. `Turn` swaps the teams by hand. Game controllers can be plugged in and used as buzzers — plug them in before you start and the launcher will show them. |

## Links that set the game up for you

You can send someone straight into a game, and into a single round of it, by putting things after the site address:

| `?game=games/published/b99-wall.json` | Open that game. |
| --- | --- |
| `&stages=wall` | Play only that round. Comma-separate for more than one, e.g. `stages=wall,vowels`. |
| `&teams=1` or `&solo=1` | One team. `&teams=2` for head to head. |
| `&skill=hard` | Open it at that skill level. `easy`, `standard` or `hard`. |

For example:
<br>`https://connect.raguenaud.org/?game=games/published/b99-wall.json&stages=wall&teams=1&skill=hard`

## Adding a game of your own

Games are plain JSON files, and a wall is four groups of four tiles:

| `meta` | Which rounds the game contains (`stages`), how many teams (`teams`), and the difficulty (`skill`: `easy`, `standard` or `hard`). |
| --- | --- |
| `connections`, `sequences` | Puzzles of four clues plus the answer, e.g. `{ "solution": "Terms for zero", "data": ["LOVE", "ZIP", "NIL", "GOOSE-EGG"] }`. |
| `walls` | One entry per wall, with exactly four `groups`, each with exactly four tiles. An optional `perm` fixes the order the tiles appear in. |
| `vowels` | A `desc` (the category) and four `data` items. |

To put one on the site, an agent (or you) runs:

`tools/publish-game.sh mywall.json --name "Christmas wall" --desc "One wall, solo" --skill standard`

It builds the file, checks every wall really is four groups of four, uploads it and adds it to the launcher. No rebuild of the site is needed, and redeploying the site never removes a published game. `--list` shows what is up; `--remove mywall` takes one down.

Pi Connect — a fork of *pi-connect*, run for the house. Anything wrong here is worth fixing in `src/static/manual.html`.
