// ---------------------------------------------------------------------------
// relay.mjs — the live table, and the authority for a game in progress.
//
// It holds the game itself and applies every move before anyone else sees it,
// using the very same game modules the browser plays with (GameState.js and
// Actions.js), so there is nothing to keep in step and no rule written twice.
// A move that changes nothing — answering out of turn, marking your own answer
// correct, reopening a puzzle already played, awarding yourself points — is
// refused here and never broadcast. Each device then plays the accepted moves
// in order, so every screen shows the same game, including one that joins late.
//
// It is bundled into one file by webpack (see webpack.relay.js), so the server
// needs a Node runtime and nothing else: no npm, no node_modules.
//
// Environment: LIVE_HOST (default 127.0.0.1), LIVE_PORT (default 8130).
// ---------------------------------------------------------------------------
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

import GameState from '../src/js/game/GameState.js';
import parseGame from '../src/js/game/ParseGame.js';
import { applyAction } from '../src/js/game/Actions.js';

const HOST = process.env.LIVE_HOST || '127.0.0.1';
const PORT = parseInt(process.env.LIVE_PORT || '8130', 10);
const ROLES = ['gm', 'team0', 'team1', 'watch'];
// 0, 1, I and O are left out: they are the characters people mistype.
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROOM_TTL = 600 * 1000;
const PING_EVERY = 15000;
const MAX_BODY = 2 * 1024 * 1024;
const ROLE_NAMES = { gm: 'the game master', team0: 'Team 1', team1: 'Team 2',
	watch: 'a watcher' };

const ROOMS = new Map();

function newCode() {
	for (;;) {
		let code = '';
		for (let i = 0; i < 4; i++)
			code += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
		if (!ROOMS.has(code))
			return code;
	}
}

function log(...parts) {
	console.log(parts.join(' '));
}

// ------------------------------------------------------------------- clients
class Client {
	constructor(id, role) {
		this.id = id;
		this.role = role;
		this.events = [];
		this.wake = null;
	}

	push(event, data) {
		this.events.push([event, data]);
		if (this.wake) {
			const wake = this.wake;
			this.wake = null;
			wake();
		}
	}

	// Wait for something to send, or for the ping interval to pass.
	drain(timeout) {
		if (this.events.length > 0)
			return Promise.resolve(this.take());
		return new Promise((resolve) => {
			const timer = setTimeout(() => {
				this.wake = null;
				resolve([]);
			}, timeout);
			this.wake = () => {
				clearTimeout(timer);
				resolve(this.take());
			};
		});
	}

	take() {
		const out = this.events;
		this.events = [];
		return out;
	}
}

// --------------------------------------------------------------------- rooms
class Room {
	constructor(code, spec, creatorRole, creatorId) {
		this.code = code;
		this.spec = spec;
		this.state = new GameState(parseGame(spec));
		// Every accepted move, so a device joining later replays the game and
		// arrives in step rather than at the beginning.
		this.log = [];
		this.clients = new Map();
		this.creator = creatorId;
		this.creatorRole = creatorRole;
		this.controller = creatorRole;
		this.gmRole = creatorRole === 'gm' ? 'gm' : null;
		this.seq = 0;
		this.touched = Date.now();
	}

	roster() {
		const roles = {};
		for (const client of this.clients.values())
			roles[client.role] = (roles[client.role] || 0) + 1;
		return { controller: this.controller, gmRole: this.gmRole,
			roles: roles, seq: this.seq };
	}

	broadcast(event, data, skip) {
		for (const client of this.clients.values()) {
			if (client.id !== skip)
				client.push(event, data);
		}
	}

	// The seat a device actually gets. Two devices asking for the same seat is
	// the usual accident — both launchers offer the game master — and refusing
	// the second leaves it playing a private game, so a taken seat is swapped.
	freeRole(want, isCreator) {
		const taken = new Set();
		for (const client of this.clients.values())
			taken.add(client.role);
		// The seat the host opened the table in belongs to the host. A device
		// joining before the host's own stream has connected would otherwise
		// take Team 1 off the player who set the table up.
		if (!isCreator && this.creatorRole)
			taken.add(this.creatorRole);
		if (!taken.has(want))
			return [want, null];
		if (want === 'gm') {
			for (const alt of ['team0', 'team1', 'watch'])
				if (!taken.has(alt))
					return [alt, want];
		}
		if (want === 'team0' || want === 'team1') {
			const other = want === 'team0' ? 'team1' : 'team0';
			if (!taken.has(other))
				return [other, want];
		}
		return ['watch', want];
	}

	// Who may play: whoever holds the controls, and a game master.
	mayAct(id) {
		const client = this.clients.get(id);
		if (!client)
			return null;
		if (client.role === this.controller)
			return client;
		if (this.gmRole && client.role === this.gmRole)
			return client;
		return null;
	}

