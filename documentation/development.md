# Building, testing and deploying

## Getting set up

```bash
npm install
npm run build     # → docs/
npm start         # a dev server, if you want one — but see "Traps" first
```

The app is plain static files: `docs/index.html`, `docs/main.js` and the rest of the bundle.
Serve that directory with anything.

## The build

`webpack.config.js` builds the app into `docs/`, and `webpack.relay.js` builds the relay into
`build-relay/relay.cjs`. Three things about the app build are worth knowing:

- **`optimization.minimize: false`, and it stays false.** The production minimiser breaks
  `react-dom` 18.3.1 and the site comes up blank. If a build ever produces a white page, this is
  the first thing to check.
- **`src/static/` is copied to the site root by a second `CopyWebpackPlugin`** — the manual, the
  fonts, and anything else that should sit beside the bundle rather than inside it.
- **Every build carries a stamp**: the commit it came from, with `-dirty` when the working tree had
  uncommitted changes. `docs/` is excluded from that check, being the build's own output, so a
  clean build names its commit exactly. It is shown beside the title, and in the launcher with the
  build time in the tooltip. Read it from a deployed site without a browser:

  ```bash
  curl -s https://connect.raguenaud.org/main.js | grep -o '"[0-9a-f]\{7\}"' | head -1
  ```

**The build order that keeps the stamp honest:** commit the source, rebuild, deploy, then commit
the rebuilt `docs/`. A build made over uncommitted source names a commit that does not contain
what is in it.

### The manual

The manual is kept as **[manual.md](manual.md)**, and `tools/build-manual.mjs` renders it into
`src/static/manual.html` — the page the app serves at `/manual.html`. One source, so the manual
cannot drift from the repository's copy:

```bash
node tools/build-manual.mjs      # documentation/manual.md → src/static/manual.html
npm run build                   # which runs it first
```

## Testing

**Test the game in Node, not in a browser.** The engine has no DOM in it, so a small harness is
enough to play thousands of positions quickly — and it is where every rule above was checked
first.

The harness compiles the JSX-free modules into `.mjs` so Node can import them:

```bash
# one module at a time, rewriting the imports
sed "s|'./TimerUI.js'|'./TimerUI.mjs'|; s|'../game/Mechanics.js'|'./Mechanics.mjs'|" \
  src/js/game/GameState.js > harness/GameState.mjs
```

It needs `node_modules` reachable for `immutability-helper`. The suites live beside it
(`test-vowels.mjs`, `test-turnflow.mjs`, `test-vowels-clock.mjs`, `test-vowels-end.mjs`,
`test-defaults.mjs`, `test-said.mjs`, `test-wallonly.mjs`, `test-turns.mjs`, `test-sequences.mjs`,
`test-fuzzy.mjs`) and each prints its own verdict.

For the live table, run a relay and drive it with two clients:

```bash
LIVE_PORT=8131 node build-relay/relay.cjs &
python3 test-two-client.py     # create, join, play, and check what the table did
```

A test that moves the controls by hand proves nothing about the app: the bug that made a buzzer
unable to answer was hidden for exactly that reason. Drive it the way a device would.

**Then verify in a browser — one console script, not a call per step.** See "Traps".

## Deploying

```bash
bash deploy/deploy.sh        # the app: build → /var/www/connect.raguenaud.org
bash deploy/deploy-live.sh   # the relay: → /opt/connect-live, restart connect-live.service
```

- `deploy.sh` copies the built site through the `cedric` webdeploy manifest (never root), sets
  `Cache-Control: no-cache, must-revalidate` on html, js and json, a week on fonts, and checks
  that what it served is byte-identical to what was built.
- `deploy-live.sh` bundles the relay, installs the Node runtime into `/opt/connect-live/node` if it
  is missing, and restarts the service. It needs sudo, which `jeeves` has.
- Published games live in `games/published/` on the server, **not in the repo**, so a redeploy —
  which prunes files the repo no longer has — never removes them.

The site is behind a shared password (`/etc/apache2/connect.raguenaud.org.htpasswd`), and
`deploy/deploy-live.sh` and the vhosts in `deploy/` show how `/live/` is proxied to the relay.

## Traps

The ones that cost the most time, in the order they usually bite:

- **Never re-enable webpack's minimiser.** A blank page, and nothing in the console.
- **Do not stand up a dev server to check a change.** Build, deploy, and look at the deployed site
  — or run a *proxy harness*: a static server over `docs/` that forwards `/live/` to a local relay,
  which is how the app is driven in a browser without credentials in the URL. Chrome will not
  `fetch()` from a page whose URL embeds credentials, so never test a password-protected site as
  `https://user:pass@host/`.
- **A terminal with no shell.** Pass the executable and its arguments separately; invoke `bash -c`
  only when a pipeline or a redirect is genuinely needed. `python3 /path/script.py` as a bare
  string can be split oddly — wrap it.
- **Write patch scripts to a file and run them.** Heredocs that build Python inline break on
  quoting, and an odd number of quotes produces a `SyntaxError` that looks like a bug in the file
  being patched. Assert that each replacement matched **exactly once** before writing.
- **Commit messages**: a multi-line `-m` through a shell breaks on apostrophes and backticks. Write
  the message to a file and use `git commit -F`.
- **In the browser**: `browser_click` on a button inside the launcher modal silently does nothing —
  use `document.querySelectorAll('button')` and `.click()`. A controlled React input needs the
  native value setter and a dispatched `input` event. And **the wall's tiles are displayed
  permuted**, so click them by their text, not by the order in the spec.
