import update from 'immutability-helper';
import TimerUI from './TimerUI.js';
import Mechanics from '../game/Mechanics.js';

const CONNECTIONS_TIMEOUT = 40 * 1000;
const WALL_TIMEOUT = 2.5 * 60 * 1000;
const WALL_WRONG_GUESS_TIMEOUT = 0.5 * 1000;
const VOWELS_TIMEOUT = 2.5 * 60 * 1000;

// Skill levels decide how forgiving a round is: how long its clock runs, how
// many wrong guesses the wall allows, and whether those guesses count from the
// first attempt or only once the wall is half solved. A game names one in
// meta.skill and the launcher can override it, so the same wall can be played
// at another level without editing the file.

// The three levels, and what each one changes. 'livesFrom' is the number of
// groups that must be found before a wrong guess starts costing a life: 2 keeps
// the opening exploratory guesses free (the original behaviour), 0 is strict.
const SKILL_LEVELS = {
	easy: {
		label: 'Easy',
		time: 5 * 60 * 1000,
		lives: 5,
		livesFrom: 2,
		revealCompletes: true,
		blurb: 'Five minutes on the clock and five wrong guesses, which start ' +
			'counting once you have found two groups. Reveal finishes the wall.'
	},
	standard: {
		label: 'Standard',
		time: WALL_TIMEOUT,
		lives: 3,
		livesFrom: 2,
		revealCompletes: true,
		blurb: 'Two and a half minutes and three wrong guesses, which start ' +
			'counting once you have found two groups. Reveal finishes the wall.'
	},
	hard: {
		label: 'Hard',
		time: 90 * 1000,
		lives: 2,
		livesFrom: 0,
		revealCompletes: false,
		blurb: 'Ninety seconds and only two wrong guesses, counting from your ' +
			'first attempt. Reveal will not finish the wall for you.'
	}
};
const DEFAULT_SKILL = 'standard';

// Canonical stage identifiers, in the order they are played.
const STAGE_ORDER = ['connections', 'sequences', 'wall', 'vowels'];

// Accept the singular and plural spellings for the round names.
function normaliseStageName(name) {
	if (typeof name != 'string')
		return null;
	switch (name.trim().toLowerCase()) {
		case 'connection':
		case 'connections':
			return 'connections';
		case 'sequence':
		case 'sequences':
			return 'sequences';
		case 'wall':
		case 'walls':
			return 'wall';
		case 'vowel':
		case 'vowels':
			return 'vowels';
		default:
			return null;
	}
}

