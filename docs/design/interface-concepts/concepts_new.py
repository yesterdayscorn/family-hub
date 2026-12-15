K = dict(name='Appliance', home='appliance', icon='knob', demo='timers',
 blurb='The hub as a premium kitchen appliance: a brushed-steel control panel with a glowing LCD readout, a real rotary knob to pick who is using it, LED status lights for today, and the apps as metal push buttons with coloured light rings.',
 why=['Matches the fridge: it looks like it shipped with the kitchen.', 'Turn the "WHO" knob (tap a name) and the LCD and button rings glow in that person\'s colour.', 'LED dots show whose event is whose, at a glance.', 'Screensaver keeps a slim LCD strip under the photo.'],
 sheetbg='#d9dce1', sheetfg='#27272a',
 css='''
#scr[data-concept=appliance]{font-family:'Archivo',Nunito,sans-serif}
.ic.kb{border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#d4d4d8 45%,#a1a1aa);box-shadow:0 0 0 5px #52525b,0 0 0 9px var(--ac),0 0 22px 6px color-mix(in srgb,var(--ac) 55%,transparent),0 8px 12px rgba(0,0,0,.35)}
.h-ap{height:100%;padding:30px;display:flex;flex-direction:column;gap:22px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 1px,transparent 1px 3px),linear-gradient(180deg,#e4e6ea,#c9ccd2)}
.lcd{background:#0b1210;border-radius:14px;padding:18px 24px;box-shadow:inset 0 0 0 6px #3f3f46,inset 0 6px 18px rgba(0,0,0,.8),0 2px 0 #fff;font-family:'Orbitron',monospace;color:color-mix(in srgb,var(--u) 60%,#bfffea);text-shadow:0 0 12px currentColor}
#scr[data-active=family] .lcd{color:#7df9d6}
.l1{display:flex;align-items:baseline;gap:12px}
.l1 b{font-size:120px;font-weight:700;line-height:1}
.l1 span{font-size:34px}
.l1 em{margin-left:auto;font-style:normal;font-size:64px}
.l2{font-size:22px;letter-spacing:.06em;margin-top:6px;opacity:.9}
.ap-mid{display:flex;gap:20px}
.knobw{position:relative;width:360px;height:330px;flex:none}
.knob{position:absolute;left:100px;top:95px;width:160px;height:160px;border-radius:50%;background:conic-gradient(from 0deg,#f4f4f5,#a1a1aa,#f4f4f5,#71717a,#f4f4f5);box-shadow:0 0 0 10px #d4d4d8,0 0 0 12px #71717a,0 14px 20px rgba(0,0,0,.35);transform:rotate(var(--r));transition:transform .4s}
.knob i{position:absolute;left:74px;top:10px;width:12px;height:44px;border-radius:6px;background:var(--u);box-shadow:0 0 10px var(--u)}
.kt{position:absolute;left:0;right:0;top:292px;text-align:center;font-weight:900;font-size:18px;letter-spacing:.2em;color:#52525b}
.kl{position:absolute!important;width:120px;display:flex!important;align-items:center;justify-content:center;gap:6px;font-size:16px!important;font-weight:900!important;text-transform:uppercase;color:#3f3f46}
.kl i{width:14px;height:14px;border-radius:50%;background:#71717a;box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}
.kl[aria-pressed=true] i{background:var(--pc);box-shadow:0 0 10px 2px var(--pc)}
.leds{flex:1;background:#e9ebee;border-radius:16px;padding:16px 20px;box-shadow:inset 3px 3px 8px rgba(0,0,0,.15),inset -3px -3px 8px #fff}
.leds h4{font-size:16px;letter-spacing:.2em;color:#52525b;margin-bottom:6px}
.leds p{display:flex;align-items:center;gap:12px;font-size:21px;padding:5px 0}
.leds p i{width:14px;height:14px;border-radius:50%;background:var(--lc);box-shadow:0 0 8px 2px var(--lc);flex:none}
.leds p span{width:86px;font-weight:900;font-size:17px;color:#52525b}
.ap-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:26px 0;justify-items:center;padding:22px 10px;border-radius:18px;background:#dfe2e6;box-shadow:inset 3px 3px 8px rgba(0,0,0,.12),inset -3px -3px 8px #fff}
.ap-pad .al{font-size:15px;font-weight:900;text-transform:uppercase;letter-spacing:.1em;color:#52525b;margin-top:8px}
.vent{display:flex;justify-content:center;gap:10px}.vent i{width:30px;height:8px;border-radius:4px;background:#a1a1aa;box-shadow:inset 0 2px 3px rgba(0,0,0,.4)}
.sv-ap{position:absolute;left:0;right:0;bottom:0;padding:22px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 1px,transparent 1px 3px),linear-gradient(#e4e6ea,#c9ccd2)}
#scr[data-concept=appliance] .appv{background:linear-gradient(#e4e6ea,#c9ccd2)}
#scr[data-concept=appliance] .ah{background:#0b1210;color:#7df9d6;font-family:'Orbitron',monospace}
#scr[data-concept=appliance] .ah h2{font-weight:700;text-transform:uppercase}
#scr[data-concept=appliance] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr.soft,.scanhint){background:#e9ebee!important;border-radius:16px;box-shadow:inset 3px 3px 8px rgba(0,0,0,.12),inset -3px -3px 8px #fff;border-left:0}
#scr[data-concept=appliance] :is(.wxbig,.tmr:not(.soft)){background:#0b1210;color:#7df9d6;font-family:'Orbitron',monospace}
#scr[data-concept=appliance] .big{background:#3f3f46!important;border-radius:16px}
''')

