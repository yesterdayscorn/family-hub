# pi

Raspberry Pi setup for the Fridge Hub (Pi 3 B+, Raspberry Pi OS Lite, cage + Chromium kiosk, Tailscale).

## Family Hub OS 0.1.0

| What | Where on the Pi |
| --- | --- |
| App code | `~/familyhub/app` (copied by `install.sh`) |
| Saved data | `~/familyhub/data/hub.json`, daily backups in `~/familyhub/data/backups/` (14 kept) |
| Meds list | `~/familyhub/data/meds.json` (0.0.9): medications and the scrambled PIN, readable only by the Pi's user, not in the daily backups |
| Family photos | `~/familyhub/photos/originals` (never in this repo) |
| Screen-sized photos | `~/familyhub/photos/display` (made by `make-display-photos.sh`) |
| Service | `familyhub.service` (systemd), port 8080 |

- `install.sh`: install or update the app and restart the service. Data is kept.
- `make-display-photos.sh`: resize photos to 1280 px for smooth slideshows.
- After an update, open pages on the fridge and on phones reload themselves (0.0.10): once on the lock screen, or on Home with no taps for 10 seconds.
- `kiosk.md`: how the kiosk opens the app.

Logs: `journalctl -u familyhub -f`.

## Meds PIN

Set or change the PIN on the Pi: `cd ~/familyhub/app && node apps/server/src/set-meds-pin.js`, then type the 4 digits. Saved medications stay as they are, and no restart is needed. After 5 wrong PINs in a row, each new try waits 5 minutes. The list locks when you leave it or stop using it for 2 minutes. The PIN keeps out children and guests; anyone who can sign in to the Pi can read the file.

## Phone access over Tailscale

The Hub is reachable from any device signed into the same Tailscale account. Phones run the same full app as the fridge, rearranged to fit by `phone.css` (0.0.8). It uses the same server and data, so changes show on both within a second. On a phone the screensaver is the lock screen: it shows when the Hub is opened, or reopened after 5 minutes away, with one photo instead of a slideshow. Long lists scroll instead of turning pages, typing uses the phone's keyboard, and the person picked stays picked. `/phone` (0.0.7) now redirects to `/`.

1. Install Tailscale on the phone and sign in with the same account as the Pi.
2. Open `http://fridgehub:8080` (or `http://<pi tailscale ip>:8080`) in Safari.
3. Share > Add to Home Screen.

Optional private HTTPS (`https://fridgehub.<tailnet>.ts.net`): `sudo tailscale serve --bg 8080`. Do not use Tailscale Funnel: it would put the Hub on the public internet. The Hub has no login, so anyone on the home Wi-Fi or the tailnet can edit it.
