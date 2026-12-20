// Does a round hand the next pick to the other player, exactly once?
import GameState from './GameState.mjs';

const wall = (n) => ({
	perm: [...Array(16).keys()],
	groups: [0, 1, 2, 3].map((g) => ({
		solution: `group ${g} of wall ${n}`,
		data: [0, 1, 2, 3].map((c) => `w${n} g${g} t${c}`)
	}))
});
const clue = (s) => ({ solution: s, data: ['a', 'b', 'c', 'd'].map((t) => ({ text: t })) });

const game = {
	meta: { teams: 2, gm: false, stages: ['connections', 'wall'] },
	connections: [clue('first'), clue('second')],
	sequences: [],
	walls: [wall(1)],
	vowels: []
};

const say = (label, s) => console.log(
	`  ${label.padEnd(34)} turn=${s.turn} substage=${s.substage} stage=${s.stage}` +
	` scores=${JSON.stringify(s.getTotals())}`);

let fails = 0;
const want = (label, got, expect) => {
	const ok = got === expect;
	if (!ok)
		fails++;
	console.log(`${ok ? 'ok  ' : 'FAIL'} ${label.padEnd(46)} ${got} (want ${expect})`);
};

console.log('A two-team game, the board first:');
let s = new GameState(game);
say('at the board', s);
want('starts on team 1', s.turn, 0);

s = s.getChoose(0);
say('team 1 picks a connection', s);

s = s.getCorrect();
say('team 1 answers it right', s);
want('the turn moved to team 2', s.turn, 1);
want('the points went to team 1', s.getTotals()[0], 5);

s = s.getBack();
say('back to the board', s);
want('the board did not move it again', s.turn, 1);

s = s.getChoose(1);
s = s.getWrong();
s = s.getWrong();
say('team 2 misses twice', s);
want('two misses hand it back', s.turn, 0);

s = s.getBack();
s = s.getEnterStage(GameState.STAGE_WALL);
s = s.getChoose(0);
say('team 1 opens the wall', s);
want('the wall starts on team 1', s.turn, 0);

for (let g = 0; g < 4; g++)
	for (let c = 0; c < 4; c++)
		s = s.getWallClick(g * 4 + c);
say('team 1 finishes the wall', s);
want('all four groups are in', s.wall.found.length, 4);
want('finishing the wall handed over', s.turn, 1);
want('the wall points went to team 1', s.getTotals()[0] > 5, true);

s = s.getBack();
say('back to the board', s);
want('the board did not move it again', s.turn, 1);

// A wall finished by Reveal hands over too.
let r = new GameState(game).getEnterStage(GameState.STAGE_WALL).getChoose(0);
r = r.getReveal();
want('Reveal finishing the wall handed over', r.turn, 1);
want('Reveal filled the wall in', r.wall.found.length, 4);

// One team never changes turn.
let one = new GameState({ ...game, meta: { teams: 1, gm: false, stages: ['connections'] } });
one = one.getChoose(0).getCorrect().getBack();
want('a one-team game stays put', one.turn, 0);

console.log(fails === 0 ? '\nall good' : `\n${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
