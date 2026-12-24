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

- `deploy.sh`: the usual way to update the Hub, in one step, from a computer that can sign in to the Pi: `bash pi/deploy.sh <commit>`. It runs `apply-release.sh` on the Pi, which saves the old code, installs, restarts the Hub, checks it, and puts the old code back if a check fails. No sudo, and saved data is only read.
- `install.sh`: first install on a new Pi. It needs sudo. Data is kept.
- `make-display-photos.sh`: resize photos to 1280 px for smooth slideshows.
- After an update, open pages on the fridge and on phones reload themselves (0.0.10): once on the lock screen, or on Home with no taps for 10 seconds.
- `kiosk.md`: how the kiosk opens the app.

Logs: `journalctl -u familyhub -f`.

## Meds PIN

Set or change the PIN on the Pi: `cd ~/familyhub/app && node apps/server/src/set-meds-pin.js`, then type the 4 digits. Saved medications stay as they are, and no restart is needed. The list shows the day it was last updated: any change sets it to today, and it can also be set by hand (0.1.1). After 5 wrong PINs in a row, each new try waits 5 minutes. The list locks when you leave it or stop using it for 2 minutes. The PIN keeps out children and guests; anyone who can sign in to the Pi can read the file.

## Barcode scanner

The GM861 plugs into any free USB port and must be in USB virtual serial port mode (setup codes in `hardware/wiring/`). Check that the Pi sees it: `ls -l /dev/ttyACM*`. The Pi's user must be in the `dialout` group (`id -nG`). The Hub finds the scanner within 5 seconds, with no restart: `journalctl --user -u familyhub | grep scanner`.

## Restarting the Pi

`bash pi/deploy.sh --reboot` restarts the Pi and checks that the Hub and the fridge screen came back. Add `--reboot` after a commit to install it first. Most updates don't need a restart.

It needs one rule on the Pi, set up once by someone who knows the Pi's password. The rule lets `dad` run that one restart command without a password. Everything else done with sudo still asks. In PowerShell:

```
ssh -t dad@192.168.1.174 "echo 'dad ALL=(root) NOPASSWD: /usr/bin/systemctl reboot' > /tmp/familyhub-reboot && sudo visudo -cf /tmp/familyhub-reboot && sudo install -m 440 /tmp/familyhub-reboot /etc/sudoers.d/familyhub-reboot; sudo -k"
```

To undo it: `ssh -t dad@192.168.1.174 sudo rm /etc/sudoers.d/familyhub-reboot`

## Phone access over Tailscale

The Hub is reachable from any device signed into the same Tailscale account. Phones run the same full app as the fridge, rearranged to fit by `phone.css` (0.0.8). It uses the same server and data, so changes show on both within a second. On a phone the screensaver is the lock screen: it shows when the Hub is opened, or reopened after 5 minutes away, with one photo instead of a slideshow. Long lists scroll instead of turning pages, typing uses the phone's keyboard, and the person picked stays picked. `/phone` (0.0.7) now redirects to `/`.

1. Install Tailscale on the phone and sign in with the same account as the Pi.
2. Open `http://fridgehub:8080` (or `http://<pi tailscale ip>:8080`) in Safari.
3. Share > Add to Home Screen.

Optional private HTTPS (`https://fridgehub.<tailnet>.ts.net`): `sudo tailscale serve --bg 8080`. Do not use Tailscale Funnel: it would put the Hub on the public internet. The Hub has no login, so anyone on the home Wi-Fi or the tailnet can edit it.
