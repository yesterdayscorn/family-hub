F = dict(name='Orbit', home='orbit', icon='dial', demo='calendar',
 blurb='Everything is round. The day is a 24-hour dial with each event as a coloured arc and a hand pointing at now. The apps orbit in two arcs at the bottom, like planets.',
 why=['See the shape of the day at a glance: busy mornings and free afternoons stand out.', 'The hand shows how long until the next thing, with no reading needed.', 'Pick a person and only their arcs stay on the dial.', 'Screensaver puts a round clock and three little "moons" over the photo.'],
 sheetbg='#fbf8ff', sheetfg='#1f1633',
 css='''
#scr[data-concept=orbit]{font-family:'Quicksand',Nunito,sans-serif}
.ic.dl{border-radius:50%;background:#fff;box-shadow:inset 0 0 0 6px #f1ecfb,0 8px 18px rgba(80,40,140,.14);position:relative}
.ic.dl::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--ac) 0 70%,transparent 70%);-webkit-mask:radial-gradient(circle,transparent 62%,#000 63%);mask:radial-gradient(circle,transparent 62%,#000 63%)}
.ic.dl svg{position:relative}
.h-or{height:100%;position:relative;background:radial-gradient(circle at 50% 22%,#fff,var(--us) 60%,#efe8fb)}
.dialw{position:absolute;left:130px;top:24px;width:540px;height:540px}
.dc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.dc b{font-size:104px;font-weight:700;line-height:1;letter-spacing:-3px}
.dc span{font-size:26px;font-weight:700;opacity:.7}
.dc button{margin-top:12px;font-size:21px!important;font-weight:700!important;padding:8px 16px!important;border-radius:99px;background:#fff!important;box-shadow:0 4px 12px rgba(80,40,140,.12);display:flex!important;align-items:center;gap:8px}
.or-who{position:absolute;top:578px;left:0;right:0;display:flex;justify-content:center;gap:22px}
.or-pills{position:absolute;top:676px;left:40px;right:40px;display:flex;justify-content:center;gap:16px}
.or-pills span{padding:12px 22px;border-radius:99px;background:#fff;font-size:21px;box-shadow:0 4px 12px rgba(80,40,140,.1)}
.orb{position:absolute;width:120px;display:flex;justify-content:center}
.orb .al{font-size:17px;font-weight:700;margin-top:-2px}
.sv-or .ring{position:absolute;right:40px;top:40px;width:330px;height:330px;border-radius:50%;background:rgba(255,255,255,.22);backdrop-filter:blur(16px);border:10px solid transparent;background-clip:padding-box;box-shadow:0 0 0 10px var(--u);display:flex;flex-direction:column;align-items:center;justify-content:center;text-shadow:0 2px 10px rgba(0,0,0,.35)}
#scr[data-active=family] .sv-or .ring{box-shadow:0 0 0 10px #a78bfa}
.sv-or .ring b{font-size:100px;font-weight:700;line-height:1}
.sv-or .ring span{font-size:26px;font-weight:700}
.moon{position:absolute;padding:14px 24px;border-radius:99px;background:rgba(255,255,255,.9);color:#1f1633;font-size:24px;font-weight:700;box-shadow:0 8px 20px rgba(0,0,0,.2)}
.m1{right:60px;top:400px}.m2{left:50px;bottom:200px}.m3{right:90px;bottom:120px}
#scr[data-concept=orbit] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig){border-radius:44px}
#scr[data-concept=orbit] .li{border-left:0;box-shadow:inset 12px 0 0 var(--pc,var(--u))}
#scr[data-concept=orbit] .big{border-radius:99px}
''')

