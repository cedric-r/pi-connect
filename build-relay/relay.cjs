/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		var getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/concatenation wrap */
/******/ 	// wrap a concatenated module body as a lazy, memoized accessor; mod is
/******/ 	// set before the body runs so re-entrant calls (require cycles) observe
/******/ 	// the partial exports like Node.js
/******/ 	__webpack_require__.cw = (body) => {
/******/ 		var mod;
/******/ 		return () => {
/******/ 			if (body) {
/******/ 				var fn = body;
/******/ 				body = 0;
/******/ 				mod = { exports: {} };
/******/ 				fn.call(mod.exports, mod, mod.exports);
/******/ 			}
/******/ 			return mod.exports;
/******/ 		};
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/************************************************************************/

// MODULE: ./node_modules/immutability-helper/index.js
var immutability_helper_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module, exports) => {

Object.defineProperty(exports, "__esModule", ({ value: true }));
function stringifiable(obj) {
    // Safely stringify Object.create(null)
    /* istanbul ignore next */
    return typeof obj === 'object' && !('toString' in obj) ?
        Object.prototype.toString.call(obj).slice(8, -1) :
        obj;
}
var isProduction = typeof process === 'object' && "production" === 'production';
function invariant(condition, message) {
    if (!condition) {
        /* istanbul ignore next */
        if (isProduction) {
            throw new Error('Invariant failed');
        }
        throw new Error(message());
    }
}
exports.invariant = invariant;
var hasOwnProperty = Object.prototype.hasOwnProperty;
var splice = Array.prototype.splice;
var toString = Object.prototype.toString;
function type(obj) {
    return toString.call(obj).slice(8, -1);
}
var assign = Object.assign || /* istanbul ignore next */ (function (target, source) {
    getAllKeys(source).forEach(function (key) {
        if (hasOwnProperty.call(source, key)) {
            target[key] = source[key];
        }
    });
    return target;
});
var getAllKeys = typeof Object.getOwnPropertySymbols === 'function'
    ? function (obj) { return Object.keys(obj).concat(Object.getOwnPropertySymbols(obj)); }
    /* istanbul ignore next */
    : function (obj) { return Object.keys(obj); };
function copy(object) {
    return Array.isArray(object)
        ? assign(object.constructor(object.length), object)
        : (type(object) === 'Map')
            ? new Map(object)
            : (type(object) === 'Set')
                ? new Set(object)
                : (object && typeof object === 'object')
                    ? assign(Object.create(Object.getPrototypeOf(object)), object)
                    /* istanbul ignore next */
                    : object;
}
var Context = /** @class */ (function () {
    function Context() {
        this.commands = assign({}, defaultCommands);
        this.update = this.update.bind(this);
        // Deprecated: update.extend, update.isEquals and update.newContext
        this.update.extend = this.extend = this.extend.bind(this);
        this.update.isEquals = function (x, y) { return x === y; };
        this.update.newContext = function () { return new Context().update; };
    }
    Object.defineProperty(Context.prototype, "isEquals", {
        get: function () {
            return this.update.isEquals;
        },
        set: function (value) {
            this.update.isEquals = value;
        },
        enumerable: true,
        configurable: true
    });
    Context.prototype.extend = function (directive, fn) {
        this.commands[directive] = fn;
    };
    Context.prototype.update = function (object, $spec) {
        var _this = this;
        var spec = (typeof $spec === 'function') ? { $apply: $spec } : $spec;
        if (!(Array.isArray(object) && Array.isArray(spec))) {
            invariant(!Array.isArray(spec), function () { return "update(): You provided an invalid spec to update(). The spec may " +
                "not contain an array except as the value of $set, $push, $unshift, " +
                "$splice or any custom command allowing an array value."; });
        }
        invariant(typeof spec === 'object' && spec !== null, function () { return "update(): You provided an invalid spec to update(). The spec and " +
            "every included key path must be plain objects containing one of the " +
            ("following commands: " + Object.keys(_this.commands).join(', ') + "."); });
        var nextObject = object;
        getAllKeys(spec).forEach(function (key) {
            if (hasOwnProperty.call(_this.commands, key)) {
                var objectWasNextObject = object === nextObject;
                nextObject = _this.commands[key](spec[key], nextObject, spec, object);
                if (objectWasNextObject && _this.isEquals(nextObject, object)) {
                    nextObject = object;
                }
            }
            else {
                var nextValueForKey = type(object) === 'Map'
                    ? _this.update(object.get(key), spec[key])
                    : _this.update(object[key], spec[key]);
                var nextObjectValue = type(nextObject) === 'Map'
                    ? nextObject.get(key)
                    : nextObject[key];
                if (!_this.isEquals(nextValueForKey, nextObjectValue)
                    || typeof nextValueForKey === 'undefined'
                        && !hasOwnProperty.call(object, key)) {
                    if (nextObject === object) {
                        nextObject = copy(object);
                    }
                    if (type(nextObject) === 'Map') {
                        nextObject.set(key, nextValueForKey);
                    }
                    else {
                        nextObject[key] = nextValueForKey;
                    }
                }
            }
        });
        return nextObject;
    };
    return Context;
}());
exports.Context = Context;
var defaultCommands = {
    $push: function (value, nextObject, spec) {
        invariantPushAndUnshift(nextObject, spec, '$push');
        return value.length ? nextObject.concat(value) : nextObject;
    },
    $unshift: function (value, nextObject, spec) {
        invariantPushAndUnshift(nextObject, spec, '$unshift');
        return value.length ? value.concat(nextObject) : nextObject;
    },
    $splice: function (value, nextObject, spec, originalObject) {
        invariantSplices(nextObject, spec);
        value.forEach(function (args) {
            invariantSplice(args);
            if (nextObject === originalObject && args.length) {
                nextObject = copy(originalObject);
            }
            splice.apply(nextObject, args);
        });
        return nextObject;
    },
    $set: function (value, _nextObject, spec) {
        invariantSet(spec);
        return value;
    },
    $toggle: function (targets, nextObject) {
        invariantSpecArray(targets, '$toggle');
        var nextObjectCopy = targets.length ? copy(nextObject) : nextObject;
        targets.forEach(function (target) {
            nextObjectCopy[target] = !nextObject[target];
        });
        return nextObjectCopy;
    },
    $unset: function (value, nextObject, _spec, originalObject) {
        invariantSpecArray(value, '$unset');
        value.forEach(function (key) {
            if (Object.hasOwnProperty.call(nextObject, key)) {
                if (nextObject === originalObject) {
                    nextObject = copy(originalObject);
                }
                delete nextObject[key];
            }
        });
        return nextObject;
    },
    $add: function (values, nextObject, _spec, originalObject) {
        invariantMapOrSet(nextObject, '$add');
        invariantSpecArray(values, '$add');
        if (type(nextObject) === 'Map') {
            values.forEach(function (_a) {
                var key = _a[0], value = _a[1];
                if (nextObject === originalObject && nextObject.get(key) !== value) {
                    nextObject = copy(originalObject);
                }
                nextObject.set(key, value);
            });
        }
        else {
            values.forEach(function (value) {
                if (nextObject === originalObject && !nextObject.has(value)) {
                    nextObject = copy(originalObject);
                }
                nextObject.add(value);
            });
        }
        return nextObject;
    },
    $remove: function (value, nextObject, _spec, originalObject) {
        invariantMapOrSet(nextObject, '$remove');
        invariantSpecArray(value, '$remove');
        value.forEach(function (key) {
            if (nextObject === originalObject && nextObject.has(key)) {
                nextObject = copy(originalObject);
            }
            nextObject.delete(key);
        });
        return nextObject;
    },
    $merge: function (value, nextObject, _spec, originalObject) {
        invariantMerge(nextObject, value);
        getAllKeys(value).forEach(function (key) {
            if (value[key] !== nextObject[key]) {
                if (nextObject === originalObject) {
                    nextObject = copy(originalObject);
                }
                nextObject[key] = value[key];
            }
        });
        return nextObject;
    },
    $apply: function (value, original) {
        invariantApply(value);
        return value(original);
    },
};
var defaultContext = new Context();
exports.isEquals = defaultContext.update.isEquals;
exports.extend = defaultContext.extend;
exports["default"] = defaultContext.update;
// @ts-ignore
exports["default"]["default"] = module.exports = assign(exports.default, exports);
// invariants
function invariantPushAndUnshift(value, spec, command) {
    invariant(Array.isArray(value), function () { return "update(): expected target of " + stringifiable(command) + " to be an array; got " + stringifiable(value) + "."; });
    invariantSpecArray(spec[command], command);
}
function invariantSpecArray(spec, command) {
    invariant(Array.isArray(spec), function () { return "update(): expected spec of " + stringifiable(command) + " to be an array; got " + stringifiable(spec) + ". " +
        "Did you forget to wrap your parameter in an array?"; });
}
function invariantSplices(value, spec) {
    invariant(Array.isArray(value), function () { return "Expected $splice target to be an array; got " + stringifiable(value); });
    invariantSplice(spec.$splice);
}
function invariantSplice(value) {
    invariant(Array.isArray(value), function () { return "update(): expected spec of $splice to be an array of arrays; got " + stringifiable(value) + ". " +
        "Did you forget to wrap your parameters in an array?"; });
}
function invariantApply(fn) {
    invariant(typeof fn === 'function', function () { return "update(): expected spec of $apply to be a function; got " + stringifiable(fn) + "."; });
}
function invariantSet(spec) {
    invariant(Object.keys(spec).length === 1, function () { return "Cannot have more than one key in an object with $set"; });
}
function invariantMerge(target, specValue) {
    invariant(specValue && typeof specValue === 'object', function () { return "update(): $merge expects a spec of type 'object'; got " + stringifiable(specValue); });
    invariant(target && typeof target === 'object', function () { return "update(): $merge expects a target of type 'object'; got " + stringifiable(target); });
}
function invariantMapOrSet(target, command) {
    var typeOfTarget = type(target);
    invariant(typeOfTarget === 'Map' || typeOfTarget === 'Set', function () { return "update(): " + stringifiable(command) + " expects a target of type Set or Map; got " + stringifiable(typeOfTarget); });
}

});

