B = dict(name='Poster', home='poster', icon='block', demo='chores',
 blurb='A bold Bauhaus-style poster: flat blocks of colour, thick black lines, square corners and big heavy type. Each person gets a band with a huge initial; the apps are square tiles in a grid along the bottom.',
 why=['Reads from across the room: huge time, huge numbers, no small print.', 'Square tiles and hard lines make every tap target obvious.', 'Tap a band and the whole poster turns that person\'s colour.', 'Screensaver lays four colour blocks over the photo: time, weather, dinner, next event.'],
 sheetbg='#f3ede1', sheetfg='#111',
 css='''
#scr[data-concept=poster]{font-family:'Archivo',Nunito,sans-serif}
.ic.blk{background:var(--ac);border:5px solid #111;box-shadow:6px 6px 0 #111}
.h-po{height:100%;display:grid;grid-template-columns:1.35fr 1fr;grid-template-rows:200px 104px 1fr auto;gap:8px;background:#111;padding:8px}
.h-po>*{background:#f3ede1}
.po-clock{display:flex;align-items:flex-end;gap:8px;padding:18px 24px;background:#f3ede1}
.po-clock b{font-family:'Archivo Black',Nunito,sans-serif;font-size:150px;line-height:.85;letter-spacing:-6px}
.po-clock small{font-family:'Archivo Black',Nunito,sans-serif;font-size:34px}
.po-wx{grid-row:1/3;grid-column:2;position:relative;overflow:hidden;background:var(--u)!important;color:var(--ui)!important;display:flex!important;flex-direction:column;justify-content:flex-end;padding:22px!important;text-align:left}
#scr[data-active=family] .po-wx{background:#14b8a6!important;color:#042f2e!important}
.po-wx .sun{position:absolute;right:-60px;top:-60px;width:250px;height:250px;border-radius:50%;background:#facc15;border:8px solid #111}
.po-wx b{position:relative;font-family:'Archivo Black',Nunito,sans-serif;font-size:110px;line-height:.9}
.po-wx span{position:relative;font-weight:900;font-size:22px;text-transform:uppercase;letter-spacing:.04em}
.po-date{display:flex;align-items:center;gap:18px;padding:0 24px;grid-column:1;grid-row:2;background:#111!important;color:#f3ede1}
.po-date b{font-family:'Archivo Black',Nunito,sans-serif;font-size:56px;text-transform:uppercase;color:var(--u)}
#scr[data-active=family] .po-date b{color:#f472b6}
.po-date span{font-size:36px;font-weight:900;text-transform:uppercase}
.po-din{display:none}
.po-bands{grid-column:1/-1;display:flex;flex-direction:column;gap:8px;background:#111!important}
.band{display:grid!important;grid-template-columns:104px 1fr auto;align-items:center;flex:1;background:#f3ede1!important;text-align:left}
.band .ini{align-self:stretch;display:grid;place-items:center;background:var(--pc);color:var(--pi);font-family:'Archivo Black',Nunito,sans-serif;font-size:64px;border-right:8px solid #111}
.band .q{width:56px;height:56px;background:conic-gradient(#14b8a6 0 25%,#9333ea 0 50%,#a78bfa 0 75%,#f472b6 0);border-radius:50%;border:5px solid #f3ede1}
.band .bn{display:flex;flex-direction:column;padding:0 22px}
.band .bn b{font-family:'Archivo Black',Nunito,sans-serif;font-size:34px;text-transform:uppercase;line-height:1}
.band .bn em{font-style:normal;font-weight:700;font-size:21px;margin-top:4px}
.band .sqs{display:flex;gap:8px;padding-right:24px}
.band .sqs i{width:28px;height:28px;border:5px solid #111}
.band .sqs i.y{background:#111}
.band.on{background:var(--pc)!important;color:var(--pi)}
.band.on .sqs i{border-color:currentColor}.band.on .sqs i.y{background:currentColor}
.po-apps{grid-column:1/-1;display:grid;grid-template-columns:repeat(6,1fr);gap:18px 0;padding:22px 8px 18px;justify-items:center}
.po-apps .al{font-size:15px;font-weight:900;text-transform:uppercase;letter-spacing:.03em;margin-top:4px}
.sv-po{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:1.3fr 1fr;grid-template-rows:210px 150px;gap:8px;background:#111;padding:8px;color:#111}
.sv-po .c{display:flex;flex-direction:column;justify-content:flex-end;padding:18px 22px;position:relative;overflow:hidden}
.sv-po .k{grid-row:1/3;background:#111;color:#f3ede1;justify-content:center}
.sv-po .k b{font-family:'Archivo Black',Nunito,sans-serif;font-size:150px;line-height:.9;letter-spacing:-6px}
.sv-po .k span{font-size:28px;font-weight:900;text-transform:uppercase}
.sv-po .c1{background:#14b8a6}.sv-po .c2{background:#f472b6}.sv-po .c3{background:#a78bfa}
#scr:not([data-active=family]) .sv-po .c:not(.k){background:var(--u);color:var(--ui)}
.sv-po .c1{display:none}
.sv-po b{font-family:'Archivo Black',Nunito,sans-serif;font-size:48px;line-height:1;text-transform:uppercase}
.sv-po small{font-weight:900;font-size:18px;text-transform:uppercase;letter-spacing:.08em}
.saver:has(.sv-po)::before{content:"";position:absolute;right:40px;top:50px;width:200px;height:200px;border-radius:50%;background:#facc15;border:8px solid #111;z-index:2}
.saver:has(.sv-po)::after{content:"28°";position:absolute;right:40px;top:50px;width:200px;height:200px;display:grid;place-items:center;font:900 70px 'Archivo Black',Nunito,sans-serif;color:#111;z-index:3}
#scr[data-concept=poster] .appv{background:#f3ede1}
#scr[data-concept=poster] .ah{border-bottom:8px solid #111;background:#f3ede1}
#scr[data-concept=poster] .ah h2{font-family:'Archivo Black',Nunito,sans-serif;text-transform:uppercase;font-size:46px}
#scr[data-concept=poster] .back{border-radius:0;border:5px solid #111!important;background:#fff!important}
#scr[data-concept=poster] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig,.nt,.ph){border-radius:0;border:5px solid #111;box-shadow:8px 8px 0 #111}
#scr[data-concept=poster] .li{border-left:22px solid var(--pc,var(--u))}
#scr[data-concept=poster] .big{border-radius:0;background:#111!important;text-transform:uppercase}
#scr[data-concept=poster] .wxbig,#scr[data-concept=poster] .tmr:not(.soft){background:var(--u);color:var(--ui)}
#scr[data-concept=poster] .tick i,#scr[data-concept=poster] .box{border-radius:0;border-color:#111}
#scr[data-concept=poster] .tick.y i,#scr[data-concept=poster] .shop.y .box{background:#111}
#scr[data-concept=poster] .av{border-radius:0}
''')