	// Who may move the controls. The host does it — it watches the turn — so it
	// must be able to give them back to itself, which mayAct deliberately does
	// not allow or the host could play every turn.
	mayGiveControl(id) {
		const client = this.clients.get(id);
		if (!client)
			return null;
		if (this.creator && id === this.creator)
			return client;
		if (client.role === this.controller)
			return client;
		if (this.gmRole && client.role === this.gmRole)
			return client;
		return null;
	}

	takeControl(role) {
		this.controller = role;
		this.touched = Date.now();
	}

	// Hand the table on to the next game in the launcher's list. Only the host
	// asks for this, and only when the game it is playing is finished; the table
	// does the rest, so every device moves together. The move log starts again —
	// nothing in it belongs to the new game — and the controls go back to the
	// first team, which is who plays the new game's first question.
	advance(spec) {
		if (!spec || typeof spec !== 'object')
			return { error: 'no game to play' };
		let next = null;
		try {
			next = new GameState(parseGame(spec));
		} catch (err) {
			return { error: 'that game could not be read' };
		}
		this.spec = spec;
		this.state = next;
		this.log = [];
		this.seq += 1;
		this.controller = (next.getNumTeams() > 1) ? 'team0' :
			(this.gmRole || 'team0');
		this.touched = Date.now();
		this.broadcast('nextgame', spec);
		this.broadcast('replay', { actions: [] });
		this.broadcast('roster', this.roster());
		log(`table ${this.code}: next game — ` +
			`${next.getEnabledStages().length} round(s), ` +
			`controls -> ${this.controller}`);
		return { seq: this.seq };
	}

	// Apply a move. This is the whole point of the relay: nothing is broadcast
	// until it has been played here, and a move that changes nothing is refused.
	act(client, name, args) {
		const judged = (name === 'answer' || name === 'connection');
		const given = judged ?
			String((args || [])[0] == null ? '' : args[0]) : null;
		// Let the clock catch up first, so an expired wall refuses a click.
		// The time-based parts of the state move on their own, and the browser
		// drives them from its animation frame. The relay has no frames, so it
		// catches up here, before every move — and it must catch up on *all* of
		// them: `getUpdateWrongGuessPenalty` clears the wall's half-second
		// lockout after a wrong guess, and a relay that only ticked the clock
		// kept that lock forever and refused every later click. A wall nobody
		// can touch is what the household hit.
		this.state = this.state.getUpdateCurrTime()
			.getUpdateTimer().getUpdateWrongGuessPenalty();
		const before = this.state;
		const result = applyAction(before, name, judged ? [given] : args);
		if (!result.known)
			return { error: 'unknown action ' + name };
		if (result.game === before)
			return { error: 'that move is not allowed here' };
		this.state = result.game;
		this.seq += 1;
		// The judged moves go out with the relay's own verdict, never the one a
		// device sent.
		const sent = judged ?
			[given, result.verdict.ok, result.verdict.message] : (args || []);
		this.log.push({ action: name, args: sent });
		log(`table ${this.code}: ${client.role} played ${name}` +
			(judged ? ` (${result.verdict.ok ? 'right' : 'wrong'})` : '') +
			`, turn ${this.state.turn},` +
			` scores ${JSON.stringify(this.state.getTotals())}`);
		this.broadcast('action', { seq: this.seq, from: client.role,
			action: name, args: sent }, client.id);
		// The controls follow the turn, and the table moves them itself.
		// This was left to the host's browser and it did not happen: a buzz
		// from the team without the controls took the question while the
		// controls stayed put, so the team that had just buzzed could not
		// type its answer — and the other team could answer for it. Two
		// teams take it in turns; a one-team game keeps them on the game
		// master's seat, or on the playing team's.
		const want = (this.state.getNumTeams() > 1) ?
			(this.state.turn === 0 ? 'team0' : 'team1') :
			(this.gmRole || 'team0');
		if (want !== this.controller) {
			this.takeControl(want);
			// The move goes out first: a device that heard the roster
			// before the move would still be holding the old position.
			this.broadcast('roster', this.roster());
			log(`table ${this.code}: controls -> ${want}`);
		}
		this.touched = Date.now();
		return { seq: this.seq, verdict: result.verdict };
	}
}

// ---------------------------------------------------------------- publishing
// A game can be published two ways. tools/publish-game.sh runs the maker on the
// sender's machine and copies the result up over ssh; this is the door for an
// agent that has no ssh to the box. It posts a spec over HTTPS and the relay
// installs it, so a new game needs nothing but a password and curl.
//
// The relay holds the game to the rules the players' own screens enforce — it
// builds the game with the very modules the browser plays with, so a game
// refused here is one that would have failed in front of the household. It can
// also pull the pictures and music into the game file itself, which is what
// makes a published game self-contained: the maker does that with sharp and
// ffmpeg, and neither is on this box, so the files go in as they are.

const GAMES_DIR = process.env.GAMES_DIR ||
	'/var/www/connect.raguenaud.org/games/published';
