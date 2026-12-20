const path = require('path');
const fs = require('fs');
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

// The games/ directory holds the playable game files. It is copied verbatim
// into the build so the launcher can fetch games/index.json from the site root.
const GAMES_DIR = path.resolve(__dirname, 'games');

// The manual is a plain HTML page, deliberately kept out of the React bundle so
// it can be read (and edited) without a build. It is copied to the site root.
const STATIC_DIR = path.resolve(__dirname, 'src/static');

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
