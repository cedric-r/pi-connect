const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

// The games/ directory holds the playable game files. It is copied verbatim
// into the build so the launcher can fetch games/index.json from the site root.
const GAMES_DIR = path.resolve(__dirname, 'games');

// The manual is a plain HTML page, deliberately kept out of the React bundle so
// it can be read (and edited) without a build. It is copied to the site root.
const STATIC_DIR = path.resolve(__dirname, 'src/static');

// A stamp the household can read straight off the screen, so "which build is
// this device running?" needs no guessing. The short commit is what `git show`
// and the deploy log use, so the two can be compared at a glance; "-dirty"
// means the build was made with uncommitted changes and matches no commit.
function buildStamp() {
	let id;
	try {
		id = execSync('git rev-parse --short HEAD', { cwd: __dirname })
			.toString().trim();
		// docs/ is this build's own output, so it must not count as a change:
		// otherwise every build would look dirty and the stamp could never be
		// matched to the commit that produced it.
		if (execSync("git status --porcelain -- . ':(exclude)docs'",
				{ cwd: __dirname }).toString().trim())
			id += '-dirty';
	} catch (err) {
		id = 'no-git';
	}
	return id;
}

const BUILD_ID = buildStamp();
const BUILD_TIME = new Date().toISOString().slice(0, 16).replace('T', ' ');

module.exports = {
	module: {
		rules: [{
			test: /\.jsx$/,
			exclude: /node_modules/,
			use: {
				loader: 'babel-loader'
			}
		}, {
			test: /\.html$/,
			use: [{
				loader: 'html-loader'
			}]
		}, {
			test: /\.ttf$/,
			use: [{
				loader: 'file-loader',
				options: {
					name: '[name].[ext]',
					outputPath: 'fonts/'
				}
			}]
		}]
	},
	plugins: [
		new webpack.DefinePlugin({
			__BUILD_ID__: JSON.stringify(BUILD_ID),
			__BUILD_TIME__: JSON.stringify(BUILD_TIME)
		}),
		new HtmlWebpackPlugin({
			template: './src/index.html',
			filename: './index.html'
		}),
		...(fs.existsSync(GAMES_DIR) ? [new CopyWebpackPlugin({
			patterns: [{ from: GAMES_DIR, to: 'games' }]
		})] : []),
		...(fs.existsSync(STATIC_DIR) ? [new CopyWebpackPlugin({
			patterns: [{ from: STATIC_DIR, to: '.' }]
		})] : [])
	],
	devtool: 'source-map',
	optimization: {
		// Do NOT turn this back on without testing the built page in a real browser.
		// With this toolchain (webpack 5.114 + react-dom 18.3.1) the production
		// minimiser emits a bundle whose ReactDOM.render mounts a root and then
		// renders nothing — no exception, no console output, just an empty page.
		// react-dom ships its own pre-minified production build, so skipping the
		// minimiser costs very little.
		minimize: false
	},
	output: {
		path: path.resolve(__dirname, './docs'),
		clean: true
	},
	devServer: {
		static: {
			directory: path.resolve(__dirname, './docs')
		}
	}
};
