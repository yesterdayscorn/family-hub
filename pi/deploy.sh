#!/bin/bash
# Updates Family Hub OS on the Pi in one step. Run from a clone of this repo, on a computer
# that can already sign in to the Pi over ssh:  bash pi/deploy.sh <commit>
# Only commits that are on GitHub's main branch are installed.
set -euo pipefail
PI="${PI:-dad@192.168.1.174}"
cd "$(dirname "$0")/.."
git fetch -q origin main
SHA="$(git rev-parse --verify "${1:?Which commit? Usage: bash pi/deploy.sh <commit>}^{commit}")"
git merge-base --is-ancestor "$SHA" origin/main || { echo "$SHA is not on main" >&2; exit 1; }
echo "Installing $(git log -1 --format='%h %s' "$SHA") on $PI"
git -c core.autocrlf=false archive "$SHA" apps pi package.json |
  ssh "$PI" 'set -e; new=$(mktemp -d); trap "rm -rf $new" EXIT; tar -x -C "$new"; bash "$new/pi/apply-release.sh" "$new"'
