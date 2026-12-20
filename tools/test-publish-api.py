#!/usr/bin/env python3
"""The publishing API, and the live table it shares a service with.

    npx webpack --config webpack.relay.js   # the bundle this runs
    python3 tools/test-publish-api.py

The relay is started with GAMES_DIR pointed at a scratch directory, so this never
touches the site's games. Every case that matters is here: a good game
published, the same slug again, the envelope and the bare spec, media pulled
into the game, the live table still opening a room and taking a move, and the
refusals that would otherwise be silent on the players' screens.
"""
import json
import os
import shutil
import signal
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RELAY = os.path.join(HERE, '..', 'build-relay', 'relay.cjs')
NODE = shutil.which('node') or 'node'
PORT = int(os.environ.get('TEST_PORT', '8155'))
DIR = os.environ.get('TEST_GAMES_DIR', '/tmp/api-games')

passed = failed = 0


def check(ok, what, detail=''):
    global passed, failed
    if ok:
        passed += 1
    else:
        failed += 1
    print('  %s %s%s' % ('ok  ' if ok else 'FAIL', what,
                         ('   ' + str(detail)) if detail else ''))


def call(method, path, body=None, raw=False):
    url = 'http://127.0.0.1:%d%s' % (PORT, path)
    data = None
    headers = {}
    if body is not None:
        data = body if isinstance(body, bytes) else json.dumps(body).encode()
        headers['Content-Type'] = 'application/json'
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            text = resp.read().decode()
            return resp.status, (text if raw else json.loads(text or '{}'))
    except urllib.error.HTTPError as err:
        text = err.read().decode()
        try:
            return err.code, json.loads(text or '{}')
        except ValueError:
            return err.code, {'raw': text}


def open_stream(room, device, role='team0'):
    """Hold the event stream open, so the relay counts the device as present."""
    url = ('http://127.0.0.1:%d/live/events?room=%s&id=%s&role=%s'
           % (PORT, room, device, role))

    def read():
        try:
            with urllib.request.urlopen(url, timeout=120) as resp:
                for line in resp:
                    if not line.strip():
                        continue
        except Exception:
            return

    threading.Thread(target=read, daemon=True).start()
    time.sleep(0.6)


def game(**over):
    spec = {
        'meta': {'stages': ['connections', 'wall', 'vowels'], 'teams': 2,
                 'gm': False},
        'connections': [
            {'solution': 'Terms for zero',
             'data': ['LOVE', 'GOOSE-EGG', 'ZIP', 'NIL']},
        ],
        'sequences': [],
        'walls': [{'groups': [
            {'solution': 'Poker terms', 'data': ['CRAB', 'DEUCE', 'BULLET', 'COWBOY']},
            {'solution': 'Flying —', 'data': ['ACE', 'BUTTRESS', 'FISH', 'FOX']},
            {'solution': 'Made of rubber',
             'data': ['ELASTIC BAND', 'SQUASH BALL', 'PUCK', 'CONDOM']},
            {'solution': 'Terms for zero', 'data': ['NAUGHT', 'ZERO', 'NOTHING', 'DIDDLY']},
        ]}],
        'vowels': [
            {'desc': 'European capitals', 'data': ['PARIS', 'LONDON', 'ROME', 'MADRID']},
        ],
    }
    spec.update(over)
    return spec


