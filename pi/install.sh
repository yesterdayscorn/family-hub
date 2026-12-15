#!/bin/bash
# Install or update Family Hub OS on the Pi.
# Run on the Pi from the folder that holds this repo:  bash pi/install.sh
# It copies the app to ~/familyhub/app, installs the systemd service and restarts it.
# Saved data lives in ~/familyhub/data and is never touched by this script.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
APP="$HOME/familyhub/app"
mkdir -p "$APP" "$HOME/familyhub/data" "$HOME/familyhub/photos"
rsync -a --delete --exclude .git --exclude node_modules "$SRC/" "$APP/" 2>/dev/null || { rm -rf "$APP"; cp -r "$SRC" "$APP"; rm -rf "$APP/.git"; }
sudo cp "$APP/pi/familyhub.service" /etc/systemd/system/familyhub.service
sudo systemctl daemon-reload
sudo systemctl enable familyhub.service
sudo systemctl restart familyhub.service
for i in $(seq 1 20); do
  if curl -fs http://localhost:8080/api/health >/dev/null; then echo "Family Hub OS is running:"; curl -s http://localhost:8080/api/health; echo; exit 0; fi
  sleep 1
done
echo "The server did not answer. Check: journalctl -u familyhub -n 50" >&2
exit 1
