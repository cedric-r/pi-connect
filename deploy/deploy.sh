#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# deploy.sh — publish the built Pi Connect site to vps4 (connect.raguenaud.org).
#
# Only web content goes: everything webpack emitted into docs/ (index.html, main.js,
# the fonts, and the bundled games/). deploy/ holds Apache configuration and must
# NOT be deployed — installing it into the document root would publish it.
#
# Files under games/published/ are NOT pruned: those are games added at runtime by
# tools/publish-game.sh, not part of the build.
#
# Deploys as cedric via ~/bin/webdeploy.sh on the server (the manifest and the script
# belong to cedric). cedric has no sudo there; the document root and vhost were made
# once by hand with sudo — see deploy/vhost.conf.
# ---------------------------------------------------------------------------
set -euo pipefail

SITE=connect.raguenaud.org
DIR=/var/www/$SITE
HOST=cedric@192.168.233.9
IP=57.129.12.177
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/.." && pwd)"
STAGE=/tmp/site-stage-$SITE

if [ ! -f "$REPO/docs/index.html" ]; then
  echo "no build in docs/ — run 'npm run build' first" >&2
  exit 4
fi

echo "=== staging web content only ==="
rm -rf "$STAGE"; mkdir -p "$STAGE"
cp -r "$REPO/docs/." "$STAGE/"
find "$STAGE" -type f | sed 's|^|    |' | head -20
echo "    ... $(find "$STAGE" -type f | wc -l) files, $(du -sh "$STAGE" | cut -f1)"

echo
echo "=== stamping the bundle, so a new page cannot load an old script ==="
python3 - "$STAGE" <<'PYSTAMP'
import hashlib
import io
import os
import re
import sys

stage = sys.argv[1]
bundle = os.path.join(stage, 'main.js')
digest = hashlib.sha256(io.open(bundle, 'rb').read()).hexdigest()[:10]
page = os.path.join(stage, 'index.html')
text = io.open(page, encoding='utf-8').read()
stamped = re.sub(r'src="main\.js[^"]*"', 'src="main.js?v=%s"' % digest, text)
if stamped == text:
    raise SystemExit('index.html does not reference main.js')
io.open(page, 'w', encoding='utf-8').write(stamped)
print('    main.js?v=%s' % digest)
PYSTAMP

echo
echo "=== ensuring the manifest entry exists ==="
ssh "$HOST" "grep -q '^$SITE ' ~/.config/webdeploy/sites.conf || \
  echo '$SITE $DIR 0644' >> ~/.config/webdeploy/sites.conf; \
  grep '^$SITE ' ~/.config/webdeploy/sites.conf" | sed 's|^|    |'

echo
echo "=== deploying ==="
ssh "$HOST" "mkdir -p /tmp/webdeploy && rm -rf /tmp/webdeploy/*"
scp -q -r "$STAGE"/* "$HOST":/tmp/webdeploy/
ssh "$HOST" "~/bin/webdeploy.sh $SITE /tmp/webdeploy --reload" | sed 's|^|    |'

echo
echo "=== pruning files the site no longer has (keeping games/published/) ==="
ssh "$HOST" "cd $DIR && for f in \$(find . -type f | sed 's|^\./||'); do echo \"\$f\"; done" \
  | sort > /tmp/live-files.txt
( cd "$STAGE" && find . -type f | sed 's|^\./||' ) | sort > /tmp/staged-files.txt
comm -23 /tmp/live-files.txt /tmp/staged-files.txt \
  | grep -v '^games/published/' > /tmp/orphan-files.txt || true
if [ -s /tmp/orphan-files.txt ]; then
  echo "    removing $(wc -l < /tmp/orphan-files.txt) file(s):"
  sed 's|^|      |' /tmp/orphan-files.txt
  ssh "$HOST" "cd $DIR && xargs -a /dev/stdin rm -f" < /tmp/orphan-files.txt
else
  echo "    nothing orphaned"
fi

echo
echo "=== what the server now holds ==="
ssh "$HOST" "cd $DIR && du -sh . && ls -la | head -12" | sed 's|^|    |'

echo
echo "=== verifying from outside, with the IP pinned ==="
# Over TLS, because port 80 only redirects (certbot --redirect).
code=$(curl -s -o /dev/null -w '%{http_code}' --resolve "$SITE:443:$IP" "https://$SITE/")
echo "    index.html without a password answers $code (401 is expected)"
code=$(curl -s -o /dev/null -w '%{http_code}' --resolve "$SITE:443:$IP" -u "connect:${CONNECT_PASSWORD:-}" "https://$SITE/")
echo "    index.html with the password answers $code (200 is expected)"
code=$(curl -s -o /dev/null -w '%{http_code}' --resolve "$SITE:443:$IP" -u "connect:${CONNECT_PASSWORD:-}" "https://$SITE/games/index.json")
echo "    games/index.json answers $code"
if [ -f "$REPO/docs/main.js" ]; then
  curl -s --resolve "$SITE:443:$IP" -u "connect:${CONNECT_PASSWORD:-}" "https://$SITE/main.js" -o /tmp/deploy-check.js
  cmp -s /tmp/deploy-check.js "$REPO/docs/main.js" \
    && echo "    served main.js is byte-identical to the build" \
    || echo "    WARNING: served main.js differs from the build"
fi
n=$(curl -sI --resolve "$SITE:443:$IP" -u "connect:${CONNECT_PASSWORD:-}" "https://$SITE/main.js" | grep -ci 'cache-control: no-cache')
echo "    main.js revalidates on every load: $n (1 is expected)"
echo
echo "    live at https://$SITE/ (once the DNS CNAME is fixed and a certificate is issued)"
rm -rf "$STAGE"