const GAMES_INDEX = path.join(GAMES_DIR, 'index.json');
const GAMES_URL = process.env.GAMES_URL || 'games/published';
const MAX_GAME_BODY = 12 * 1024 * 1024;
const MAX_MEDIA_FILE = 8 * 1024 * 1024;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,60}$/;
const STAGE_NAMES = ['connections', 'sequences', 'wall', 'vowels'];

function slugify(name) {
	const slug = String(name || 'game').toLowerCase()
		.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
	return slug || 'game';
}

// The launcher reads this file, and publish-game.sh keeps it the same way:
// {name, file, description}, one entry a published game.
function readIndex() {
	try {
		const items = JSON.parse(fs.readFileSync(GAMES_INDEX, 'utf8'));
		return Array.isArray(items) ? items : [];
	} catch (err) {
		return [];
	}
}

function writeIndex(items) {
	// 664, not the umask's 644. publish-game.sh writes this file over ssh as
	// cedric and the relay writes it as www-data; both are in webdeploy, so the
	// group bit is what lets either one overwrite what the other wrote. Without
	// it the first API publish leaves the ssh path refused for good. It is a
	// chmod and not a mode on the write, because a mode is masked by the
	// process umask — 022 here — and lands 644 anyway.
	const temp = GAMES_INDEX + '.tmp';
	fs.writeFileSync(temp, JSON.stringify(items, null, 2));
	fs.renameSync(temp, GAMES_INDEX);
	fs.chmodSync(GAMES_INDEX, 0o664);
}

function entryFor(slug) {
	return GAMES_URL + '/' + slug + '.json';
}

function tileKind(tile) {
	if (typeof tile === 'string')
		return 'text';
	if (!tile || typeof tile !== 'object')
		return null;
	for (const kind of ['text', 'image', 'audio', 'html'])
		if (kind in tile)
			return kind;
	return null;
}