;// external "node:http"
const external_node_http_namespaceObject = require("node:http");
;// external "node:crypto"
const external_node_crypto_namespaceObject = require("node:crypto");
;// external "node:fs"
const external_node_fs_namespaceObject = require("node:fs");
;// external "node:path"
const external_node_path_namespaceObject = require("node:path");
;// ./node_modules/immutability-helper/index.js
immutability_helper_namespaceFn();

function immutability_helper_default() { return immutability_helper_default.c || (immutability_helper_default.c = __webpack_require__.n(immutability_helper_namespaceFn())); }
;// ./src/js/game/TimerUI.js


class TimerUI {
	constructor(maxTime) {
		this.text = null;
		this.start = null;
		this.stop = null;
		this.currTime = new Date().getTime();
		this.maxTime = maxTime;

		// this is necessary to convince Chrome to re-render progress bars
		this.progressRenderCounter = 0;
		this.progressVal = this.recalcProgressVal();
	}
	isStarted() {
		return this.start != null;
	}
	isStopped() {
		return this.stop != null;
	}
	isDirty() {
		return this.text != null;
	}
	isValid() {
		return !this.isDirty() || (this.parseText() != null);
	}
	isRunning() {
		return this.isStarted() && !this.isStopped() && !this.isDirty();
	}
	parseText() {
		return TimerUI.ParseText(this.text);
	}
	getTimeUsed() {
		if (!this.isDirty()) {
			if (!this.start)
				return 0;
			if (this.stop)
				return this.stop - this.start;
			return new Date().getTime() - this.start;
		}
		const val = this.parseText();
		if (val == null)
			return null;
		return this.maxTime - val * 1000;
	}
	getTimeLeft() {
		const timeUsed = this.getTimeUsed();
		if (timeUsed == null)
			return null;
		return this.maxTime - this.getTimeUsed();
	}
	isExpired() {
		return this.getTimeLeft() <= 0;
	}
	getText() {
		if (this.isDirty())
			return this.text;
		let timeLeft = this.getTimeLeft();
		if (timeLeft == null || timeLeft < 0)
			timeLeft = 0;
		const timeLeftSeconds = Math.trunc(timeLeft / 1000);
		const timeLeftMinutes = Math.trunc(timeLeftSeconds / 60);
		const timeLeftSecondsText = (timeLeftSeconds % 60).toString();
		const timeLeftSecondsPadded = timeLeftSecondsText.padStart(2, '0');
		return `${timeLeftMinutes}:${timeLeftSecondsPadded}`;
	}
	recalcProgressVal() {
		return this.getTimeUsed() / this.maxTime * 100;
	}
	getResetProgressRenderCounter() {
		return immutability_helper_default()()(this, {
			progressRenderCounter: { $set: 0 },
			progressVal: { $set: this.recalcProgressVal() }
		});
	}
	getUpdateCurrTime() {
		const currTimeUpdated = immutability_helper_default()()(this, {
			currTime: { $set: new Date().getTime() },
			progressRenderCounter: { $set: this.progressRenderCounter + 1 }
		});
		if (currTimeUpdated.progressRenderCounter == 2)
			return currTimeUpdated.getResetProgressRenderCounter();
		else
			return currTimeUpdated;
	}
	getStart() {
		const timeUsed = this.getTimeUsed();
		if (timeUsed == null) {
			console.error('Time used null.');
			return this;
		}
		const newStart = new Date().getTime() - timeUsed;
		return immutability_helper_default()()(this, {
			text: { $set: null },
			stop: { $set: null },
			start: { $set: newStart }
		}).getResetProgressRenderCounter();
	}
	getStop() {
		return immutability_helper_default()()(this, {
			stop: { $set: new Date().getTime() }
		}).getResetProgressRenderCounter();
	}
	getChange(newVal) {
		return immutability_helper_default()()(this, {
			text: { $set: newVal }
		}).getResetProgressRenderCounter();
	}
};
TimerUI.ParseText = (val) => {
	const match = /^([0-9])\:([0-9]+)$/g.exec(val);
	if (match == null)
		return null;
	const minutes = parseInt(match[1]);
	const seconds = parseInt(match[2]);
	if (seconds >= 60)
		return null;
	const timeLeft = minutes * 60 + seconds;
	return timeLeft;
};

