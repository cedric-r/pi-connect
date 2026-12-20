#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# deploy-live.sh — install and restart the live table on vps4.
#
# The live table is the relay in live/relay.mjs: it holds the game itself and
# applies every move with the same game modules the browser plays with, so a
# device cannot award itself points, answer out of turn or reopen a played
# puzzle. It is bundled by webpack.relay.js into one file, so the server needs a
# Node runtime and nothing else — no npm, no node_modules, no install step.
#
# Run this after changing live/relay.mjs, anything under src/js/game/, or the
# vhost. It needs sudo on the box, which jeeves has.
# ---------------------------------------------------------------------------
set -euo pipefail

SITE=connect.raguenaud.org
HOST="${CONNECT_HOST:-jeeves-vps4}"
DIR=/opt/connect-live
NODE_VERSION="${NODE_VERSION:-v22.11.0}"
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/.." && pwd)"

echo "=== bundling the relay ==="
( cd "$REPO" && npx webpack --config webpack.relay.js 2>&1 | tail -2 )
[ -f "$REPO/build-relay/relay.cjs" ] || {
  echo "no build-relay/relay.cjs — did webpack.relay.js run?" >&2; exit 4; }

echo
echo "=== a Node runtime, once ==="
# Only needed to run the relay; nothing else on the box uses it, so it lives
# beside the relay rather than in /usr.
ssh "$HOST" "if [ -x $DIR/node/bin/node ]; then \
    echo \"    already there: \$($DIR/node/bin/node --version)\"; \
  else \
    sudo install -d -o www-data -g www-data -m 0755 $DIR && \
    curl -sL https://nodejs.org/dist/$NODE_VERSION/node-$NODE_VERSION-linux-x64.tar.xz \
      -o /tmp/node.tar.xz && \
    sudo tar -xJf /tmp/node.tar.xz -C $DIR && \
    sudo mv $DIR/node-$NODE_VERSION-linux-x64 $DIR/node && \
    sudo chown -R root:root $DIR/node && rm -f /tmp/node.tar.xz && \
    echo \"    installed \$($DIR/node/bin/node --version)\"; \
  fi"

echo
echo "=== installing the relay ==="
scp -q "$REPO/build-relay/relay.cjs" "$HOST":/tmp/connect-live-relay.cjs
ssh "$HOST" "sudo install -o www-data -g www-data -m 0644 /tmp/connect-live-relay.cjs $DIR/relay.cjs && \
  rm -f /tmp/connect-live-relay.cjs && sudo rm -f $DIR/server.py && \
  sudo rm -rf $DIR/__pycache__ && ls -l $DIR"

echo
echo "=== the systemd unit ==="
cat > /tmp/connect-live.service <<'UNIT'
[Unit]
Description=Pi Connect live table relay
After=network.target

[Service]
Type=simple
User=www-data
Group=www-data
Environment=LIVE_HOST=127.0.0.1
Environment=LIVE_PORT=8130
# Where a game posted to /api/games is installed. www-data is in the
# webdeploy group, which owns games/published, so it can write there.
Environment=GAMES_DIR=/var/www/connect.raguenaud.org/games/published
ExecStart=/opt/connect-live/node/bin/node /opt/connect-live/relay.cjs
Restart=always
RestartSec=2
NoNewPrivileges=yes
PrivateTmp=yes

[Install]
WantedBy=multi-user.target
UNIT
scp -q /tmp/connect-live.service "$HOST":/tmp/connect-live.service
ssh "$HOST" "sudo install -m 0644 /tmp/connect-live.service /etc/systemd/system/connect-live.service && \
  rm -f /tmp/connect-live.service && sudo systemctl daemon-reload && \
  sudo systemctl enable connect-live >/dev/null && sudo systemctl restart connect-live && \
  sleep 1 && systemctl is-active connect-live"

echo
echo "=== the vhost gains the proxy ==="
scp -q "$REPO/deploy/vhost-le-ssl.conf" "$HOST":/tmp/connect-vhost.conf
ssh "$HOST" "sudo install -m 0644 /tmp/connect-vhost.conf /etc/apache2/sites-available/$SITE-le-ssl.conf && \
  rm -f /tmp/connect-vhost.conf && sudo apache2ctl configtest && sudo systemctl reload apache2"

echo
echo "=== checking ==="
echo -n "  relay on the box:   "
ssh "$HOST" "curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8130/live/health"
echo -n "  without a password: "
curl -s -o /dev/null -w '%{http_code} (401 expected)\n' --resolve "$SITE:443:57.129.12.177" "https://$SITE/live/health"
echo -n "  with the password:  "
curl -s --resolve "$SITE:443:57.129.12.177" -u "connect:${CONNECT_PASSWORD:-}" "https://$SITE/live/health"
echo
echo -n "  publishing API:     "
curl -s --resolve "$SITE:443:57.129.12.177" -u "connect:${CONNECT_PASSWORD:-}" "https://$SITE/api/games"
echo
echo "  live tables are up at https://$SITE/"