// What the maker and publish-game.sh refuse, refused here too. Every one of
// these would be silent on the players' screens: a wall that is not four groups
// of four, a sequence whose solution is its theme rather than its own fourth
// clue (the app marks the right answer wrong and accepts the theme), a vowel
// category of five words (the round reads four and moves on, so the fifth can
// never be reached).
function checkGame(game) {
	const errors = [];
	const warnings = [];
	if (!game || typeof game !== 'object' || Array.isArray(game))
		return { errors: ['the game must be a JSON object'], warnings };

	const meta = game.meta || {};
	const skill = meta.skill == null ? '' : String(meta.skill).toLowerCase();
	if (skill && !['easy', 'standard', 'hard'].includes(skill))
		errors.push('meta.skill must be easy, standard or hard');
	if (meta.teams != null && ![1, 2].includes(Number(meta.teams)))
		errors.push('meta.teams must be 1 or 2');
	if (Array.isArray(meta.stages) &&
		meta.stages.some((s) => !STAGE_NAMES.includes(String(s).toLowerCase())))
		errors.push('meta.stages may only name connections, sequences, wall, vowels');

	let rounds = 0;
	for (const round of ['connections', 'sequences']) {
		const list = game[round];
		if (list == null)
			continue;
		if (!Array.isArray(list)) {
			errors.push(round + ' must be a list');
			continue;
		}
		rounds += list.length;
		list.forEach((puzzle, i) => {
			const where = round + ' ' + (i + 1);
			if (!puzzle || typeof puzzle !== 'object')
				return errors.push(where + ' is not an object');
			if (!String(puzzle.solution == null ? '' : puzzle.solution).trim())
				errors.push(where + ' has no solution');
			if (!Array.isArray(puzzle.data) || puzzle.data.length !== 4)
				return errors.push(where + ' needs exactly 4 clues');
			puzzle.data.forEach((tile, j) => {
				const kind = tileKind(tile);
				if (!kind)
					return errors.push(where + ', clue ' + (j + 1) +
						' is not a clue (text, image, audio or html)');
				if (kind === 'image' || kind === 'audio') {
					const value = String(tile[kind]);
					if (!/^https?:/i.test(value) && !/^data:/i.test(value))
						errors.push(where + ', clue ' + (j + 1) + ' has a ' + kind +
							' that is neither a URL nor a data: URI');
				}
			});
			if (round !== 'sequences' || !Array.isArray(puzzle.data))
				return;
			const fourth = puzzle.data[3];
			const text = typeof fourth === 'string' ? fourth
				: (fourth && typeof fourth === 'object' ? fourth.text : null);
			const want = String(puzzle.solution == null ? '' : puzzle.solution).trim();
			if (typeof text === 'string' && text.trim() &&
				text.trim().toLowerCase() !== want.toLowerCase())
				errors.push(where + ': a sequence answers with its own fourth clue, so ' +
					'solution should be ' + JSON.stringify(text.trim()) +
					' rather than ' + JSON.stringify(want));
			if (typeof text !== 'string')
				warnings.push(where + ': the fourth clue is not text, so its solution ' +
					'cannot be checked against it');
		});
	}

	if (game.walls != null) {
		if (!Array.isArray(game.walls))
			errors.push('walls must be a list');
		else {
			rounds += game.walls.length;
			game.walls.forEach((wall, i) => {
				const where = 'wall ' + (i + 1);
				if (!wall || typeof wall !== 'object')
					return errors.push(where + ' is not an object');
				const groups = wall.groups || wall;
				if (!Array.isArray(groups) || groups.length !== 4)
					return errors.push(where + ' needs exactly 4 groups');
				const seen = new Set();
				groups.forEach((group, g) => {
					if (!group || typeof group !== 'object')
						return errors.push(where + ' group ' + (g + 1) + ' is not an object');
					const category = String(group.solution == null ? ''
						: group.solution).trim();
					if (!category)
						errors.push(where + ' group ' + (g + 1) + ' has no category');
					else {
						// A wall asks the player to *say* the connection, so it
						// has to be something that can be said. A sentence
						// cannot: the player covers too little of it, and the
						// answer is refused however right it is. The app's own
						// idea of a meaning-bearing word decides, so articles
						// and prepositions do not count against it.
						const words = GameState.AnswerTokens(category);
						if (words.length > 5)
							warnings.push(where + ' group ' + (g + 1) + ': the category is ' +
								words.length + ' words long and reads like a sentence, but ' +
								'the wall asks the player to say it. Keep the category a ' +
								'phrase — the show\u2019s own are two to four words — and put ' +
								'the longer wording, and any other wording a player might ' +
								'reach for, in an "accepts" list.');
					}
					if (!Array.isArray(group.data) || group.data.length !== 4)
						return errors.push(where + ' group ' + (g + 1) +
							' needs exactly 4 tiles');
					group.data.forEach((tile, j) => {
						const kind = tileKind(tile);
						if (!kind)
							errors.push(where + ' group ' + (g + 1) + ', tile ' + (j + 1) +
								' is not a clue');
						const text = typeof tile === 'string' ? tile
							: (tile && typeof tile === 'object' ? tile.text : null);
						if (typeof text !== 'string')
							return;
						const key = text.trim().toLowerCase();
						if (seen.has(key))
							warnings.push(where + ' repeats the tile ' +
								JSON.stringify(text.trim()));
						seen.add(key);
					});
				});
				if (wall.perm != null) {
					const perm = Array.isArray(wall.perm) ? wall.perm.map(Number) : null;
					const ok = perm && perm.length === 16 &&
						perm.slice(0).sort((a, b) => a - b).join(',') ===
						[...Array(16).keys()].join(',');
					if (!ok)
						errors.push(where + "'s perm must be the sixteen tile positions, " +
							'each of them once');
				}
			});
		}
	}

	if (game.vowels != null) {
		if (!Array.isArray(game.vowels))
			errors.push('vowels must be a list');
		else {
			rounds += game.vowels.length;
			game.vowels.forEach((category, i) => {
				const where = 'vowel category ' + (i + 1);
				if (!category || typeof category !== 'object')
					return errors.push(where + ' is not an object');
				if (!String(category.desc == null ? '' : category.desc).trim())
					errors.push(where + ' has no description');
				if (!Array.isArray(category.data) || category.data.length !== 4)
					return errors.push(where + ' needs exactly 4 words — the round reads ' +
						'four and moves on to the next category');
				category.data.forEach((item, j) => {
					const solution = typeof item === 'string' ? item
						: (item && typeof item === 'object' ? item.solution : null);
					if (!String(solution == null ? '' : solution).trim())
						errors.push(where + ', word ' + (j + 1) + ' has no answer');
					if (item && typeof item === 'object' && item.clue != null &&
						!String(item.clue).trim())
						errors.push(where + ', word ' + (j + 1) + ' has an empty clue');
				});
			});
		}
	}

	if (rounds === 0)
		errors.push('the game has no rounds at all');

	// The last word belongs to the app: if its own parser will not build the
	// game, nothing else matters. It is handed a copy, because parsing a game
	// is not a read — the parser shuffles the rounds and turns every tile into
	// a TileData object, in place — and the game that gets written is the one
	// that was validated.
	if (errors.length === 0) {
		try {
			const state = new GameState(parseGame(JSON.parse(JSON.stringify(game))));
			const stages = state.getEnabledStages();
			if (stages.length === 0)
				errors.push('none of the rounds in this game can be played');
			else
				warnings.push('the app reads it as ' +
					stages.map((s) => s.count + ' ' + s.name).join(', '));
		} catch (err) {
			errors.push('the app cannot read this game: ' + err.message);
		}
	}
	return { errors, warnings };
}