C = dict(name='Planner', home='planner', icon='doodle', demo='shopping',
 blurb='A paper planner page on the fridge: handwriting, ruled lines, highlighter in each person\'s colour, washi tape, and the apps as coloured index tabs down the right edge.',
 why=['Feels like the whiteboard calendars it replaces, just tidier.', 'Index tabs on the edge are always in the same place, so the apps are easy to find.', 'Pick a name and the highlighter and tabs switch to that person\'s colour.', 'Screensaver tapes the photo onto the page with a handwritten note about the day.'],
 sheetbg='#fffdf6', sheetfg='#1e1b4b',
 css='''
#scr[data-concept=planner]{font-family:'Patrick Hand',Nunito,sans-serif;color:#1e1b4b}
.ic.ddl{position:relative;border-radius:50%}
.ic.ddl::before{content:"";position:absolute;inset:8%;border-radius:46% 54% 50% 50%/55% 45% 55% 45%;background:color-mix(in srgb,var(--ac) 45%,transparent);transform:rotate(-8deg)}
.ic.ddl svg{position:relative;filter:url(#wob)}
.h-pl{height:100%;position:relative;background:#e9e3d3;display:flex}
.rings{position:absolute;top:0;left:0;right:120px;height:44px;display:flex;justify-content:space-around;padding:0 40px;z-index:3}
.rings i{width:22px;height:54px;border-radius:12px;border:6px solid #9ca3af;background:#e5e7eb;margin-top:-14px}
.pl-page{flex:1;position:relative;margin:18px 0 0 0;padding:44px 30px 20px 96px;background:linear-gradient(90deg,transparent 74px,#fca5a5 74px 77px,transparent 77px),repeating-linear-gradient(#fffdf6 0 47px,#cbd5e1 47px 49px);background-color:#fffdf6;box-shadow:4px 0 12px rgba(0,0,0,.12);display:flex;flex-direction:column}
.pl-head{display:flex;justify-content:space-between;align-items:flex-start;gap:14px}
.pl-day{font-family:'Caveat',cursive;font-size:96px;line-height:.9;font-weight:700;color:var(--dk)}
#scr[data-active=family] .pl-day{color:#6d28d9}
.pl-date{font-size:28px}
.pl-wx{display:flex!important;gap:10px;align-items:center;font-size:23px;line-height:1.15;padding:10px 16px!important;border:3px solid #1e1b4b!important;border-radius:255px 15px 225px 15px/15px 225px 15px 255px;transform:rotate(2deg);background:#fff!important}
.pl-wx svg{filter:url(#wob)}
.pl-wx b{font-family:'Caveat',cursive;font-size:44px}
.pl-who{display:flex;flex-wrap:wrap;gap:6px 18px;margin:18px 0 6px}
.pl-who button{font-family:'Caveat',cursive!important;font-size:38px!important;font-weight:700!important;padding:0 10px!important;line-height:1.1;background:linear-gradient(transparent 58%,color-mix(in srgb,var(--pc) 55%,transparent) 58% 92%,transparent 92%)!important}
.pl-who button[aria-pressed=true]{outline:3px solid #1e1b4b;outline-offset:4px;border-radius:50% 45% 55% 50%/60% 50% 50% 40%}
.pl-h{font-family:'Caveat',cursive;font-size:46px!important;font-weight:700;margin:8px 0 0!important;line-height:49px}
.pl-sched{display:flex;flex-direction:column}
.pl-ev{display:flex;gap:16px;align-items:center;height:49px;font-size:27px}
.pl-ev .tm{width:110px;font-size:23px;opacity:.75}
mark{background:linear-gradient(100deg,transparent 2%,color-mix(in srgb,var(--hc) 50%,transparent) 4% 96%,transparent 98%);color:inherit;padding:0 8px;border-radius:4px}
#scr:not([data-active=family]) .h-pl mark{--hc:var(--u)!important}
.pl-din{position:relative;align-self:flex-start;margin:16px 0 4px 120px;padding:14px 30px;background:#fef3c7;font-size:32px;transform:rotate(-2deg);box-shadow:0 6px 10px rgba(0,0,0,.1)}
.pl-din b{font-family:'Caveat',cursive;font-size:46px}
.tape{position:absolute;width:120px;height:34px;background:color-mix(in srgb,var(--u) 45%,rgba(255,255,255,.4));left:-40px;top:-14px;transform:rotate(-20deg)}
.pl-ch{display:grid;grid-template-columns:1fr 1fr;column-gap:20px}
.pl-c{display:flex!important;align-items:center;gap:12px;height:49px;font-size:25px;white-space:nowrap}
.pl-c i{width:30px;height:30px;border:3px solid #1e1b4b;border-radius:4px 7px 5px 6px;flex:none;transform:rotate(-3deg)}
.pl-c.y i{background:linear-gradient(45deg,transparent 42%,#1e1b4b 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,#1e1b4b 42% 58%,transparent 58%)}
.pl-c.y{text-decoration:line-through;opacity:.55}
.pl-c small{font-size:17px;opacity:.6;background:color-mix(in srgb,var(--hc) 35%,transparent);padding:0 6px;border-radius:4px}
.pl-tabs{width:120px;flex:none;display:flex;flex-direction:column;gap:5px;padding:30px 0 12px}
.tab{flex:1;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:0;background:color-mix(in srgb,var(--ac) 38%,#fffdf6)!important;border-radius:0 22px 22px 0;box-shadow:3px 3px 0 rgba(30,27,75,.15);margin-left:-6px}
#scr:not([data-active=family]) .tab{--ac:var(--u)!important}
.tab .ic.ddl::before{display:none}
.tab span{font-family:'Caveat',cursive;font-size:22px;font-weight:700;line-height:1}
.sv-pl{position:absolute;inset:0;color:#1e1b4b;background:linear-gradient(90deg,transparent 74px,#fca5a5 74px 77px,transparent 77px),repeating-linear-gradient(#fffdf6 0 47px,#cbd5e1 47px 49px)}
.pl-photo{position:absolute;left:90px;right:60px;top:70px;height:720px;background:#fff;padding:18px;transform:rotate(-2deg);box-shadow:0 18px 26px -10px rgba(0,0,0,.35)}
.pl-photo .photos{inset:18px}
.pl-photo .tape{width:170px;height:46px;z-index:2}
.pl-photo .t1{left:-40px;top:-10px}.pl-photo .t2{left:auto;right:-40px;top:auto;bottom:-6px;transform:rotate(-20deg)}
.pl-note{position:absolute;left:96px;right:40px;top:840px;font-size:30px;line-height:49px}
.pl-note b{font-family:'Caveat',cursive;font-size:52px;display:block}
.pl-note p{display:flex;align-items:center;gap:12px;margin:0!important}
.pl-note svg{filter:url(#wob);flex:none}
.saver:has(.sv-pl) .tap{color:#1e1b4b;text-shadow:none}
#scr[data-concept=planner] .appv{background:repeating-linear-gradient(#fffdf6 0 47px,#cbd5e1 47px 49px)}
#scr[data-concept=planner] .ah{background:#fffdf6;border-bottom:3px solid #1e1b4b}
#scr[data-concept=planner] .ah h2{font-family:'Caveat',cursive;font-size:68px;line-height:.9}
#scr[data-concept=planner] .ab h3{font-family:'Caveat',cursive;font-size:44px}
#scr[data-concept=planner] .back{border:3px solid #1e1b4b!important;background:#fff!important;border-radius:255px 15px 225px 15px/15px 225px 15px 255px}
#scr[data-concept=planner] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig){background:#fffdf6;border:3px solid #1e1b4b;border-radius:255px 15px 225px 15px/15px 225px 15px 255px;box-shadow:3px 4px 0 rgba(30,27,75,.15)}
#scr[data-concept=planner] .li{border-left:3px solid #1e1b4b;font-size:28px}
#scr[data-concept=planner] .li b{flex:0 1 auto;margin-right:auto;background:linear-gradient(transparent 55%,color-mix(in srgb,var(--pc,var(--u)) 45%,transparent) 55% 90%,transparent 90%)}
#scr[data-concept=planner] .wxbig,#scr[data-concept=planner] .tmr:not(.soft),#scr[data-concept=planner] .li.hl{background:color-mix(in srgb,var(--u) 30%,#fffdf6);color:#1e1b4b}
#scr[data-concept=planner] .big{background:color-mix(in srgb,var(--u) 40%,#fffdf6)!important;color:#1e1b4b!important;border:3px solid #1e1b4b;border-radius:255px 15px 225px 15px/15px 225px 15px 255px;font-family:'Caveat',cursive;font-size:38px}
#scr[data-concept=planner] .tmp{font-family:'Caveat',cursive}
''')

