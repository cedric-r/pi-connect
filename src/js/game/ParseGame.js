import GameData from './GameData.js';

// A game file becomes the object the state machine plays. It lives here rather
// than beside the launcher because the relay needs it too.
export default function parseGame(jsonData) {
	return new GameData(jsonData);
}
