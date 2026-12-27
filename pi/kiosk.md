# Kiosk

The Pi boots into cage + Chromium, which opens the hub at `http://localhost:8080`. The files are in [`kiosk/`](kiosk/), and the [build guide](../docs/build-guide/README.md#show-it-on-the-screen-in-portrait) has the install commands.

| File | Goes to | What it does |
| --- | --- | --- |
| `kiosk.sh`, `kiosk.env` | `~/kiosk/` | Turns the picture to portrait, waits for the server, then opens Chromium full screen |
| `fridgehub-kiosk.service` | `/etc/systemd/system/` | Starts the kiosk at boot. Replace `__USER__` with the Pi user name |
| `99-fridgehub-touch.rules` | `/etc/udev/rules.d/` | Turns touch to match the picture |
| `familyhub.service` | `~/.config/systemd/user/` | Runs the server as a user service, so updates need no sudo |