D = dict(name='Pixel', home='pixel', icon='pixel', demo='weather',
 blurb='A retro pixel-art game screen: chunky black outlines, a pixel font, the family as a "party" with hearts for finished chores, today as a quest log and the apps as an inventory of slots.',
 why=['Kids get it instantly: chores are quests, finishing one fills a heart.', 'Big square slots and thick outlines make every app easy to hit.', 'Pick a player and the screen switches to their colour.', 'Screensaver shows the photo with a game dialog box: today, dinner and what to wear.'],
 sheetbg='#efe9ff', sheetfg='#1f1633',
 css='''
#scr[data-concept=pixel]{font-family:'VT323',monospace}
.ic.px{background:var(--ac);box-shadow:0 -6px 0 0 #1f1633,0 6px 0 0 #1f1633,-6px 0 0 0 #1f1633,6px 0 0 0 #1f1633,inset -8px -8px 0 color-mix(in srgb,var(--ac) 65%,#000),inset 8px 8px 0 color-mix(in srgb,var(--ac) 55%,#fff)}
.ic.px svg{shape-rendering:crispEdges;stroke-linecap:square;stroke-linejoin:miter}
.h-px{height:100%;padding:22px 26px;display:flex;flex-direction:column;gap:16px;background:#efe9ff;background-image:linear-gradient(rgba(31,22,51,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(31,22,51,.05) 2px,transparent 2px);background-size:16px 16px}
.pbox{background:#fff;padding:16px 20px;box-shadow:0 -6px 0 0 #1f1633,0 6px 0 0 #1f1633,-6px 0 0 0 #1f1633,6px 0 0 0 #1f1633,inset 0 -6px 0 #d8cff3}
.h-px .hud{display:flex;align-items:center;gap:20px;padding:10px 16px;background:#1f1633;color:#fff}
.h-px .hud b,.h-px h4,.party-h span,.pn,.loot b,.sv-px .hud b,.sv-px .tag{font-family:'Press Start 2P',monospace;font-weight:400}
.h-px .hud b{font-size:44px}
.h-px .hud span{font-size:34px;flex:1}
.h-px .hud button{display:flex!important;align-items:center;gap:8px;font-size:40px!important;background:#facc15!important;color:#1f1633!important;padding:2px 14px!important}
.party-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:-6px}
.party-h span{font-size:20px}
.all{font-family:'Press Start 2P',monospace!important;font-size:16px!important;padding:10px 14px!important;background:#fff!important;box-shadow:0 0 0 4px #1f1633}
.all[aria-pressed=true]{background:linear-gradient(90deg,#14b8a6 25%,#9333ea 25% 50%,#a78bfa 50% 75%,#f472b6 75%)!important;color:#fff!important}
.party{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.pc{display:grid!important;grid-template-columns:76px 1fr;grid-template-rows:auto auto auto;column-gap:14px;align-items:center;padding:14px!important;background:#fff!important;box-shadow:0 -6px 0 0 #1f1633,0 6px 0 0 #1f1633,-6px 0 0 0 #1f1633,6px 0 0 0 #1f1633}
.pc.on{background:var(--pc)!important;color:var(--pi)!important}
.pa{grid-row:1/4;width:76px;height:76px;display:grid;place-items:center;background:var(--pc);color:var(--pi);font-family:'Press Start 2P',monospace;font-size:34px;box-shadow:inset -6px -6px 0 rgba(0,0,0,.25),0 0 0 4px #1f1633}
.pn{font-size:17px}
.hp{font-size:34px;line-height:1;color:#e11d48;letter-spacing:2px}
.hp i{font-style:normal;opacity:.25}.hp i.y{opacity:1}
.pc.on .hp{color:currentColor}
.pq{font-size:22px;opacity:.8}
.quest h4{font-size:20px;margin-bottom:8px!important}
.quest p{font-size:34px;line-height:1.15;display:flex;gap:16px}
.quest p span{width:120px;color:var(--dk)}
#scr[data-active=family] .quest p span{color:#7e22ce}
.quest .mo{font-size:24px;opacity:.6}
.loot{display:flex;align-items:center;justify-content:space-between;background:#fef3c7}
.loot span{font-size:30px}
.loot b{font-size:30px;color:#c2410c}
.inv{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 0;justify-items:center;padding:14px 0 0}
.inv .al{font-size:26px;line-height:1;margin-top:8px}
#scr:not([data-active=family]) .h-px .hud{background:color-mix(in srgb,var(--u) 55%,#1f1633)}
.sv-px{position:absolute;inset:0;box-shadow:inset 0 0 0 14px #1f1633,inset 0 0 0 22px #fff,inset 0 0 0 30px #1f1633;color:#1f1633;font-family:'VT323',monospace}
.sv-px .hud{position:absolute;left:46px;top:46px;display:flex;gap:18px;align-items:center;background:#1f1633;color:#fff;padding:12px 18px;font-size:44px}
.sv-px .hud b{font-size:38px}
.dlg{position:absolute;left:52px;right:52px;bottom:70px;padding:30px 28px 22px}
.dlg .tag{position:absolute;left:18px;top:-30px;background:var(--u);color:var(--ui);padding:10px 14px;font-size:18px;box-shadow:0 0 0 5px #1f1633}
#scr[data-active=family] .dlg .tag{background:#9333ea;color:#fff}
.dlg p{font-size:40px;line-height:1.1;margin:4px 0!important}
.dlg .nx{position:absolute;right:20px;bottom:10px;font-style:normal;font-size:30px;animation:blink 1s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
#scr[data-concept=pixel] .appv{background:#efe9ff}
#scr[data-concept=pixel] .ah{background:#1f1633;color:#fff}
#scr[data-concept=pixel] .ah h2{font-family:'Press Start 2P',monospace;font-weight:400;font-size:30px}
#scr[data-concept=pixel] .back{border-radius:0;background:#facc15!important;color:#1f1633!important;font-family:'Press Start 2P',monospace;font-size:16px}
#scr[data-concept=pixel] .ab{font-size:32px;gap:22px;padding:30px 40px}
#scr[data-concept=pixel] :is(.li,.chs,.outfit,.hrs div,.tile,.last,.scn,.tmr,.scanhint,.wxbig,.nt,.ph){border-radius:0;border:0;box-shadow:0 -6px 0 0 #1f1633,0 6px 0 0 #1f1633,-6px 0 0 0 #1f1633,6px 0 0 0 #1f1633}
#scr[data-concept=pixel] .li{font-size:34px;border-left:18px solid var(--pc,var(--u))}
#scr[data-concept=pixel] .li .tm{font-size:28px}
#scr[data-concept=pixel] .big{border-radius:0;background:#1f1633!important;font-family:'Press Start 2P',monospace;font-size:20px;font-weight:400!important}
#scr[data-concept=pixel] .tick i,#scr[data-concept=pixel] .box{border-radius:0}
#scr[data-concept=pixel] .tick{font-size:34px}
#scr[data-concept=pixel] .wxbig{background:var(--u);color:var(--ui)}
#scr[data-active=family][data-concept=pixel] .wxbig{background:#9333ea;color:#fff}
#scr[data-concept=pixel] .tmp{font-family:'Press Start 2P',monospace;font-size:72px}
#scr[data-concept=pixel] .av{border-radius:0}
''')
