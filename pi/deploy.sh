#!/bin/bash
# Updates Family Hub OS on the Pi in one step, and restarts the Pi when asked to. Run from a clone
# of this repo, on a computer that can already sign in to the Pi with its ssh key:
#   bash pi/deploy.sh <commit>            install a commit
#   bash pi/deploy.sh <commit> --reboot   install it, then restart the Pi and check it came back
#   bash pi/deploy.sh --reboot            only restart the Pi and check it came back
# Only commits that are on GitHub's main branch are installed.
# --reboot needs the one-time setup in pi/README.md.
set -euo pipefail
PI="${PI:-dad@192.168.1.174}"
WAIT="${WAIT:-5}"   # seconds between tries while the Pi restarts
cd "$(dirname "$0")/.."

commit=""; reboot=""
for arg in "$@"; do
  case "$arg" in
    --reboot) reboot=1 ;;
    -*) echo "Unknown option $arg" >&2; exit 2 ;;
    *) [ -z "$commit" ] || { echo "Give one commit" >&2; exit 2; }; commit="$arg" ;;
  esac
done
[ -n "$commit$reboot" ] || { echo "Usage: bash pi/deploy.sh <commit> [--reboot]" >&2; exit 2; }

on_pi() { ssh -o BatchMode=yes -o ConnectTimeout=5 "$PI" "$1"; }

if [ -n "$commit" ]; then
  git fetch -q origin main
  sha="$(git rev-parse --verify "$commit^{commit}")"
  git merge-base --is-ancestor "$sha" origin/main || { echo "$sha is not on main" >&2; exit 1; }
  echo "Installing $(git log -1 --format='%h %s' "$sha") on $PI"
  git -c core.autocrlf=false archive "$sha" apps pi package.json |
    on_pi 'set -e; new=$(mktemp -d); trap "rm -rf $new" EXIT; tar -x -C "$new"; bash "$new/pi/apply-release.sh" "$new"'
fi

[ -n "$reboot" ] || exit 0
boot_id() { on_pi 'cat /proc/sys/kernel/random/boot_id'; }
before="$(boot_id)"
on_pi 'loginctl show-user "$USER" -p Linger | grep -qx Linger=yes && systemctl --user is-enabled -q familyhub && systemctl is-enabled -q fridgehub-kiosk' ||
  { echo "Not restarting: the Hub or the fridge screen isn't set to start by itself" >&2; exit 1; }
echo "Restarting the Pi"
code=0; on_pi 'sudo -n /usr/bin/systemctl reboot' || code=$?
# 255 is ssh losing its connection, which a restart can cause. Anything else is a refusal.
if [ "$code" -ne 0 ] && [ "$code" -ne 255 ]; then
  echo "The Pi refused to restart. See 'Restarting the Pi' in pi/README.md" >&2; exit 1
fi
for _ in $(seq 1 60); do
  sleep "$WAIT"
  now="$(boot_id 2>/dev/null || true)"
  if [ -n "$now" ] && [ "$now" != "$before" ]; then
    on_pi 'for _ in $(seq 1 90); do curl -fs --max-time 5 http://localhost:8080/api/health >/dev/null && pgrep -x chromium >/dev/null && break; sleep 1; done
      curl -fs --max-time 5 http://localhost:8080/api/health; echo; uptime -p
      pgrep -x chromium >/dev/null && echo "Fridge browser: running" || { echo "Fridge browser: NOT running"; exit 1; }' ||
      { echo "The Pi restarted, but the Hub or the fridge screen isn't up" >&2; exit 1; }
    echo "OK: the Pi restarted and the Hub is running"
    exit 0
  fi
done
echo "The Pi has not come back after its restart" >&2
exit 1
