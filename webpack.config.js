const path = require('path');
const fs = require('fs');
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

// The games/ directory holds the playable game files. It is copied verbatim
// into the build so the launcher can fetch games/index.json from the site root.
const GAMES_DIR = path.resolve(__dirname, 'games');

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
		})] : [])
	],
	devtool: 'source-map',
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