L = dict(name='Comic', home='comic', icon='comic', demo='notes',
 blurb='A comic book page: chunky black panel borders, halftone dots, an action burst for the day, speech bubbles for family notes, "TACO NIGHT!" in a POW panel, and the apps as little comic panels.',
 why=['Loud, fun and impossible to ignore: great for getting kids to check the fridge.', 'Notes from the family show up as speech bubbles.', 'Pick a hero and the halftone colour switches to theirs.', 'Screensaver turns the photo into a comic panel with captions and bubbles.'],
 sheetbg='#fffbeb', sheetfg='#111',
 css='''
#scr[data-concept=comic]{font-family:'Comic Neue',Nunito,sans-serif;font-weight:700}
.ic.cm{background:radial-gradient(color-mix(in srgb,var(--ac) 70%,#fff) 28%,transparent 30%) 0 0/12px 12px,#fff;border:5px solid #111;box-shadow:5px 5px 0 #111}
.h-cm{height:100%;padding:22px;display:flex;flex-direction:column;gap:16px;background:radial-gradient(#fde68a 22%,transparent 24%) 0 0/14px 14px,#fffbeb}
.cm-row1{display:flex;gap:16px;align-items:stretch}
.burst{position:relative;width:360px;height:230px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#facc15;clip-path:polygon(50% 0,61% 22%,85% 8%,78% 34%,100% 40%,80% 56%,95% 82%,68% 74%,58% 100%,46% 78%,22% 96%,26% 70%,0 64%,20% 48%,4% 22%,32% 26%);color:#111}
#scr:not([data-active=family]) .burst{background:var(--u);color:var(--ui)}
.burst b{font-family:'Bangers',cursive;font-size:76px;letter-spacing:2px;line-height:1;transform:rotate(-6deg)}
.burst span{font-size:20px;transform:rotate(-6deg)}
.pnl{position:relative;background:#fff;border:6px solid #111;box-shadow:8px 8px 0 #111;padding:18px 20px}
.cap{display:inline-block;background:#fef08a;border:3px solid #111;padding:2px 10px;font-size:18px;text-transform:uppercase;margin:-6px 0 8px -6px}
.pnl.wx{flex:1;text-align:left;display:flex!important;flex-direction:column;background:radial-gradient(#bae6fd 25%,transparent 27%) 0 0/12px 12px,#fff!important}
.pnl.wx b{font-family:'Bangers',cursive;font-size:70px;letter-spacing:2px;line-height:1;color:#1d4ed8}
.bub{position:relative;background:#fff;border:4px solid #111;border-radius:50%/40%;padding:12px 18px;font-size:20px;margin-top:8px;text-align:center}
.cm-who{display:flex;gap:10px;flex-wrap:wrap}
.cm-who button{font-family:'Bangers',cursive!important;font-size:30px!important;letter-spacing:1px;padding:4px 16px!important;background:#fff!important;border:4px solid #111!important;box-shadow:4px 4px 0 #111;transform:rotate(-2deg)}
.cm-who button:nth-child(even){transform:rotate(2deg)}
.cm-who button[aria-pressed=true]{background:var(--pc)!important;color:#111!important}
.cm-row2{display:grid;grid-template-columns:1.5fr 1fr;gap:16px;min-height:300px}
.pnl.today p{font-size:26px;line-height:1.35}
.cm-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}
.cm-ch .pnl{padding:10px 14px;display:flex;flex-direction:column;background:radial-gradient(color-mix(in srgb,var(--pc) 45%,#fff) 25%,transparent 27%) 0 0/12px 12px,#fff}
.cm-ch b{font-family:'Bangers',cursive;font-size:36px;letter-spacing:1px;font-weight:400}
.cm-ch span{font-size:22px}
.pnl.today b{display:inline-block;width:120px;white-space:nowrap}
.pnl.din{display:grid;place-items:center;background:radial-gradient(#fca5a5 25%,transparent 27%) 0 0/12px 12px,#fff;transform:rotate(2deg)}
.pow{font-family:'Bangers',cursive;font-size:60px;line-height:.95;text-align:center;color:#dc2626;-webkit-text-stroke:2px #111;transform:rotate(-8deg)}
.pnl.notes{display:flex;gap:16px;padding:14px;background:radial-gradient(color-mix(in srgb,var(--u) 40%,#fff) 25%,transparent 27%) 0 0/12px 12px,#fff}
.sb{flex:1;background:#fff;border:4px solid #111;border-radius:30px;padding:16px 20px;font-size:24px;position:relative}
.sb::after{content:"";position:absolute;left:30px;bottom:-18px;border:10px solid transparent;border-top:14px solid #111}
.cm-apps{display:grid;grid-template-columns:repeat(6,1fr);gap:16px 0;justify-items:center;margin-top:auto}
.cm-apps .app:nth-child(odd){transform:rotate(-3deg)}.cm-apps .app:nth-child(even){transform:rotate(3deg)}
.cm-apps .al{font-family:'Bangers',cursive;font-size:21px;letter-spacing:1px;margin-top:4px}
.sv-cm{position:absolute;inset:0;padding:24px;background:radial-gradient(#fde68a 22%,transparent 24%) 0 0/14px 14px,#fffbeb;color:#111}
.sv-cm .cph{position:absolute;left:24px;right:24px;top:24px;height:900px;padding:0;overflow:hidden}
.sv-cm .cph .cap{position:absolute;left:10px;top:10px;z-index:2;margin:0}
.sv-cm .cph .bub{position:absolute;z-index:2;font-size:30px;max-width:380px}
.sv-cm .cb1{right:30px;top:90px}.sv-cm .cb2{left:40px;bottom:60px}
.burst.sm{position:absolute;right:20px;bottom:40px;width:330px;height:260px}
.sv-cm .tm{position:absolute;left:24px;bottom:60px;padding:6px 20px}
.sv-cm .tm b{font-family:'Bangers',cursive;font-size:110px;line-height:1}
#scr[data-concept=comic] .appv{background:radial-gradient(#fde68a 22%,transparent 24%) 0 0/14px 14px,#fffbeb}
#scr[data-concept=comic] .ah{border-bottom:6px solid #111}
#scr[data-concept=comic] .ah h2{font-family:'Bangers',cursive;font-weight:400;letter-spacing:2px;font-size:56px}
#scr[data-concept=comic] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig,.nt){border-radius:0;border:5px solid #111;box-shadow:6px 6px 0 #111}
#scr[data-concept=comic] .nt{border-radius:30px}
#scr[data-concept=comic] .big{border-radius:0;background:#facc15!important;color:#111!important;border:5px solid #111;font-family:'Bangers',cursive;font-size:36px;letter-spacing:2px}
''')