/* harmony default export */ const game_TimerUI = (TimerUI);

;// ./src/js/game/Mechanics.js
class Mechanics {
	static IndexToPoints(index) {
		return (index == 0) ? 5 : (4-index);
	}
};

/* harmony default export */ const game_Mechanics = (Mechanics);

;// ./src/js/game/GameState.js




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
		this.timer = new game_TimerUI(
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
		return immutability_helper_default()()(this, {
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
		return immutability_helper_default()()(this, { played: { $set: played } });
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
		return immutability_helper_default()()(this, {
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
		return immutability_helper_default()()(this, {
			teams: { [teamId]: { name: { $set: newVal } } }
		});
	}
	getChangeScore(teamId, newVal) {
		return immutability_helper_default()()(this, {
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
		return immutability_helper_default()()(this.getChangeScore(teamId, score), {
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
		return immutability_helper_default()()(this, {
			timer: { $set: new game_TimerUI(timeout) }
		});
	}
	getStartTimer() {
		if (!this.timer.isValid())
			return this;
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getStart() }
		});
	}
	getStopTimer() {
		if (!this.timer.isRunning())
			return this;
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getStop() }
		});
	}
	getChangeTimer(newVal) {
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getChange(newVal) }
		});
	}
	getChangeTurn() {
		if (this.getNumTeams() < 2)
			return this;
		return immutability_helper_default()()(this, {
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
				return immutability_helper_default()()(this, {
					turn: { $set: 0 }
				}).getEnterStage(stages[pos + 1].id);
			}
			return this.getBack();
		}
		return this.getChangeTurn();
	}
	getResetMicro(timeout) {
		return immutability_helper_default()()(this, {
			timer: { $set: new game_TimerUI(timeout) },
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
		return immutability_helper_default()()(this.getResetMicro(0), {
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
			return immutability_helper_default()()(this, {
				stage: { $set: stage }
			}).getStartRound(0);
		return immutability_helper_default()()(this.getResetMicro(0), {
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
		const started = immutability_helper_default()()(this.getResetMicro(timeout).getStartTimer(), {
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
			return immutability_helper_default()()(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN }
			}).getStartTimer();
		if (this.clueIndex < 3)
			return immutability_helper_default()()(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: false },
				clueIndex: { $set: this.clueIndex + 1 }
			});
		// The last clue of the category. On to the next category — and if
		// that was the last one the round is over: the last clue stays up
		// with its answer, and the round is recorded, because nothing else
		// would record it and the game would not know it had been played.
		if (this.puzzleIndex >= this.game.vowels.length - 1)
			return immutability_helper_default()()(this.getRecordPlayed(), {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: true }
			});
		// The category being left is the one that has been played: record it
		// before moving the index on. Recording after the move counted the
		// next category and never the first, so the round could never be
		// complete and the game never knew it had been played.
		return immutability_helper_default()()(this.getRecordPlayed(), {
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
			return immutability_helper_default()()(this, {
				turn: { $set: 0 }
			}).getEnterStage(stages[pos + 1].id);
		}
		if (this.stage == GameState.STAGE_VOWELS)
			return this.getVowelsNextClue();
		if (this.stage == GameState.STAGE_WALL &&
				this.wall.found.length != 4)
			return this.getReveal();
		return immutability_helper_default()()(this, {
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
				return immutability_helper_default()()(this, {
					substage: { $set: GameState.SUBSTAGE_MAIN },
					puzzleIndex: { $set: this.puzzleIndex - 1 },
					clueIndex: { $set: 3 }
				});
			}
			if (this.clueIndex == 0)
				return immutability_helper_default()()(this, {
					substage: { $set: GameState.SUBSTAGE_CATEGORY },
					isRevealed: { $set: false }
				});
			return immutability_helper_default()()(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: false },
				clueIndex: { $set: this.clueIndex - 1 }
			});
		}
		return immutability_helper_default()()(this, {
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
		return immutability_helper_default()()(leave.getResetMicro(0), {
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
			return immutability_helper_default()()(this.getStopTimer().getRecordPlayed(), {
				wall: {
					found: {
						$set: GameState.GetCompleteFound(this.wall.found)
					},
					selected: { $set: [] }
				}
			});
		return immutability_helper_default()()(this, {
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
			return immutability_helper_default()()(
				(flip ? this.getChangeTurn() : this)
				.getStopTimer()
				.getIncScore(this.turn,
					game_Mechanics.IndexToPoints(this.clueIndex),
					this.getCurrentSolutionText()), {
				clueIndex: { $set: 3 },
				isRevealed: { $set: true },
				substage: { $set: GameState.SUBSTAGE_CHOOSE }
			});
		}
		if (this.stage == GameState.STAGE_WALL) {
			return immutability_helper_default()()(this.getIncScore(this.turn,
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
					return immutability_helper_default()()(this.getChangeTurn().getStopTimer(), {
						substage: { $set: GameState.SUBSTAGE_SECONDARY },
						clueIndex: { $set: 3 }
					});
				return immutability_helper_default()()(this.getStopTimer(), {
					clueIndex: { $set: 3 },
					isRevealed: { $set: true }
				});
			}
			if (this.substage == GameState.SUBSTAGE_SECONDARY)
				// Both teams missed. The question is over, and the turn already
				// went to the other team when the first one missed.
				return immutability_helper_default()()(this.getStopTimer(), {
					clueIndex: { $set: 3 },
					isRevealed: { $set: true }
				});
			console.error(`unrecognized substage ${this.substage}`);
		}
		if (this.stage == GameState.STAGE_WALL)
			return immutability_helper_default()()(this, {
				isRevealed: { $set: true }
			});
		if (this.stage == GameState.STAGE_VOWELS) {
			// A wrong buzz is the one thing that does not end the question:
			// it hands the rest of it to the other team.
			if (this.substage == GameState.SUBSTAGE_BUZZED)
				return immutability_helper_default()()(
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
		return immutability_helper_default()()(this, {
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
			return immutability_helper_default()()(this, {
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
			const scored = immutability_helper_default()()(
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
		return immutability_helper_default()()(
			(strikes >= skill.lives) ? this.getStopTimer() : this, {
			wall: {
				strikes: { $set: strikes },
				selected: { $set: selected },
				wrongGuessPenalty: { $set: new Date().getTime() }
			}
		});
	}
	getUpdateCurrTime() {
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getUpdateCurrTime() }
		});
	}
	getUpdateTimer() {
		if (!(this.timer.isRunning() && this.timer.isExpired()))
			return this;
		const stopped = immutability_helper_default()()(this.getStopTimer(), {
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
		return immutability_helper_default()()(this, {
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

/* harmony default export */ const game_GameState = (GameState);

;// ./src/js/Util.js
class Util {
	static Shuffle(arr) {
		for (let i = arr.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			const temp = arr[i];
			arr[i] = arr[j];
			arr[j] = temp;
		}
	}
	static GetRandomPermutation(len) {
		const arr = [];
		for (let i = 0; i < len; i++)
			arr.push(i);
		Util.Shuffle(arr);
		return arr;
	}
};

/* harmony default export */ const js_Util = (Util);

;// ./src/js/game/GameData.js


class TileData {
	constructor(jsonData) {
		// legacy
		if (typeof jsonData == 'string') {
			this.text = jsonData;
			return;
		}
		if ('text' in jsonData)
			this.text = jsonData.text;
		if ('audio' in jsonData)
			this.audio = jsonData.audio;
		if ('image' in jsonData)
			this.image = jsonData.image;
		if ('html' in jsonData)
			this.html = jsonData.html;
	}
};

class ConnectionsData {
	constructor(isSequence, jsonData) {
		this.isSequence = isSequence;
		this.solution = jsonData.solution;
		// Extra spellings the host is happy to take from the answer box.
		this.accepts = Array.isArray(jsonData.accepts) ? jsonData.accepts.slice(0) : [];
		this.data = jsonData.data.map((innerJson) =>
			new TileData(innerJson));
	}
};

class WallData {
	constructor(jsonData) {
		this.groups = jsonData.groups;
		for (const group of this.groups) {
			group.data = group.data.map((innerJson) =>
				new TileData(innerJson));
		}
		this.perm = ('perm' in jsonData) ?
			jsonData.perm : js_Util.GetRandomPermutation(16);
	}
};

class VowelsData {
	constructor(jsonData) {
		const makeClue = (word) => {
			let transformed = '';
			for (let i = 0; i < word.length; i++) {
				if ('aeiouy'.includes(word[i].toLowerCase()))
					continue;
				if (!/^[a-zA-Z]$/g.test(word[i]))
					continue;
				if (i != 0 && Math.floor(Math.random() * 3) == 0)
					transformed += ' ';
				transformed += word[i];
			}
			return transformed.toUpperCase();
		};
		this.desc = jsonData.desc;
		this.data = jsonData.data.map((data) => {
			if (typeof data === 'string') {
				// Legacy vowels data format
				return {
					clue: makeClue(data),
					solution: data
				};
			}
			if (!('clue' in data)) {
				return {
					clue: makeClue(data.solution),
					solution: data.solution,
					accepts: Array.isArray(data.accepts) ? data.accepts.slice(0) : []
				};
			}
			return data;
		});
	}
};

class GameData {
	constructor(jsonData) {
		// Any round may be missing: a game can be just a wall, or just the
		// vowels, so absent sections become empty lists rather than errors.
		this.meta = jsonData.meta ? jsonData.meta : {};
		this.connections = (jsonData.connections || []).map((innerJson) =>
			new ConnectionsData(false, innerJson));
		this.sequences = (jsonData.sequences || []).map((innerJson) =>
			new ConnectionsData(true, innerJson));
		this.walls = (jsonData.walls || []).map((innerJson) =>
			new WallData(innerJson));
		this.vowels = (jsonData.vowels || []).map((innerJson) =>
			new VowelsData(innerJson));
		if (!this.meta.disableShuffleConnections)
			js_Util.Shuffle(this.connections);
		if (!this.meta.disableShuffleSequences)
			js_Util.Shuffle(this.sequences);
		if (!this.meta.disableShuffleWalls)
			js_Util.Shuffle(this.walls);
	}
}

;// ./src/js/game/ParseGame.js


// A game file becomes the object the state machine plays. It lives here rather
// than beside the launcher because the relay needs it too.
function parseGame(jsonData) {
	return new GameData(jsonData);
}

;// ./src/js/game/Actions.js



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
function applyAction(game, name, args) {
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
		game_GameState.IsAnswerAcceptable(given, game.getCurrentAnswers()) : forced;
	const points = game.isConnectionsTypeStage() ?
		game_Mechanics.IndexToPoints(game.clueIndex) : 1;
	const twoTeams = game.getNumTeams() > 1;
	const passes = twoTeams && (
		game.substage == game_GameState.SUBSTAGE_MAIN ||
		game.substage == game_GameState.SUBSTAGE_BUZZED);
	// What they said goes in the verdict, because the verdict is the only thing
	// every device is told: the other team is marking the answer as much as the
	// player is, and by the time it is read the box is empty.
	const said = given ? ` You said \u201c${given}\u201d.` : '';
	// A right answer goes straight back to the board, so the solution goes in
	// the verdict too — unless they said it, in which case it says nothing new.
	// A question that ends unanswered has to say what the answer was as well,
	// wherever the board moves straight on: a vowels question is over the
	// moment it is marked, so the verdict is the only place left to see it.
	// A missed connection or wall keeps its reveal up, so there it stays
	// short. A question that merely passes does not give the answer away at
	// all: the other team still has it.
	const solution = game.getCurrentSolutionText();
	const differs = ok && solution &&
		game_GameState.NormaliseAnswer(given) != game_GameState.NormaliseAnswer(solution);
	const lost = !ok && !passes && solution &&
		game.stage == game_GameState.STAGE_VOWELS;
	const message = ok ?
		`Correct — ${points} point${points == 1 ? '' : 's'}.` + said +
			(differs ? ` It was: ${solution}.` : '')
		: passes ? 'Not it — over to the other team.' + said
		: 'Not it.' + said + (lost ? ` It was: ${solution}.` : '');
	return { ok: ok, message: message, given: given };
}

// Naming the connection behind a wall group is a bonus, not the group itself.
function judgeConnection(game, given, forced) {
	const answers = game.getWallConnectionAnswers();
	const ok = (forced == null) ?
		game_GameState.IsAnswerAcceptable(given, answers) : forced;
	const bonus = game.getWallConnectionBonus();
	// Same reason as a typed answer: everyone needs to see what was offered,
	// and the box is empty by the time this is read.
	const said = given ? ` You said \u201c${given}\u201d.` : '';
	const message = ok ?
		`Correct — ${bonus} bonus point${bonus == 1 ? '' : 's'}.` + said
		: (answers[0] ? `Not it — it was: ${answers[0]}.` : 'Not it.') + said;
	return { ok: ok, message: message, given: given };
}

/* harmony default export */ const Actions = ((/* unused pure expression or super */ null && (applyAction)));

;// ./live/relay.mjs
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









const HOST = process.env.LIVE_HOST || '127.0.0.1';
const PORT = parseInt(process.env.LIVE_PORT || '8130', 10);
const ROLES = ['gm', 'team0', 'team1', 'watch'];
// 0, 1, I and O are left out: they are the characters people mistype.
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROOM_TTL = 600 * 1000;
const PING_EVERY = 15000;
const MAX_BODY = 2 * 1024 * 1024;
const ROLE_NAMES = (/* unused pure expression or super */ null && ({ gm: 'the game master', team0: 'Team 1', team1: 'Team 2',
	watch: 'a watcher' }));

const ROOMS = new Map();

function newCode() {
	for (;;) {
		let code = '';
		for (let i = 0; i < 4; i++)
			code += CODE_ALPHABET[external_node_crypto_namespaceObject.randomInt(CODE_ALPHABET.length)];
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
		this.state = new game_GameState(parseGame(spec));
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
			next = new game_GameState(parseGame(spec));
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
const GAMES_INDEX = external_node_path_namespaceObject.join(GAMES_DIR, 'index.json');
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
		const items = JSON.parse(external_node_fs_namespaceObject.readFileSync(GAMES_INDEX, 'utf8'));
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
	external_node_fs_namespaceObject.writeFileSync(temp, JSON.stringify(items, null, 2));
	external_node_fs_namespaceObject.renameSync(temp, GAMES_INDEX);
	external_node_fs_namespaceObject.chmodSync(GAMES_INDEX, 0o664);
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
						const words = game_GameState.AnswerTokens(category);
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
			const state = new game_GameState(parseGame(JSON.parse(JSON.stringify(game))));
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
		files = external_node_fs_namespaceObject.readdirSync(GAMES_DIR)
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
				bytes = external_node_fs_namespaceObject.statSync(external_node_path_namespaceObject.join(GAMES_DIR, slug + '.json')).size;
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
		text = external_node_fs_namespaceObject.readFileSync(external_node_path_namespaceObject.join(GAMES_DIR, slug + '.json'), 'utf8');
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
	const file = external_node_path_namespaceObject.join(GAMES_DIR, slug + '.json');
	if (!external_node_fs_namespaceObject.existsSync(file))
		return sendJson(res, 404, { error: 'no game called ' + slug });
	external_node_fs_namespaceObject.unlinkSync(file);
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

	const file = external_node_path_namespaceObject.join(GAMES_DIR, slug + '.json');
	const existed = external_node_fs_namespaceObject.existsSync(file);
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
	external_node_fs_namespaceObject.writeFileSync(temp, text);
	external_node_fs_namespaceObject.renameSync(temp, file);
	external_node_fs_namespaceObject.chmodSync(file, 0o664);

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
	const id = external_node_crypto_namespaceObject.randomBytes(8).toString('hex');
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
		[id, moved] = [id || external_node_crypto_namespaceObject.randomBytes(8).toString('hex'), null];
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

const server = external_node_http_namespaceObject.createServer((req, res) => {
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

/******/ })()
;