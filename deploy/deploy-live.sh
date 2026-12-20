#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# deploy-live.sh — install and restart the live table relay on vps4.
#
# The relay is a small Python service (live/server.py) that holds no game logic:
# it keeps a room's roster and fans actions out to the devices at the table. It
# listens on 127.0.0.1 only; Apache proxies /live/ to it, behind the same
# password as the rest of the site.
#
# Run this after changing live/server.py or the vhost. It needs sudo on the box,
# which jeeves has.
# ---------------------------------------------------------------------------
set -euo pipefail

SITE=connect.raguenaud.org
HOST="${CONNECT_HOST:-jeeves-vps4}"
IP=57.129.12.177
DIR=/opt/connect-live
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/.." && pwd)"

echo "=== installing the relay ==="
scp -q "$REPO/live/server.py" "$HOST":/tmp/connect-live-server.py
ssh "$HOST" "sudo install -d -o www-data -g www-data -m 0755 $DIR && \
  sudo install -o www-data -g www-data -m 0644 /tmp/connect-live-server.py $DIR/server.py && \
  rm -f /tmp/connect-live-server.py && ls -l $DIR/server.py"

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
ExecStart=/usr/bin/python3 /opt/connect-live/server.py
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
ssh "$HOST" "curl -s -o /dev/null -w '  relay on the box:   %{http_code}\\n' http://127.0.0.1:8130/live/health"
curl -s -o /dev/null -w "  without a password: %{http_code} (401 expected)\n" \
  --resolve "$SITE:443:$IP" "https://$SITE/live/health"
curl -s -w "\n" --resolve "$SITE:443:$IP" -u "connect:${CONNECT_PASSWORD:-}" \
  "https://$SITE/live/health"
echo "  live tables are up at https://$SITE/"
