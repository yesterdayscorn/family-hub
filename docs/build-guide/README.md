# Build a Fridge Hub

A 10.1" touchscreen, a Raspberry Pi and a barcode scanner in one 3D-printed case that sticks to the side of the fridge with magnets. It shows the family's calendar, chores, dinner, shopping list and more, and the same app opens on everyone's phone. Everything is saved on the Pi, with no subscription and no cloud account.

![The finished Fridge Hub from the front, running the Bloom home screen](images/render-front.jpg)

| | |
| --- | --- |
| **Size** | 168 x 296 x 43.5 mm, portrait |
| **Case version** | v0.7 (final) |
| **Software** | Family Hub OS 0.1.2 "Alpha - Bloom" |
| **New parts** | Roughly $185, plus the Raspberry Pi |
| **Skills** | 3D printing, a little soldering, copying commands into a terminal |

**Contents:** [Parts list](#parts-list) · [How it fits together](#how-it-fits-together) · [Step 1: Print the case](#step-1-print-the-case) · [Step 2: Set up the Pi on the bench](#step-2-set-up-the-pi-on-the-bench) · [Step 3: Wire and set up the scanner](#step-3-wire-and-set-up-the-scanner) · [Step 4: Press in the inserts](#step-4-press-in-the-inserts) · [Step 5: Fit the screen](#step-5-fit-the-screen) · [Step 6: Mount the Pi](#step-6-mount-the-pi) · [Step 7: Add the scanner and chin](#step-7-add-the-scanner-and-chin) · [Step 8: Run the cables](#step-8-run-the-cables) · [Step 9: Magnets and covers](#step-9-magnets-and-covers) · [Step 10: Put it on the fridge](#step-10-put-it-on-the-fridge) · [Step 11: Add phones](#step-11-add-phones) · [Choosing the interface](#choosing-the-interface) · [A tour of the final design](#a-tour-of-the-final-design) · [Updates and backups](#updates-and-backups) · [If something goes wrong](#if-something-goes-wrong)

> The people, events and lists in the screenshots are made up. The case pictures are drawn from the final v0.7 print files. The photos show our black v0.6 test print: the front is the same, but v0.7 is 12 mm deeper and leaves the middle of the chin joint open for cables.

## Parts list

Prices are rough US street prices from December 2026. Check them before you buy.

### Electronics

| Qty | Part | About | Notes |
| --- | --- | --- | --- |
| 1 | [ELECROW 10.1" touchscreen, 1280 x 800](https://www.elecrow.com/elecrow-10-1-inch-display-ips-1280x800-acrylic-case-touch-screen-compatible.html) (DIS85101D) | $67 | The case is made for this exact screen: 239.4 x 157.4 x 12.3 mm. It has the Pi mounting holes on its back, and ours came with the standoffs and screws. |
| 1 | [Raspberry Pi 3 Model B+](https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/) | Varies | The case is only checked with the 3 B+. |
| 1 | microSD card, 32 GB or larger | $10 | Holds the system, the app and your photos. |
| 1 | Pi power supply, 5.1 V 2.5 A micro-USB | $10 | The official one is the safe choice. |
| 1 | 5 V 2 A USB charger with a 2 m micro-USB cord | $8 | Powers the screen by itself. The Pi can't. |
| 1 | GM861 barcode scanner, threaded, 25 mm mount | $19 | Comes in two versions with different voltages. See [step 3](#step-3-wire-and-set-up-the-scanner). |
| 1 | AMS1117-3.3 regulator board (5 V in, 3.3 V out) | $5 | Only for the 6-wire, 3.3 V scanner. |

### Cables

| Qty | Part | About | Notes |
| --- | --- | --- | --- |
| 1 | Short, slim HDMI cable, full size at both ends | $7 | Pi to screen, inside the case. 15 to 30 cm. |
| 1 | Short USB-A to micro-USB **data** cable | $4 | Carries touch from the screen to the Pi. A charge-only cable won't work. |
| 1 | Short USB-A cable to cut | $4 | Becomes the scanner's cable. |

### Case hardware

| Qty | Part | About | Notes |
| --- | --- | --- | --- |
| 1 | PETG filament, 1 kg spool | $20 | We chose lavender. All five parts together use less than half a spool. |
| 5 | [M3 heat-set inserts, 5.7 mm long, for a 4.0 mm hole](https://www.amazon.com/dp/B08BCRZZS3) | $10 | Sold in packs. |
| 3 | M3 x 8 mm button-head screws | $9 | One [M3 button-head assortment](https://www.amazon.com/Threaded-Including-Stainless-Wrenches-Assortment/dp/B0FB8JBSXJ) covers all five. Taller socket heads would stick out and scratch the fridge. |
| 2 | M3 x 12 mm button-head screws | | For the two chin tabs. M3 x 10 also reaches, with less thread in the insert. |
| 7 | [Neodymium disc magnets, 20 x 3 mm](https://www.amazon.com/10pcs-Round-Disc-Magnets-20x3mm/dp/B0873ZWZS3) | $10 | Plain, with no adhesive backing. |
| 1 | Two-part epoxy | | Holds the magnets in. |
| 1 | Thin rubber or silicone grip pads | $3 | Stop the case sliding down the fridge. |

### Tools

A 3D printer with a 256 mm bed, a soldering iron (a heat-set insert tip helps), solder, heat-shrink tubing, wire strippers, a multimeter, a 2 mm hex key for the M3 button heads, a small screwdriver, and a computer with a microSD reader.

## How it fits together

![Exploded view of the Fridge Hub with every part labelled](images/render-exploded.jpg)

The screen drops into the printed frame. The Pi mounts straight onto the back of the screen, the scanner sits in the chin below, and two flat covers with magnets close the back.

![Cross-section showing the screen, the Pi on its standoffs and the back cover](images/render-section.jpg)

The Pi sets the depth. On its 5 mm standoffs, its USB jacks reach 22.5 mm behind the screen, which leaves about 2.7 mm under the cover.

![Wiring overview: HDMI and touch between the Pi and the screen, the scanner on USB, and two power cords leaving the case](images/diagram-wiring.png)

## Step 1: Print the case

![The five printed parts in the way they print](images/render-printed-parts.jpg)

The files are in [`hardware/enclosure/portrait/`](../../hardware/enclosure/portrait/). To load every part at once, already turned the right way, open [`FridgeHubPortrait_v0.7_all_parts.3mf`](../../hardware/enclosure/portrait/FridgeHubPortrait_v0.7_all_parts.3mf).

| Part | Size | How it prints |
| --- | --- | --- |
| [Upper frame](../../hardware/enclosure/portrait/FridgeHubPortrait_frame_upper.stl) | 168 x 250 x 42 mm | Face down, no supports. Print it by itself. |
| [Chin](../../hardware/enclosure/portrait/FridgeHubPortrait_frame_chin_facedown.stl) | 168 x 55 x 42 mm | Face down. Supports on the build plate only, under the two tabs and the side lips. |
| [Main cover](../../hardware/enclosure/portrait/FridgeHubPortrait_cover_main.stl) | 160 x 246 x 7 mm | Outside face down, no supports. |
| [Chin cover](../../hardware/enclosure/portrait/FridgeHubPortrait_cover_chin.stl) | 160 x 42 x 3.5 mm | Outside face down, no supports. |
| [Scanner blank](../../hardware/enclosure/portrait/FridgeHubPortrait_scanner_blank.stl) | 30 mm across | Face down. Optional: it fills the hole if you skip the scanner. |

1. Use PETG with 0.2 mm layers, 4 walls and 15 to 20% gyroid infill. PETG copes with the warmth inside the case better than PLA.
2. The frame just fits a 256 mm bed. Turn off the skirt, and keep any brim to 3 mm or less.
3. The front face prints against the plate, so the plate sets the finish. A textured plate gives a matte look and a smooth plate gives a glossy one.
4. Dry-fit the chin to the frame. It should slide in by hand and leave one straight seam. If it's tight, scrape the side lips lightly.

**Done when:** the frame and chin slide together, and the screen drops into the frame without force.

## Step 2: Set up the Pi on the bench

Get everything working on a table first. It's much easier to fix here than inside the case.

### Install the system

1. In [Raspberry Pi Imager](https://www.raspberrypi.com/documentation/computers/imager.html), choose your Pi, then **Raspberry Pi OS Lite (64-bit)**, then the microSD card.
2. In the settings, set the hostname to `fridgehub`, choose a user name and password, add your Wi-Fi, and turn on SSH.
3. Put the card in the Pi. Connect HDMI, the touch cable and both power supplies, then switch on.
4. From your computer, sign in with your own user name:

```bash
ssh yourname@fridgehub.local
```

5. Update the Pi and install what the hub needs:

```bash
sudo apt update && sudo apt full-upgrade -y
sudo apt install -y git curl cage chromium wlr-randr
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

`cage` shows one app full screen, `chromium` is that app, and `wlr-randr` turns the picture to portrait.

### Install the hub

You need access to this repository to clone it. Without git set up on the Pi, download the ZIP from GitHub and copy it over instead.

```bash
git clone https://github.com/yesterdayscorn/family-hub.git ~/family-hub
cd ~/family-hub
mkdir -p ~/familyhub/app ~/familyhub/data ~/familyhub/photos/originals ~/.config/systemd/user
cp -R apps pi package.json ~/familyhub/app/
```

**Put your own family in** before the first start. In `~/familyhub/app/apps/server/src/store.js`, change the names and colours in the `PEOPLE` list. Keep each `id` as it is, because the Before school app uses them. The list is only read the first time the hub starts.

Then start the server and have it start at every boot:

```bash
cp pi/kiosk/familyhub.service ~/.config/systemd/user/
sudo loginctl enable-linger "$USER"
systemctl --user daemon-reload
systemctl --user enable --now familyhub
curl http://localhost:8080/api/health
```

The last line should answer with `"ok":true`.

### Show it on the screen, in portrait

```bash
mkdir -p ~/kiosk
cp pi/kiosk/kiosk.sh pi/kiosk/kiosk.env ~/kiosk/
sudo cp pi/kiosk/99-fridgehub-touch.rules /etc/udev/rules.d/
sed "s/__USER__/$USER/g" pi/kiosk/fridgehub-kiosk.service | sudo tee /etc/systemd/system/fridgehub-kiosk.service >/dev/null
sudo systemctl daemon-reload
sudo systemctl enable fridgehub-kiosk
sudo reboot
```

![Our Pi starting up on the screen inside the test-print frame](images/photo-boot.jpg)

*The first boot in our test print. The text is sideways to the screen's own layout until the kiosk starts and turns the picture.*

**Done when:** the hub opens by itself in portrait and a tap in each corner lands where you touched. If the picture is upside down or taps land in the wrong place, see [If something goes wrong](#if-something-goes-wrong).

## Step 3: Wire and set up the scanner

You can skip this step and fit the scanner blank instead. Everything else works without it.

> **Check the voltage before you solder.** The GM861 with a 6-wire plug runs on **3.3 V**, so wiring it straight to USB's 5 V can damage it. The separate GM861-USB version runs on 5 V and needs no regulator, but its maker doesn't publish the pin order, so use the seller's chart.

![Scanner wiring for the 6-wire version, by plug position, with the regulator on the red wire](images/diagram-scanner.png)

1. Cut the USB cable about 15 cm from its USB-A plug. Strip the red, black, green and white wires.
2. Note where each scanner wire sits in the white plug, then snip the plug off. **Go by position, not colour.**
3. Slide heat-shrink onto every wire before you join it.
4. Solder the regulator first: USB red to `IN`, USB black to `GND`.
5. Plug the USB end into a charger and measure `OUT`. It should read about 3.3 V. Unplug it again.
6. Join `OUT` to the scanner's VCC (6), black to GND (3), green to D+ (1) and white to D- (2). Cap RX and TX separately.
7. Check with the multimeter that red and black aren't touching. Wrap the regulator fully in heat-shrink.

Now set its mode on a computer:

1. Plug it in, open a text editor and scan a cereal box. The number should type itself.
2. Open the [setup codes](../../hardware/wiring/scanner-setup-codes.pdf). Scan **Induction Mode**, then **USB Virtual serial port**, showing the scanner one page at a time.
3. Unplug it, plug it back in and scan the box again. Nothing should type now, which is what you want: the hub reads the scanner directly instead.

**Done when:** with the scanner plugged into the Pi, `ls /dev/ttyACM*` lists a device. If it's listed but the hub can't read it, run `sudo usermod -aG dialout "$USER"` and restart the Pi.

## Step 4: Press in the inserts

![The five insert positions, seen from the back of the frame and chin](images/step-inserts.jpg)

*Seen from the back, so left and right are swapped compared with the screen side.*

1. Lay the frame and chin face down. The upper frame takes three inserts (1, 2 and 3) and the chin takes two (4 and 5).
2. Set the soldering iron to about 230 to 250 °C.
3. Rest an insert on its hole and press straight down, slowly. Let the heat do the work.
4. Stop when it's flush or a hair below the surface, then lift the iron straight off.

Do all five before you join the chin, because its tabs cover inserts 1 and 2. The holes in the tabs themselves are plain screw holes and stay empty.

**Done when:** a screw turns freely by hand in all five.

## Step 5: Fit the screen

![The screen tilting into the frame with its bottom edge first](images/step-screen.jpg)

1. Lay the frame face down on a towel.
2. Turn the screen so the pocket with its sockets is at the chin end.
3. Slide the bottom edge in under the ledge first, then lower the top past the small bumps on the walls.

![The back of the screen in the frame, with the DISPLAY, POWER and TOUCH sockets and the four Pi mounting holes](images/photo-screen-back.jpg)

*The back of the screen in our test print. The four small holes are for the Pi. The DISPLAY, POWER and TOUCH sockets are on the edge of the square pocket.*

**Done when:** the screen sits flat and doesn't rattle.

## Step 6: Mount the Pi

![The Pi lifted above its standoffs on the back of the screen](images/step-pi.jpg)

1. Screw the four 5 mm standoffs into the holes on the back of the screen.
2. Set the Pi on them with its USB jacks pointing at the chin and its HDMI side next to the word BACKLIGHT. Screw it down.
3. Check that the microSD card is in.

Don't leave out the standoffs. They keep the solder points under the Pi off the screen.

**Done when:** the Pi is firm and nothing under it touches the screen.

## Step 7: Add the scanner and chin

![The chin with the scanner fitted, sliding up to the frame](images/step-chin.jpg)

1. Push the scanner through the chin from the front and tighten its nut from behind, by hand.
2. Slide the chin straight up to the frame. The side lips go into the pockets in the walls and the two tabs land on inserts 1 and 2.
3. Push until the seam closes. The cover screws lock it later.

**Done when:** the front shows one flush seam from side to side.

## Step 8: Run the cables

![Cable routes with the covers off: HDMI, touch, scanner and the two power cords](images/step-cables.jpg)

*The covers are off and you're looking from behind. The colours are only for the picture.*

| Cable | From | To |
| --- | --- | --- |
| HDMI (blue) | Pi HDMI | Screen DISPLAY |
| Touch (teal) | Any Pi USB jack | Screen TOUCH |
| Scanner (pink) | Any Pi USB jack | The scanner in the chin |
| Screen power (yellow) | Screen POWER | Out through the notch, to the USB charger |
| Pi power (red) | Pi micro-USB | Out through the notch, to the Pi supply |

1. Take the plugs down through the open lane in the middle of the joint and loop the slack in the chin.
2. Tape the scanner's regulator down so it can't touch the Pi.
3. Lay both power cords in the notch in the side wall.
4. Switch on and test the picture, touch and a scan before you close anything.

![The real cables around the Pi in our test print](images/photo-inside.jpg)

*Our v0.6 test print. The bar and screw tab in the middle of the joint crowded the plugs, so v0.7 leaves that lane open.*

![Measuring from the edge of the screen to the Pi with calipers](images/photo-measure.jpg)

*Measuring the test print gave us the final depth and the position of the cable lane.*

**Done when:** everything works with the covers off and no cable sits above the rim.

## Step 9: Magnets and covers

![The covers with magnets, lining up with the back of the case](images/step-covers.jpg)

1. Mark the same pole on all seven magnets.
2. Glue six into the main cover and one into the chin cover, with that pole facing out and each magnet flush. Let the epoxy cure fully.
3. Hook the top of the main cover under the ledge in the frame, then swing it down.
4. Fit the two M3 x 12 screws through the chin tabs and one M3 x 8 in the third hole.
5. Drop in the chin cover and fit its two M3 x 8 screws. Tighten until snug, no more.

![The closed back, with seven magnets, the vents and the two power cords](images/render-back.jpg)

**Done when:** no screw head or magnet stands above the cover. Run it closed on the counter for a day, then check the temperature with `vcgencmd measure_temp`. We aimed for under 70 °C.

## Step 10: Put it on the fridge

![The Fridge Hub on the side of a fridge with its cords running to the back](images/render-on-fridge.jpg)

1. Check that a magnet sticks where you want the hub. Some stainless steel doors and panels aren't magnetic.
2. Add the grip pads to the back.
3. Bring one edge to the fridge first and lower the rest slowly. The magnets snap hard, so keep your fingers clear.
4. Run the two cords around the rear corner to the outlet.
5. Tug it firmly before you let go. If it slides, add grip pads.

**Done when:** it stays put when you tap the screen hard.

## Step 11: Add phones

![The same app on a phone: lock screen, home and shopping](images/app-phone.jpg)

Phones run the same app, rearranged to fit. A change on one shows on the others within about a second.

- **At home:** on the same Wi-Fi, open `http://fridgehub.local:8080` in the phone's browser.
- **Away from home:** install [Tailscale](https://tailscale.com) on the Pi and the phone, then open `http://fridgehub:8080`.

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up --hostname=fridgehub
```

On an iPhone, tap **Share**, then **Add to Home Screen** to get an icon.

> **The hub has no login.** Anyone on your Wi-Fi or in your Tailscale network can open and change it. Never forward its port on your router or use Tailscale Funnel, which would put it on the public internet.

## Choosing the interface

We mocked up ten looks for the home screen before writing the app, all with the same made-up family and the same day, so only the design changed.

![Ten home screen concepts: Bloom, Poster, Planner, Glass Night, Chalkboard, Appliance, Comic, Dollhouse, Y2K Chrome and Zen Ink](images/gui-ten.jpg)

Four made the shortlist.

### Planner

![Planner concept: home, an app and the screensaver](images/gui-planner.jpg)

A paper planner with handwriting, highlighter and index tabs down the side. It felt the most like the paper calendars the hub replaces.

### Glass Night

![Glass Night concept: home, an app and the screensaver](images/gui-glass-night.jpg)

Dark, with frosted panels and glowing colour. It's the calmest one in an evening kitchen.

### Chalkboard

![Chalkboard concept: home, an app and the screensaver](images/gui-chalkboard.jpg)

A kitchen chalkboard with a hand-drawn chore chart and dinner circled in the corner.

### Bloom, the one we built

![Bloom concept: home, an app and the screensaver](images/gui-bloom.jpg)

Bloom is bright and simple: a big clock, a face for each person, one card for today and a grid of large app icons. The screen reads one touch at a time, so big single-tap targets suit it. Each person has a colour, and the whole screen changes to it when they tap their face.

![Bloom as a concept beside Bloom as built](images/gui-final.jpg)

What changed on the way from the concept to the fridge:

- **Countdown and dog feeding** got their own tiles under the Today card.
- **Before school** took a place in the main grid.
- **Timers, Scan, Photos and All apps** moved to the bottom row, at the same size as the other icons.

## A tour of the final design

### Home

![Home for everyone, Home for one person, and all the apps](images/app-home.jpg)

Tap a face to see that person's day in their colour. **All apps** opens everything else.

### Plan the week

![Calendar, Chores, To-dos and Notes](images/app-plan.jpg)

Calendar shows the week, with dinners alongside events. Chores reset every night. Notes can be pinned to Home.

### Food

![Shopping, Dinner, Recipes and Timers](images/app-food.jpg)

Shopping items marked **Every time** stay on the list after you tick them. A recipe can go on the dinner plan, and its missing ingredients can go on the shopping list. Timers include a tab for tea.

### Around the house

![Weather, Before school, Dog and Countdowns](images/app-house.jpg)

Weather suggests what to wear. Before school swaps coats and boots for lighter clothes when it warms up. Dog shows who fed the dog and when, so it doesn't get two breakfasts.

### Meds, photos, settings and the screensaver

![The Meds PIN screen, Photos, Settings and the screensaver](images/app-more.jpg)

Meds is a morning and evening list behind a PIN, kept only on the Pi. After two minutes without a tap, your photos play with the day's essentials on top. At night only a dim clock shows.

To set the Meds PIN, run this on the Pi and type four digits:

```bash
cd ~/familyhub/app && DATA_DIR=~/familyhub/data node apps/server/src/set-meds-pin.js
```

For the screensaver, copy your pictures into `~/familyhub/photos/originals`, then tap **Look for new** in Photos.

### Scan to shopping

![The Scan app, and the card that appears after a scan](images/app-scan.jpg)

Scan an empty box and the hub asks who's adding it, then puts it on the shopping list. Names come from [Open Food Facts](https://world.openfoodfacts.org). Name an unknown item once and the hub remembers it. **Test the scanner** checks the wiring: if nothing scans within 15 seconds, it tells you what to look at.

## Updates and backups

![How the parts talk to each other: the Pi serves the fridge screen and phones, and looks up weather and barcodes](images/diagram-system.png)

- **Updates:** [`pi/deploy.sh`](../../pi/deploy.sh) installs a new version from your computer in one command. It saves the old code first and puts it back if a check fails. Open screens reload themselves. See [`pi/README.md`](../../pi/README.md).
- **Backups:** the hub keeps 14 daily copies of its data in `~/familyhub/data/backups/`. They're on the same card, so copy that folder to another computer now and then. The Meds list isn't included in them.

## If something goes wrong

| What you see | What to try |
| --- | --- |
| The picture is sideways or upside down | Change `KIOSK_ROTATE` in `~/kiosk/kiosk.env` to `270`, then restart the Pi. |
| Taps land in the wrong place | The touch rule is made for a rotation of 90. For 270, use the matrix `0 1 0 -1 0 1` in `/etc/udev/rules.d/99-fridgehub-touch.rules`, then restart. |
| Touch does nothing | Check the cable between TOUCH and the Pi. It has to be a data cable. |
| The screen stays black | Press the BACKLIGHT button on the edge. Holding it down turns the backlight off. |
| A lightning bolt appears | The Pi isn't getting enough power. Use a 5.1 V 2.5 A supply. |
| The hub doesn't load | Run `journalctl --user -u familyhub -n 50` on the Pi. |
| The Scan app says the scanner isn't plugged in | Run `ls /dev/ttyACM*`. If nothing is listed, scan the two setup codes again on a computer, then check the wiring. |
| A phone can't reach it away from home | Check that Tailscale is switched on, on that phone. |

---

*Build Guide v1.0, December 27, 2026. Case v0.7, Family Hub OS 0.1.2.*
