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
import TimerUI from '../game/TimerUI.js';
import SAMPLE_GAME from '../game/SampleGame.js';

const BUZZ_TEST_TIMEOUT = 0.2 * 1000;
const STAGE_LABELS = {
	connections: 'Connections',
	sequences: 'Sequences',
	wall: 'Wall',
	vowels: 'Vowels',
};

function parseGame(jsonData) {
	return new GameData(jsonData);
}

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
function applyLauncherSettings(raw, stages, teams, skill) {
	const meta = Object.assign({}, raw.meta);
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
			urlInput: '',
			// the answer box (connections, sequences and vowels)
			answerText: '',
			answerVerdict: null,
			showScores: false,
			// the game being played, so a finished one can hand over
			currentGameFile: null,
			currentGameName: null,
			notice: null,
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
		this.handleAnswerChange = this.handleAnswerChange.bind(this);
		this.handleAnswerKeyDown = this.handleAnswerKeyDown.bind(this);
		this.handleAnswerCheck = this.handleAnswerCheck.bind(this);
		this.handleAnswerSkip = this.handleAnswerSkip.bind(this);
		this.advanceToNextGame = this.advanceToNextGame.bind(this);
		this.handleEnterScores = this.handleEnterScores.bind(this);
		this.handleExitScores = this.handleExitScores.bind(this);
		this.handleUrlChange = this.handleUrlChange.bind(this);
		this.handleUrlLoad = this.handleUrlLoad.bind(this);
		this.handleFileLoad = this.handleFileLoad.bind(this);

		this.onFrameId = null;
	}
	componentDidMount() {
		this.onFrameId = window.requestAnimationFrame(this.onFrame);
		window.addEventListener('gamepadconnected', this.handleGamepadConnected);
		window.addEventListener('gamepaddisconnected', this.handleGamepadDisconnected);
		this.loadGameIndex();
		this.applyDeepLink();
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
		const movedOn = before.stage != after.stage ||
			before.puzzleIndex != after.puzzleIndex ||
			before.clueIndex != after.clueIndex ||
			before.substage != after.substage;
		if (!movedOn)
			return;
		// A finished game hands over as soon as they are back at the chooser,
		// so the last answer stays on screen long enough to be read.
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
		this.deepLink = {
			stages: stagesParam ? stagesParam.split(',').map((s) => s.trim()) : null,
			teams: (teamsParam === '1' || solo === '1' || solo === 'true') ? 1
				: (teamsParam === '2') ? 2 : null,
			skill: GameState.SKILL_ORDER.includes(skillParam) ? skillParam : null,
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
		}
		return {
			pending: { name, raw, file: file || null },
			pendingError: null,
			availableStages: available,
			stageChoices: stages,
			teamChoice: teams,
			skillChoice: skill,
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
		this.setState({
			game: game.getWallConnectionSkip(),
			answerText: '',
			answerVerdict: null
		});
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
		if (game.stage == GameState.STAGE_WALL) {
			const answers = game.getWallConnectionAnswers();
			const ok = GameState.IsAnswerAcceptable(given, answers);
			const bonus = game.getWallConnectionBonus();
			const next = game.getWallConnectionCheck(given);
			this.setState({
				game: next,
				answerText: '',
				answerVerdict: {
					ok,
					message: ok ?
						`Correct — ${bonus} bonus point${bonus == 1 ? '' : 's'}.`
						: `Not it — it was: ${answers[0]}`,
					for: questionIdentity(next)
				}
			});
			return;
		}
		const ok = GameState.IsAnswerAcceptable(given, game.getCurrentAnswers());
		// What the clue in front of them was worth — read before marking, which
		// jumps the clue index to the end of the puzzle.
		const points = game.isConnectionsTypeStage() ?
			Mechanics.IndexToPoints(game.clueIndex) : 1;
		const twoTeams = game.getNumTeams() > 1;
		const passes = twoTeams && (
			game.substage == GameState.SUBSTAGE_MAIN ||
			game.substage == GameState.SUBSTAGE_BUZZED);
		const next = ok ? game.getCorrect() : game.getWrong();
		const message =
			ok ? `Correct — ${points} point${points == 1 ? '' : 's'}.`
			: passes ? 'Not it — over to the other team.'
			: 'Not it.';
		this.setState({
			game: next,
			answerText: '',
			answerVerdict: { ok, message, for: questionIdentity(next) }
		});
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
			state.skillChoice);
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
		this.setState((state) => update(state, { game: { $set:
			state.game.getWallClick(index)
		}}));
	}
	handleChooseClick(index) {
		this.setState((state) => update(state, { game: { $set:
			state.game.getChoose(index)
		}}));
	}
	handleTimerChange(e) {
		const newVal = e.target.value;
		const isValid = TimerUI.ParseText(newVal) != null;
		e.target.setCustomValidity(isValid ? '' : 'Bad timer value.');
		this.setState((state) => update(state, { game: { $set:
			state.game.getChangeTimer(newVal)
		}}));
	}
	handleTimerStart(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getStartTimer()
		}}));
	}
	handleTimerStop(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getStopTimer()
		}}));
	}
	handleTimerReset(e) {
		e.target.blur();
		this.timerInput.current.setCustomValidity('');
		this.setState((state) => update(state, { game: { $set:
			state.game.getResetTimer()
		}}));
	}
	handlePrev(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getPrev()
		}}));
	}
	handleNext(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getNext()
		}}));
	}
	handleBack(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getBack()
		}}));
	}
	handleCorrect(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getCorrect()
		}}));
	}
	handleWrong(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getWrong()
		}}));
	}
	handleLeft(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getBuzz(0)
		}}));
	}
	handleRight(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getBuzz(1)
		}}));
	}
	handleTurn(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getTurn()
		}}));
	}
	handleReveal(e) {
		e.target.blur();
		this.setState((state) => update(state, { game: { $set:
			state.game.getReveal()
		}}));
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
				});
			})
			.catch(() => {
				this.isAdvancing = false;
			});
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
		const numTeams = game.getNumTeams();
		const columns = [];
		for (let i = 0; i < numTeams; i++) {
			const entries = log.filter((e) => e.team == i);
			columns.push(
				<div className="col" key={i}>
					<h5 className="mb-1">
						{game.teams[i].name}
						<span className="badge badge-info ml-2">{totals[i]}</span>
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
							<h5 className="modal-title">Pi Connect</h5>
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

							<h6 className="mt-3">Skill level</h6>
							<p className="text-muted mb-1">
								Sets the wall's clock, how many wrong guesses it allows and
								whether Reveal may finish it.
							</p>
							<div>{skillBoxes}</div>
							<p className="mb-1">
								<strong>{effectiveSkill.label}</strong>: {effectiveSkill.blurb}
							</p>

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
					`btn btn-md btn-success${timer.isValid() ? '' : ' disabled'}`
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
		const panel =
			(substage == GameState.SUBSTAGE_CHOOSE) ?
				<ChoosePanel numChoices={numPanelChoices} chosen={game.chosen} header={chooseHeader} onClick={this.handleChooseClick} />
			: (stage == GameState.STAGE_WALL) ?
				<WallPanel data={game.game.walls[game.puzzleIndex]} index={game.clueIndex} progressVal={progressVal} isRevealed={game.isRevealed} strikes={game.wall.strikes} lives={skill.lives} livesFrom={skill.livesFrom} skillLabel={skill.label} lifeToken={game.game.meta.wallLifeToken} selected={game.wall.selected} found={game.wall.found} onClick={this.handleWallClick} />
			: (this.state.game.isConnectionsTypeStage()) ?
				<ConnectionsPanel data={(stage == GameState.STAGE_CONNECTIONS) ? game.game.connections[game.puzzleIndex] : game.game.sequences[game.puzzleIndex]} index={game.clueIndex} progressVal={progressVal} isRevealed={game.isRevealed} isActive={isActive} />
			: (stage == GameState.STAGE_VOWELS) ?
				<VowelsPanel data={game.game.vowels[game.puzzleIndex]} index={game.clueIndex} isRevealed={game.isRevealed} showPuzzle={substage != GameState.SUBSTAGE_CATEGORY} />
			: null;

		const correctWrongDisabled = !game.isCorrectWrongEnabled();
		const leftRightDisabled = !game.isLeftRightEnabled();
		const buzzButtons = (numTeams > 1 &&
			stage == GameState.STAGE_VOWELS && (
				substage == GameState.SUBSTAGE_CATEGORY ||
				substage == GameState.SUBSTAGE_MAIN
			)) ? (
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
		) : null;
		const correctWrongButtons = [
			buzzButtons,
			<div className="btn-group mr-2" key="cw">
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
		];
		// The box goes once the puzzle is answered, but the verdict stays up so
		// the team can see what they scored.
		const isWallConnection = (game.stage == GameState.STAGE_WALL);
		const answerBox = (!game.isAnswerBoxEnabled()) ? null : (
			<React.Fragment>
				<div className="col">
					<input type="text" className="form-control"
						placeholder={isWallConnection ?
							'Name the connection, then press Enter or Check' :
							'Type the answer, then press Enter or Check'}
						value={this.state.answerText}
						onChange={this.handleAnswerChange}
						onKeyDown={this.handleAnswerKeyDown}
						autoComplete="off" autoCorrect="off" spellCheck={false} />
				</div>
				<div className="col-auto ml-2">
					<button type="button" className="btn btn-md btn-primary"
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
				<div className="col-auto ml-3 text-left" style={{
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
		const scoresModal = this.state.showScores ? this.renderScores() : null;
		const modal = this.state.showConfig ? [
			this.renderLauncher(),
			<div key="backdrop" className="modal-backdrop" style={{
				opacity: '0.6'
			}}>
			</div>
			] : null;

		return (
		<div className="container text-center d-flex flex-column" style={{
			maxWidth: '1000px',
			padding: '20px 35px 10px 35px',
			height: '100%'
		}}>
			{modal}
			{scoresModal}
			<div className="row">
				{teamCards}
			</div>
			{panel}
			{answerBar}
			{ (!this.state.notice) ? null : (
				<div className="row no-gutters">
					<div className="col text-center text-muted">
						{this.state.notice.text}
					</div>
				</div>
			) }
			<footer className="">
				<div className="btn-toolbar w-100">
					<div className="btn-group mr-2">
						{startStopButton}
						<button type="button" className="btn btn-md btn-primary" onClick={this.handleTimerReset}>
							Reset
						</button>
					</div>
					<div className="input-group mr-2">
						<input type="text" className={`form-control input-lg${timerRed ? ' text-danger' : ''}`} value={timer.getText()} readOnly={timer.isRunning()} onChange={this.handleTimerChange} ref={this.timerInput} style={{
							border: '0',
							width: '100px',
							fontSize: '32px',
							textAlign: 'center'
						}}/>
					</div>
					{correctWrongButtons}
					<div className="btn-group mr-2">
						<button type="button" className={`btn btn-md btn-info${game.isPrevEnabled() ? '' : ' disabled'}`} onClick={this.handlePrev}>
							Prev
						</button>
						<button type="button" className={`btn btn-md btn-primary${game.isNextEnabled() ? '' : ' disabled'}`} onClick={this.handleNext}>
							Next
						</button>
					</div>
					<div className="btn-group mr-2">
						<button type="button" className={`btn btn-md btn-info${game.isBackEnabled() ? '' : ' disabled'}`} onClick={this.handleBack}>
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
						<button type="button" className={`btn btn-md btn-warning${numTeams > 1 ? '' : ' disabled'}`} onClick={this.handleTurn}>
							Turn
						</button>
					</div>
					<div className="d-flex align-items-center ml-2" title={skill.blurb}>
						<span className="badge badge-info" style={{
							fontSize: '13px',
							padding: '7px 8px'
						}}>{skill.label}</span>
					</div>
					<div className="btn-group ml-2">
						<button type="button" className={`btn btn-md btn-info${game.isRevealEnabled() ? '' : ' disabled'}`} onClick={this.handleReveal}>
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