G = dict(name='Chalkboard', home='chalk', icon='chalk', demo='chores',
 blurb='A real kitchen chalkboard in a wooden frame: chalk handwriting, a chore chart with chalk ticks, today\'s list, dinner circled, and chalk-drawn apps above the chalk tray.',
 why=['Feels homemade and warm, like the board families already hang in the kitchen.', 'The chore chart shows every kid\'s jobs in one table.', 'Pick a name and the chalk colour switches to theirs.', 'Screensaver pins the photo to the board with chalk notes around it.'],
 sheetbg='#1f3b2d', sheetfg='#f5f5f0',
 css='''
#scr[data-concept=chalk]{font-family:'Patrick Hand',Nunito,sans-serif;color:#f5f5f0}
.ic.chk{border:3px dashed color-mix(in srgb,var(--ac) 45%,#fff);border-radius:18px 10px 20px 12px;opacity:.95}
.ic.chk svg{filter:url(#wob)}
.h-chk{height:100%;background:linear-gradient(135deg,#8a5a34,#6b4226);padding:22px;display:flex;flex-direction:column}
.h-chk .board,.sv-ck .board{flex:1;position:relative;padding:26px 30px;background:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.08),transparent 60%),radial-gradient(ellipse at 70% 80%,rgba(255,255,255,.05),transparent 50%),#1f3b2d;box-shadow:inset 0 0 40px rgba(0,0,0,.5);display:flex;flex-direction:column;gap:10px}
.tray{height:34px;margin:8px -10px -10px;background:linear-gradient(#9b6a40,#6b4226);border-radius:4px;position:relative}
.tray i{position:absolute;top:6px;width:70px;height:14px;border-radius:7px;background:#f5f5f0}
.tray i:nth-child(1){left:120px}.tray i:nth-child(2){left:220px;background:#f9a8d4;width:50px}.tray i:nth-child(3){left:300px;background:#99f6e4;width:56px}
.tray b{position:absolute;right:120px;top:2px;width:110px;height:26px;border-radius:5px;background:linear-gradient(#c4b5fd 40%,#3f3f46 40%)}
.ck-top{display:flex;justify-content:space-between;align-items:flex-start}
.ck-day{font-family:'Cabin Sketch',cursive;font-size:96px;line-height:.9;color:color-mix(in srgb,var(--u) 50%,#fff)}
#scr[data-active=family] .ck-day{color:#fef9c3}
.ck-date{font-size:30px;opacity:.85}
.ck-wx{display:flex!important;gap:10px;align-items:center;font-size:24px!important;line-height:1.15;color:#fef9c3!important}
.ck-wx svg{filter:url(#wob)}
.ck-wx b{font-family:'Cabin Sketch',cursive;font-size:50px}
.ck-who{display:flex;flex-wrap:wrap;gap:8px 22px}
.ck-who button{font-family:'Cabin Sketch',cursive!important;font-size:34px!important;color:color-mix(in srgb,var(--pc) 55%,#fff)!important;padding:0 8px!important}
.ck-who button[aria-pressed=true]{outline:3px solid currentColor;outline-offset:3px;border-radius:50% 40% 55% 45%/50% 60% 40% 50%}
.h-chk h3{font-family:'Cabin Sketch',cursive;font-size:40px!important;font-weight:400;text-decoration:underline wavy rgba(255,255,255,.5);text-underline-offset:8px}
.ck-cols{display:grid;grid-template-columns:1.6fr 1fr;gap:20px}
.ck-cols p{font-size:26px;line-height:1.3}
.ck-cols p span{opacity:.7;font-size:22px}
.ck-din{align-self:center;justify-self:center;width:220px;height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:4px solid #fef9c3;border-radius:50% 46% 52% 48%/55% 50% 50% 45%;transform:rotate(-4deg);color:#fef9c3}
.ck-din small{font-size:24px}.ck-din b{font-family:'Cabin Sketch',cursive;font-size:56px}
.ck-tab{border-collapse:collapse;width:100%;font-size:22px}
.ck-tab th{font-family:'Cabin Sketch',cursive;font-size:28px;text-align:left;color:color-mix(in srgb,var(--pc) 55%,#fff);width:150px}
.ck-tab td,.ck-tab th{border:2px solid rgba(255,255,255,.35);padding:6px 10px}
.ck-tab td.y{color:#86efac;text-decoration:line-through}
.ck-tab td.y::before{content:"✓ ";font-weight:900}
.ck-apps{margin-top:auto;display:grid;grid-template-columns:repeat(6,1fr);gap:12px 0;justify-items:center}
.ck-apps .al{font-size:19px}
.sv-ck{position:absolute;inset:0;background:linear-gradient(135deg,#8a5a34,#6b4226);padding:22px;display:flex;flex-direction:column;color:#f5f5f0}
.sv-ck .pin{position:absolute;left:70px;right:70px;top:90px;height:640px;border:6px solid #f5f5f0;transform:rotate(-2deg);box-shadow:0 10px 20px rgba(0,0,0,.4)}
.sv-ck .board p{position:absolute;font-size:34px;margin:0}
.sv-ck .n1{left:60px;top:24px;font-family:'Cabin Sketch',cursive;font-size:48px!important;color:#fef9c3}
.sv-ck .n2{left:70px;top:790px;font-size:46px!important;color:#f9a8d4}
.sv-ck .n3{left:70px;top:870px;color:#99f6e4}
.sv-ck .n4{left:70px;top:940px;color:#ddd6fe}
#scr[data-concept=chalk] .appv{background:#1f3b2d;color:#f5f5f0}
#scr[data-concept=chalk] .ah{background:#6b4226;color:#fff}
#scr[data-concept=chalk] .ah h2{font-family:'Cabin Sketch',cursive;font-weight:400}
#scr[data-concept=chalk] .back{background:rgba(255,255,255,.15)!important}
#scr[data-concept=chalk] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr.soft,.scanhint){background:transparent!important;border:2px dashed rgba(255,255,255,.5);color:#f5f5f0}
#scr[data-concept=chalk] .li .tm,#scr[data-concept=chalk] .by{color:color-mix(in srgb,var(--pc,var(--u)) 55%,#fff)}
#scr[data-concept=chalk] .big{background:transparent!important;border:3px solid #fef9c3;color:#fef9c3!important}
''')