M = dict(name='Dollhouse', home='house', icon='room', demo='dinner',
 blurb='The home screen is your house, cut open like a dollhouse. Each room is an app (Kitchen for dinner, Laundry for chores, Pantry for shopping), the family appears in the rooms where they have something to do, and the weather is the real sky above the roof.',
 why=['Kids can find apps by place: "dinner is in the kitchen".', 'Little faces show who needs to be where.', 'Pick a person and only their faces stay in the house.', 'Screensaver hangs the photo on the living-room wall, with a note card on the table.'],
 sheetbg='#fdf2e9', sheetfg='#3b2a1a',
 css='''
#scr[data-concept=house]{font-family:'Fredoka',Nunito,sans-serif;color:#3b2a1a}
.ic.rm{background:var(--ac);clip-path:polygon(50% 0,100% 34%,100% 100%,0 100%,0 34%);border-radius:6px;padding-top:12%}
.h-hs{height:100%;display:flex;flex-direction:column;background:linear-gradient(#cfe6ff,#eaf4ff 300px,#c9e7b8 300px)}
.hs-sky{position:relative;height:250px;flex:none}
.hs-t{position:absolute;left:36px;top:30px;display:flex;flex-direction:column;color:#1e3a5f}
.hs-t b{font-size:100px;font-weight:600;line-height:1}.hs-t span{font-size:26px}
.hs-wx{position:absolute!important;right:36px;top:40px;display:flex!important;align-items:center;gap:8px;background:#fff!important;padding:10px 18px!important;border-radius:99px;font-size:22px!important;color:#1e3a5f!important;box-shadow:0 6px 14px rgba(30,58,95,.15)}
.hs-wx b{font-size:36px;font-weight:600}
.hs-sky .fl{position:absolute;width:8px;height:8px;border-radius:50%;background:#fff;opacity:.9}
.house{margin:0 34px;display:flex;flex-direction:column;filter:drop-shadow(0 12px 14px rgba(59,42,26,.25))}
.roof{height:120px;margin:0 -20px;background:color-mix(in srgb,var(--u) 75%,#3b2a1a);clip-path:polygon(50% 0,100% 100%,0 100%);display:flex;align-items:flex-end;justify-content:center;padding-bottom:14px;color:#fff;font-size:24px;font-weight:600}
#scr[data-active=family] .roof{background:#9333ea}
.rooms{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px;background:#7c5a3a}
.room{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:14px 6px 10px!important;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ac) 12%,#fffaf2) 0 14px,color-mix(in srgb,var(--ac) 20%,#fffaf2) 14px 28px)!important;min-height:220px}
.room b{font-size:25px;font-weight:600;margin-top:4px}
.room span{font-size:18px;opacity:.7}
.room em{position:absolute;right:8px;top:8px;display:flex;gap:4px;font-style:normal}
.room em i{width:34px;height:34px;border-radius:50%;background:var(--pc);color:var(--pi);display:grid;place-items:center;font-style:normal;font-weight:600;font-size:18px;border:3px solid #fff}
.room small{position:absolute;left:0;right:0;bottom:-2px;font-size:16px;background:#fde68a;font-weight:600;text-align:center}
.ground{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 8px 8px;background:#7c5a3a}
.room.g{min-height:0;flex-direction:row!important;justify-content:center;gap:10px;padding:10px!important}
.hs-who{display:flex;align-items:center;gap:14px;padding:22px 34px}
.hs-who span{margin-left:auto;font-size:22px;font-weight:600;background:#fff;padding:10px 16px;border-radius:16px}
.sv-hs{position:absolute;inset:0;background:repeating-linear-gradient(90deg,#fdf2e9 0 40px,#f7e3d0 40px 80px);color:#3b2a1a}
.sv-hs .frame{position:absolute;left:70px;right:70px;top:90px;height:760px;border:26px solid #8b5e3c;box-shadow:inset 0 0 0 6px #c69c6d,0 20px 30px rgba(0,0,0,.3)}
.sv-hs .tbl{position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(#a0714c,#7c5a3a 30px,#6b4a2e)}
.sv-hs .card{position:absolute;left:160px;right:160px;top:-70px;background:#fff;padding:20px 26px;border-radius:8px;transform:rotate(-2deg);box-shadow:0 10px 16px rgba(0,0,0,.25);display:flex;flex-direction:column;font-size:26px;border-top:12px solid var(--u)}
.sv-hs .card b{font-size:36px;font-weight:600}
.saver:has(.sv-hs) .tap{color:#fff}
#scr[data-concept=house] .appv{background:repeating-linear-gradient(90deg,#fdf2e9 0 40px,#f9ead9 40px 80px)}
#scr[data-concept=house] .ah{background:#7c5a3a;color:#fff}
#scr[data-concept=house] .back,#scr[data-concept=appliance] .back{color:#1f1633!important}
#scr[data-concept=house] .ah h2{font-weight:600}
#scr[data-concept=house] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig){border-radius:10px;box-shadow:0 4px 0 #d6b896}
#scr[data-concept=house] .big{border-radius:10px;background:#7c5a3a!important}
''')

