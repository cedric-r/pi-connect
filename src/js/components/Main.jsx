import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';
import update from 'immutability-helper';
import TeamCard from './TeamCard.jsx';
import ConnectionsPanel from './Connections.jsx';
import ChoosePanel from './Choose.jsx';
import WallPanel from './Wall.jsx';
import VowelsPanel from './Vowels.jsx';
import GamepadsConfig from './GamepadsConfig.jsx';
import GameData from '../game/GameData.js';
import Mechanics from '../game/Mechanics.js';
import GameState from '../game/GameState.js';
import parseGame from '../game/ParseGame.js';
import { applyAction as applyGameAction } from '../game/Actions.js';
import TimerUI from '../game/TimerUI.js';
import SAMPLE_GAME from '../game/SampleGame.js';
import Util from '../Util.js';

const BUZZ_TEST_TIMEOUT = 0.2 * 1000;
const STAGE_LABELS = {
	connections: 'Connections',
	sequences: 'Sequences',
	wall: 'Wall',
	vowels: 'Vowels',
};

// Accept singular or plural round names wherever a stage is named.
function normaliseStage(name) {
	switch (String(name).trim().toLowerCase()) {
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

// Shallow-copy a raw game file with the launcher's stage/team/skill choices
// folded into its meta, so the rest of the app can stay unaware of how it was
// started.
function applyLauncherSettings(raw, stages, teams, skill, gm) {
	const meta = Object.assign({}, raw.meta);
	if (gm === true || gm === false) {
		meta.gm = gm;
	}
	if (Array.isArray(stages)) {
		meta.stages = stages.slice(0);
	}
	if (teams === 1 || teams === 2) {
		meta.teams = teams;
	}
	// Picking a level explicitly means it wins over a pinned wallsTimeLimit:
	// otherwise the file's own clock would quietly defeat the choice.
	if (GameState.SKILL_ORDER.includes(skill)) {
		meta.skill = skill;
		delete meta.wallsTimeLimit;
	}
	return Object.assign({}, raw, { meta });
}

// Which question is on screen, so a typed answer and its verdict can be dropped
// when the question changes — and kept when the change was the check itself.
function questionIdentity(game) {
	return `${game.stage}:${game.puzzleIndex}:${game.clueIndex}` +
		`:${game.substage}:${game.getPendingWallGroup()}`;
}

class GameUI extends Component {
	constructor(props) {
		super(props);

		this.state = {
			game: new GameState(parseGame(SAMPLE_GAME)),
			showConfig: true,
			coinToss: null,
			gamepads: [],
			// launcher
			games: [],
			pending: null,          // { name, raw } chosen but not started
			pendingError: null,
			stageChoices: null,     // array of stage names currently ticked
			availableStages: null,  // all stages the pending game contains
			teamChoice: 2,
			skillChoice: null,      // null = whatever the game file asks for
			gmChoice: null,         // null = whatever the game file asks for
			urlInput: '',
			// the answer box (connections, sequences and vowels)
			answerText: '',
			answerVerdict: null,
			showScores: false,
			// the game being played, so a finished one can hand over
			currentGameFile: null,
			currentGameName: null,
			notice: null,
			// every game played in this sitting, added up (kept on the device)
			totals: [0, 0],
			// a live table, when this device is part of one
			live: null,
			liveCode: '',
			liveJoinCode: '',
			liveRole: 'team0',
			liveError: null,
		};

		this.timerInput = React.createRef();

		this.teamNameChangeCallbacks = [];
		this.teamScoreChangeCallbacks = [];
		this.teamScoreIncCallbacks = [];
		for (let i = 0; i < 2; i++) {
			this.teamNameChangeCallbacks.push((newVal) => {
				this.handleTeamNameChange(i, newVal);
			});
			this.teamScoreChangeCallbacks.push((newVal) => {
				this.handleTeamScoreChange(i, newVal);
			});
			this.teamScoreIncCallbacks.push((newVal) => {
				this.handleTeamScoreInc(i, newVal);
			});
		}

		this.gamepadsPrev = [];
		this.isAdvancing = false;
		this.liveSource = null;

		this.handleCoinToss = this.handleCoinToss.bind(this);
		this.onFrame = this.onFrame.bind(this);
		this.handleWallClick = this.handleWallClick.bind(this);
		this.handleChooseClick = this.handleChooseClick.bind(this);
		this.handleTimerChange = this.handleTimerChange.bind(this);
		this.handleTimerStart = this.handleTimerStart.bind(this);
		this.handleTimerStop = this.handleTimerStop.bind(this);
		this.handleTimerReset = this.handleTimerReset.bind(this);
		this.handlePrev = this.handlePrev.bind(this);
		this.handleNext = this.handleNext.bind(this);
		this.handleBack = this.handleBack.bind(this);
		this.handleCorrect = this.handleCorrect.bind(this);
		this.handleWrong = this.handleWrong.bind(this);
		this.handleLeft = this.handleLeft.bind(this);
		this.handleRight = this.handleRight.bind(this);
		this.handleBuzz = this.handleBuzz.bind(this);
		this.handleTurn = this.handleTurn.bind(this);
		this.handleReveal = this.handleReveal.bind(this);
		this.handleExitConfig = this.handleExitConfig.bind(this);
		this.handleEnterConfig = this.handleEnterConfig.bind(this);
		this.handleGamepadClick = this.handleGamepadClick.bind(this);
		this.handleGamepadConnected = this.handleGamepadConnected.bind(this);
		this.handleGamepadDisconnected = this.handleGamepadDisconnected.bind(this);
		this.handleStartGame = this.handleStartGame.bind(this);
		this.handlePickGame = this.handlePickGame.bind(this);
		this.handleStageToggle = this.handleStageToggle.bind(this);
		this.handleTeamChoice = this.handleTeamChoice.bind(this);
		this.handleSkillChoice = this.handleSkillChoice.bind(this);
		this.handleGmChoice = this.handleGmChoice.bind(this);
		this.handleAnswerChange = this.handleAnswerChange.bind(this);
		this.handleAnswerKeyDown = this.handleAnswerKeyDown.bind(this);
		this.handleAnswerCheck = this.handleAnswerCheck.bind(this);
		this.handleAnswerSkip = this.handleAnswerSkip.bind(this);
		this.advanceToNextGame = this.advanceToNextGame.bind(this);
		this.handleNewSitting = this.handleNewSitting.bind(this);
		this.handleLiveCode = this.handleLiveCode.bind(this);
		this.handleLiveJoinCode = this.handleLiveJoinCode.bind(this);
		this.handleLiveRole = this.handleLiveRole.bind(this);
		this.startLiveTable = this.startLiveTable.bind(this);
		this.joinLiveTable = this.joinLiveTable.bind(this);
		this.leaveLiveTable = this.leaveLiveTable.bind(this);
		this.handleEnterScores = this.handleEnterScores.bind(this);
		this.handleExitScores = this.handleExitScores.bind(this);
		this.handleUrlChange = this.handleUrlChange.bind(this);
		this.handleUrlLoad = this.handleUrlLoad.bind(this);
		this.handleFileLoad = this.handleFileLoad.bind(this);

		this.onFrameId = null;
		// whether the game in front of them has been added to the sitting's
		// totals yet: a game is counted once, however often it is redrawn
		this.countedGame = false;
	}
	componentDidMount() {
		this.onFrameId = window.requestAnimationFrame(this.onFrame);
		window.addEventListener('gamepadconnected', this.handleGamepadConnected);
		window.addEventListener('gamepaddisconnected', this.handleGamepadDisconnected);
		this.loadGameIndex();
		this.applyDeepLink();
		this.setState({ totals: GameUI.ReadTotals() });
	}
	componentWillUnmount() {
		window.cancelAnimationFrame(this.onFrameId);
		window.removeEventListener('gamepadconnected', this.handleGamepadConnected);
		window.removeEventListener('gamepaddisconnected', this.handleGamepadDisconnected);
	}

	componentDidUpdate(prevProps, prevState) {
		const before = prevState.game;
		const after = this.state.game;
		if (!before || !after)
			return;
		// A finished game goes into the sitting's totals, once — and before
		// the check below, because a clock running out is not a move: it
		// changes nothing this looks at, and a game that ends that way would
		// never be counted.
		this.countGame(after);
		const movedOn = before.stage != after.stage ||
			before.puzzleIndex != after.puzzleIndex ||
			before.clueIndex != after.clueIndex ||
			before.substage != after.substage;
		if (!movedOn)
			return;
		// A game that ends at its chooser hands over to the next one, so the
		// last answer stays on screen long enough to be read. A game that ends
		// on the vowels board does not: that round is the last round, so the
		// totals are the end of it (see renderFinalScores).
		if (after.substage == GameState.SUBSTAGE_CHOOSE &&
				after.isGameComplete() && !this.isAdvancing) {
			this.advanceToNextGame();
			return;
		}
		const notice = this.state.notice;
		if (notice && notice.for != questionIdentity(after)) {
			this.setState({ notice: null });
			return;
		}
		const verdict = this.state.answerVerdict;
		if (verdict && verdict.for == questionIdentity(after))
			return;
		if (this.state.answerText !== '' || verdict !== null)
			this.setState({ answerText: '', answerVerdict: null });
	}

	// ---------------------------------------------------------------- launcher

	// Games shipped with the app live in games/index.json; games added later (by an
	// agent running tools/publish-game.sh) live in games/published/index.json. Both
	// are merged so a published game shows up without rebuilding the site.
	loadGameIndex() {
		const sources = ['games/index.json', 'games/published/index.json'];
		Promise.all(sources.map((url) => fetch(url, { cache: 'no-store' })
			.then((resp) => (resp.ok ? resp.json() : []))
			.catch(() => [])))
			.then((lists) => {
				const list = [].concat(...lists)
					.filter((g) => g && g.file);
				if (list.length === 0) {
					this.setState((state) => (
						state.pending ? null : this.pendingFromRaw(SAMPLE_GAME, 'Sample game')
					));
					return;
				}
				this.setState({ games: list });
				if (!(this.deepLink && this.deepLink.game))
					this.loadGameRaw(list[0].file, list[0].name);
			});
	}

	applyDeepLink() {
		const params = new URLSearchParams(window.location.search);
		const stagesParam = params.get('stages');
		const teamsParam = params.get('teams');
		const solo = params.get('solo');
		const skillParam = (params.get('skill') || '').trim().toLowerCase();
		const gmParam = (params.get('gm') || '').trim().toLowerCase();
		this.deepLink = {
			stages: stagesParam ? stagesParam.split(',').map((s) => s.trim()) : null,
			teams: (teamsParam === '1' || solo === '1' || solo === 'true') ? 1
				: (teamsParam === '2') ? 2 : null,
			skill: GameState.SKILL_ORDER.includes(skillParam) ? skillParam : null,
			gm: (gmParam === '0' || gmParam === 'auto' || gmParam === 'false') ? false
				: (gmParam === '1' || gmParam === 'true') ? true : null,
			game: params.get('game'),
		};
		if (this.deepLink.game)
			this.loadGameRaw(this.deepLink.game, this.deepLink.game);
	}

	// Build the launcher state for a loaded raw game file.
	pendingFromRaw(raw, name, file) {
		const probe = new GameState(parseGame(raw));
		const available = probe.getEnabledStages().map((s) => s.name);
		let stages = available;
		let teams = probe.getNumTeams();
		let skill = null;
		let gm = null;
		if (this.deepLink) {
			if (Array.isArray(this.deepLink.stages)) {
				const wanted = this.deepLink.stages
					.map(normaliseStage)
					.filter((s) => s != null && available.includes(s));
				if (wanted.length > 0)
					stages = wanted;
			}
			if (this.deepLink.teams)
				teams = this.deepLink.teams;
			if (this.deepLink.skill)
				skill = this.deepLink.skill;
			if (this.deepLink.gm != null)
				gm = this.deepLink.gm;
		}
		return {
			pending: { name, raw, file: file || null },
			pendingError: null,
			availableStages: available,
			stageChoices: stages,
			teamChoice: teams,
			skillChoice: skill,
			gmChoice: gm,
		};
	}

	loadGameRaw(file, name) {
		fetch(file, { cache: 'no-store' })
			.then((resp) => (resp.ok ? resp.json() : Promise.reject(
				new Error(`HTTP ${resp.status}`))))
			.then((raw) => this.setState(
				this.pendingFromRaw(raw, name || file, file)))
			.catch((err) => this.setState({
				pendingError: `Could not load ${file} (${err.message}).`,
			}));
	}

	handlePickGame(e) {
		e.preventDefault();
		e.target.blur();
		const file = e.currentTarget.getAttribute('data-file');
		const name = e.currentTarget.getAttribute('data-name');
		if (file)
			this.loadGameRaw(file, name);
	}

	handleStageToggle(e) {
		const stage = e.target.getAttribute('data-stage');
		const checked = e.target.checked;
		this.setState((state) => {
			let choices = state.stageChoices.slice(0);
			if (checked) {
				if (!choices.includes(stage))
					choices.push(stage);
			} else {
				choices = choices.filter((s) => s !== stage);
			}
			return { stageChoices: choices };
		});
	}

	handleTeamChoice(e) {
		this.setState({ teamChoice: parseInt(e.target.value) });
	}

	handleSkillChoice(e) {
		const value = e.target.value;
		this.setState({ skillChoice: value === '' ? null : value });
	}

	handleGmChoice(e) {
		const value = e.target.value;
		this.setState({ gmChoice: value === '' ? null : value === '1' });
	}

	// --------------------------------------------------------- the answer box

	handleAnswerChange(e) {
		this.setState({ answerText: e.target.value, answerVerdict: null });
	}

	handleAnswerKeyDown(e) {
		if (e.key == 'Enter') {
			e.preventDefault();
			this.handleAnswerCheck(e);
		}
	}

	// Pass on this wall connection without answering it.
	handleAnswerSkip(e) {
		if (e && e.preventDefault)
			e.preventDefault();
		const game = this.state.game;
		if (game.stage != GameState.STAGE_WALL)
			return;
		this.setState({ answerText: '', answerVerdict: null });
		this.play('skipConnection');
	}

	// Grade what was typed and do what the host's tick or cross would have done:
	// award the points if the answer is acceptable, otherwise pass the puzzle to
	// the other team (head to head) or reveal it (one team).
	handleAnswerCheck(e) {
		if (e && e.preventDefault)
			e.preventDefault();
		const game = this.state.game;
		if (!game.isAnswerBoxEnabled())
			return;
		const given = this.state.answerText;
		// On the wall the box is asking for the connection behind a group that
		// has just been resolved, and the reward is a bonus rather than the
		// points for the tiles.
		// The text goes to the judge; it decides, and at a table the relay
		// decides for everyone, so no device can mark its own answer right.
		if (game.stage == GameState.STAGE_WALL) {
			this.play('connection', [given]);
			return;
		}
		this.play('answer', [given]);
	}

	handleUrlChange(e) {
		this.setState({ urlInput: e.target.value });
	}

	handleUrlLoad(e) {
		e.preventDefault();
		const url = this.state.urlInput.trim();
		if (url)
			this.loadGameRaw(url, url);
	}

	handleFileLoad(e) {
		const file = e.target.files && e.target.files[0];
		if (!file)
			return;
		const reader = new FileReader();
		reader.onload = (ev) => {
			try {
				const raw = JSON.parse(ev.target.result);
				this.setState(this.pendingFromRaw(raw, file.name));
			} catch (err) {
				this.setState({ pendingError: `That file is not valid JSON: ${err.message}` });
			}
		};
		reader.readAsText(file);
	}

	handleStartGame(e) {
		e.target.blur();
		const state = this.state;
		const raw = state.pending ? state.pending.raw : SAMPLE_GAME;
		const available = state.availableStages || ['connections', 'sequences', 'wall', 'vowels'];
		// Only pin meta.stages when the host has narrowed the rounds; leaving it
		// off keeps the file's own meta intact.
		const stages = (state.stageChoices &&
			state.stageChoices.length > 0 &&
			state.stageChoices.length < available.length)
			? state.stageChoices : null;
		const withMeta = applyLauncherSettings(raw, stages, state.teamChoice,
			state.skillChoice, state.gmChoice);
		// The points of every game played so far travel into this one, so the
		// scores read as the sitting and not just as this game.
		withMeta.meta.carried = GameUI.ReadTotals();
		this.countedGame = false;
		this.setState({
			game: new GameState(parseGame(withMeta)),
			showConfig: false,
			currentGameFile: (state.pending && state.pending.file) || null,
			currentGameName: state.pending ? state.pending.name : null,
			notice: null,
		});
	}

	// ------------------------------------------------------------- game events

	handleGamepadConnected(e) {
		const gamepad = e.gamepad;
		this.gamepadsPrev[gamepad.index] =
			Main.GetGamepadSummary(gamepad);
		this.setState((state) => {
			if (state.game.getNumTeams() < 2)
				return state;
			if (state.gamepads.some(g => g.index == gamepad.index))
				return state;
			const teamId = state.gamepads.some(
				g => g.teamId == 0) ? 1 : 0;
			return update(state, {
				gamepads: { $push: [new Gamepad(
					gamepad.index, teamId
				)] }
			});
		});
	}
	handleGamepadDisconnected(e) {
		const gamepad = e.gamepad;
		delete this.gamepadsPrev[gamepad.index];
		this.setState((state) => {
			const arrPos = state.gamepads.findIndex(
				g => g.index == gamepad.index);
			if (arrPos == -1)
				return state;
			return update(state, {
				gamepads: { $splice: [[arrPos, 1]] }
			});
		});
	}
	static GetGamepadSummary(g) {
		return {
			buttons: g.buttons.map(b => b.pressed),
			axes: g.axes.slice(0)
		};
	}
	onFrame() {
		this.setState((state) => {
			const gamepadsPoll = navigator.getGamepads() ||
				navigator.webkitGetGamepads() || [];
			const gamepads = state.gamepads.slice(0);
			const buzzed = [false, false];
			for (const g of gamepads) {
				if (!gamepadsPoll[g.index].connected)
					continue;
				if (!(g.index in this.gamepadsPrev))
					continue;
				const gamepad =
					Main.GetGamepadSummary(gamepadsPoll[g.index]);
				const gamepadPrev = this.gamepadsPrev[g.index];
				this.gamepadsPrev[g.index] = gamepad;
				const someButton = gamepad.buttons.some((b, j) => {
					return b != gamepadPrev.buttons[j];
				});
				const someAxis = gamepad.axes.some((a, j) => {
					return Math.abs(a - gamepadPrev.axes[j]) > 0.05;
				});
				if (someButton || someAxis) {
					g.buzzed = new Date().getTime();
					buzzed[g.teamId] = true;
				}
			}
			const buzzTeam =
				(buzzed[0] && buzzed[1]) ?
					Math.floor(Math.random() * 2)
				: buzzed[0] ? 0
				: buzzed[1] ? 1
				: null;
			const afterBuzz = (buzzTeam != null) ?
				state.game.getBuzz(buzzTeam) : state.game;
			return update(state, {
				game: { $set:
					afterBuzz.getUpdateCurrTime()
					.getUpdateTimer().getUpdateWrongGuessPenalty()
				},
				gamepads: { $set: gamepads }
			})
		});
		window.requestAnimationFrame(this.onFrame);
	}
	tossCoin() {
		this.setState((state) => update(state, {
			coinToss: { $set: Math.floor(Math.random() * 2) == 0 }
		}));
	}
	handleCoinToss(e) {
		e.preventDefault();
		e.target.blur();
		this.tossCoin();
	}
	handleTeamNameChange(teamId, newVal) {
		this.setState((state) => update(state, { game: { $set:
			state.game.getChangeTeamName(teamId, newVal)
		}}));
	}
	handleTeamScoreChange(teamId, newVal) {
		this.setState((state) => update(state, { game: { $set:
			state.game.getChangeScore(teamId, newVal)
		}}));
	}
	handleTeamScoreInc(teamId, inc) {
		this.setState((state) => update(state, { game: { $set:
			state.game.getIncScore(teamId, inc)
		}}));
	}
	handleWallClick(index) {
		this.play('wallClick', [index]);
	}
	handleChooseClick(index) {
		this.play('choose', [index]);
	}
	handleTimerChange(e) {
		const newVal = e.target.value;
		const isValid = TimerUI.ParseText(newVal) != null;
		e.target.setCustomValidity(isValid ? '' : 'Bad timer value.');
		if (isValid)
			this.play('timer', [newVal]);
	}
	handleTimerStart(e) {
		e.target.blur();
		this.play('startTimer');
	}
	handleTimerStop(e) {
		e.target.blur();
		this.play('stopTimer');
	}
	handleTimerReset(e) {
		e.target.blur();
		this.timerInput.current.setCustomValidity('');
		this.play('resetTimer');
	}
	handlePrev(e) {
		e.target.blur();
		this.play('prev');
	}
	handleNext(e) {
		e.target.blur();
		this.play('next');
	}
	handleBack(e) {
		e.target.blur();
		this.play('back');
	}
	handleCorrect(e) {
		e.target.blur();
		this.play('correct');
	}
	handleWrong(e) {
		e.target.blur();
		this.play('wrong');
	}
	handleLeft(e) {
		e.target.blur();
		this.play('buzz', [0]);
	}
	handleRight(e) {
		e.target.blur();
		this.play('buzz', [1]);
	}
	// At a table, buzz for the team this device is sitting in. The table
	// takes the buzz from the seat that pressed it, so this cannot be
	// used to buzz for the other team.
	handleBuzz(e) {
		e.target.blur();
		const mine = (this.state.live &&
			this.state.live.role === 'team1') ? 1 : 0;
		this.play('buzz', [mine]);
	}
	handleTurn(e) {
		e.target.blur();
		this.play('turn');
	}
	handleReveal(e) {
		e.target.blur();
		this.play('reveal');
	}
	handleExitConfig(e) {
		e.target.blur();
		this.setState((state) => update(state, {
			showConfig: { $set: false }
		}));
	}
	handleEnterConfig(e) {
		e.target.blur();
		this.setState((state) => update(state, {
			showConfig: { $set: true },
			coinToss: { $set: null }
		}));
	}
	handleGamepadClick(gamepadId) {
		this.setState((state) => update(state, {
			gamepads: { [gamepadId]: { teamId: {
				$set: (state.gamepads[gamepadId].teamId + 1) % 2
			} } }
		}));
	}

	// The next game in the launcher's list, started automatically once this one
	// is finished. The number of teams and the skill level carry over; the
	// rounds come from the next game's own file.
	advanceToNextGame() {
		const games = this.state.games || [];
		const current = this.state.currentGameFile;
		if (!current || games.length < 2) {
			this.isAdvancing = false;
			return;
		}
		const pos = games.findIndex((g) => g.file === current);
		const next = games[(pos + 1) % games.length];
		if (!next || !next.file || next.file === current) {
			this.isAdvancing = false;
			return;
		}
		this.isAdvancing = true;
		const teams = this.state.game.getNumTeams();
		const skill = this.state.game.getSkillName();
		fetch(next.file, { cache: 'no-store' })
			.then((resp) => (resp.ok ? resp.json() : Promise.reject(
				new Error(`HTTP ${resp.status}`))))
			.then((raw) => {
				const withMeta = applyLauncherSettings(raw, null, teams, skill);
				// The points travel with the next game, so the table keeps one
				// running total over everything played. They go in the spec
				// because the table plays the spec: every device counts the
				// same, including one that joins later.
				withMeta.meta.carried = GameUI.ReadTotals();
				const live = this.state.live;
				if (live) {
					// The table owns the game, so the table moves on to the next
					// one: the relay swaps it and hands it to every device at
					// once, with the controls back on the first team. A device
					// that changed game on its own would leave the others
					// playing the old one.
					return this.livePost('/live/action', {
						room: live.room, id: live.id,
						action: 'advance', args: [withMeta]
					}).then((body) => {
						this.isAdvancing = false;
						if (body && body.error) {
							this.setState({ liveError:
								'The table did not move on: ' + body.error });
							return;
						}
						this.startNextGame(withMeta, next);
					});
				}
				this.startNextGame(withMeta, next);
			})
			.catch(() => {
				this.isAdvancing = false;
			});
	}

	// ---- the points, across games -----------------------------------------
	// A game ends, its scores are added to the sitting's totals, and the next
	// game starts from there — so "all games played" is the sitting, not the
	// game in front of them. The totals live on the device and travel into
	// the spec as meta.carried, so a live table counts the same on both
	// screens. "Start a new sitting" in the launcher clears them.
	static ReadTotals() {
		try {
			const raw = window.localStorage.getItem('pi-connect.totals');
			const parsed = raw ? JSON.parse(raw) : null;
			if (Array.isArray(parsed))
				return [parseInt(parsed[0]) || 0, parseInt(parsed[1]) || 0];
		} catch (err) { /* nothing stored yet, or no storage to use */ }
		return [0, 0];
	}
	static WriteTotals(totals) {
		try {
			window.localStorage.setItem('pi-connect.totals',
				JSON.stringify([totals[0], totals[1]]));
		} catch (err) { /* nothing to be done about it */ }
	}
	countGame(game) {
		if (this.countedGame || !game || !game.isGameComplete())
			return;
		this.countedGame = true;
		const totals = game.getRunningTotals();
		GameUI.WriteTotals(totals);
		this.setState({ totals: totals });
	}
	handleNewSitting(e) {
		if (e && e.target && e.target.blur)
			e.target.blur();
		GameUI.WriteTotals([0, 0]);
		this.setState({ totals: [0, 0] });
	}
	// The scores at the end of a game: what each team took in this one and
	// the sitting's total, which is every game played so far. This is the end
	// of the game and nothing follows it — no next game, by itself or on a
	// button. The launcher (Config) is how another game is chosen.
	// The end of a game that is only the wall. The wall is still on screen —
	// that is where the four groups are explained — so the totals go
	// underneath it rather than in place of it.
	renderWallDone() {
		const game = this.state.game;
		const running = game.getRunningTotals();
		const carried = game.getCarriedTotals();
		const anyCarried = carried[0] != 0 || carried[1] != 0;
		const numTeams = game.getNumTeams();
		const scores = [];
		for (let i = 0; i < numTeams; i++)
			scores.push(`${game.teams[i].name} ${running[i]}`);
		return (
			<div className="row" key="wallDone">
				<div className="col text-muted">
					<h5 className="mb-0">
						That&rsquo;s the game &mdash; {scores.join(', ')}
						{anyCarried ? ', every wall played added up' : ''}.
					</h5>
					<p className="mb-0">
						<small>
							<strong>Config</strong> opens the launcher when you
							want another wall, and <strong>Scores</strong> shows
							what each group was worth.
						</small>
					</p>
				</div>
			</div>
		);
	}
	renderFinalScores() {
		const game = this.state.game;
		const totals = game.getTotals();
		const carried = game.getCarriedTotals();
		const running = game.getRunningTotals();
		const numTeams = game.getNumTeams();
		const anyCarried = carried[0] != 0 || carried[1] != 0;
		const live = this.state.live;
		const cards = [];
		for (let i = 0; i < numTeams; i++) {
			cards.push(
				<div className="col text-center" key={i}>
					<h5 className="mb-1">{game.teams[i].name}</h5>
					<div style={{ fontSize: 'clamp(34px, 9vw, 60px)' }}>
						{running[i]}
					</div>
					<p className="text-muted mb-0">
						{anyCarried ? (totals[i] + ' this game, ' +
							carried[i] + ' before it') : 'this game'}
					</p>
				</div>
			);
		}
		return (
			<div className="row flex-fill align-items-center">
				<div className="col">
					<h3 className="text-muted text-center mb-1">
						That&rsquo;s the game
					</h3>
					<p className="text-muted text-center mb-4">
						Every game played, added up. Nothing follows it —
						<strong> Config</strong> opens the launcher when you want
						another game, and the totals start again with
						<strong> Start a new sitting</strong>.
					</p>
					<div className="row">{cards}</div>
				</div>
			</div>
		);
	}
	// The next game in the list, on this device. At a table the host is the one
	// that asked for it, so it is also the one that starts playing it.
	startNextGame(withMeta, next) {
		const game = new GameState(parseGame(withMeta));
		this.isAdvancing = false;
		this.setState({
			game: game,
			currentGameFile: next.file,
			currentGameName: next.name,
			answerText: '',
			answerVerdict: null,
			notice: {
				text: `That's the game — starting “${next.name}”.`,
				for: questionIdentity(game)
			}
		}, () => this.publishControl(game));
	}

	// ------------------------------------------------------------- live tables

	handleLiveCode(e) {
		this.setState({ liveCode: e.target.value.toUpperCase() });
	}
	handleLiveJoinCode(e) {
		this.setState({ liveJoinCode: e.target.value.toUpperCase() });
	}
	handleLiveRole(e) {
		this.setState({ liveRole: e.target.value });
	}

	// The file everyone at the table plays: the same one, with the shuffles off
	// and each wall's layout fixed, so every device deals the same board.
	sharedGame(raw) {
		const game = JSON.parse(JSON.stringify(raw));
		game.meta = game.meta || {};
		game.meta.disableShuffleConnections = true;
		game.meta.disableShuffleSequences = true;
		game.meta.disableShuffleWalls = true;
		if (this.state.gmChoice === true || this.state.gmChoice === false)
			game.meta.gm = this.state.gmChoice;
		for (const wall of (game.walls || [])) {
			if (!Array.isArray(wall.perm) || wall.perm.length != 16)
				wall.perm = Util.GetRandomPermutation(16);
		}
		// The vowels round invents its own spacing when it is read — a gap every
		// few consonants — so two devices reading the same file would show
		// different clues. Read it once here and write the clues into the spec,
		// exactly as the wall layout is fixed, so the table shares one board.
		if ((game.vowels || []).length > 0) {
			const read = new GameState(parseGame(game)).game.vowels;
			game.vowels = read.map((item) => ({
				desc: item.desc,
				data: item.data.map((word) => ({
					clue: word.clue,
					solution: word.solution,
					accepts: word.accepts || []
				}))
			}));
		}
		return game;
	}

	livePost(path, body) {
		return fetch(path, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body)
		}).then((resp) => resp.json().catch(() => ({})))
			.catch(() => ({ error: 'the table server did not answer' }));
	}

	// Open the stream and wire the four things a room says.
	connectLive(live) {
		if (this.liveSource) {
			this.liveSource.close();
			this.liveSource = null;
		}
		const url = '/live/events?room=' + encodeURIComponent(live.room) +
			'&id=' + encodeURIComponent(live.id || '') +
			'&role=' + encodeURIComponent(live.role);
		const source = new EventSource(url);
		this.liveSource = source;
		const merge = (fields) => {
			this.setState((state) => (state.live ?
				update(state, { live: { $merge: fields } }) : null));
		};
		source.addEventListener('hello', (e) => {
			const data = JSON.parse(e.data);
			merge({ id: data.id, role: data.role, controller: data.controller,
				gmRole: data.gmRole, connected: true });
			// The relay gives a free seat when the one asked for is taken, so
			// say which seat this device actually has.
			if (data.movedFrom) {
				const names = { gm: 'a game master', team0: 'Team 1',
					team1: 'Team 2', watch: 'a watcher' };
				this.setState({ notice: {
					text: 'This table already has ' + (names[data.movedFrom] ||
						data.movedFrom) + ' — you are ' +
						(names[data.role] || data.role) + '.',
					for: questionIdentity(this.state.game)
				} });
			}
		});
		source.addEventListener('roster', (e) => {
			const data = JSON.parse(e.data);
			this.setState((state) => (state.live ?
				update(state, { live: { $merge: {
					controller: data.controller, gmRole: data.gmRole,
					roles: data.roles } } }) : null),
				() => this.publishControl());
		});
		source.addEventListener('game', (e) => {
			if (this.state.live && this.state.live.host)
				return;         // already playing it here
			const game = new GameState(parseGame(JSON.parse(e.data)));
			this.setState({ game: game, showConfig: false });
		});
		// A finished game hands on to the next one in the list. The relay sends
		// it to the whole table, so the devices move together and no one is left
		// playing the old game.
		source.addEventListener('nextgame', (e) => {
			if (this.state.live && this.state.live.host)
				return;         // the host already has it
			const game = new GameState(parseGame(JSON.parse(e.data)));
			this.setState({ game: game, showConfig: false,
				answerText: '', answerVerdict: null,
				notice: { text: 'The table has moved on to the next game.',
					for: questionIdentity(game) } });
		});
		source.addEventListener('action', (e) => {
			const data = JSON.parse(e.data);
			this.applyAction(data.action, data.args);
		});
		// The relay replays the moves already played, so a device that joins in
		// the middle of a game arrives in step instead of at the beginning. The
		// host is already playing it and must not apply them twice.
		source.addEventListener('replay', (e) => {
			if (this.state.live && this.state.live.host)
				return;
			const data = JSON.parse(e.data);
			for (const move of (data.actions || []))
				this.applyAction(move.action, move.args);
		});
		source.addEventListener('refused', (e) => {
			let message = 'The table turned you away.';
			try {
				message = JSON.parse(e.data).error || message;
			} catch (err) { /* keep the default */ }
			if (this.liveSource) {
				this.liveSource.close();
				this.liveSource = null;
			}
			// Keep the launcher on screen. A device that quietly leaves the
			// table would go on playing a game of its own.
			this.setState({ live: null, liveError: message,
				showConfig: true });
		});
		source.onerror = () => merge({ connected: false });
	}

	// At a live table the controls belong to the team whose turn it is; everyone
	// else watches. The game master may take over when that team has nobody at
	// the table, so a game master playing both sides still can. On your own, of
	// course you may.
	canAct() {
		const live = this.state.live;
		if (!live)
			return true;
		if (live.role === live.controller)
			return true;
		const game = this.state.game;
		if (!game || !game.hasGameMaster())
			return false;
		if (!live.gmRole || live.role !== live.gmRole)
			return false;
		const teamRole = (game.getNumTeams() > 1) ?
			(game.turn === 0 ? 'team0' : 'team1') : null;
		return !teamRole || !(live.roles || {})[teamRole];
	}

	// Who may mark an answer: the tick, the cross and the typed answer box belong
	// to the game master. With no game master the game is automatic, so the team
	// holding the controls marks its own work.
	canJudge() {
		const live = this.state.live;
		if (!live)
			return true;
		const game = this.state.game;
		if (game && !game.hasGameMaster())
			return live.role === live.controller;
		if (live.gmRole && live.role === live.gmRole)
			return true;
		// The game asks for a game master but nobody is in that role at the table:
		// the team on turn marks its own work rather than the game stalling.
		const gmHere = !!(live.gmRole && (live.roles || {})[live.gmRole]);
		return !gmHere && live.role === live.controller;
	}

	// The host keeps the table pointing at whoever should have the controls: the
	// team whose turn it is, so two players pick and play alternately. A game
	// master judges rather than plays. A one-team game stays with the table's own
	// role, which is the game master's when there is one.
	publishControl(game) {
		const live = this.state.live;
		if (!live || !live.host || !live.connected)
			return;
		const g = game || this.state.game;
		// Two teams take it in turns, so the controls follow the turn. A one-team
		// game has no turn to follow: the game master holds them if there is one,
		// otherwise the team playing does. Pinning them to a bare 'gm' seat left a
		// one-team table with controls nobody could hold.
		const want = (g.getNumTeams() > 1) ?
			(g.turn === 0 ? 'team0' : 'team1') :
			(live.gmRole || 'team0');
		if (want === live.controller)
			return;
		this.livePost('/live/control', { room: live.room, id: live.id, to: want })
			.then((body) => {
				if (body && body.error)
					this.setState({ liveError: 'The controls did not move: ' +
						body.error });
				if (body && body.controller)
					this.setState((state) => (state.live ?
						update(state, { live: { $merge: {
							controller: body.controller } } }) : null));
			});
	}

	// Who may buzz. The vowels round is a race between the teams, so holding
	// the controls has nothing to do with it: either team at the table may
	// press, and the table decides which of them got there first. A game
	// master and a watcher do not buzz.
	canBuzz() {
		const live = this.state.live;
		if (!live)
			return true;
		const game = this.state.game;
		if (!game || !game.isLeftRightEnabled())
			return false;
		return live.role === 'team0' || live.role === 'team1';
	}

	// Apply an action to the game in front of us — whether we just made it or
	// heard it from the table.
	applyAction(name, args) {
		// One move, one meaning: the switch lives in game/Actions.js, which the
		// relay imports too. A judged move carries a verdict — the relay's, when
		// there is a table, because it grades for itself.
		const result = applyGameAction(this.state.game, name, args || []);
		if (!result.known)
			return;
		const next = { game: result.game };
		if (result.verdict) {
			next.answerText = '';
			next.answerVerdict = { ok: result.verdict.ok,
				message: result.verdict.message,
				for: questionIdentity(result.game) };
		}
		this.setState(next);
		this.publishControl(result.game);
	}

	// Every control does the same two things: work out the next state, and — at a
	// live table — have everyone else do the same. The typed answer is the one
	// action the game master may also take while somebody else holds the
	// controls, so it passes on either right.
	play(name, args) {
		const marking = (name == 'answer' || name == 'connection');
		const allowed = (name == 'buzz') ? this.canBuzz() : (marking ?
			(this.canAct() || this.canJudge()) : this.canAct());
		if (!allowed)
			return;
		if (!this.state.live) {
			this.applyAction(name, args);
			return;
		}
		const live = this.state.live;
		this.livePost('/live/action', {
			room: live.room, id: live.id, action: name, args: args || []
		}).then((body) => {
			if (body && body.error) {
				this.setState({ liveError: body.error });
				return;
			}
			this.applyAction(name, args);
		});
	}

	startLiveTable(e) {
		if (e && e.preventDefault)
			e.preventDefault();
		const state = this.state;
		const raw = state.pending ? state.pending.raw : SAMPLE_GAME;
		const shared = this.sharedGame(raw);
		// The relay plays the game it is given, so give it the same one this
		// device will play: the launcher's stages, teams, skill and game-master
		// choice folded in, not the bare file.
		const available = new GameState(parseGame(shared))
			.getEnabledStages().map((s) => s.name);
		const stages = (state.stageChoices &&
			state.stageChoices.length > 0 &&
			state.stageChoices.length < available.length) ?
			state.stageChoices : null;
		const withMeta = applyLauncherSettings(shared, stages,
			state.teamChoice, state.skillChoice, state.gmChoice);
		// The table plays this spec, so the sitting's totals travel with it
		// and every device at the table counts the same.
		withMeta.meta.carried = GameUI.ReadTotals();
		this.countedGame = false;
		this.setState({ liveError: null });
		this.livePost('/live/create', {
			game: withMeta, role: state.liveRole,
			code: (state.liveCode || '').trim().toUpperCase()
		})
			.then((body) => {
				if (!body || !body.room) {
					this.setState({ liveError: (body && body.error) ||
						'could not open a table' });
					return;
				}
				const live = {
					room: body.room, id: body.id, role: body.role,
					controller: body.controller, gmRole: body.gmRole,
					host: true, connected: false, roles: {}
				};
				this.setState({ live: live });
				this.connectLive(live);
				const game = new GameState(parseGame(withMeta));
				this.setState({
					game: game,
					showConfig: false,
					currentGameFile: state.pending ? state.pending.file : null,
					currentGameName: state.pending ? state.pending.name : null,
					notice: {
						text: 'Live table ' + body.room +
							' — open the site on the other device and join with that code.',
						for: questionIdentity(game)
					}
				}, () => this.publishControl(game));
			});
	}

	joinLiveTable(e) {
		if (e && e.preventDefault)
			e.preventDefault();
		const code = (this.state.liveJoinCode || '').trim().toUpperCase();
		if (!code) {
			this.setState({ liveError: 'Give the code shown on the other device.' });
			return;
		}
		this.setState({ liveError: null });
		this.livePost('/live/lookup', { room: code }).then((body) => {
			if (!body || body.error || !body.ok) {
				this.setState({ liveError: (body && body.error) ||
					('No table with the code ' + code + '.') });
				return;
			}
			const live = {
				room: code, id: null, role: this.state.liveRole,
				controller: body.controller, gmRole: body.gmRole,
				host: false, connected: false, roles: body.roles || {}
			};
			this.setState({
				live: live,
				showConfig: false,
				notice: {
					text: 'Joining table ' + code + '…',
					for: questionIdentity(this.state.game)
				}
			});
			this.connectLive(live);
		});
	}

	leaveLiveTable(e) {
		if (e && e.preventDefault)
			e.preventDefault();
		if (this.liveSource) {
			this.liveSource.close();
			this.liveSource = null;
		}
		this.setState({ live: null, liveError: null });
	}

	// ------------------------------------------------------------------ render

	handleEnterScores(e) {
		e.target.blur();
		this.setState({ showScores: true });
	}
	handleExitScores(e) {
		if (e && e.target && e.target.blur)
			e.target.blur();
		this.setState({ showScores: false });
	}

	// The scoreboard: what each team has won, in the order they won it.
	renderScores() {
		const game = this.state.game;
		const log = game.scoreLog || [];
		const totals = game.getTotals();
		const carried = game.getCarriedTotals();
		const running = game.getRunningTotals();
		const numTeams = game.getNumTeams();
		const columns = [];
		for (let i = 0; i < numTeams; i++) {
			const entries = log.filter((e) => e.team == i);
			columns.push(
				<div className="col" key={i}>
					<h5 className="mb-1">
						{game.teams[i].name}
						<span className="badge badge-info ml-2">{totals[i]}</span>
						{ (carried[0] != 0 || carried[1] != 0) ? (
							<span className="badge badge-secondary ml-2"
								title="This game plus every game played before it">
								{running[i]} all games
							</span>
						) : null }
					</h5>
					{ (entries.length == 0) ? (
						<p className="text-muted">Nothing yet.</p>
					) : (
						<ul className="list-unstyled mb-0">
							{entries.map((e, j) => (
								<li key={j} className="border-bottom py-1">
									<small className="text-muted text-uppercase mr-2">
										{STAGE_LABELS[e.round] || e.round}
									</small>
									{e.label ? <span>{e.label}</span> : null}
									<span className={`ml-2 ${e.points < 0 ? 'text-danger' : 'text-success'}`}>
										<b>{e.points > 0 ? `+${e.points}` : e.points}</b>
									</span>
								</li>
							))}
						</ul>
					) }
				</div>
			);
		}
		return (
			<div className="modal" style={{ display: 'block', overflowY: 'auto' }}>
				<div className="modal-dialog modal-dialog-centered modal-lg" style={{
					maxWidth: '900px'
				}}>
					<div className="modal-content" style={{
						maxHeight: 'calc(100vh - 3rem)'
					}}>
						<div className="modal-header">
							<h5 className="modal-title">Scores</h5>
							<button type="button" className="close" onClick={this.handleExitScores}>
								<span>&times;</span>
							</button>
						</div>
						<div className="modal-body text-left" style={{ overflowY: 'auto' }}>
							<div className="row">{columns}</div>
						</div>
						<div className="modal-footer">
							<button type="button" className="btn btn-primary" onClick={this.handleExitScores}>
								Close
							</button>
						</div>
					</div>
				</div>
			</div>
		);
	}

	renderLauncher() {
		const state = this.state;
		const games = state.games;
		const pendingName = state.pending ? state.pending.name : null;
		const available = state.availableStages || [];
		const choices = state.stageChoices || [];
		const gameList = games.length > 0 ? (
			<div className="list-group mb-2" style={{
				maxHeight: '35vh',
				overflowY: 'auto'
			}}>
				{games.map((g) => (
					<button
						key={g.file}
						type="button"
						data-file={g.file}
						data-name={g.name}
						className={`list-group-item list-group-item-action${pendingName === g.name ? ' active' : ''}`}
						onClick={this.handlePickGame}
					>
						{g.name}
						{g.description ? <small className="d-block text-muted">{g.description}</small> : null}
					</button>
				))}
			</div>
		) : (
			<p className="text-muted mb-2">No bundled games found — load one below, or just start with the sample.</p>
		);
		const stageBoxes = available.map((s) => (
			<div className="form-check form-check-inline" key={s}>
				<input
					className="form-check-input"
					type="checkbox"
					id={`stage-${s}`}
					data-stage={s}
					checked={choices.includes(s)}
					onChange={this.handleStageToggle}
				/>
				<label className="form-check-label" htmlFor={`stage-${s}`}>
					{STAGE_LABELS[s] || s}
				</label>
			</div>
		));
		const fileSkill = (state.pending && state.pending.raw &&
			state.pending.raw.meta) ? state.pending.raw.meta.skill : null;
		const effectiveSkillName = state.skillChoice ||
			(GameState.SKILL_ORDER.includes(fileSkill) ?
				fileSkill : GameState.DEFAULT_SKILL);
		const effectiveSkill = GameState.SKILL_LEVELS[effectiveSkillName];
		const fileGm = (state.pending && state.pending.raw &&
			state.pending.raw.meta && state.pending.raw.meta.gm !== undefined) ?
			!!state.pending.raw.meta.gm : null;
		const gmBoxes = [(
			<div className="form-check form-check-inline" key="file">
				<input className="form-check-input" type="radio" name="gm"
					id="gm-file" value="" checked={state.gmChoice == null}
					onChange={this.handleGmChoice} />
				<label className="form-check-label" htmlFor="gm-file">
					As the game file asks
				</label>
			</div>
		), (
			<div className="form-check form-check-inline" key="yes">
				<input className="form-check-input" type="radio" name="gm"
					id="gm-yes" value="1" checked={state.gmChoice === true}
					onChange={this.handleGmChoice} />
				<label className="form-check-label" htmlFor="gm-yes">
					With a game master
				</label>
			</div>
		), (
			<div className="form-check form-check-inline" key="no">
				<input className="form-check-input" type="radio" name="gm"
					id="gm-no" value="0" checked={state.gmChoice === false}
					onChange={this.handleGmChoice} />
				<label className="form-check-label" htmlFor="gm-no">
					Automatic — no game master
				</label>
			</div>
		)];
		const skillBoxes = [(
			<div className="form-check form-check-inline" key="file">
				<input className="form-check-input" type="radio" name="skill"
					id="skill-file" value="" checked={state.skillChoice == null}
					onChange={this.handleSkillChoice} />
				<label className="form-check-label" htmlFor="skill-file">
					As the game file asks
				</label>
			</div>
		)].concat(GameState.SKILL_ORDER.map((name) => (
			<div className="form-check form-check-inline" key={name}>
				<input className="form-check-input" type="radio" name="skill"
					id={`skill-${name}`} value={name}
					checked={state.skillChoice === name}
					onChange={this.handleSkillChoice} />
				<label className="form-check-label" htmlFor={`skill-${name}`}>
					{GameState.SKILL_LEVELS[name].label}
				</label>
			</div>
		)));
		return (
			<div className="modal" style={{ display: 'block', overflowY: 'auto' }}>
				<div className="modal-dialog modal-dialog-centered modal-lg" style={{
					maxWidth: '900px'
				}}>
					<div className="modal-content" style={{
						maxHeight: 'calc(100vh - 3rem)'
					}}>
						<div className="modal-header">
							<h5 className="modal-title">Pi Connect{' · '}
								<small className="text-muted ml-2" style={{
									fontSize: '13px'
								}} title={'Built ' + __BUILD_TIME__}>
									{__BUILD_ID__}
								</small>
							</h5>
							<a className="ml-auto" href="manual.html" target="_blank"
								rel="noopener noreferrer">How to play</a>
						</div>
						<div className="modal-body text-left" style={{ overflowY: 'auto' }}>
							<h6>Game</h6>
							{gameList}
							<div className="row">
								<div className="col-md-6">
									<label className="mb-1">Load from a file</label>
									<input type="file" accept=".json,application/json"
										className="form-control-file" onChange={this.handleFileLoad} />
								</div>
								<div className="col-md-6">
									<label className="mb-1">Load from a URL</label>
									<div className="input-group">
										<input type="text" className="form-control"
											placeholder="games/my-game.json"
											value={state.urlInput} onChange={this.handleUrlChange} />
										<div className="input-group-append">
											<button type="button" className="btn btn-outline-secondary"
												onClick={this.handleUrlLoad}>Load</button>
										</div>
									</div>
								</div>
							</div>
							{state.pendingError ? (
								<div className="alert alert-danger mt-2 mb-0 py-2">{state.pendingError}</div>
							) : null}

							<hr />
							<h6>Rounds to play</h6>
							<p className="text-muted mb-1">
								Untick the rounds you don't want — a game can be a single wall,
								for instance.
							</p>
							<div>{stageBoxes.length ? stageBoxes : <span className="text-muted">—</span>}</div>

							<h6 className="mt-3">Teams</h6>
							<div className="form-check form-check-inline">
								<input className="form-check-input" type="radio" name="teams"
									id="teams-1" value="1" checked={state.teamChoice === 1}
									onChange={this.handleTeamChoice} />
								<label className="form-check-label" htmlFor="teams-1">
									One team (solve the puzzles)
								</label>
							</div>
							<div className="form-check form-check-inline">
								<input className="form-check-input" type="radio" name="teams"
									id="teams-2" value="2" checked={state.teamChoice === 2}
									onChange={this.handleTeamChoice} />
								<label className="form-check-label" htmlFor="teams-2">
									Two teams (head to head)
								</label>
							</div>

							<h6 className="mt-3">Game master</h6>
							<p className="text-muted mb-1">
								With a game master, they approve each answer with the tick
								and cross. Without one the game is automatic: those
								buttons are hidden and the typed answer is what counts.
							</p>
							<div>{gmBoxes}</div>
							<p className="mb-1">
								<strong>{state.gmChoice == null ?
									(fileGm === false ? 'Automatic' : 'With a game master') :
									(state.gmChoice ? 'With a game master' : 'Automatic')}</strong>
							</p>

							<h6 className="mt-3">Skill level</h6>
							<p className="text-muted mb-1">
								Sets the wall's clock, how many wrong guesses it allows and
								whether Reveal may finish it.
							</p>
							<div>{skillBoxes}</div>
							<p className="mb-1">
								<strong>{effectiveSkill.label}</strong>: {effectiveSkill.blurb}
							</p>

							<h6 className="mt-3">Live table</h6>
							<p className="text-muted mb-1">
								Two devices, one game, in step. One <strong>opens the table</strong> —
								type a code or leave it blank for a random one — and reads it out;
								the other <strong>joins</strong> with it. Whoever holds the controls
								plays and everyone else watches.
							</p>
							<p className="text-muted mb-1">
								Join as the <strong>team you are playing</strong> — <strong>Team 1</strong>
								and <strong>Team 2</strong> — and the controls move with the turn, so
								you take it in turns to pick from the board. A
								<strong>game master</strong> judges with the tick, the cross and the
								answer box instead of playing.
							</p>
							<div className="form-check form-check-inline">
								<input className="form-check-input" type="radio" name="liveRole"
									id="live-gm" value="gm" checked={state.liveRole === 'gm'}
									onChange={this.handleLiveRole} />
								<label className="form-check-label" htmlFor="live-gm">
									Game master
								</label>
							</div>
							<div className="form-check form-check-inline">
								<input className="form-check-input" type="radio" name="liveRole"
									id="live-team0" value="team0" checked={state.liveRole === 'team0'}
									onChange={this.handleLiveRole} />
								<label className="form-check-label" htmlFor="live-team0">
									Team 1
								</label>
							</div>
							<div className="form-check form-check-inline">
								<input className="form-check-input" type="radio" name="liveRole"
									id="live-team1" value="team1" checked={state.liveRole === 'team1'}
									onChange={this.handleLiveRole} />
								<label className="form-check-label" htmlFor="live-team1">
									Team 2
								</label>
							</div>
							<div className="form-check form-check-inline">
								<input className="form-check-input" type="radio" name="liveRole"
									id="live-watch" value="watch" checked={state.liveRole === 'watch'}
									onChange={this.handleLiveRole} />
								<label className="form-check-label" htmlFor="live-watch">
									Watch only
								</label>
							</div>
							<div className="mt-1 d-flex align-items-center">
								<button type="button" className="btn btn-outline-primary"
									onClick={this.startLiveTable}>
									Open a table
								</button>
								<input type="text" className="form-control ml-2"
									style={{ width: '110px', textTransform: 'uppercase' }}
									placeholder="code (or blank)" value={state.liveCode}
									onChange={this.handleLiveCode} />
							</div>
							<div className="mt-1 d-flex align-items-center">
								<span className="mr-2">or join one:</span>
								<input type="text" className="form-control mr-2"
									style={{ width: '110px', textTransform: 'uppercase' }}
									placeholder="CODE" value={state.liveJoinCode}
									onChange={this.handleLiveJoinCode} />
								<button type="button" className="btn btn-outline-secondary"
									onClick={this.joinLiveTable}>
									Join
								</button>
								{ (!state.live) ? null : (
									<button type="button" className="btn btn-outline-danger ml-2"
										onClick={this.leaveLiveTable}>
										Leave
									</button>
								) }
							</div>
							{ (!state.live) ? null : (
								<p className="text-muted mb-1 mt-1">
									At table <strong>{state.live.room}</strong> as{' '}
									<strong>{state.live.role}</strong>
									{state.live.connected ? '' : ' — reconnecting…'}
								</p>
							) }
							{ (!state.liveError) ? null : (
								<p className="text-danger mb-1">{state.liveError}</p>
							) }

							<hr />
							<p className="mb-1">
								<a onClick={this.handleCoinToss} href="#">Coin toss</a>: {
									(state.coinToss == null) ?
										'(click to toss)'
									: state.coinToss ?
										'Heads/Left'
									: 'Tails/Right'
								}
							</p>
							{state.teamChoice === 2 ? (
								<div className="row">
									<div className="col">
										<GamepadsConfig gamepads={state.gamepads} onClick={this.handleGamepadClick} />
									</div>
								</div>
							) : null}
						</div>
						<div className="modal-footer">
							<div className="mr-auto text-left">
								<small className="text-muted d-block">
									{ (state.totals && (state.totals[0] || state.totals[1])) ?
										('Played so far: Team 1 ' + state.totals[0] +
											', Team 2 ' + state.totals[1] +
											'. The next game adds to it.') :
										'Nothing played yet in this sitting.' }
								</small>
								{ (state.totals && (state.totals[0] || state.totals[1])) ? (
									<button type="button"
										className="btn btn-outline-secondary btn-sm mt-1"
										onClick={this.handleNewSitting}>
										Start a new sitting
									</button>
								) : null }
							</div>
							<button type="button" className="btn btn-success" onClick={this.handleStartGame}>
								Start
							</button>
							<button type="button" className="btn btn-secondary" onClick={this.handleExitConfig}>
								Cancel
							</button>
						</div>
					</div>
				</div>
			</div>
		);
	}

	render() {
		const teamCards = [];
		const game = this.state.game;
		const stage = game.stage;
		const substage = game.substage;
		const numTeams = game.getNumTeams();
		for (let i = 0; i < numTeams; i++) {
			const glow =
				!(stage == GameState.STAGE_VOWELS &&
					(substage == GameState.SUBSTAGE_CATEGORY ||
					substage == GameState.SUBSTAGE_MAIN)) &&
				i == game.turn;
			teamCards.push(<TeamCard
				key={i}
				name={game.teams[i].name}
				score={game.teams[i].score}
				isOnRight={i == 1}
				glow={glow}
				onNameChange={this.teamNameChangeCallbacks[i]}
				onScoreChange={this.teamScoreChangeCallbacks[i]}
				onScoreInc={this.teamScoreIncCallbacks[i]}
			/>);
		}
		const timer = game.timer;
		const skill = game.getSkill();
		const gmMode = game.hasGameMaster();
		const blocked = !this.canAct();
		const judgeBlocked = !this.canJudge();
		// The answer box and the clock belong to the player on turn *or* to the
		// game master: on two devices the teams cannot hear each other, so
		// whoever holds the controls has to be able to type their answer.
		const eitherBlocked = blocked && judgeBlocked;
		const progressVal = timer.progressVal;
		const timerRed = timer.isExpired();

		const startStopButton =
			(timer.isRunning()) ?
			<button
				type="button"
				className="btn btn-md btn-danger"
				onClick={this.handleTimerStop}
			>
				Stop
			</button> :
			<button
				type="button"
				className={
					`btn btn-md btn-success${(timer.isValid() && !eitherBlocked) ? '' : ' disabled'}`
				}
				onClick={this.handleTimerStart}
			>
				Start
			</button>;

		const chooseHeader =
			(stage == GameState.STAGE_CONNECTIONS) ? 'Connections'
			: (stage == GameState.STAGE_SEQUENCES) ? 'Sequences'
			: (stage == GameState.STAGE_WALL) ? 'Wall'
			: '';
		const isActive = timer.isRunning();
		const numPanelChoices = (
			stage == GameState.STAGE_CONNECTIONS ? game.game.connections.length
			: stage == GameState.STAGE_SEQUENCES ? game.game.sequences.length
			: game.game.walls.length
		);
		// The group whose connection is being asked for, if any. That is the
		// row the wall rings, so the question and the four tiles it is about
		// are seen together.
		const pendingWallGroup = (stage == GameState.STAGE_WALL) ?
			game.getPendingWallGroup() : null;
		// The row the wall rings: the one being asked for, so the question and
		// the four tiles it is about are seen together. Nothing is ringed while
		// the wall is still being solved — there is no question yet, and a ring
		// on the first row said there was.
		const wallRowIndex = (pendingWallGroup != null &&
				game.wall.found.length == 4) ?
			game.wall.found.indexOf(pendingWallGroup) : -1;
		// A game that ends at its chooser hands over by itself; a game that
		// ends on the vowels board stops there, and the scores are the board.
		// A game that is only the wall is the third case: the wall stays,
		// because the four groups are explained on it, and the totals go under
		// it (renderWallDone) instead of taking it away.
		const wallAsks = (stage == GameState.STAGE_WALL) &&
			game.isWallAsking();
		const showFinalScores = game.isGameComplete() &&
			substage != GameState.SUBSTAGE_CHOOSE && !wallAsks;
		const wallEndsTheGame = game.endsOnTheWall();
		const panel = (substage == GameState.SUBSTAGE_CHOOSE) ?
				<ChoosePanel numChoices={numPanelChoices} chosen={game.chosen} header={chooseHeader} onClick={this.handleChooseClick} />
			: (stage == GameState.STAGE_WALL) ?
				[
					<WallPanel key="wall" data={game.game.walls[game.puzzleIndex]} index={wallRowIndex} progressVal={progressVal} isRevealed={game.isRevealed} strikes={game.wall.strikes} lives={skill.lives} livesFrom={skill.livesFrom} skillLabel={skill.label} lifeToken={game.game.meta.wallLifeToken} selected={game.wall.selected} found={game.wall.found} asked={game.wall.askedConnections} onClick={this.handleWallClick} />,
					(wallEndsTheGame ? this.renderWallDone() : null)
				]
			: showFinalScores ? this.renderFinalScores()
			: (this.state.game.isConnectionsTypeStage()) ?
				<ConnectionsPanel data={(stage == GameState.STAGE_CONNECTIONS) ? game.game.connections[game.puzzleIndex] : game.game.sequences[game.puzzleIndex]} index={game.clueIndex} progressVal={progressVal} isRevealed={game.isRevealed} isActive={isActive} />
			: (stage == GameState.STAGE_VOWELS) ?
				<VowelsPanel data={game.game.vowels[game.puzzleIndex]} index={game.clueIndex} isRevealed={game.isRevealed} showPuzzle={substage != GameState.SUBSTAGE_CATEGORY} />
			: null;

		const correctWrongDisabled = !game.isCorrectWrongEnabled() || judgeBlocked;
		const leftRightDisabled = !game.isLeftRightEnabled() || !this.canBuzz();
		// The buzz, and it is one button per device. Two unlabelled arrows
		// left everyone guessing which was theirs, and pressing the wrong
		// one handed the question to the other team. At a table each device
		// buzzes for its own team; on one device — no table — the host
		// presses the team's own arrow, which is how it plays solo. The
		// buttons appear with the clue, not on the category before it.
		const myTeamId = (this.state.live &&
			this.state.live.role === 'team1') ? 1 : 0;
		const buzzSeat = !this.state.live ||
			this.state.live.role === 'team0' ||
			this.state.live.role === 'team1';
		const myTeamName = (game.teams[myTeamId] &&
			game.teams[myTeamId].name) ? game.teams[myTeamId].name :
			('Team ' + (myTeamId + 1));
		const buzzButtons = (numTeams > 1 && buzzSeat &&
			stage == GameState.STAGE_VOWELS &&
			substage == GameState.SUBSTAGE_MAIN) ? (
			this.state.live ? (
			<div className="btn-group mr-2">
				<button type="button" className={`btn btn-md btn-warning py-0${leftRightDisabled ? ' disabled' : ''}`} onClick={this.handleBuzz}>
					<span style={{
						fontSize: '20px'
					}}>{'Buzz \u2014 ' + myTeamName}</span>
				</button>
			</div>
			) : (
			<div className="btn-group mr-2">
				<button type="button" className={`btn btn-md btn-primary py-0${leftRightDisabled ? ' disabled' : ''}`} onClick={this.handleLeft}>
					<span style={{
						fontSize: '20px'
					}}>{'\u25c4'}</span>
				</button>
				<button type="button" className={`btn btn-md btn-info py-0${leftRightDisabled ? ' disabled' : ''}`} onClick={this.handleRight}>
					<span style={{
						fontSize: '20px'
					}}>{'\u25ba'}</span>
				</button>
			</div>
			)
		) : null;
		const correctWrongButtons = [
			buzzButtons,
			(!gmMode) ? null : <div className="btn-group mr-2" key="cw">
				<button type="button" className={`btn btn-md btn-success py-0${correctWrongDisabled ? ' disabled' : ''}`} onClick={this.handleCorrect}>
					<span style={{
						fontSize: '20px'
					}}>{'\u2713'}</span>
				</button>
				<button type="button" className={`btn btn-md btn-danger py-0${correctWrongDisabled ? ' disabled' : ''}`} onClick={this.handleWrong}>
					<span style={{
						fontSize: '20px'
					}}>{'\u2717'}</span>
				</button>
			</div>
		].filter((x) => x != null);
		// The box goes once the puzzle is answered, but the verdict stays up so
		// the team can see what they scored.
		const isWallConnection = (game.stage == GameState.STAGE_WALL);
		const answerBox = (!game.isAnswerBoxEnabled()) ? null : (
			<React.Fragment>
				<div className="col">
					<input type="text" className="form-control"
						placeholder={isWallConnection ?
							'Name the connection — a few words, then Enter or Check' :
							'Type the answer, then press Enter or Check'}
						value={this.state.answerText}
						readOnly={eitherBlocked}
						onChange={this.handleAnswerChange}
						onKeyDown={this.handleAnswerKeyDown}
						autoComplete="off" autoCorrect="off" spellCheck={false} />
				</div>
				<div className="col-auto ml-2">
					<button type="button" className={`btn btn-md btn-primary${eitherBlocked ? ' disabled' : ''}`}
						onClick={this.handleAnswerCheck}>
						Check
					</button>
				</div>
				{ (!isWallConnection) ? null : (
					<div className="col-auto ml-2">
						<button type="button" className="btn btn-md btn-outline-secondary"
							onClick={this.handleAnswerSkip}>
							Skip
						</button>
					</div>
				) }
			</React.Fragment>
		);
		const answerBar = (answerBox == null &&
				this.state.answerVerdict == null) ? null : (
			<div className="row no-gutters align-items-center mb-2">
				{answerBox}
				<div className="col-auto ml-3 text-left answer-verdict" style={{
					minWidth: '170px'
				}}>
					{ (!this.state.answerVerdict) ? null : (
						<span className={this.state.answerVerdict.ok ?
							'text-success' : 'text-danger'}>
							<b>{this.state.answerVerdict.message}</b>
						</span>
					) }
				</div>
			</div>
		);
		// A wall belongs to one player until it is solved or the clock runs
		// out. When the clock wins, the tiles stop answering — so say which of
		// the two happened, on every device, or a finished wall looks like a
		// broken one.
		const wallTimeUp = (stage == GameState.STAGE_WALL &&
			substage == GameState.SUBSTAGE_MAIN &&
			game.wall.found.length != 4 &&
			game.getTimeout() != 0 && timer.isExpired());
		const scoresModal = this.state.showScores ? this.renderScores() : null;
		const modal = this.state.showConfig ? [
			this.renderLauncher(),
			<div key="backdrop" className="modal-backdrop" style={{
				opacity: '0.6'
			}}>
			</div>
			] : null;

		return (
		<div className="container text-center d-flex flex-column game-container" style={{
			maxWidth: '1000px',
			height: '100%'
		}}>
			{modal}
			{scoresModal}
			<div className="row">
				{teamCards}
			</div>
			{panel}
			{answerBar}
			{ (!wallTimeUp) ? null : (
				<div className="row no-gutters">
					<div className="col text-center text-danger">
						The wall&rsquo;s time is up &mdash; {game.isRevealEnabled() ?
							<>press <b>Reveal</b> to see the groups and hand the wall on.</> :
							<>press <b>Back</b> to move on.</>}
					</div>
				</div>
			) }
			{ (!this.state.notice) ? null : (
				<div className="row no-gutters">
					<div className="col text-center text-muted">
						{this.state.notice.text}
					</div>
				</div>
			) }
			<footer className="game-footer">
				<div className="btn-toolbar w-100">
					<div className="btn-group mr-2">
						{startStopButton}
						<button type="button" className={`btn btn-md btn-primary${eitherBlocked ? ' disabled' : ''}`} onClick={this.handleTimerReset}>
							Reset
						</button>
					</div>
					<div className="input-group mr-2">
						<input type="text" className={`form-control input-lg${timerRed ? ' text-danger' : ''}`} value={timer.getText()} readOnly={timer.isRunning()} onChange={this.handleTimerChange} ref={this.timerInput} style={{
							border: '0',
							width: 'clamp(64px, 17vw, 100px)',
							fontSize: 'clamp(20px, 5.2vw, 32px)',
							textAlign: 'center'
						}}/>
					</div>
					{correctWrongButtons}
					<div className="btn-group mr-2">
						<button type="button" className={`btn btn-md btn-info${(game.isPrevEnabled() && !blocked) ? '' : ' disabled'}`} onClick={this.handlePrev}>
							Prev
						</button>
						<button type="button" className={`btn btn-md btn-primary${(game.isNextEnabled() && !blocked) ? '' : ' disabled'}`} onClick={this.handleNext}>
							Next
						</button>
					</div>
					<div className="btn-group mr-2">
						<button type="button" className={`btn btn-md btn-info${(game.isBackEnabled() && !blocked) ? '' : ' disabled'}`} onClick={this.handleBack}>
							Back
						</button>
					</div>
					<div className="btn-group mr-2">
						<button type="button" className="btn btn-md btn-outline-secondary" onClick={this.handleEnterScores}>
							Scores
						</button>
					</div>
					<div className="btn-group flex-grow-1">
						<button type="button" className="btn btn-md flex-grow-1" onClick={this.handleEnterConfig}>
							Config
						</button>
						<button type="button" className={`btn btn-md btn-warning${(numTeams > 1 && !blocked) ? '' : ' disabled'}`} onClick={this.handleTurn}>
							Turn
						</button>
					</div>
					{ gmMode ? null : (
						<div className="d-flex align-items-center ml-2"
							title="No game master: answers are marked by the answer box alone.">
							<span className="badge badge-secondary" style={{
								fontSize: '13px',
								padding: '7px 8px'
							}}>Automatic</span>
						</div>
					) }
					<div className="d-flex align-items-center ml-2" title={skill.blurb}>
						<span className="badge badge-info" style={{
							fontSize: '13px',
							padding: '7px 8px'
						}}>{skill.label}</span>
					</div>
					<div className="d-flex align-items-center ml-2" title={
						'Build ' + __BUILD_ID__ + ', built ' + __BUILD_TIME__}>
						<span className="text-muted" style={{
							fontSize: '12px'
						}}>{__BUILD_ID__}</span>
					</div>
					{ (!this.state.live) ? null : (
						<div className="d-flex align-items-center ml-2" title={blocked ?
							(judgeBlocked ? 'Someone else is playing: you are watching this table.'
								: 'You are marking this table; the team on turn plays it.') :
							'The controls are yours.'}>
							<span className={`badge ${blocked ? (judgeBlocked ? 'badge-secondary' : 'badge-info') : 'badge-success'}`}
								style={{ fontSize: '13px', padding: '7px 8px' }}>
								{this.state.live.room} · {blocked ?
									(judgeBlocked ? 'watching' : 'judging') : 'your go'}
							</span>
						</div>
					) }
					<div className="btn-group ml-2">
						<button type="button" className={`btn btn-md btn-info${(game.isRevealEnabled() && !blocked) ? '' : ' disabled'}`} onClick={this.handleReveal}>
							Reveal
						</button>
					</div>
				</div>
			</footer>
		</div>
		);
	}
};

class Main extends Component {
	constructor(props) {
		super(props);
	}
	render() {
		return <div className="container" style={{
			height: '100%',
		}}>
			<GameUI />
		</div>;
	}
};

const wrapper = document.getElementById('app-main');
wrapper ? ReactDOM.render(<Main />, wrapper) : false;

export default Main;