H = dict(name='Garden', home='garden', icon='leaf', demo='chores',
 blurb='A little illustrated garden. Each person is a flower: every finished chore colours in a petal and makes the stem grow. Today hangs on a wooden sign, dinner is a picnic basket, and the apps are leaves in the grass.',
 why=['Chores feel like growing something, which kids love.', 'The weather is the actual sky: sun, clouds and snow.', 'Tap a flower to see that person\'s day.', 'Screensaver keeps a meadow and a little sign along the bottom of the photo.'],
 sheetbg='#e8f7ec', sheetfg='#14532d',
 css='''
#scr[data-concept=garden]{font-family:'Fredoka',Nunito,sans-serif}
.ic.lf{border-radius:0 60% 0 60%;background:linear-gradient(135deg,color-mix(in srgb,var(--ac) 65%,#fff),var(--ac));box-shadow:0 8px 14px rgba(20,83,45,.25),inset 0 -4px 0 rgba(0,0,0,.12)}
.h-gd{height:100%;display:flex;flex-direction:column;background:linear-gradient(#bfe3ff,#fde7f3 520px)}
.sky{height:500px;position:relative;flex:none}
.gd-t{position:absolute;left:40px;top:40px;display:flex;flex-direction:column;color:#1e3a5f}
.gd-t b{font-size:110px;font-weight:600;line-height:1}
.gd-t span{font-size:28px;font-weight:500}
.sunb{position:absolute!important;right:40px;top:30px;width:200px;height:200px;display:flex!important;flex-direction:column;align-items:center;justify-content:center;color:#7c2d12!important}
.sunb i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,#fde047 55%,rgba(253,224,71,.3) 56% 66%,transparent 67%)}
.sunb b{position:relative;font-size:62px;font-weight:600;line-height:1}
.sunb span{position:relative;font-size:20px;font-weight:600}
.cloud{position:absolute;width:180px;height:60px;border-radius:40px;background:#fff;opacity:.9}
.cloud::before{content:"";position:absolute;left:36px;top:-30px;width:80px;height:80px;border-radius:50%;background:#fff}
.c1{right:190px;top:190px}.c2{left:300px;top:80px;transform:scale(.7)}
.sign{position:absolute;left:40px;top:230px;width:420px;padding:18px 22px;background:#c08457;border:5px solid #7c4a24;border-radius:12px;color:#fff7ed;display:flex;flex-direction:column;font-size:22px;box-shadow:0 8px 0 #7c4a24}
.sign::after{content:"";position:absolute;left:190px;top:100%;width:20px;height:300px;background:#7c4a24;z-index:-1}
.sign b{font-size:32px;font-weight:600}
.gd-all{position:absolute!important;right:40px;top:300px;padding:12px 20px!important;border-radius:99px;background:#fff!important;font-weight:600;font-size:22px!important;box-shadow:0 4px 0 #a7d7b5}
.gd-all[aria-pressed=true]{background:#14532d!important;color:#fff!important}
.bed{display:flex;justify-content:space-around;align-items:flex-end;height:340px;margin-top:-40px;position:relative;z-index:1;padding:0 20px}
.fl{display:flex!important;flex-direction:column;align-items:center;font-weight:600;font-size:22px;color:#14532d}
.fl em{font-style:normal;font-size:17px;opacity:.8}
.fl.on span{background:var(--pc);color:#fff;padding:0 12px;border-radius:99px}
.grass{flex:1;background:linear-gradient(#7cc87e,#4fa65a);border-radius:60% 60% 0 0/40px 40px 0 0;padding:26px 30px;display:flex;flex-direction:column;gap:16px}
.basket{align-self:center;padding:10px 30px;background:repeating-linear-gradient(45deg,#d6a06b 0 10px,#c08457 10px 20px);border-radius:12px 12px 40px 40px;color:#fff7ed;text-align:center;border:4px solid #7c4a24}
.basket small{display:block;font-size:18px}.basket b{font-size:36px;font-weight:600}
.gd-apps{display:grid;grid-template-columns:repeat(6,1fr);gap:16px 0;justify-items:center}
.gd-apps .al{font-size:18px;font-weight:600;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.3)}
#scr:not([data-active=family]) .h-gd .sky{background:linear-gradient(color-mix(in srgb,var(--u) 25%,#bfe3ff),transparent)}
.sv-gd .t{position:absolute;left:40px;top:40px;display:flex;flex-direction:column;text-shadow:0 2px 12px rgba(0,0,0,.4)}
.sv-gd .t b{font-size:120px;font-weight:600;line-height:1}
.sv-gd .t span{font-size:28px}
.sv-gd .meadow{position:absolute;left:0;right:0;bottom:0;height:200px;background:radial-gradient(circle at 10% 30%,#f472b6 10px,transparent 11px),radial-gradient(circle at 30% 50%,#a78bfa 10px,transparent 11px),radial-gradient(circle at 70% 35%,#14b8a6 10px,transparent 11px),radial-gradient(circle at 88% 55%,#9333ea 10px,transparent 11px),linear-gradient(#7cc87e,#4fa65a);border-radius:50% 50% 0 0/50px 50px 0 0}
.sv-gd .sign{left:auto;right:40px;top:auto;bottom:120px;width:460px}
#scr[data-concept=garden] .appv{background:#eef9f0}
#scr[data-concept=garden] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig){border-radius:28px 8px 28px 8px}
#scr[data-concept=garden] .big{background:linear-gradient(#5bb36a,#3f8f4a)!important;border-radius:28px 8px 28px 8px}
#scr[data-concept=garden] .tick i{border-radius:0 50% 0 50%}
''')