// A picture or a music clip, brought into the game file. The maker resizes and
// transcodes; here the file goes in as it came, so a game published this way
// carries whatever the sender's files weigh.
async function inlineOne(url, kind) {
	const response = await fetch(url, {
		redirect: 'follow',
		headers: { 'User-Agent': 'pi-connect-relay/1.0 (+connect.raguenaud.org)' }
	});
	if (!response.ok)
		throw new Error(url + ' answered ' + response.status);
	const type = (response.headers.get('content-type') || '').split(';')[0].trim();
	if (kind === 'audio' && !type.startsWith('audio/'))
		throw new Error(url + ' is ' + (type || 'of no known type') + ', not an audio ' +
			'file — the relay can only take a direct recording, not a page or a ' +
			'video service');
	if (kind === 'image' && type && !type.startsWith('image/'))
		throw new Error(url + ' is ' + type + ', not an image');
	const bytes = Buffer.from(await response.arrayBuffer());
	if (bytes.length === 0)
		throw new Error(url + ' is empty');
	if (bytes.length > MAX_MEDIA_FILE)
		throw new Error(url + ' is ' + Math.round(bytes.length / 1024) + ' KiB, over the ' +
			Math.round(MAX_MEDIA_FILE / 1024 / 1024) + ' MiB one file may be');
	return 'data:' + (type || (kind === 'audio' ? 'audio/mpeg' : 'image/png')) +
		';base64,' + bytes.toString('base64');
}

async function embedGame(game, warnings) {
	const tiles = [];
	for (const round of ['connections', 'sequences'])
		for (const puzzle of (game[round] || []))
			for (const tile of ((puzzle || {}).data || []))
				tiles.push(tile);
	for (const wall of (game.walls || []))
		for (const group of ((wall || {}).groups || []))
			for (const tile of ((group || {}).data || []))
				tiles.push(tile);
	let images = 0;
	let clips = 0;
	let bytes = 0;
	for (const tile of tiles) {
		if (!tile || typeof tile !== 'object')
			continue;
		for (const kind of ['image', 'audio']) {
			const value = tile[kind];
			if (typeof value !== 'string' || !/^https?:/i.test(value))
				continue;
			const data = await inlineOne(value, kind);
			bytes += data.length;
			if (kind === 'audio')
				clips++;
			else
				images++;
			tile[kind] = data;
			break;
		}
	}
	if (images || clips)
		warnings.push('pulled ' + images + ' picture' + (images === 1 ? '' : 's') +
			' and ' + clips + ' music clip' + (clips === 1 ? '' : 's') +
			' into the game (' + Math.round(bytes / 1024) + ' KiB), so it stands alone');
	return images + clips;
}

function publicHost(req) {
	const forwarded = String(req.headers['x-forwarded-host'] || '')
		.split(',')[0].trim();
	const host = forwarded || String(req.headers.host || '').trim();
	const name = host.split(':')[0];
	if (!name || name === 'localhost' || /^[0-9.]+$/.test(name))
		return 'connect.raguenaud.org';
	return name;
}

function playUrl(req, slug) {
	return 'https://' + publicHost(req) + '/?game=' + entryFor(slug);
}

// What the API is, for an agent that has found the address and nothing else.
const API_DOC = {
	service: 'pi-connect publishing API',
	site: 'https://connect.raguenaud.org/',
	auth: "the site's own password, as Basic auth: curl -u connect:<password>",
	endpoints: {
		'GET /api': 'this',
		'GET /api/games': 'the published games, and any files the index does not list',
		'GET /api/games/<slug>': 'one game, exactly as the site holds it',
		'POST /api/games': 'publish a game',
		'DELETE /api/games/<slug>': 'remove one'
	},
	post: {
		body: 'either {name, slug, description, skill, replace, embed, game}, or the ' +
			'game spec on its own with name, slug, desc and skill in the query string',
		name: 'what the launcher calls it (defaults to the slug)',
		slug: 'the file name: lowercase letters, digits and dashes',
		skill: 'easy, standard or hard — sets meta.skill without editing the spec',
		replace: 'true to overwrite a game of the same slug (default false: 409)',
		embed: 'true (the default) pulls remote pictures and music into the game ' +
			'file, so it stands alone; false leaves the URLs',
		answer: '201 with the slug, the play link and what it made of the game'
	},
	refuses: [
		'a wall that is not four groups of four tiles',
		'a sequence whose solution is its theme rather than its own fourth clue',
		'a vowel category that is not exactly four words',
		'a game with no rounds, or one the app cannot read',
		'a slug that would climb out of the games directory'
	],
	notes: [
		'the relay builds the game with the same modules the browser plays with, ' +
			'so a game it accepts is one the household can play',
		'it inlines media at the size it arrives: a heavy game says so in the reply',
		'no resizing or transcoding happens here (no sharp, no ffmpeg) — for a game ' +
			'with pictures, tools/publish-game.sh makes a lighter file'
	]
};

function apiDoc(req, res) {
	sendJson(res, 200, Object.assign({}, API_DOC, {
		dir: GAMES_DIR,
		games: readIndex().length
	}));
}