class GameState {
	constructor(game) {
		this.game = game,
		this.teams = [{
			name: (this.getNumTeams() == 1) ? 'Player' : 'Enter Team Name',
			score: '0'
		}, {
			name: 'Enter Team Name',
			score: '0'
		}];
		this.turn = 0;
		this.stage = this.getDefaultStage();
		// The vowels round has no chooser — its first screen is the category,
		// which is what the host reads out — so a game that is only the vowels
		// must open there. Every other round opens on its board.
		this.substage = GameState.GetOpeningSubstage(this.stage);
		// A round with a chooser is given its clock when a puzzle is chosen.
		// The vowels round has no chooser, so without this its clock would be
		// zero long and the round would not be timed at all. It is left
		// stopped here and started by the first Next (see getNext): a live
		// table builds the game when the table is opened, and a clock running
		// from that moment would be part spent before the other player joined.
		this.timer = new TimerUI(
			(this.substage == GameState.SUBSTAGE_CATEGORY) ?
				this.getTimeout() : 0);
		this.puzzleIndex = 0;
		this.clueIndex = 0;
		this.isRevealed = false;
		this.wall = {
			numStrikes: 0,
			selected: [],
			found: [],
			wallPoints: 0,
			wrongGuessPenalty: null,
			// groups whose connection has already been asked for
			askedConnections: []
		};
		// every score change, in order: { team, points, round, label }
		this.scoreLog = [];
		this.chosen = [];
		// { round name: [puzzle indices played] } — 'chosen' only covers the
		// round in front of them, which cannot say whether the game is over.
		this.played = {};
	}
	// The points from the games already played in this sitting. They travel
	// in the spec (meta.carried), so every device at a table counts the same
	// and a device that joins late reads them there; the game in front of
	// them still keeps its own score. Nothing is carried until a game is
	// handed on (see Main.advanceToNextGame), so a game opened fresh from
	// the launcher starts everybody at nothing.
	getCarriedTotals() {
		const meta = this.game.meta || {};
		const raw = Array.isArray(meta.carried) ? meta.carried : [];
		return [parseInt(raw[0]) || 0, parseInt(raw[1]) || 0];
	}
	// This game plus everything before it: what the scores are read as.
	getRunningTotals() {
		const carried = this.getCarriedTotals();
		const totals = this.getTotals();
		return [carried[0] + totals[0], carried[1] + totals[1]];
	}
	// How many teams are playing: 1 for a solo attempt at the puzzles, 2 for the
	// usual head-to-head. Set with meta.teams or meta.singleTeam.
	getNumTeams() {
		const meta = this.game.meta || {};
		if (meta.singleTeam)
			return 1;
		if (meta.teams != undefined) {
			const n = Number(meta.teams);
			if (n === 1)
				return 1;
		}
		return 2;
	}
	// ---- the wall's connections -------------------------------------------
	// Once a group is resolved — found by the team, or filled in by Reveal —
	// the wall asks for the connection behind it. Naming it is worth extra
	// points, which meta.wallCategoryBonus can change (0 turns it off).
	getWallConnectionBonus() {
		const meta = this.game.meta || {};
		if (meta.wallCategoryBonus == undefined)
			return 2;
		const bonus = Number(meta.wallCategoryBonus);
		return isNaN(bonus) ? 2 : bonus;
	}
	// The resolved group whose connection has not been asked for yet, if any.
	getPendingWallGroup() {
		if (this.stage != GameState.STAGE_WALL ||
				this.substage != GameState.SUBSTAGE_MAIN)
			return null;
		// Naming the connections is the last thing a wall asks for, not
		// something to do as each group lands: the box opens when the wall has
		// been solved (or revealed for them) or when its clock has run out.
		if (this.wall.found.length != 4 && !this.isWallTimeUp())
			return null;
		const asked = this.wall.askedConnections || [];
		for (const group of this.wall.found) {
			if (!asked.includes(group))
				return group;
		}
		return null;
	}
	getWallConnectionAnswers() {
		const group = this.getPendingWallGroup();
		if (group == null)
			return [];
		const wall = this.game.walls[this.puzzleIndex];
		const resolved = wall ? wall.groups[group] : null;
		if (!resolved)
			return [];
		return [resolved.solution].concat(resolved.accepts || []);
	}
	// Grade a named connection and, if it is acceptable, pay the bonus.
	getWallConnectionCheck(text) {
		const group = this.getPendingWallGroup();
		if (group == null)
			return this;
		const ok = GameState.IsAnswerAcceptable(text,
			this.getWallConnectionAnswers());
		const bonus = this.getWallConnectionBonus();
		const paid = (ok && bonus > 0) ?
			this.getIncScore(this.turn, bonus, 'connection named') : this;
		return paid.getMarkWallConnection(group);
	}
	// Give up on this connection without answering it.
	getWallConnectionSkip() {
		const group = this.getPendingWallGroup();
		if (group == null)
			return this;
		return this.getMarkWallConnection(group);
	}
	getMarkWallConnection(group) {
		const asked = (this.wall.askedConnections || []).slice(0);
		if (!asked.includes(group))
			asked.push(group);
		return update(this, {
			wall: { askedConnections: { $set: asked } }
		});
	}
	// ---- who marks the answers --------------------------------------------
	// A game either has a game master, who approves answers with the tick and
	// cross, or it is automatic: those buttons are hidden and the typed answer
	// is the only way to answer, so no team marks its own work. meta.gm picks;
	// the default is a game master, which is how every game behaved before.
	hasGameMaster() {
		const meta = this.game.meta || {};
		// Automatic is the default: no game master, so nobody marks their own
		// work and the typed answer is what counts. A game that wants a host
		// judging sets meta.gm, and the launcher overrides either way.
		return (meta.gm == undefined) ? false : !!meta.gm;
	}
	// The skill level in force. meta.skill names one of SKILL_LEVELS; anything
	// missing or unrecognised falls back to the default rather than failing.
	getSkillName() {
		const meta = this.game.meta || {};
		const want = String(meta.skill == undefined ?
			DEFAULT_SKILL : meta.skill).trim().toLowerCase();
		return (want in SKILL_LEVELS) ? want : DEFAULT_SKILL;
	}
	getSkill() {
		return Object.assign({ name: this.getSkillName() },
			SKILL_LEVELS[this.getSkillName()]);
	}
	// ---- typed answers ----------------------------------------------------
	// Connections, Sequences and Vowels can be answered by typing as well as by
	// the host's ear. The box is live exactly when the tick and cross are, and
	// on those rounds only: a wall is clicked, not spelled.
	isAnswerBoxEnabled() {
		if (this.stage == GameState.STAGE_WALL)
			return this.getPendingWallGroup() != null;
		if (!this.isCorrectWrongEnabled())
			return false;
		return this.isConnectionsTypeStage() ||
			this.stage == GameState.STAGE_VOWELS;
	}
	// What the player is being asked for, plus any extra spellings the game is
	// willing to take (a puzzle may carry an "accepts" list).
	getCurrentAnswers() {
		if (this.stage == GameState.STAGE_WALL)
			return this.getWallConnectionAnswers();
		if (this.isConnectionsTypeStage()) {
			const list = (this.stage == GameState.STAGE_SEQUENCES) ?
				this.game.sequences : this.game.connections;
			const puzzle = list[this.puzzleIndex];
			if (!puzzle)
				return [];
			return [puzzle.solution].concat(puzzle.accepts || []);
		}
		if (this.stage == GameState.STAGE_VOWELS) {
			const category = this.game.vowels[this.puzzleIndex];
			const item = category ? category.data[this.clueIndex] : null;
			if (!item)
				return [];
			return [item.solution].concat(item.accepts || []);
		}
		return [];
	}
	// The solution of the puzzle in front of them, for the score log.
	getCurrentSolutionText() {
		const answers = this.getCurrentAnswers();
		return answers.length > 0 ? answers[0] : '';
	}
	// ---- how far through the game they are --------------------------------
	getRecordPlayed() {
		const name = this.getStageName(this.stage);
		if (!name)
			return this;
		const played = Object.assign({}, this.played);
		const list = (played[name] || []).slice(0);
		if (!list.includes(this.puzzleIndex))
			list.push(this.puzzleIndex);
		played[name] = list;
		return update(this, { played: { $set: played } });
	}
	getPlayedCount(stage) {
		return ((this.played || {})[stage.name] || []).length;
	}
	// Every round this game plays, and every puzzle in each of them, has been
	// played. A wall counts only once its four groups are in, not when it is
	// merely opened.
	// The wall's clock has run out. The wall is over — no more tiles — and what
	// is left is naming the connections of the groups they did find.
	isWallTimeUp() {
		if (this.stage != GameState.STAGE_WALL)
			return false;
		return this.getTimeout() != 0 && this.timer.isExpired();
	}
	// The vowels round's clock has run out. The round is over: no more clues
	// and no more buzzing, and what is left is the score.
	isVowelsTimeUp() {
		if (this.stage != GameState.STAGE_VOWELS)
			return false;
		return this.getTimeout() != 0 && this.timer.isExpired();
	}
	// The round on screen is over because its clock took the rest of it.
	// Only the vowels round ends this way: the wall keeps its tiles and
	// asks for the connections, and the other rounds are not timed.
	isStageTimeUp() {
		return this.isVowelsTimeUp();
	}
	// The vowels round, out of time: the clue that was up is shown with its
	// answer, and there is nothing left to buzz or to type.
	getVowelsRoundOver() {
		return update(this, {
			substage: { $set: GameState.SUBSTAGE_MAIN },
			isRevealed: { $set: true }
		});
	}
	// The screen a round opens on: the vowels round announces its category
	// first, and every other round opens on its board of puzzles.
	static GetOpeningSubstage(stage) {
		return (stage == GameState.STAGE_VOWELS) ?
			GameState.SUBSTAGE_CATEGORY : GameState.SUBSTAGE_CHOOSE;
	}
	// The round on screen, finished: every puzzle in it has been played.
	isStageComplete() {
		const stage = this.getAllStages().find((s) => s.id == this.stage);
		if (!stage || stage.count == 0)
			return false;
		// A round whose clock ran out is over, however far into it they
		// got: the vowels round has no other way to finish.
		return this.isStageTimeUp() ||
			this.getPlayedCount(stage) >= stage.count;
	}
	// The wall still has a connection to ask for: a resolved group whose
	// connection has not been named or passed on yet.
	isWallAsking() {
		return this.getPendingWallGroup() != null;
	}
	// The board a game ends on. A game that is only the wall ends on the
	// wall, because that is where its four groups are explained — one by one,
	// as their connections are named — so the wall must not be taken away at
	// the moment the last group lands. Every other game ends on the scores.
	endsOnTheWall() {
		return this.stage == GameState.STAGE_WALL &&
			this.substage != GameState.SUBSTAGE_CHOOSE &&
			this.isGameComplete() && !this.isWallAsking();
	}
	// The puzzle on screen, finished: answered, or a wall with all four groups
	// in. This is what tells the Turn button there is nothing left to turn.
	isPuzzleFinished() {
		if (this.stage == GameState.STAGE_WALL)
			return this.wall.found.length == 4;
		return this.isRevealed;
	}
	isGameComplete() {
		const stages = this.getEnabledStages();
		if (stages.length == 0)
			return false;
		// A round whose clock has run out is over, and it is the round on
		// screen — the vowels round, which has no other way to finish.
		return stages.every((s) =>
			(this.isStageTimeUp() && s.id == this.stage) ||
			this.getPlayedCount(s) >= s.count);
	}
	// Every round the game file contains, in play order.
	getAllStages() {
		return [
			{ id: GameState.STAGE_CONNECTIONS, name: 'connections', count: this.game.connections.length },
			{ id: GameState.STAGE_SEQUENCES, name: 'sequences', count: this.game.sequences.length },
			{ id: GameState.STAGE_WALL, name: 'wall', count: this.game.walls.length },
			{ id: GameState.STAGE_VOWELS, name: 'vowels', count: this.game.vowels.length },
		];
	}
	// The rounds actually being played: those with content, narrowed further by
	// meta.stages when it is given. This is what lets a game be just the wall.
	getEnabledStages() {
		const stages = this.getAllStages().filter((s) => s.count > 0);
		const want = (this.game.meta || {}).stages;
		if (Array.isArray(want) && want.length > 0) {
			const names = want.map(normaliseStageName).filter((n) => n != null);
			const filtered = stages.filter((s) => names.includes(s.name));
			if (filtered.length > 0)
				return filtered;
		}
		return stages;
	}
	getStageName(stage) {
		const found = this.getAllStages().find((s) => s.id == stage);
		return found ? found.name : null;
	}
	getDefaultStage() {
		const stages = this.getEnabledStages();
		return (stages.length > 0) ? stages[0].id : GameState.STAGE_CONNECTIONS;
	}
	getChangeTeamName(teamId, newVal) {
		return update(this, {
			teams: { [teamId]: { name: { $set: newVal } } }
		});
	}
	getChangeScore(teamId, newVal) {
		return update(this, {
			teams: { [teamId]: { score: { $set: newVal } } }
		});
	}
	getIncScore(teamId, inc, label) {
		const score = (parseInt(this.teams[teamId].score) + inc).toString();
		const entry = {
			team: teamId,
			points: inc,
			round: this.getStageName(this.stage) || '',
			label: label || ''
		};
		return update(this.getChangeScore(teamId, score), {
			scoreLog: { $push: [entry] }
		});
	}
	// The points won so far, per team.
	getTotals() {
		return this.teams.map((t) => parseInt(t.score) || 0);
	}
	getTimeout() {
		switch (this.stage) {
			case GameState.STAGE_CONNECTIONS: {
				return (this.game.meta.connectionsTimeLimit != undefined) ?
					this.game.meta.connectionsTimeLimit : CONNECTIONS_TIMEOUT;
			}
			case GameState.STAGE_SEQUENCES: {
				return (this.game.meta.sequencesTimeLimit != undefined) ?
					this.game.meta.sequencesTimeLimit : CONNECTIONS_TIMEOUT;
			}
			case GameState.STAGE_WALL: {
				// An explicit number wins, unless the skill level is the one
				// doing the talking: the launcher drops wallsTimeLimit when the
				// host picks a level, so that level's clock applies.
				if (this.game.meta.wallsTimeLimit != undefined)
					return this.game.meta.wallsTimeLimit;
				return this.getSkill().time;
			}
			case GameState.STAGE_VOWELS: {
				return (this.game.meta.vowelsTimeLimit != undefined) ?
					this.game.meta.vowelsTimeLimit : VOWELS_TIMEOUT;
			}
			default: {
				throw new Error(`unrecognized stage ${this.stage}`);
			}
		}
	}
	getResetTimer() {
		const timeout = this.getTimeout();
		return update(this, {
			timer: { $set: new TimerUI(timeout) }
		});
	}
	getStartTimer() {
		if (!this.timer.isValid())
			return this;
		return update(this, {
			timer: { $set: this.timer.getStart() }
		});
	}
	getStopTimer() {
		if (!this.timer.isRunning())
			return this;
		return update(this, {
			timer: { $set: this.timer.getStop() }
		});
	}
	getChangeTimer(newVal) {
		return update(this, {
			timer: { $set: this.timer.getChange(newVal) }
		});
	}
	getChangeTurn() {
		if (this.getNumTeams() < 2)
			return this;
		return update(this, {
			turn: { $set: (this.turn + 1) % 2 }
		});
	}
	// The Turn button, three jobs in order:
	//   * at the board with the round finished there is nothing left to turn
	//     over, so it moves the game on to the next round;
	//   * a puzzle that has already been finished (answered, or a wall with its
	//     four groups in) hands over at the chooser instead, so the team coming
	//     on sees the list with the played ones greyed out — the answer itself
	//     has already settled whose turn the next puzzle is;
	//   * otherwise it simply hands the go to the other team.
	getTurn() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE)
			return (this.isNextEnabled() && this.isStageComplete()) ?
				this.getNext() : this.getChangeTurn();
		if (this.isPuzzleFinished()) {
			// A round with a chooser is left by walking back to the board.
			// The vowels round has no board to walk back to, so leaving it
			// is the next round — or, at the end of the game, nothing at
			// all. Walking back would land on the round that has just
			// finished and start it again.
			if (this.stage == GameState.STAGE_VOWELS) {
				const stages = this.getEnabledStages();
				const pos = stages.findIndex((s) => s.id == this.stage);
				if (pos == -1 || pos >= stages.length - 1)
					return this;
				return update(this, {
					turn: { $set: 0 }
				}).getEnterStage(stages[pos + 1].id);
			}
			return this.getBack();
		}
		return this.getChangeTurn();
	}
	getResetMicro(timeout) {
		return update(this, {
			timer: { $set: new TimerUI(timeout) },
			clueIndex: { $set: 0 },
			puzzleIndex: { $set: 0 },
			isRevealed: { $set: false },
			wall: {
				strikes: { $set: 0 },
				selected: { $set: [] },
				found: { $set: [] },
				wallPoints: { $set: 0 },
				wrongGuessPenalty: { $set: null },
				askedConnections: { $set: [] }
			}
		});
	}
	getResetMacro() {
		return update(this.getResetMicro(0), {
			teams: {
				[0]: { score: { $set: '0' } },
				[1]: { score: { $set: '0' } },
			},
			turn: { $set: 0 },
			stage: { $set: this.getDefaultStage() },
			substage: { $set: GameState.GetOpeningSubstage(
				this.getDefaultStage()) },
			chosen: { $set: [] }
		});
	}
	getNewGame(newVal) {
		// A new game may disagree about which rounds are played and how many
		// teams there are, so start it cleanly rather than carrying state over.
		return new GameState(newVal);
	}
	isConnectionsTypeStage() {
		return this.stage == GameState.STAGE_CONNECTIONS ||
			this.stage == GameState.STAGE_SEQUENCES;
	}
	isNextEnabled() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			return pos != -1 && pos < stages.length - 1;
		}
		if (this.stage == GameState.STAGE_VOWELS)
			// A round whose clock has run out is over: nothing moves it on.
			return !this.isStageTimeUp() &&
				((this.puzzleIndex < this.game.vowels.length - 1) ||
				(this.clueIndex < 3));
		if (this.stage == GameState.STAGE_SEQUENCES)
			return this.clueIndex < 2;
		return this.clueIndex < 3;
	}
	isPrevEnabled() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			return pos > 0;
		}
		if (this.stage == GameState.STAGE_WALL &&
				this.substage == GameState.STAGE_MAIN)
			return false;
		if (this.stage == GameState.STAGE_VOWELS)
			// Nor does anything move it back. (This asked about a substage
			// constant that does not exist, so the first category could be
			// walked back into; the round opens there.)
			return !this.isStageTimeUp() &&
				!(this.substage == GameState.SUBSTAGE_CATEGORY &&
					this.puzzleIndex == 0);
		return this.clueIndex != 0;
	}
	isBackEnabled() {
		// A round whose clock has run out is over, and a vowels round has
		// nowhere to walk back to: walking back would start it again, with
		// a fresh clock.
		if (this.isStageTimeUp())
			return false;
		return this.substage != GameState.SUBSTAGE_CHOOSE;
	}
	isRevealEnabled() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE ||
				this.substage == GameState.SUBSTAGE_CATEGORY)
			return false;
		// Hard walls have to be solved: Reveal is dead until the last group is in.
		if (this.stage == GameState.STAGE_WALL &&
				this.wall.found.length != 4 &&
				!this.getSkill().revealCompletes)
			return false;
		return true;
	}
	isCorrectWrongEnabled() {
		if (this.isRevealed)
			return false;
		if (this.isConnectionsTypeStage())
			return this.substage == GameState.SUBSTAGE_MAIN ||
				this.substage == GameState.SUBSTAGE_SECONDARY;
		if (this.stage == GameState.STAGE_WALL)
			return this.wall.found.length == 4;
		if (this.stage == GameState.STAGE_VOWELS) {
			if (this.getNumTeams() < 2 &&
					this.substage == GameState.SUBSTAGE_MAIN)
				return true;
			return this.substage == GameState.SUBSTAGE_BUZZED ||
				this.substage == GameState.SUBSTAGE_SECONDARY;
		}
		console.error(`unrecognized stage ${this.stage}`);
		return false;
	}
	isLeftRightEnabled() {
		// Only a head-to-head round needs "who buzzed first", so a solo game
		// has no team picker.
		return this.getNumTeams() > 1 &&
			this.stage == GameState.STAGE_VOWELS &&
			this.substage == GameState.SUBSTAGE_MAIN &&
			!this.isRevealed;
	}
	getEnterStage(stage) {
		if (stage == GameState.STAGE_VOWELS)
			return update(this, {
				stage: { $set: stage }
			}).getStartRound(0);
		return update(this.getResetMicro(0), {
			stage: { $set: stage },
			substage: { $set: GameState.SUBSTAGE_CHOOSE },
			chosen: { $set: [] }
		});
	}
	getStartRound(puzzleIndex) {
		const substage = (this.stage == GameState.STAGE_VOWELS) ?
			GameState.SUBSTAGE_CATEGORY : GameState.SUBSTAGE_MAIN;
		const chosen = this.chosen.slice(0);
		if (!this.chosen.includes(puzzleIndex))
			chosen.push(puzzleIndex);
		const timeout = this.getTimeout();
		const started = update(this.getResetMicro(timeout).getStartTimer(), {
			substage: { $set: substage },
			puzzleIndex: { $set: puzzleIndex },
			chosen: { $set: chosen }
		});
		return (this.stage == GameState.STAGE_WALL) ? started :
			started.getRecordPlayed();
	}
	static GetCompleteFound(prevFound) {
		const found = prevFound.slice(0);
		for (let i = 0; i < 4; i++) {
			if (!found.includes(i))
				found.push(i);
		}
		return found;
	}
	// The vowels round's own advance: the next clue, or the next category,
	// or the end of the round. The Next button uses it, and so does the end
	// of a question — an answered question should not need a press, because
	// the round's clock is running the whole time it is up.
	getVowelsNextClue() {
		if (this.stage != GameState.STAGE_VOWELS)
			return this;
		if (this.substage == GameState.SUBSTAGE_CATEGORY)
			// The clue goes up and the round's clock starts with it — one
			// clock for the whole round, across every category. A later Next
			// leaves a running clock exactly where it is.
			return update(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN }
			}).getStartTimer();
		if (this.clueIndex < 3)
			return update(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: false },
				clueIndex: { $set: this.clueIndex + 1 }
			});
		// The last clue of the category. On to the next category — and if
		// that was the last one the round is over: the last clue stays up
		// with its answer, and the round is recorded, because nothing else
		// would record it and the game would not know it had been played.
		if (this.puzzleIndex >= this.game.vowels.length - 1)
			return update(this.getRecordPlayed(), {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: true }
			});
		// The category being left is the one that has been played: record it
		// before moving the index on. Recording after the move counted the
		// next category and never the first, so the round could never be
		// complete and the game never knew it had been played.
		return update(this.getRecordPlayed(), {
			substage: { $set: GameState.SUBSTAGE_CATEGORY },
			isRevealed: { $set: false },
			puzzleIndex: { $set: this.puzzleIndex + 1 },
			clueIndex: { $set: 0 },
		});
	}
	getNext() {
		if (!this.isNextEnabled())
			return this;
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			if (pos == -1 || pos >= stages.length - 1)
				return this;
			// A new round starts with the first team: the last round's go
			// does not carry over into it, so nobody is left waiting on a
			// round they did not start.
			return update(this, {
				turn: { $set: 0 }
			}).getEnterStage(stages[pos + 1].id);
		}
		if (this.stage == GameState.STAGE_VOWELS)
			return this.getVowelsNextClue();
		if (this.stage == GameState.STAGE_WALL &&
				this.wall.found.length != 4)
			return this.getReveal();
		return update(this, {
			isRevealed: { $set: false },
			clueIndex: { $set: this.clueIndex + 1 }
		});
	}
	getPrev() {
		if (!this.isPrevEnabled())
			return this;
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			if (pos <= 0)
				return this;
			return this.getEnterStage(stages[pos - 1].id);
		}
		if (this.stage == GameState.STAGE_VOWELS) {
			if (this.substage == GameState.SUBSTAGE_CATEGORY) {
				if (this.puzzleIndex == 0)
					return this.getEnterStage(this.getPrevStageId());
				return update(this, {
					substage: { $set: GameState.SUBSTAGE_MAIN },
					puzzleIndex: { $set: this.puzzleIndex - 1 },
					clueIndex: { $set: 3 }
				});
			}
			if (this.clueIndex == 0)
				return update(this, {
					substage: { $set: GameState.SUBSTAGE_CATEGORY },
					isRevealed: { $set: false }
				});
			return update(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: false },
				clueIndex: { $set: this.clueIndex - 1 }
			});
		}
		return update(this, {
			isRevealed: { $set: false },
			clueIndex: { $set: this.clueIndex - 1 }
		});
	}
	getPrevStageId() {
		const stages = this.getEnabledStages();
		const pos = stages.findIndex((s) => s.id == this.stage);
		return (pos > 0) ? stages[pos - 1].id : this.stage;
	}
	getBack() {
		if (!this.isBackEnabled())
			return this;
		if (this.stage == GameState.STAGE_VOWELS)
			return this.getEnterStage(this.getPrevStageId());
		// The other rounds have already moved the turn by the time anyone
		// walks back, so they must not move it again here. The wall is the
		// opposite: it has not moved the turn at all — the connections behind
		// its groups are still that team's to name — so leaving it is what
		// hands it on, exactly once.
		const leave = (this.stage == GameState.STAGE_WALL) ?
			this.getChangeTurn() : this;
		return update(leave.getResetMicro(0), {
			substage: { $set: GameState.SUBSTAGE_CHOOSE }
		});
	}
	getReveal() {
		if (!this.isRevealEnabled())
			return this;
		if (this.stage == GameState.STAGE_WALL &&
				this.wall.found.length != 4)
			// Revealing the groups does not hand the wall over either: they
			// still name the connections behind them, and leaving passes it on.
			return update(this.getStopTimer().getRecordPlayed(), {
				wall: {
					found: {
						$set: GameState.GetCompleteFound(this.wall.found)
					},
					selected: { $set: [] }
				}
			});
		return update(this, {
			isRevealed: { $set: !this.isRevealed }
		});
	}
	getCorrect() {
		if (!this.isCorrectWrongEnabled())
			return this;
		if (this.isConnectionsTypeStage()) {
			// The turn moves once per question, when the question ends: the team
			// that did not choose this one chooses the next. If the first team
			// missed, that move already happened, so a passed puzzle answered by
			// the other team must not move it a second time.
			// A right answer ends the question, so the game goes straight back
			// to the board: the team that did not choose this one is on the
			// controls already and chooses the next, without pressing Turn.
			// What the reveal would have shown goes in the verdict instead.
			const flip = (this.substage == GameState.SUBSTAGE_MAIN);
			return update(
				(flip ? this.getChangeTurn() : this)
				.getStopTimer()
				.getIncScore(this.turn,
					Mechanics.IndexToPoints(this.clueIndex),
					this.getCurrentSolutionText()), {
				clueIndex: { $set: 3 },
				isRevealed: { $set: true },
				substage: { $set: GameState.SUBSTAGE_CHOOSE }
			});
		}
		if (this.stage == GameState.STAGE_WALL) {
			return update(this.getIncScore(this.turn,
					(this.wall.wallPoints == 7) ? 3 : 1, 'group found'), {
				isRevealed: { $set: true },
				wall: {
					wallPoints: { $set: this.wall.wallPoints + 1 }
				}
			});
		}
		if (this.stage == GameState.STAGE_VOWELS)
			// Answered, so the question is over and the next clue goes up in
			// the same move — there is no Next to press, and the clock is
			// running the whole time. What a reveal would have shown goes in
			// the verdict instead.
			return this.getIncScore(this.turn, 1,
				this.getCurrentSolutionText()).getVowelsNextClue();
		console.error(`unrecognized stage ${this.stage}`);
		return this;
	}
	getWrong() {
		if (!this.isCorrectWrongEnabled())
			return this;
		if (this.isConnectionsTypeStage()) {
			if (this.substage == GameState.SUBSTAGE_MAIN) {
				if (this.getNumTeams() > 1)
					return update(this.getChangeTurn().getStopTimer(), {
						substage: { $set: GameState.SUBSTAGE_SECONDARY },
						clueIndex: { $set: 3 }
					});
				return update(this.getStopTimer(), {
					clueIndex: { $set: 3 },
					isRevealed: { $set: true }
				});
			}
			if (this.substage == GameState.SUBSTAGE_SECONDARY)
				// Both teams missed. The question is over, and the turn already
				// went to the other team when the first one missed.
				return update(this.getStopTimer(), {
					clueIndex: { $set: 3 },
					isRevealed: { $set: true }
				});
			console.error(`unrecognized substage ${this.substage}`);
		}
		if (this.stage == GameState.STAGE_WALL)
			return update(this, {
				isRevealed: { $set: true }
			});
		if (this.stage == GameState.STAGE_VOWELS) {
			// A wrong buzz is the one thing that does not end the question:
			// it hands the rest of it to the other team.
			if (this.substage == GameState.SUBSTAGE_BUZZED)
				return update(
					this.getIncScore(this.turn, -1,
						'buzzed and wrong').getChangeTurn(), {
					substage: { $set: GameState.SUBSTAGE_SECONDARY }
				});
			if ((this.substage == GameState.SUBSTAGE_MAIN &&
					this.getNumTeams() < 2) ||
					this.substage == GameState.SUBSTAGE_SECONDARY)
				// Nobody got it, so the question is over: on to the next clue.
				return this.getVowelsNextClue();
			console.error(`unrecognized substage ${this.substage}`);
		}
		console.error(`unrecognized stage ${this.stage}`);
	}
	getBuzz(teamId) {
		if (!this.isLeftRightEnabled())
			return this;
		if (teamId !== 0 && teamId !== 1)
			return this;
		return update(this, {
			turn: { $set: teamId },
			substage: { $set: GameState.SUBSTAGE_BUZZED }
		});
	}
	getChoose(index) {
		// The chooser greys out the puzzles already played; this makes the
		// greyed tile inert as well, so a round cannot be reopened by accident.
		// A puzzle that is not there is inert too: a device asking for one is
		// either out of step or trying it on, and either way the game must not
		// walk into a position it cannot render.
		if (this.chosen.includes(index))
			return this;
		if (!Number.isInteger(index) || index < 0 ||
				index >= this.getPuzzleCount())
			return this;
		return this.getStartRound(index);
	}

	// How many puzzles the round being played actually has. The wall round's
	// puzzles are stored under `walls`, so the field name is not just the name
	// of the round — reading `game.wall` finds nothing and refuses every wall.
	getPuzzleCount() {
		const field = {};
		field[GameState.STAGE_CONNECTIONS] = 'connections';
		field[GameState.STAGE_SEQUENCES] = 'sequences';
		field[GameState.STAGE_WALL] = 'walls';
		field[GameState.STAGE_VOWELS] = 'vowels';
		return (this.game[field[this.stage]] || []).length;
	}
	getWallClick(index) {
		// A wall is sixteen tiles. Anything else would be truncated into one of
		// the four groups, so four clicks of the same wrong number would read as
		// a group found.
		if (!Number.isInteger(index) || index < 0 || index > 15)
			return this;
		if (this.wall.found.includes(Math.trunc(index / 4)))
			return this;
		if (this.wall.wrongGuessPenalty != null)
			return this;
		const skill = this.getSkill();
		if (this.wall.strikes >= skill.lives)
			return this;
		// If timeout is zero, then there is no time limit.
		// Allow players to make selections indefinitely.
		if (this.getTimeout() != 0 && this.timer.isExpired())
			return this;
		const selected = this.wall.selected.slice(0);
		const arrPos = selected.indexOf(index);
		if (arrPos == -1)
			selected.push(index);
		else
			selected.splice(arrPos, 1);
		if (selected.length != 4)
			return update(this, {
				wall: { selected: { $set: selected } }
			});
		const group = Math.trunc(selected[0] / 4);
		const correct = selected.every((val) => (
			Math.trunc(val / 4) == group));
		if (correct) {
			let found = this.wall.found.slice(0);
			found.push(group);
			if (found.length == 3)
				found = GameState.GetCompleteFound(found);
			const inc = found.length - this.wall.found.length;
			const done = found.length == 4;
			const scored = update(
				(done ? this.getStopTimer().getRecordPlayed() : this)
				.getIncScore(this.turn, inc, 'group found'), {
				wall: {
					selected: { $set: [] },
					found: { $set: found },
					wallPoints: { $set: this.wall.wallPoints + inc }
				}
			});
			// Getting the last group in does NOT hand the wall over: the
			// connections behind the groups are still to be named, and naming
			// them is part of playing the wall. The wall is one team's from the
			// first tile to the last bonus, and leaving it is what passes it on
			// (getBack). The points are scored on the team that played it.
			return scored;
		}
		const strikes = (this.wall.found.length >= skill.livesFrom) ?
			(this.wall.strikes + 1) : this.wall.strikes;
		return update(
			(strikes >= skill.lives) ? this.getStopTimer() : this, {
			wall: {
				strikes: { $set: strikes },
				selected: { $set: selected },
				wrongGuessPenalty: { $set: new Date().getTime() }
			}
		});
	}
	getUpdateCurrTime() {
		return update(this, {
			timer: { $set: this.timer.getUpdateCurrTime() }
		});
	}
	getUpdateTimer() {
		if (!(this.timer.isRunning() && this.timer.isExpired()))
			return this;
		const stopped = update(this.getStopTimer(), {
			wall: {
				selected: { $set: [] }
			}
		});
		// The vowels round is over when its clock is. It has no chooser and
		// no Next to press, so the clock is the only thing that can end it —
		// and ending it is what ends the game, where the scores are read.
		// The relay runs this chain before every move, so a move arriving
		// after the clock is refused there too.
		if (stopped.isVowelsTimeUp())
			return stopped.getVowelsRoundOver();
		return stopped;
	}
	getUpdateWrongGuessPenalty() {
		if (this.wall.wrongGuessPenalty == null)
			return this;
		const timeDiff = new Date().getTime() -
			this.wall.wrongGuessPenalty;
		if (timeDiff < WALL_WRONG_GUESS_TIMEOUT)
			return this;
		return update(this, {
			wall: {
				selected: { $set: [] },
				wrongGuessPenalty: { $set: null }
			}
		});
	}
};
GameState.STAGE_CONNECTIONS = 0;
GameState.STAGE_SEQUENCES = 1;
GameState.STAGE_WALL = 2;
GameState.STAGE_VOWELS = 3;
GameState.SUBSTAGE_MAIN = 0;
GameState.SUBSTAGE_SECONDARY = 1;
GameState.SUBSTAGE_BUZZED = 2;
GameState.SUBSTAGE_CATEGORY = 3;
GameState.SUBSTAGE_CHOOSE = 4;
GameState.STAGE_ORDER = STAGE_ORDER;

