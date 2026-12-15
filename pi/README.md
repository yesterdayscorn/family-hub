# pi

Raspberry Pi setup for the Fridge Hub (Pi 3 B+, Raspberry Pi OS Lite, cage + Chromium kiosk, Tailscale).

## Family Hub OS 0.0.1

| What | Where on the Pi |
| --- | --- |
| App code | `~/familyhub/app` (copied by `install.sh`) |
| Saved data | `~/familyhub/data/hub.json`, daily backups in `~/familyhub/data/backups/` (14 kept) |
| Family photos | `~/familyhub/photos/originals` (never in this repo) |
| Screen-sized photos | `~/familyhub/photos/display` (made by `make-display-photos.sh`) |
| Service | `familyhub.service` (systemd), port 8080 |

- `install.sh`: install or update the app and restart the service. Data is kept.
- `make-display-photos.sh`: resize photos to 1280 px for smooth slideshows.
- `kiosk.md`: how the kiosk opens the app.

Logs: `journalctl -u familyhub -f`.