N = dict(name='Y2K Chrome', home='y2k', icon='jelly', demo='photos',
 blurb='Holographic, sparkly and glossy: an iridescent background in the family colours, a chrome bubble-letter clock, family members as shiny charms, info in floating capsules, and apps as jelly buttons.',
 why=['Bright, joyful and a bit nostalgic: the teens may well vote for this one.', 'Jelly buttons are big, glossy and obviously tappable.', 'Pick a charm and the holographic glow shifts to that person\'s colour.', 'Screensaver adds chrome stickers with the day\'s info over the photo.'],
 sheetbg='linear-gradient(135deg,#ccfbf1,#f5d0fe,#fbcfe8)', sheetfg='#3b0764',
 css='''
#scr[data-concept=y2k]{font-family:'Righteous',Nunito,sans-serif;color:#3b0764}
.ic.jl{position:relative;border-radius:42%;background:radial-gradient(circle at 50% 120%,color-mix(in srgb,var(--ac) 60%,#fff),var(--ac) 60%,color-mix(in srgb,var(--ac) 70%,#000));box-shadow:0 10px 18px color-mix(in srgb,var(--ac) 45%,transparent),inset 0 -6px 12px rgba(0,0,0,.18)}
.ic.jl::after{content:"";position:absolute;left:16%;right:16%;top:6%;height:36%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.85),rgba(255,255,255,.1))}
.ic.jl svg{position:relative;z-index:1}
.h-yk{height:100%;position:relative;overflow:hidden;padding:40px 36px;background:linear-gradient(135deg,#ccfbf1,#e9d5ff 35%,#fbcfe8 65%,#c7d2fe);display:flex;flex-direction:column;align-items:center}
#scr:not([data-active=family]) .h-yk{background:linear-gradient(135deg,color-mix(in srgb,var(--u) 25%,#fff),color-mix(in srgb,var(--u) 45%,#fff) 50%,#fff 80%,color-mix(in srgb,var(--u) 30%,#fff))}
.spk{position:absolute;font-style:normal;color:#fff;font-size:calc(40px*var(--s));text-shadow:0 0 12px #fff;opacity:.9}
.yk-time{font-family:'Righteous',sans-serif;font-size:220px;line-height:1;background:linear-gradient(#fff 10%,#a1a1aa 45%,#3f3f46 50%,#d4d4d8 60%,#fff 90%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:3px #6b21a8;filter:drop-shadow(0 6px 0 rgba(107,33,168,.35))}
.yk-date{font-size:30px;margin-top:-6px}
.yk-who{display:flex;gap:24px;margin:40px 0 40px}
.charm{display:flex!important;flex-direction:column;align-items:center;gap:6px;font-size:18px!important}
.charm i{width:100px;height:100px;display:grid;place-items:center;font-style:normal;font-size:34px;color:#fff;background:radial-gradient(circle at 35% 30%,#fff,var(--pc) 45%,color-mix(in srgb,var(--pc) 60%,#000));clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);transition:transform .2s}
.charm[aria-pressed=true] i{transform:scale(1.2) rotate(8deg)}
.cpsw{display:flex;flex-direction:column;gap:20px;width:100%;margin-bottom:24px}
.cps{align-self:flex-start;padding:14px 26px!important;border-radius:99px;background:rgba(255,255,255,.55)!important;backdrop-filter:blur(10px);border:3px solid #fff!important;box-shadow:0 8px 20px rgba(107,33,168,.15);font-size:27px!important}
.cps.c2{align-self:center}.cps.c3{align-self:flex-end}
.yk-apps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px 0;justify-items:center;width:100%;margin-top:auto}
.yk-apps .app:nth-child(8n+5),.yk-apps .app:nth-child(8n+6),.yk-apps .app:nth-child(8n+7),.yk-apps .app:nth-child(8n+8){transform:translateX(40px)}
.yk-apps .al{font-size:18px}
.sv-yk .yk-time{position:absolute;left:30px;top:30px;font-size:170px}
.stk{position:absolute;padding:16px 26px;border-radius:99px;background:linear-gradient(135deg,#fff,#e9d5ff,#ccfbf1);border:4px solid #fff;box-shadow:0 10px 24px rgba(0,0,0,.25);font-size:28px;color:#3b0764}
.k1{right:40px;top:300px;transform:rotate(6deg)}.k2{left:40px;bottom:260px;transform:rotate(-5deg)}.k3{right:60px;bottom:140px;transform:rotate(4deg)}
#scr[data-concept=y2k] .appv{background:linear-gradient(135deg,#ccfbf1,#e9d5ff 40%,#fbcfe8)}
#scr[data-concept=y2k] .ah{background:rgba(255,255,255,.6)}
#scr[data-concept=y2k] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr.soft,.scanhint){background:rgba(255,255,255,.6)!important;border:3px solid #fff;border-radius:99px}
#scr[data-concept=y2k] .chs,#scr[data-concept=y2k] .outfit,#scr[data-concept=y2k] .scn{border-radius:40px}
#scr[data-concept=y2k] .big{border-radius:99px}
''')