function listGames(req, res) {
	const items = readIndex();
	const listed = new Set(items.map((i) => String(i.file || '')));
	let files = [];
	try {
		files = fs.readdirSync(GAMES_DIR)
			.filter((f) => f.endsWith('.json') && f !== 'index.json');
	} catch (err) {
		files = [];
	}
	const orphans = files.filter((f) => !listed.has(entryFor(f.slice(0, -5))));
	sendJson(res, 200, {
		games: items.map((item) => {
			const slug = String(item.file || '').split('/').pop().slice(0, -5);
			let bytes = null;
			try {
				bytes = fs.statSync(path.join(GAMES_DIR, slug + '.json')).size;
			} catch (err) {
				bytes = null;
			}
			return { slug, name: item.name, description: item.description, bytes,
				file: item.file,
				play: 'https://' + publicHost(req) + '/?game=' + item.file };
		}),
		orphans,
		dir: GAMES_DIR
	});
}

function getGame(req, res, slug) {
	if (!SLUG_RE.test(slug))
		return sendJson(res, 400, { error: 'that is not a slug' });
	let text;
	try {
		text = fs.readFileSync(path.join(GAMES_DIR, slug + '.json'), 'utf8');
	} catch (err) {
		return sendJson(res, 404, { error: 'no game called ' + slug });
	}
	res.writeHead(200, { 'Content-Type': 'application/json',
		'Cache-Control': 'no-store' });
	res.end(text);
}

function removeGame(req, res, slug) {
	if (!SLUG_RE.test(slug))
		return sendJson(res, 400, { error: 'that is not a slug' });
	const file = path.join(GAMES_DIR, slug + '.json');
	if (!fs.existsSync(file))
		return sendJson(res, 404, { error: 'no game called ' + slug });
	fs.unlinkSync(file);
	const items = readIndex().filter((i) => String(i.file || '') !== entryFor(slug));
	writeIndex(items);
	log('game ' + slug + ': removed, ' + items.length + ' published game(s) left');
	sendJson(res, 200, { removed: slug, games: items.length });
}

// The body is either the envelope {name, slug, description, skill, embed, game}
// or the game spec on its own, with the rest in the query string — so an agent
// can post the file it just wrote without wrapping it in anything.
async function publishGame(req, res, url) {
	const body = await readJson(req, MAX_GAME_BODY);
	if (!body)
		return sendJson(res, 413, { error: 'the body is not JSON, or is over ' +
			Math.round(MAX_GAME_BODY / 1024 / 1024) + ' MiB' });
	const envelope = (body.game && typeof body.game === 'object' &&
		!Array.isArray(body.game)) ? body : { game: body };
	const game = envelope.game;
	if (!game || typeof game !== 'object' || Array.isArray(game))
		return sendJson(res, 400, { error: 'no game in the body' });

	const query = url.searchParams;
	const name = String(envelope.name || query.get('name') || '').trim();
	const slug = String(envelope.slug || query.get('slug') || slugify(name))
		.trim().toLowerCase();
	if (!SLUG_RE.test(slug))
		return sendJson(res, 400, { error: 'a slug is lowercase letters, digits and ' +
			'dashes, starting with a letter or digit — ' + JSON.stringify(slug) +
			' will not do' });
	const description = String(envelope.description || envelope.desc ||
		query.get('desc') ||
		'Added by the publishing API on ' + new Date().toISOString().slice(0, 10)).trim();
	const skill = String(envelope.skill || query.get('skill') || '').trim().toLowerCase();
	if (skill && !['easy', 'standard', 'hard'].includes(skill))
		return sendJson(res, 400, { error: 'skill must be easy, standard or hard' });
	if (skill)
		game.meta = Object.assign({}, game.meta, { skill: skill });
	const replace = envelope.replace === true || query.get('replace') === 'true';
	const embed = envelope.embed !== false && query.get('embed') !== 'false';

	const file = path.join(GAMES_DIR, slug + '.json');
	const existed = fs.existsSync(file);
	if (existed && !replace)
		return sendJson(res, 409, { error: 'a game called ' + slug + ' is already ' +
			'published', hint: 'send "replace": true to overwrite it' });

	const verdict = checkGame(game);
	if (verdict.errors.length)
		return sendJson(res, 400, { error: 'this game would not play',
			problems: verdict.errors });
	if (embed) {
		try {
			await embedGame(game, verdict.warnings);
		} catch (err) {
			return sendJson(res, 400, { error: 'could not bring the media into the ' +
				'game: ' + err.message });
		}
	}

	const text = JSON.stringify(game, null, 1);
	const bytes = Buffer.byteLength(text);
	if (bytes > 3 * 1024 * 1024)
		verdict.warnings.push('the game is ' + (bytes / 1024 / 1024).toFixed(1) +
			' MiB, and every device at the table downloads all of it. The maker ' +
			'shrinks pictures to 256px and transcodes music, which needs sharp and ' +
			'ffmpeg and neither is on this box — so send smaller files, or build ' +
			'the game with tools/publish-game.sh and post the result here.');
	if (bytes > MAX_GAME_BODY)
		return sendJson(res, 413, { error: 'the game is ' + Math.round(bytes / 1024 / 1024) +
			' MiB, over the ' + Math.round(MAX_GAME_BODY / 1024 / 1024) + ' MiB it may be' });
	// Same reason as writeIndex: a game written here must stay writable by the
	// ssh publishing path, and the other way round.
	const temp = file + '.tmp';
	fs.writeFileSync(temp, text);
	fs.renameSync(temp, file);
	fs.chmodSync(file, 0o664);

	const items = readIndex().filter((i) => String(i.file || '') !== entryFor(slug));
	items.push({ name: name || slug, file: entryFor(slug), description });
	writeIndex(items);

	log('game ' + slug + ': ' + (existed ? 'replaced' : 'published') + ', ' + bytes +
		' bytes, ' + items.length + ' published game(s)');
	sendJson(res, existed ? 200 : 201, {
		slug, name: name || slug, description,
		file: entryFor(slug), bytes, games: items.length,
		play: playUrl(req, slug),
		launcher: 'https://' + publicHost(req) + '/',
		warnings: verdict.warnings
	});
}

