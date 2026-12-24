# hardware

The Fridge Hub enclosure: portrait, all-in-one, magnetic on the fridge side panel. Printed in PETG on a Bambu P2S.

## Parts

- Screen: ELECROW 10.1" 1280x800 touch (DIS85101D)
- Computer: Raspberry Pi 3 B+, mounted on the screen's own 5 mm standoffs (centred on the screen back)
- Scanner: GM861 barcode module over USB, 3.3 V through a small regulator for the 6-wire version (see [`wiring/`](wiring/))

## [`enclosure/portrait/`](enclosure/portrait/): current version v0.7

| File | What it is |
| --- | --- |
| `FridgeHubPortrait_frame_upper.stl` | Upper front frame |
| `FridgeHubPortrait_frame_chin_facedown.stl` | Chin (printed face down), joins the upper frame with a lap joint |
| `FridgeHubPortrait_cover_main.stl`, `FridgeHubPortrait_cover_chin.stl` | Back covers (flat, magnet pockets, vent slots over the Pi) |
| `FridgeHubPortrait_scanner_blank.stl` | Plug for the scanner hole until the scanner arrives |
| `FridgeHubPortrait_v0.7_all_parts.3mf` | All parts in one Bambu project |
| `FridgeHubPortrait_v0.7_ASSEMBLED_preview_do_not_print.stl` | Assembled preview, for viewing only |
| `JointTest_*.stl` | Small joint test pieces |
| `portrait.py`, `fitcheck.py` | CAD source (Python, manifold3d) and fit check |

**v0.7 changes** (from Jerry's measurements, Dec 15):
- The case is 12 mm deeper (42 mm frame, about 43.5 mm off the fridge), because the Pi on its 5 mm standoffs stands 22.5 mm off the screen back.
- Cable lane at the chin joint: no ledge or screw tab between x 55 and 132 mm, so the HDMI, power, touch and USB plugs pass straight into the chin. The screw tabs are now at x 20 and x 153.
- The Pi sits centred on the screen, so the Pi posts on the main cover are gone. The cover has vent slots over the Pi instead.
- The lap joint and the front are unchanged from v0.6.
