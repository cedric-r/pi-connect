import GameState from './GameState.js';
import Mechanics from './Mechanics.js';

// One place where a move becomes the next position, so the browser and the relay
// can never disagree about what a move means.
//
// Returns { game, verdict, known }. `known` is false for an action this build
// does not implement. `verdict` is set only for the moves that are *judged*
// rather than mechanical — a typed answer, or naming the connection behind a
// wall group — and it is worked out from the position *before* the move, so the
// caller can show what was scored.
//
// A caller may pass a verdict in (args[1], args[2]) to use that instead of
// grading locally. The relay does exactly that after grading for itself, so
// every device marks an answer the same way — and a device that sends a verdict
// of its own cannot make anyone else believe it.
export function applyAction(game, name, args) {
	args = args || [];
	let next = null;
	let verdict = null;
	switch (name) {
		case 'choose': next = game.getChoose(args[0]); break;
		case 'correct': next = game.getCorrect(); break;
		case 'wrong': next = game.getWrong(); break;
		case 'next': next = game.getNext(); break;
		case 'prev': next = game.getPrev(); break;
		case 'back': next = game.getBack(); break;
		case 'turn': next = game.getTurn(); break;
		case 'reveal': next = game.getReveal(); break;
		case 'buzz': next = game.getBuzz(args[0]); break;
		case 'wallClick': next = game.getWallClick(args[0]); break;
		case 'startTimer': next = game.getStartTimer(); break;
		case 'stopTimer': next = game.getStopTimer(); break;
		case 'resetTimer': next = game.getResetTimer(); break;
		case 'timer': next = game.getChangeTimer(String(args[0])); break;
		case 'skipConnection': next = game.getWallConnectionSkip(); break;
		case 'answer': {
			const given = String(args[0] == null ? '' : args[0]);
			verdict = judgeAnswer(game, given,
				typeof args[1] == 'boolean' ? args[1] : null);
			next = verdict.ok ? game.getCorrect() : game.getWrong();
			break;
		}
		case 'connection': {
			const given = String(args[0] == null ? '' : args[0]);
			verdict = judgeConnection(game, given,
				typeof args[1] == 'boolean' ? args[1] : null);
			next = game.getWallConnectionCheck(given);
			break;
		}
		default:
			return { game: game, verdict: null, known: false };
	}
	return { game: next, verdict: verdict, known: true };
}

// What a typed answer is worth, and what to say about it. The points are read
// from the clue in front of the team, before marking — marking jumps the clue
// index to the end of the puzzle.
function judgeAnswer(game, given, forced) {
	const ok = (forced == null) ?
		GameState.IsAnswerAcceptable(given, game.getCurrentAnswers()) : forced;
	const points = game.isConnectionsTypeStage() ?
		Mechanics.IndexToPoints(game.clueIndex) : 1;
	const twoTeams = game.getNumTeams() > 1;
	const passes = twoTeams && (
		game.substage == GameState.SUBSTAGE_MAIN ||
		game.substage == GameState.SUBSTAGE_BUZZED);
	// A right answer goes straight back to the board, so the solution goes in
	// the verdict — it is the one thing the reveal would have shown.
	const solution = ok ? game.getCurrentSolutionText() : '';
	const message = ok ?
		`Correct — ${points} point${points == 1 ? '' : 's'}.` +
			(solution ? ` It was: ${solution}.` : '')
		: passes ? 'Not it — over to the other team.' : 'Not it.';
	return { ok: ok, message: message, given: given };
}

// Naming the connection behind a wall group is a bonus, not the group itself.
function judgeConnection(game, given, forced) {
	const answers = game.getWallConnectionAnswers();
	const ok = (forced == null) ?
		GameState.IsAnswerAcceptable(given, answers) : forced;
	const bonus = game.getWallConnectionBonus();
	const message = ok ?
		`Correct — ${bonus} bonus point${bonus == 1 ? '' : 's'}.`
		: `Not it — it was: ${answers[0]}`;
	return { ok: ok, message: message, given: given };
}

export default applyAction;