// Grading a typed answer. Case, accents, punctuation and spacing are ignored,
// as is a leading "the"/"a"/"an"; an answer that contains the whole answer (or
// is contained by it) counts when the two are close in length; and a typo or
// two is forgiven on longer answers. The host's tick and cross still override
// all of this.
GameState.NormaliseAnswer = (value) => String(value == null ? '' : value)
	.toLowerCase()
	.normalize('NFD')
	.replace(/[\u0300-\u036f]/g, '')
	.replace(/&/g, ' and ')
	// An apostrophe joins letters, it does not split them: "it's" must not
	// arrive as the stray word "s".
	.replace(/['\u2019\u02bc]/g, '')
	.replace(/[^a-z0-9]+/g, ' ')
	.trim()
	.replace(/\s+/g, ' ');
GameState.EditDistance = (a, b) => {
	let prev = [];
	for (let j = 0; j <= b.length; j++)
		prev.push(j);
	for (let i = 1; i <= a.length; i++) {
		const curr = [i];
		for (let j = 1; j <= b.length; j++) {
			curr.push(Math.min(
				prev[j] + 1,
				curr[j - 1] + 1,
				prev[j - 1] + ((a[i - 1] == b[j - 1]) ? 0 : 1)));
		}
		prev = curr;
	}
	return prev[b.length];
};
// The words that carry no answer: articles, prepositions, pronouns and the
// little verbs people pad an answer with. They are dropped before comparing, so
// "the houses of hogwarts" and "hogwarts houses" are the same answer.
const ANSWER_FILLER = ['a', 'an', 'the', 'of', 'and', 'or', 'in', 'on', 'at',
	'to', 'for', 'from', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been',
	'being', 'it', 'its', 'that', 'this', 'these', 'those', 'as', 'into', 'than',
	'then', 'so', 'they', 'their', 'them', 'he', 'she', 'his', 'her', 'you',
	'your', 'we', 'our', 'i', 'me', 'my', 'not', 'all', 'any', 'each', 'every',
	'some', 'there', 'here', 'who', 'which', 'what', 'when', 'where', 'why',
	'how', 'called', 'known', 'kind', 'kinds', 'sort', 'sorts'];

GameState.AnswerTokens = (value) => GameState.NormaliseAnswer(value)
	.split(' ')
	.filter((word) => word.length > 0 &&
		ANSWER_FILLER.indexOf(word) == -1);
// A word with its own negation taken off: "unnumbered" -> "numbered",
// "irrational" -> "rational". The prefix alone is not a negation, so what is
// left has to stand as a word of its own.
GameState.StripNegation = (word) => {
	for (const prefix of ['un', 'non', 'in', 'im', 'ir', 'il', 'dis', 'anti']) {
		if (word.startsWith(prefix) && word.length - prefix.length >= 3)
			return word.slice(prefix.length);
	}
	return word;
};
// How alike two words are: the same word, the same word with a plural, or one
// typo apart. Below WORD_MATCH they are simply different words.
GameState.WordSimilarity = (a, b) => {
	if (a === b)
		return 1;
	const stem = (word) => word.replace(/(ies|es|s)$/, '');
	if (stem(a) === stem(b))
		return 0.95;
	// A word and its own negation are a letter or two apart and mean the
	// opposite — "numbered" against "unnumbered" — and a wall's accepts list,
	// where the wordings a player might reach for are written out by hand, is
	// exactly where such a pair turns up. Never alike, however close.
	if (GameState.StripNegation(a) === b || GameState.StripNegation(b) === a)
		return 0;
	const distance = GameState.EditDistance(a, b);
	return Math.max(0, 1 - distance / Math.max(a.length, b.length));
};
GameState.WORD_MATCH = 0.8;
// Grading a typed answer, in free English. Capitals, accents, punctuation and
// spacing are ignored; word order is ignored; a plural or a single typo in a
// word is forgiven; and an answer that covers the whole connection with a word
// or two of its own on top still counts. What it will not do is take a word
// that means something else — "outward" and "inward" are two characters apart
// and one of them is wrong — so a puzzle that needs a different wording can
// list it in "accepts".
GameState.IsAnswerAcceptable = (given, solutions) => {
	const list = Array.isArray(solutions) ? solutions : [solutions];
	const saidNormal = GameState.NormaliseAnswer(given);
	if (saidNormal == '')
		return false;
	const said = GameState.AnswerTokens(given);
	for (const raw of list) {
		const wantNormal = GameState.NormaliseAnswer(raw);
		if (wantNormal == '')
			continue;
		if (saidNormal == wantNormal)
			return true;
		const want = GameState.AnswerTokens(raw);
		if (want.length == 0 || said.length == 0)
			continue;
		const alike = (a, b) =>
			GameState.WordSimilarity(a, b) >= GameState.WORD_MATCH;
		const recall = want.filter((word) => said.some((w) => alike(word, w)))
			.length / want.length;
		const precision = said.filter((word) => want.some((w) => alike(word, w)))
			.length / said.length;
		// Everything they said belongs to the answer, and they had a good part
		// of it. The definition is often wordier than the answer needs to be —
		// "British prime ministers, by first name" for "prime ministers".
		if (precision >= 0.8 && recall >= 0.4)
			return true;
		// They had all of it, with a word or two of their own on top.
		if (recall >= 1 && precision >= 0.6)
			return true;
		const f1 = (precision + recall) ?
			2 * precision * recall / (precision + recall) : 0;
		if (f1 >= 0.85)
			return true;
	}
	return false;
};

GameState.SKILL_LEVELS = SKILL_LEVELS;
GameState.SKILL_ORDER = ['easy', 'standard', 'hard'];
GameState.DEFAULT_SKILL = DEFAULT_SKILL;

export default GameState;
