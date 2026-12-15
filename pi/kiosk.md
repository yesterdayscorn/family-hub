# Kiosk

The Pi boots into cage + Chromium. For Family Hub OS the kiosk opens `http://localhost:8080`.

Wait for the server before Chromium starts, so the screen never shows a connection error:

```bash
until curl -fs http://localhost:8080/api/health >/dev/null; do sleep 1; done
exec cage -- chromium --kiosk --noerrdialogs --disable-infobars --no-first-run \
  --disable-pinch --overscroll-history-navigation=0 --check-for-update-interval=31536000 \
  http://localhost:8080
```

Keep the existing touch rotation fix.