def main():
    if not os.path.exists(RELAY):
        sys.exit('no %s — run: npx webpack --config webpack.relay.js' % RELAY)
    shutil.rmtree(DIR, ignore_errors=True)
    os.makedirs(DIR)
    env = dict(os.environ, LIVE_PORT=str(PORT), GAMES_DIR=DIR,
               LIVE_HOST='127.0.0.1')
    relay = subprocess.Popen([NODE, RELAY], env=env, stdout=subprocess.PIPE,
                             stderr=subprocess.STDOUT, text=True)
    try:
        for _ in range(40):
            try:
                if call('GET', '/live/health')[0] == 200:
                    break
            except Exception:
                time.sleep(0.25)
        else:
            print('the relay never came up')
            print(relay.stdout.read() if relay.stdout else '')
            return 1

        print('\n--- the relay is still the live table ---')
        code, body = call('GET', '/live/health')
        check(code == 200 and body.get('ok'), 'health answers', body)
        code, body = call('POST', '/live/create', {'game': game(), 'role': 'team0'})
        check(code == 200 and body.get('room'), 'a table opens', body.get('room'))
        room, device = body.get('room'), body.get('id')
        # A device the relay knows is a device with a stream open: without one
        # it is not a client at all, and even the host is told it may not play.
        stream = open_stream(room, device)
        code, body = call('POST', '/live/control',
                          {'room': room, 'id': device, 'to': 'team0'})
        check(code == 200 and 'error' not in body, 'the host places the controls', body)
        code, body = call('POST', '/live/action',
                          {'room': room, 'id': device, 'action': 'choose', 'args': [0]})
        check(code == 200 and 'error' not in body, 'and it takes a move', body)
        code, body = call('POST', '/live/action',
                          {'room': room, 'id': device, 'action': 'wallClick', 'args': [99]})
        check(code == 409 or 'error' in body, 'a move that changes nothing is refused',
              code)

        print('\n--- the API describes itself ---')
        code, body = call('GET', '/api')
        check(code == 200 and 'endpoints' in body, 'GET /api', code)

        print('\n--- publishing a game ---')
        code, body = call('POST', '/api/games', {
            'name': 'API test wall', 'description': 'published over HTTP',
            'slug': 'api-test', 'game': game()})
        check(code == 201, 'a good game is published',
              '%s %s' % (code, body.get('error', '')))
        check(body.get('file') == 'games/published/api-test.json',
              'the file path comes back', body.get('file'))
        check('/?game=games/published/api-test.json' in str(body.get('play')),
              'and a play link', body.get('play'))
        stored = json.load(open(os.path.join(DIR, 'api-test.json')))
        check(stored['connections'][0]['data'][0] == 'LOVE', 'the game is on disk')
        index = json.load(open(os.path.join(DIR, 'index.json')))
        check(len(index) == 1 and index[0]['name'] == 'API test wall',
              'the launcher index has it', index)

        print('\n--- the same slug again ---')
        code, body = call('POST', '/api/games', {'slug': 'api-test', 'game': game()})
        check(code == 409, 'refused without replace', code)
        code, body = call('POST', '/api/games', {'slug': 'api-test', 'replace': True,
                                                 'name': 'API test wall',
                                                 'game': game()})
        check(code == 200, 'and taken with replace', code)
        index = json.load(open(os.path.join(DIR, 'index.json')))
        check(len(index) == 1, 'still one entry, not two', len(index))

        print('\n--- the bare spec, with the rest in the query ---')
        code, body = call('POST', '/api/games?name=Bare+spec&slug=bare-spec', game())
        check(code == 201, 'a spec posted on its own is published',
              '%s %s' % (code, body.get('error', '')))
        check(body.get('slug') == 'bare-spec', 'the query names it', body.get('slug'))
        code, body = call('POST', '/api/games?slug=hard-one&skill=hard', game())
        check(code == 201, 'a skill can be set from the query', code)
        check(json.load(open(os.path.join(DIR, 'hard-one.json')))['meta']['skill'] == 'hard',
              'and it lands in the game')

        print('\n--- listing, reading back, removing ---')
        code, body = call('GET', '/api/games')
        slugs = sorted(g['slug'] for g in body.get('games', []))
        check(code == 200 and slugs == ['api-test', 'bare-spec', 'hard-one'],
              'the list is the three of them', slugs)
        check(body.get('orphans') == [], 'and no orphan files', body.get('orphans'))
        code, body = call('GET', '/api/games/api-test', raw=True)
        check(code == 200 and '"LOVE"' in body, 'a game can be read back', code)
        code, body = call('DELETE', '/api/games/hard-one')
        check(code == 200 and body.get('games') == 2, 'one can be removed', body)
        check(not os.path.exists(os.path.join(DIR, 'hard-one.json')), 'the file is gone')
        code, body = call('DELETE', '/api/games/hard-one')
        check(code == 404, 'removing it twice is a 404', code)

        print('\n--- what it refuses ---')
        bad = game(sequences=[{'solution': 'NATO phonetic alphabet, in order',
                               'data': ['ALPHA', 'BRAVO', 'CHARLIE', 'DELTA']}])
        code, body = call('POST', '/api/games', {'slug': 'bad-seq', 'game': bad})
        check(code == 400 and any('fourth clue' in p for p in body.get('problems', [])),
              'a sequence whose solution is its theme', body.get('problems'))

        bad = game()
        bad['vowels'] = [{'desc': 'Too many', 'data': ['A', 'B', 'C', 'D', 'E']}]
        code, body = call('POST', '/api/games', {'slug': 'bad-vowels', 'game': bad})
        check(code == 400 and any('exactly 4 words' in p for p in body.get('problems', [])),
              'a vowel category of five words', body.get('problems'))

        bad = game()
        bad['walls'] = [{'groups': [{'solution': 'x', 'data': ['A', 'B', 'C']}] * 4}]
        code, body = call('POST', '/api/games', {'slug': 'bad-wall', 'game': bad})
        check(code == 400 and any('4 tiles' in p or '4 groups' in p
                                  for p in body.get('problems', [])),
              'a wall that is not four by four', body.get('problems'))

        # A wall asks the player to *say* the connection, so a category that
        # reads like a sentence cannot be said: the player covers too little of
        # it and the answer is refused however right it is. Warned about, not
        # refused — the game is still playable, it is just harder than it
        # should be.
        long_wall = game()
        long_wall['walls'] = [{'groups': [
            {'solution': 'The heist episodes whose titles carry no number',
             'data': ['HALLOWEEN', 'HALLOVEEN', 'CINCO DE MAYO', 'VALLLOWEASTER']},
            {'solution': 'Poker terms', 'data': ['CRAB', 'DEUCE', 'BULLET', 'COWBOY']},
            {'solution': 'Flying —', 'data': ['ACE', 'BUTTRESS', 'FISH', 'FOX']},
            {'solution': 'Made of rubber',
             'data': ['ELASTIC BAND', 'SQUASH BALL', 'PUCK', 'CONDOM']},
        ]}]
        code, body = call('POST', '/api/games',
                          {'slug': 'long-category', 'game': long_wall})
        warnings = body.get('warnings', [])
        check(code == 201 and any('reads like a sentence' in w for w in warnings),
              'a category that reads like a sentence is warned about', warnings)
        check(any('accepts' in w for w in warnings),
              'and the warning says where the longer wording goes', warnings)

        code, body = call('POST', '/api/games', {'slug': 'short-category', 'game': game()})
        check(code == 201 and not any('reads like a sentence' in w
                                      for w in body.get('warnings', [])),
              'a category that is a phrase is left alone', body.get('warnings'))

        code, body = call('POST', '/api/games', {'slug': '../../etc/passwd', 'game': game()})
        check(code == 400, 'a slug that tries to climb out of the directory', code)

        code, body = call('POST', '/api/games', {'slug': 'empty', 'game': {'meta': {}}})
        check(code == 400 and any('no rounds' in p for p in body.get('problems', [])),
              'a game with no rounds', body.get('problems'))

        print('\n--- media brought into the game ---')
        spec = game()
        spec['connections'].append({'solution': 'A picture question', 'data': [
            {'image': 'https://ocdb.cc/wp-content/uploads/2024/10/s1e4p2.png'}] * 4})
        code, body = call('POST', '/api/games', {'slug': 'with-picture', 'game': spec})
        check(code == 201, 'a game with a remote picture is published',
              '%s %s' % (code, body.get('error', '')))
        stored = json.load(open(os.path.join(DIR, 'with-picture.json')))
        tile = stored['connections'][-1]['data'][0]
        check(tile['image'].startswith('data:image/'), 'and the picture is inside it',
              tile['image'][:40])
        check(any('pulled' in w for w in body.get('warnings', [])),
              'the reply says what it pulled in', body.get('warnings'))

        spec = game()
        spec['connections'].append({'solution': 'Not audio', 'data': [
            {'audio': 'https://ocdb.cc/episodes/'}] * 4})
        code, body = call('POST', '/api/games', {'slug': 'bad-audio', 'game': spec})
        check(code == 400 and 'not an audio file' in str(body.get('error')),
              'a page posing as audio', body.get('error'))

        code, body = call('POST', '/api/games', {'slug': 'kept-remote', 'embed': False,
                                                 'game': spec})
        check(code == 201, 'embed false leaves the URLs alone', code)
        stored = json.load(open(os.path.join(DIR, 'kept-remote.json')))
        check(stored['connections'][-1]['data'][0]['audio'].startswith('https://'),
              'and the file still points at them')

        print('\n--- the journal ---')
        relay.send_signal(signal.SIGTERM)
        out = relay.stdout.read() if relay.stdout else ''
        check('game api-test: published' in out, 'the relay logged the publish')
        check('removed, 2 published game(s) left' in out, 'and the removal')
    finally:
        if relay.poll() is None:
            relay.kill()
        relay.wait(timeout=10)
        del stream

    print('\n%d passed, %d failed' % (passed, failed))
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