I = dict(name='Newspaper', home='news', icon='news', demo='calendar',
 blurb='"The Salois Daily": the fridge as a front page. A serif masthead, the weather as the lead headline, columns for the schedule, dinner and chores, and the apps as an index box at the bottom.',
 why=['Calm and grown-up: lots of information, but in a layout everyone already knows how to read.', 'The headline answers the biggest question of the morning: what to wear.', 'Family names are the sections; pick one for that person\'s edition.', 'Screensaver is a front page with the photo of the day and a headline.'],
 sheetbg='#f7f3ea', sheetfg='#111',
 css='''
#scr[data-concept=news]{font-family:'Lora',Georgia,serif;color:#111}
.ic.nw{background:#fff;border:2px solid #111;box-shadow:inset 0 -8px 0 var(--ac)}
.h-nw{height:100%;background:#f7f3ea;padding:26px 34px;display:flex;flex-direction:column}
.mast{display:flex;justify-content:space-between;font-size:20px;border-bottom:2px solid #111;padding-bottom:6px;font-style:italic}
.nw-title{font-family:'Playfair Display',Georgia,serif;font-size:84px;font-weight:900;text-align:center;margin:8px 0 4px;letter-spacing:-1px;border-bottom:6px double #111;padding-bottom:6px}
.nw-sec{display:flex;justify-content:center;gap:4px;border-bottom:2px solid #111;padding:4px 0 8px}
.nw-sec button{font-variant:small-caps;font-size:24px!important;padding:4px 14px!important;letter-spacing:.04em}
.nw-sec button[aria-pressed=true]{background:var(--pc)!important;color:#fff!important}
.nw-lead{text-align:left;padding:18px 0!important;border-bottom:2px solid #111}
.nw-lead h2{font-family:'Playfair Display',Georgia,serif;font-size:52px;font-weight:900;line-height:1.05}
.nw-lead p{font-size:23px;margin-top:10px!important;line-height:1.35}
.nw-lead h2::first-letter{color:var(--u)}
.nw-cols{display:grid;grid-template-columns:1fr 1fr;gap:0;flex:1}
.nw-cols>div{padding:14px 20px 0 0}.nw-cols>div+div{padding:14px 0 0 20px;border-left:1px solid #111}
.nw-cols h3{font-family:'Playfair Display',Georgia,serif;font-size:28px;border-bottom:1px solid #111;margin-bottom:8px!important}
.nw-cols p{font-size:22px;line-height:1.4}
.nw-din{font-family:'Playfair Display',Georgia,serif;font-size:58px!important;font-weight:900;line-height:1!important;color:var(--dk)}
#scr[data-active=family] .nw-din{color:#9333ea}
.nw-cap{font-style:italic;font-size:19px!important;margin-bottom:12px!important}
.nw-idx{border-top:6px double #111;padding-top:8px}
.nw-idx h3{font-family:'Playfair Display',Georgia,serif;font-size:24px;text-align:center}
.nw-idx>div{display:grid;grid-template-columns:repeat(6,1fr);gap:10px 0;justify-items:center;margin-top:8px}
.nw-idx .al{font-variant:small-caps;font-size:18px;font-weight:700}
.sv-nw{position:absolute;inset:0;background:#f7f3ea;color:#111;padding:26px 34px}
.nw-photo{position:relative;height:640px;margin:16px 0 8px;filter:sepia(.25)}
.sv-nw h2{font-family:'Playfair Display',Georgia,serif;font-size:58px;font-weight:900;line-height:1.05;border-top:2px solid #111;padding-top:10px}
.sv-nw .dek{font-size:26px;margin-top:10px!important}
.saver:has(.sv-nw) .tap{color:#111;text-shadow:none}
#scr[data-concept=news] .appv{background:#f7f3ea}
#scr[data-concept=news] .ah{background:#f7f3ea;border-bottom:6px double #111}
#scr[data-concept=news] .ah h2{font-family:'Playfair Display',Georgia,serif;font-weight:900}
#scr[data-concept=news] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig){border-radius:0;background:transparent;border:0;border-bottom:1px solid #111;box-shadow:none}
#scr[data-concept=news] .li{border-left:8px solid var(--pc,var(--u))}
#scr[data-concept=news] .wxbig,#scr[data-concept=news] .tmr:not(.soft){background:#111;color:#f7f3ea}
#scr[data-concept=news] .big{border-radius:0;background:#111!important}
''')