O = dict(name='Zen ink', home='zen', icon='pebble', demo='calendar',
 blurb='Quiet and minimal, like ink on rice paper. A brush-stroke circle holds the time, the date runs vertically down the side, family members are coloured name seals, and the apps are smooth pebbles. Lots of calm white space.',
 why=['The calmest option: it never looks cluttered, even on a busy day.', 'Only what matters today is on the page.', 'Press a seal and the ink turns that person\'s colour.', 'Screensaver shows the photo with a short three-line poem about the day.'],
 sheetbg='#f6f1e7', sheetfg='#2b2622',
 css='''
#scr[data-concept=zen]{font-family:'Cormorant Garamond',Georgia,serif;color:#2b2622;--zink:#2b2622}
#scr[data-concept=zen]:not([data-active=family]){--zink:color-mix(in srgb,var(--u) 70%,#2b2622)}
.ic.pb{position:relative;border-radius:52% 48% 55% 45%/48% 55% 45% 52%;background:radial-gradient(circle at 35% 30%,#fbf8f2,#ddd6c8 70%);box-shadow:0 6px 10px rgba(43,38,34,.15)}
.ic.pb::after{content:"";position:absolute;right:16%;bottom:16%;width:12px;height:12px;border-radius:50%;background:var(--ac)}
.h-zn{height:100%;position:relative;padding:50px 110px 40px 60px;background:radial-gradient(circle at 80% 10%,#fffdf8,#f6f1e7 60%)}
.zn-v{position:absolute;right:40px;top:60px;writing-mode:vertical-rl;font-size:34px;letter-spacing:.18em;color:var(--zink)}
.enso{position:relative;width:400px;height:400px;margin:0 auto}
.enso>div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.enso b{font-size:120px;font-weight:500;line-height:1}
.enso span{font-size:28px;font-style:italic;opacity:.7}
.zn-wx{text-align:center;font-size:28px;font-style:italic;margin:6px 0 26px;cursor:pointer}
.zn-who{display:flex;justify-content:center;gap:22px;margin-bottom:24px}
.seal{display:flex!important;flex-direction:column;align-items:center;gap:6px;font-size:20px!important}
.seal i{width:62px;height:62px;display:grid;place-items:center;font-style:normal;font-size:32px;font-weight:700;color:#fff;background:var(--pc);border-radius:8px;box-shadow:inset 0 0 0 4px rgba(255,255,255,.5);filter:url(#wob);opacity:.6;transform:rotate(-4deg)}
.seal[aria-pressed=true] i{opacity:1}
.zn-list{border-top:1px solid #b8ae9c;max-width:560px;margin:0 auto}
.zn-list p{display:flex;gap:24px;font-size:28px;padding:9px 0;border-bottom:1px solid #e2d9c8}
.zn-list span{width:120px;font-style:italic;opacity:.65;font-size:24px}
.zn-list .din{font-weight:600}
.zn-apps{position:absolute;left:60px;right:110px;bottom:40px;display:grid;grid-template-columns:repeat(6,1fr);gap:12px 0;justify-items:center}
.zn-apps .al{font-size:19px;font-style:italic}
.sv-zn{position:absolute;inset:0;background:#f6f1e7;color:#2b2622}
.zp{position:absolute;left:70px;right:70px;top:70px;height:760px;overflow:hidden}
.haiku{position:absolute;left:90px;top:880px;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:44px;line-height:1.3}
.zt{position:absolute;left:90px;bottom:70px;font-size:24px;letter-spacing:.1em;opacity:.7}
.saver:has(.sv-zn) .tap{color:#2b2622;text-shadow:none}
#scr[data-concept=zen] .appv{background:#f6f1e7}
#scr[data-concept=zen] .ah{background:#f6f1e7;border-bottom:1px solid #b8ae9c}
#scr[data-concept=zen] .ah h2{font-weight:500;font-size:52px}
#scr[data-concept=zen] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig){background:transparent;border-radius:0;border:0;border-bottom:1px solid #d6ccb9;box-shadow:none}
#scr[data-concept=zen] .li{border-left:6px solid var(--pc,var(--u))}
#scr[data-concept=zen] .wxbig,#scr[data-concept=zen] .tmr:not(.soft){color:#2b2622}
#scr[data-concept=zen] .big{background:#2b2622!important;border-radius:2px;font-weight:500!important}
''')
