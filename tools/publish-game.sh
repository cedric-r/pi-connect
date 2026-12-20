#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# publish-game.sh — set up an Only Connect game on the live site.
#
# This is the agent-facing entry point: write a small JSON spec, run this, and
# the game appears in the launcher at https://connect.raguenaud.org for the
# household to play. No rebuild of the site is needed.
#
#   tools/publish-game.sh mygame.json
#   tools/publish-game.sh mygame.json --name "Christmas wall" --desc "One wall, solo"
#   tools/publish-game.sh --list
#   tools/publish-game.sh --remove mygame
#
# The spec is read by pi-connect-maker, so it accepts plain strings or
# { "text" | "image" | "audio" | "html" } clue objects, and an already-built
# game file works too (the maker is idempotent).
#
# Layout on the server:
#   /var/www/connect.raguenaud.org/games/index.json            (shipped games)
#   /var/www/connect.raguenaud.org/games/published/index.json  (games added here)
#   /var/www/connect.raguenaud.org/games/published/<slug>.json
#
# Published games live in their own directory so a site redeploy, which prunes
# files the repo no longer has, never removes them.
# ---------------------------------------------------------------------------
set -euo pipefail

SITE=connect.raguenaud.org
HOST="${CONNECT_HOST:-cedric@192.168.233.9}"
DIR=/var/www/$SITE
PUBLISHED=$DIR/games/published
INDEX=$PUBLISHED/index.json

HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/.." && pwd)"
MAKER="${MAKER:-$REPO/../pi-connect-maker/index.js}"
PYTHON="${PYTHON:-python3}"

die() { echo "error: $*" >&2; exit 1; }

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# -------------------------------------------------------------------- helpers
fetch_index() {
  ssh "$HOST" "cat '$INDEX' 2>/dev/null || echo '[]'" > "$TMP/index.json"
  [ -s "$TMP/index.json" ] || echo '[]' > "$TMP/index.json"
}

# Rewrites the launcher index from a local copy, then writes it back. Keeping the
# merge local avoids quoting a game name through a remote shell.
merge_index() { # $1 = add|remove
  "$PYTHON" - "$1" "$SLUG" "$NAME" "$DESC" "$TMP/index.json" > "$TMP/index.new.json" <<'PY'
import json, sys
action, slug, name, desc, path = sys.argv[1:6]
try:
    items = json.load(open(path))
except Exception:
    items = []
if not isinstance(items, list):
    items = []
file = "games/published/%s.json" % slug
items = [i for i in items if not (isinstance(i, dict) and i.get("file") == file)]
if action == "add":
    items.append({"name": name, "file": file, "description": desc})
print(json.dumps(items, indent=2))
sys.stderr.write("launcher now lists %d published game(s)\n" % len(items))
PY
  ssh "$HOST" "mkdir -p '$PUBLISHED' && chmod 2775 '$PUBLISHED' && cat > '$INDEX'" < "$TMP/index.new.json"
}

# ---------------------------------------------------------------- list/remove
if [ "${1:-}" = "--list" ]; then
  fetch_index
  "$PYTHON" - "$TMP/index.json" <<'PY'
import json, sys
items = json.load(open(sys.argv[1]))
if not items:
    print("no published games yet")
for i in items:
    fname = str(i.get("file", "?"))
    slug = fname.split("/")[-1]
    if slug.endswith(".json"):
        slug = slug[:-5]
    print("  %-22s %s" % (slug, i.get("name", "")))
PY
  exit 0
fi

if [ "${1:-}" = "--remove" ]; then
  SLUG="${2:-}"; [ -n "$SLUG" ] || die "--remove needs a slug"
  NAME=""; DESC=""
  fetch_index
  merge_index remove
  ssh "$HOST" "rm -f '$PUBLISHED/$SLUG.json'"
  echo "removed $SLUG"
  exit 0
fi

# ---------------------------------------------------------------------- args
SPEC="${1:-}"
[ -n "$SPEC" ] || die "usage: publish-game.sh SPEC.json [--name NAME] [--slug SLUG] [--desc TEXT]"
[ -f "$SPEC" ] || die "no such spec file: $SPEC"
[ -f "$MAKER" ] || die "pi-connect-maker not found at $MAKER (set MAKER=/path/to/index.js)"
shift

NAME=""; SLUG=""; DESC=""
while [ $# -gt 0 ]; do
  case "$1" in
    --name) NAME="${2:-}"; shift ;;
    --slug) SLUG="${2:-}"; shift ;;
    --desc|--description) DESC="${2:-}"; shift ;;
    *) die "unknown option $1" ;;
  esac
  shift
done

[ -n "$SLUG" ] || SLUG="$(basename "$SPEC" .json | tr '[:upper:]' '[:lower:]' | tr -cs 'a-z0-9' '-' | sed 's/^-*//; s/-*$//')"
[ -n "$NAME" ] || NAME="$SLUG"
[ -n "$DESC" ] || DESC="Added $(date +%Y-%m-%d)"

echo "=== building $SPEC with pi-connect-maker ==="
node "$MAKER" --from-json "$SPEC" --out "$TMP/$SLUG.json"

echo
echo "=== checking the built game ==="
"$PYTHON" - "$TMP/$SLUG.json" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))
for i, w in enumerate(d.get('walls') or []):
    groups = w.get('groups') or []
    if len(groups) != 4:
        sys.exit("wall %d has %d groups, expected 4" % (i + 1, len(groups)))
    for g in groups:
        if len(g.get('data') or []) != 4:
            sys.exit("wall %d group '%s' is not 4 tiles" % (i + 1, g.get('solution')))
for name in ('connections', 'sequences'):
    for p in (d.get(name) or []):
        if len(p.get('data') or []) != 4:
            sys.exit("%s '%s' is not 4 clues" % (name, p.get('solution')))
counts = {k: len(d.get(k) or []) for k in ('connections', 'sequences', 'walls', 'vowels')}
if sum(counts.values()) == 0:
    sys.exit("the game is empty — no rounds at all")
print("ok: " + ", ".join("%d %s" % (v, k) for k, v in counts.items()))
PY

echo
echo "=== publishing to $SITE ==="
ssh "$HOST" "mkdir -p '$PUBLISHED' && chmod 2775 '$PUBLISHED'"
scp -q "$TMP/$SLUG.json" "$HOST:$PUBLISHED/$SLUG.json"
fetch_index
merge_index add

echo
echo "=== done ==="
echo "  play:     https://$SITE/?game=games/published/$SLUG.json"
echo "  launcher: https://$SITE/"