J = dict(name='Metro', home='metro', icon='station', demo='calendar',
 blurb='The day as a transit map. A departures board shows the time, next stop, what to wear and dinner. Today\'s events are stops on the line with "Next stop" marked, each person is a line, and the apps are stations on a little network map.',
 why=['"Next stop" makes the most important thing obvious.', 'The departures board can be read from across the kitchen.', 'Pick a person\'s line to see only their stops.', 'Screensaver keeps the departures board over the photo.'],
 sheetbg='#f4f4f5', sheetfg='#1f1633',
 css='''
#scr[data-concept=metro]{font-family:'Archivo',Nunito,sans-serif}
.ic.st{border-radius:50%;background:#fff;box-shadow:inset 0 0 0 10px var(--ac),0 4px 10px rgba(0,0,0,.15)}
.h-mt{height:100%;background:#f4f4f5;display:flex;flex-direction:column}
.h-mt .board,.sv-mt .board{background:#111;padding:18px 28px;font-family:'VT323',monospace;color:#fbbf24;display:flex;flex-direction:column;gap:4px;border-bottom:8px solid var(--u)}
#scr[data-active=family] .h-mt .board,#scr[data-active=family] .sv-mt .board{border-image:linear-gradient(90deg,#14b8a6,#9333ea,#a78bfa,#f472b6) 1}
.br{display:flex;justify-content:space-between;font-size:64px;line-height:1}
.br.sm{font-size:38px;justify-content:flex-start;gap:24px}
.br.sm span:first-child{width:150px;color:#a1a1aa}
.lines{display:flex;flex-wrap:wrap;gap:10px;padding:18px 24px 6px}
.lines button{display:flex!important;align-items:center;gap:10px;padding:10px 16px!important;border-radius:8px;background:#fff!important;font-weight:700;font-size:20px!important;box-shadow:0 2px 0 #d4d4d8}
.lines i{width:30px;height:12px;border-radius:6px;background:var(--pc)}
.lines button[data-user=family] i{background:linear-gradient(90deg,#14b8a6,#9333ea,#a78bfa,#f472b6)}
.lines button[aria-pressed=true]{background:var(--pc)!important;color:#fff!important}
.lines button[aria-pressed=true] i{background:#fff}
.route{position:relative;flex:1;padding:16px 40px 0 60px;display:flex;flex-direction:column;justify-content:space-around}
.trunk{position:absolute;left:96px;top:20px;bottom:20px;width:14px;border-radius:7px;background:var(--u)}
#scr[data-active=family] .trunk{background:linear-gradient(#14b8a6,#9333ea,#a78bfa,#f472b6)}
.stop{position:relative;display:flex;align-items:center;gap:18px;font-size:26px;padding-left:76px}
.stop i{position:absolute;left:22px;width:38px;height:38px;border-radius:50%;background:#fff;border:8px solid var(--sc)}
.stop .tm{width:110px;font-weight:700;font-size:22px;color:#52525b}
.stop.past{opacity:.45}
.stop.here i{width:50px;height:50px;left:16px;box-shadow:0 0 0 6px rgba(251,191,36,.6)}
.stop.here b{font-size:30px}
.stop em{font-style:normal;background:#fbbf24;color:#111;font-weight:900;font-size:18px;padding:4px 10px;border-radius:6px;text-transform:uppercase}
.net{position:relative;height:300px;background:#fff;border-top:2px solid #e4e4e7}
.nl{position:absolute;inset:20px 0 20px 0;width:100%;height:260px}
.net .r{position:absolute;left:0;right:0;display:flex;justify-content:space-around}
.net .r1{top:36px}.net .r2{top:176px}
.net .al{font-size:16px;font-weight:700;background:#fff;padding:0 4px}
#scr:not([data-active=family]) .nl path{stroke:var(--u)}
.sv-mt .board{position:absolute;left:0;right:0;top:0}
#scr[data-concept=metro] .appv{background:#f4f4f5}
#scr[data-concept=metro] .ah{background:#111;color:#fbbf24}
#scr[data-concept=metro] .ah h2{font-family:'VT323',monospace;font-size:56px;font-weight:400}
#scr[data-concept=metro] .back{background:#fbbf24!important;color:#111!important;border-radius:8px}
#scr[data-concept=metro] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig){border-radius:8px}
#scr[data-concept=metro] .li{border-left:0;padding-left:70px;position:relative}
#scr[data-concept=metro] .li::before{content:"";position:absolute;left:20px;width:22px;height:22px;border-radius:50%;border:7px solid var(--pc,var(--u));background:#fff}
#scr[data-concept=metro] .big{border-radius:8px;background:#111!important;color:#fbbf24!important}
''')