// ---------------------------------------------------------------------- http
function sendJson(res, code, body) {
	const text = JSON.stringify(body);
	res.writeHead(code, { 'Content-Type': 'application/json',
		'Cache-Control': 'no-store', 'Content-Length': Buffer.byteLength(text) });
	res.end(text);
}

function readJson(req, limit = MAX_BODY) {
	return new Promise((resolve) => {
		let size = 0;
		const parts = [];
		req.on('data', (chunk) => {
			size += chunk.length;
			if (size > limit) {
				req.destroy();
				resolve(null);
				return;
			}
			parts.push(chunk);
		});
		req.on('end', () => {
			try {
				resolve(JSON.parse(Buffer.concat(parts).toString('utf8')));
			} catch (err) {
				resolve(null);
			}
		});
		req.on('error', () => resolve(null));
	});
}

function roomFor(code, res) {
	const room = ROOMS.get(String(code || '').toUpperCase());
	if (!room) {
		sendJson(res, 404, { error: 'no such table' });
		return null;
	}
	return room;
}

async function create(req, res) {
	const body = await readJson(req);
	if (!body || typeof body.game !== 'object' || body.game === null)
		return sendJson(res, 400, { error: 'no game to play' });
	let role = body.role;
	if (!ROLES.includes(role))
		role = 'gm';
	const wanted = String(body.code || '').trim().toUpperCase();
	let code = wanted;
	if (code) {
		if (!/^[A-Z0-9]{3,6}$/.test(code))
			return sendJson(res, 400,
				{ error: 'a code is three to six letters or digits' });
		if (ROOMS.has(code))
			return sendJson(res, 409,
				{ error: `the code ${code} is already in use` });
	} else {
		code = newCode();
	}
	const id = crypto.randomBytes(8).toString('hex');
	const room = new Room(code, body.game, role, id);
	ROOMS.set(code, room);
	log(`table ${code}: opened by ${id} as ${role}`);
	sendJson(res, 200, { room: code, id: id, role: role,
		controller: room.controller, gmRole: room.gmRole });
}

async function action(req, res) {
	const body = await readJson(req);
	if (!body)
		return sendJson(res, 400, { error: 'no body' });
	const room = roomFor(body.room, res);
	if (!room)
		return;
	// Handing the table on to the next game is the host's job, and it is not a
	// move: it replaces the game rather than playing it.
	if (String(body.action || '') === 'advance') {
		if (body.id !== room.creator) {
			log(`table ${room.code}: ${body.id} may not change the game`);
			return sendJson(res, 403, { error: 'not yours to change' });
		}
		const moved = room.advance(body.args ? body.args[0] : null);
		if (moved.error) {
			log(`table ${room.code}: refused the next game — ${moved.error}`);
			return sendJson(res, 409, { error: moved.error });
		}
		return sendJson(res, 200, { seq: moved.seq });
	}
	// A buzz is a race between the teams rather than a move by whoever holds
	// the controls, so either team at the table may send one: whichever the
	// relay hears first takes the question, and the game itself refuses a buzz
	// that the round does not allow.
	if (String(body.action || '') === 'buzz') {
		const client = room.clients.get(body.id);
		if (!client || (client.role !== 'team0' && client.role !== 'team1')) {
			log(`table ${room.code}: ${body.id} may not buzz`);
			return sendJson(res, 403, { error: 'not yours to buzz' });
		}
		// The buzz belongs to the seat that pressed, never to what the
		// device asked for: a device must not buzz for the other team.
		const result = room.act(client, 'buzz',
			[client.role === 'team1' ? 1 : 0]);
		if (result.error) {
			log(`table ${room.code}: refused buzz from ${client.role}` +
				` — ${result.error}`);
			return sendJson(res, 409, { error: result.error });
		}
		return sendJson(res, 200, { seq: result.seq });
	}
	const who = room.mayAct(body.id);
	if (!who) {
		log(`table ${room.code}: ${body.id} is not allowed to play`);
		return sendJson(res, 403, { error: 'not yours to play' });
	}
	const result = room.act(who, String(body.action || ''), body.args || []);
	if (result.error) {
		log(`table ${room.code}: refused ${body.action} from ${who.role}` +
			` — ${result.error}`);
		return sendJson(res, 409, { error: result.error });
	}
	sendJson(res, 200, { seq: result.seq });
}

