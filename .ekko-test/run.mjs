// Does the turn keep alternating through the sequences round, and through a
// question the first team missed?
import GameState from './GameState.mjs';

const clue = (s) => ({ solution: s, data: ['a', 'b', 'c', 'd'].map((t) => ({ text: t })) });

const game = {
	meta: { teams: 2, gm: false, stages: ['connections', 'sequences'] },
	connections: [clue('c1'), clue('c2')],
	sequences: [clue('s1'), clue('s2')],
	walls: [],
	vowels: []
};

let fails = 0;
const want = (label, got, expect) => {
	const ok = got === expect;
	if (!ok)
		fails++;
	console.log(`${ok ? 'ok  ' : 'FAIL'} ${label.padEnd(52)} ${got} (want ${expect})`);
};
const say = (label, s) => console.log(
	`     ${label.padEnd(52)} turn=${s.turn} stage=${s.stage} substage=${s.substage}`);

let s = new GameState(game);
console.log('connections, one each:');
s = s.getChoose(0).getCorrect().getBack();
say('team 1 answers a connection', s);
want('turn is team 2', s.turn, 1);
s = s.getChoose(1).getCorrect().getBack();
say('team 2 answers a connection', s);
want('turn is team 1 again', s.turn, 0);

console.log('\nthe sequences round:');
s = s.getEnterStage(GameState.STAGE_SEQUENCES);
say('at the sequences board', s);
s = s.getChoose(0);
say('team 1 picks a sequence', s);
s = s.getCorrect();
say('team 1 answers it', s);
want('turn is team 2', s.turn, 1);
s = s.getBack();
say('back at the board', s);
want('board did not move it again', s.turn, 1);
s = s.getChoose(1);
say('team 2 picks a sequence', s);
s = s.getCorrect();
say('team 2 answers it', s);
want('turn is team 1 again', s.turn, 0);

console.log('\na question team 1 misses, team 2 answers:');
let t = new GameState(game).getEnterStage(GameState.STAGE_SEQUENCES);
t = t.getChoose(0);
t = t.getWrong();
say('team 1 misses it', t);
want('the pass went to team 2', t.turn, 1);
want('and it is the second go', t.substage, GameState.SUBSTAGE_SECONDARY);
t = t.getCorrect();
say('team 2 answers the pass', t);
want('team 2 chooses next', t.turn, 1);
t = t.getBack().getChoose(1).getCorrect();
say('team 2 answers its own question', t);
want('turn is back to team 1', t.turn, 0);

console.log('\nboth teams miss:');
let u = new GameState(game).getEnterStage(GameState.STAGE_SEQUENCES);
u = u.getChoose(0).getWrong().getWrong();
say('team 1 then team 2 miss', u);
want('team 2 chooses next', u.turn, 1);
u = u.getBack().getChoose(1).getCorrect();
say('team 2 answers its own question', u);
want('turn is back to team 1', u.turn, 0);

console.log(fails === 0 ? '\nall good' : `\n${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
