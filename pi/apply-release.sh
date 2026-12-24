#!/bin/bash
# Runs on the Pi, started by deploy.sh with the folder that holds the new release.
# Saves the old code, installs the new, restarts the Hub and checks it. If a check fails,
# the old code goes back. Saved data and photos are only read, never written.
set -euo pipefail
NEW="$1"
HUB="${HUB:-$HOME/familyhub}"
URL="${URL:-http://localhost:8080}"
RESTART="${RESTART:-systemctl --user restart familyhub}"

version() { curl -fs --max-time 5 "$URL/api/health" | sed -n 's/.*"version":"\([^"]*\)".*/\1/p'; }
# Prints how many to-dos and shopping items the Hub shows, and nothing about what they say.
counts() { curl -fs --max-time 5 "$URL/api/state" | node -e 'let t="";process.stdin.on("data",(c)=>{t+=c}).on("end",()=>{const s=JSON.parse(t);console.log(`${s.todos.length} to-dos, ${s.shopping.length} shopping`)})'; }
meds() { stat -c '%s bytes, changed %y' "$HUB/data/meds.json" 2>/dev/null || echo none; }
wait_for() { for _ in $(seq 1 30); do [ "$(version || true)" = "$1" ] && return 0; sleep 1; done; return 1; }

want="$(sed -n "s/^const VERSION = '\(.*\)';/\1/p" "$NEW/apps/server/src/server.js")"
[ -n "$want" ] || { echo "No version found in the new release" >&2; exit 1; }
old="$(version)"; before="$(counts)"; meds_before="$(meds)"
echo "Before: $old | $before | meds file: $meds_before"

mkdir -p "$HUB/releases"
saved="$HUB/releases/$old-$(date +%Y%m%d-%H%M%S)"
for place in app src; do
  [ -d "$HUB/$place" ] || continue
  (cd "$HUB/$place" && { ls -d apps pi package.json 2>/dev/null || true; } | tar -czf "$saved-$place.tgz" -T -)
done

undo() {
  echo "FAILED: $1. Putting $old back." >&2
  for place in app src; do [ -f "$saved-$place.tgz" ] && tar -xzf "$saved-$place.tgz" -C "$HUB/$place"; done
  $RESTART
  wait_for "$old" && echo "$old is running again" >&2 || echo "$old did not come back" >&2
  exit 1
}

for place in app src; do
  [ -d "$HUB/$place" ] || continue
  cp -R "$NEW/apps" "$NEW/pi" "$NEW/package.json" "$HUB/$place/" || undo "copying to $place"
  diff -rq "$NEW/apps" "$HUB/$place/apps" | grep -v '^Only in '"$HUB" && undo "the files in $place don't match"
done
$RESTART || undo "restart"
wait_for "$want" || undo "the Hub did not answer as $want"
for f in / /app.js /app.css /phone.css; do curl -fs --max-time 5 -o /dev/null "$URL$f" || undo "$f did not load"; done
after="$(counts)"; meds_after="$(meds)"
[ "$meds_before" = "$meds_after" ] || undo "the meds file changed"
echo "After:  $want | $after | meds file: $meds_after"
[ "$before" = "$after" ] || echo "Note: the list counts differ. Someone may have used the Hub during the install."
echo "Old code saved as $saved-*.tgz"
echo "OK: Family Hub OS $want is running"