async function control(req, res) {
	const body = await readJson(req);
	if (!body)
		return sendJson(res, 400, { error: 'no body' });
	const room = roomFor(body.room, res);
	if (!room)
		return;
	if (!room.mayGiveControl(body.id)) {
		log(`table ${room.code}: ${body.id} may not move the controls` +
			` (controller is ${room.controller})`);
		return sendJson(res, 403, { error: 'not yours to give' });
	}
	if (!ROLES.includes(body.to))
		return sendJson(res, 400, { error: 'unknown role' });
	room.takeControl(body.to);
	room.broadcast('roster', room.roster());
	log(`table ${room.code}: controls -> ${body.to}`);
	sendJson(res, 200, { controller: body.to });
}

async function lookup(req, res) {
	const body = await readJson(req);
	if (!body)
		return sendJson(res, 400, { error: 'no body' });
	const room = roomFor(body.room, res);
	if (!room)
		return;
	sendJson(res, 200, Object.assign({ ok: true, code: room.code },
		room.roster()));
}

function events(req, res, query) {
	const room = roomFor(query.get('room'), res);
	if (!room)
		return;
	let role = query.get('role') || 'watch';
	if (!ROLES.includes(role))
		role = 'watch';
	let id = query.get('id') || '';
	let moved = null;
	const known = id && room.clients.has(id);
	if (!known) {
		[id, moved] = [id || crypto.randomBytes(8).toString('hex'), null];
		const [seat, from] = room.freeRole(role, id === room.creator);
		role = seat;
		moved = from;
	}
	const client = new Client(id, role);
	room.clients.set(id, client);
	room.touched = Date.now();

	res.writeHead(200, { 'Content-Type': 'text/event-stream',
		'Cache-Control': 'no-store', 'Connection': 'keep-alive',
		'X-Accel-Buffering': 'no' });

	client.push('hello', { id: id, role: role, code: room.code,
		controller: room.controller, gmRole: room.gmRole, movedFrom: moved });
	client.push('game', room.spec);
	client.push('replay', { actions: room.log });
	client.push('roster', room.roster());
	log(`table ${room.code}: ${id} is ${role}` +
		(moved ? ` (asked for ${moved})` : '') +
		`, roles now ${JSON.stringify(room.roster().roles)}`);
	room.broadcast('roster', room.roster(), id);

	let closed = false;
	const close = () => {
		if (closed)
			return;
		closed = true;
		room.clients.delete(id);
		room.broadcast('roster', room.roster());
		log(`table ${room.code}: ${id} left, roles now ` +
			JSON.stringify(room.roster().roles));
	};
	req.on('close', close);
	res.on('close', close);

	(async () => {
		for (;;) {
			const pending = await client.drain(PING_EVERY);
			if (closed)
				return;
			if (pending.length === 0) {
				res.write(': ping\n\n');
				continue;
			}
			for (const [event, data] of pending) {
				if (closed)
					return;
				res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
			}
		}
	})().catch(() => close());
}

const server = http.createServer((req, res) => {
	const url = new URL(req.url, 'http://localhost');
	const path = url.pathname;
	if (req.method === 'GET' && path === '/live/health')
		return sendJson(res, 200, { ok: true, rooms: ROOMS.size });
	if (req.method === 'GET' && path === '/live/events')
		return events(req, res, url.searchParams);
	if (req.method === 'GET' && (path === '/api' || path === '/api/'))
		return apiDoc(req, res);
	if (path === '/api/games' || path.startsWith('/api/games/')) {
		const slug = decodeURIComponent(path.slice('/api/games/'.length));
		if (req.method === 'GET' && !slug)
			return listGames(req, res);
		if (req.method === 'GET' && slug)
			return getGame(req, res, slug);
		if (req.method === 'POST' && !slug)
			return publishGame(req, res, url).catch(() => sendJson(res, 500, {}));
		if (req.method === 'DELETE' && slug)
			return removeGame(req, res, slug);
		return sendJson(res, 405, { error: 'not allowed' });
	}
	if (req.method === 'POST') {
		if (path === '/live/create')
			return create(req, res).catch(() => sendJson(res, 500, {}));
		if (path === '/live/action')
			return action(req, res).catch(() => sendJson(res, 500, {}));
		if (path === '/live/control')
			return control(req, res).catch(() => sendJson(res, 500, {}));
		if (path === '/live/lookup')
			return lookup(req, res).catch(() => sendJson(res, 500, {}));
	}
	sendJson(res, 404, { error: 'not found' });
});

setInterval(() => {
	const now = Date.now();
	for (const [code, room] of ROOMS) {
		if (room.clients.size === 0 && now - room.touched > ROOM_TTL) {
			ROOMS.delete(code);
			log(`table ${code}: forgotten (idle)`);
		}
	}
}, 60000).unref();

server.listen(PORT, HOST, () => {
	log(`connect-live on ${HOST}:${PORT}`);
});
