# Scanner wiring

- `scanner-wiring-diagram.png`: the 6-wire GM861 to a cut USB cable. The maker's manual (V1.1, May 2023) says this version runs on **3.3 V**, so a small regulator board (5 V in, 3.3 V out) goes on the red wire. Go by the position on the white plug, not by colour: the scanner's green wire is ground and its black is data.
- `scanner-setup-codes.pdf`: the two setup codes from that manual, one per page. Scan **Induction Mode** (register 0x0000) first, then **USB Virtual serial port** (register 0x000D).

The separate GM861-USB version runs on 5 V and needs no regulator. Its pin order isn't in that manual.
Sources: [GM861 manual](https://robu-prod-media.s3.ap-south-1.amazonaws.com/uploads/2024/08/GM861.pdf), [GM861-USB product page](https://en.hzgrow.com/product/209.html).
