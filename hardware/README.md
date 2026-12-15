# hardware

The Fridge Hub enclosure: portrait, all-in-one, magnetic on the fridge side panel. Printed in PETG on a Bambu P2S.

## Parts

- Screen: ELECROW 10.1" 1280x800 touch (DIS85101D)
- Computer: Raspberry Pi 3 B+ (Pi 4 fits the same posts)
- Scanner: GM861 barcode module over USB (see [`wiring/`](wiring/))

## [`enclosure/portrait/`](enclosure/portrait/): current version v0.6

| File | What it is |
| --- | --- |
| `FridgeHubPortrait_frame_upper.stl` | Upper front frame |
| `FridgeHubPortrait_frame_chin_facedown.stl` | Chin (printed face down), joins the upper frame with a lap joint |
| `FridgeHubPortrait_cover_main.stl`, `FridgeHubPortrait_cover_chin.stl` | Back covers (on hold until v0.7) |
| `FridgeHubPortrait_scanner_blank.stl` | Plug for the scanner hole until the scanner arrives |
| `FridgeHubPortrait_v0.6_all_parts.3mf` | All parts in one Bambu project |
| `FridgeHubPortrait_v0.6_ASSEMBLED_preview_do_not_print.stl` | Assembled preview, for viewing only |
| `JointTest_*.stl` | Small joint test pieces |
| `portrait.py`, `fitcheck.py` | CAD source (Python, manifold3d) and fit check |

**Next: v0.7** clears a cable lane at the chin joint for the screen's power, touch and HDMI plugs. It's waiting on measurements of the screen sockets and Pi standoffs.
