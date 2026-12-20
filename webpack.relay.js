// The live table relay is the same game logic as the browser — GameState.js and
// Actions.js — so it is built from the same modules, bundled into one file. The
// server then needs a Node runtime and nothing else: no npm, no node_modules,
// no install step, and no second copy of the rules to drift.
const path = require('path');

module.exports = {
	target: 'node',
	mode: 'production',
	entry: './live/relay.mjs',
	output: {
		path: path.resolve(__dirname, './build-relay'),
		filename: 'relay.cjs'
	},
	optimization: {
		minimize: false
	},
	devtool: false
};
