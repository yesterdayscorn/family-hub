#!/bin/sh
# Runs inside cage: rotate the panel to portrait (retrying until the output is ready), then open the hub page full-screen.
ROT="${KIOSK_ROTATE:-90}"
i=0
while [ $i -lt 20 ]; do
  wlr-randr --output HDMI-A-1 --transform "$ROT" 2>/dev/null
  wlr-randr 2>/dev/null | grep -q "Transform: $ROT" && break
  i=$((i+1)); sleep 0.5
done
# Wait for the Family Hub server so the screen never shows a connection error (gives up after 90 s).
j=0
while [ $j -lt 90 ] && ! curl -fs http://localhost:8080/api/health >/dev/null 2>&1; do j=$((j+1)); sleep 1; done
exec chromium --kiosk --ozone-platform=wayland --noerrdialogs --disable-infobars \
  --no-first-run --disable-session-crashed-bubble --password-store=basic \
  --disable-features=Translate,MediaRouter --check-for-update-interval=31536000 \
  --overscroll-history-navigation=0 "${KIOSK_URL:-http://localhost:8080}"
