from concepts_bcd import B, C, D
from concepts_fj import F, G, H, I, J
from concepts_new import K, L, M, N, O
CONCEPTS = {
'a': dict(name='Bloom', home='bloom', icon='squircle', demo='weather',
 blurb='Phone-style home screen: a big clock and weather on top, the family avatars, a "Today" card, then a grid of rounded square apps with a dock at the bottom.',
 why=['Feels like a phone, so nobody needs to learn it.', 'Apps are big rounded squares, each with its own family colour.', 'Tap your face to see only your day, and the whole screen tints to your colour.', 'Screensaver keeps a frosted bar with weather, dinner and what is next.'],
 sheetbg='#f6f3fc', sheetfg='#1f1633',
 css='''
.h-bloom{height:100%;padding:52px 46px 0;background:linear-gradient(180deg,var(--us),#fff 48%);position:relative}
.h-bloom .top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
.h-bloom .clock{font-size:124px;font-weight:900;line-height:1;letter-spacing:-3px}
.h-bloom .clock small{font-size:36px;margin-left:8px;letter-spacing:0}
.h-bloom .date{font-size:30px;font-weight:700;opacity:.75;margin-top:6px}
.wxpill{display:flex;gap:14px;align-items:center;background:var(--ug)!important;color:#fff!important;padding:18px 24px!important;border-radius:28px;font-size:21px;max-width:340px;box-shadow:0 10px 24px color-mix(in srgb,var(--u) 35%,transparent)}
.wxpill b{font-size:40px}
.people{display:flex;justify-content:space-between;margin:34px 6px 26px}
.pp{display:flex;flex-direction:column;align-items:center;gap:10px;font-weight:800;font-size:21px}
.h-bloom .card{border-radius:32px;padding:22px 30px;border:4px solid transparent;background:linear-gradient(#fff,#fff) padding-box,var(--ug) border-box;box-shadow:0 10px 30px rgba(60,20,120,.1)}
.h-bloom .card h3{font-size:28px;margin-bottom:6px}
.h-bloom .row{display:flex;align-items:center;gap:16px;font-size:24px;padding:6px 0}
.h-bloom .tm{width:120px;font-weight:800;color:var(--dk)}
.h-bloom .ti{flex:1}
.h-bloom .din{border-top:2px dashed color-mix(in srgb,var(--u) 30%,#fff);margin-top:6px;padding-top:12px}
.h-bloom .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px 0;margin-top:32px;justify-items:center}
.h-bloom .dock{position:absolute;left:36px;right:36px;bottom:26px;display:flex;justify-content:space-around;padding:20px;border-radius:46px;background:rgba(255,255,255,.65);backdrop-filter:blur(20px);box-shadow:0 8px 30px rgba(60,20,120,.12),inset 0 0 0 2px rgba(255,255,255,.8)}
.sv-bloom .t{position:absolute;left:48px;top:64px;display:flex;flex-direction:column;text-shadow:0 4px 24px rgba(0,0,0,.45)}
.sv-bloom .t b{font-size:160px;font-weight:900;line-height:1;letter-spacing:-4px}
.sv-bloom .t span{font-size:32px;font-weight:800}
.sv-bloom .bar{position:absolute;left:28px;right:28px;bottom:60px;display:grid;grid-template-columns:repeat(3,1fr);border-radius:36px;background:rgba(25,12,50,.38);backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.3);padding:26px 14px;overflow:hidden}
.sv-bloom .bar::before{content:"";position:absolute;left:0;right:0;top:0;height:8px;background:var(--ug)}
.sv-bloom .bar div{display:flex;gap:12px;align-items:center;font-size:21px;padding:0 10px;line-height:1.25}
.sv-bloom .bar b{font-size:24px}
'''),
'b': B, 'c': C, 'd': D,
'e': dict(name='Glass night', home='glass', icon='glass', demo='weather',
 blurb='Dark and calm, for a screen that is on all day in a kitchen. Frosted glass cards float over a soft glow in the active person\'s colour.',
 why=['Easy on the eyes at night and less glare in the kitchen.', 'Few things on screen: time, next events, dinner, then the apps.', 'The glow behind everything turns to the active person\'s colour.', 'Screensaver dims the photos and shows a big quiet clock.'],
 sheetbg='#0d0a1a', sheetfg='#f5f3ff',
 css='''
.h-gl{height:100%;background:#0d0a1a;color:#f5f3ff;position:relative;overflow:hidden;padding:64px 46px}
.blob{position:absolute;border-radius:50%;filter:blur(90px);opacity:.55;transition:background .4s}
.b1{left:-160px;top:-140px;width:560px;height:560px;background:#9333ea}
.b2{right:-200px;top:380px;width:520px;height:520px;background:#14b8a6}
.b3{left:80px;bottom:-220px;width:560px;height:500px;background:#f472b6}
#scr:not([data-active=family]) .blob{background:var(--u)}
#scr:not([data-active=family]) .b2{opacity:.3}
.h-gl>*:not(.blob){position:relative}
.h-gl .hero{text-align:center}
.h-gl .clock{font-size:150px;font-weight:300;line-height:1;letter-spacing:-4px}
.h-gl .date{font-size:28px;opacity:.75;margin-top:4px}
.h-gl .wx{display:inline-flex;gap:12px;align-items:center;margin-top:18px;padding:12px 22px!important;border-radius:99px;background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.18)!important;font-size:21px}
.h-gl .who{display:flex;justify-content:center;gap:24px;margin:34px 0 30px}
.h-gl .av{box-shadow:0 0 0 4px #0d0a1a}
.h-gl .av[aria-pressed=true]{box-shadow:0 0 0 4px #0d0a1a,0 0 0 10px var(--pc),0 0 30px var(--pc)}
.h-gl .av[data-user=family][aria-pressed=true]{box-shadow:0 0 0 4px #0d0a1a,0 0 0 10px #a78bfa,0 0 30px #a78bfa}
.h-gl .cards{display:grid;grid-template-columns:1.3fr 1fr;gap:18px}
.gc{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:28px;padding:20px 24px;backdrop-filter:blur(20px)}
.gc h4{font-size:15px;text-transform:uppercase;letter-spacing:.1em;opacity:.6;margin:2px 0 6px}
.gc p{font-size:21px;margin:6px 0}
.gc p span{display:inline-block;width:108px;color:var(--u);font-weight:800}
.gc .bigt{font-size:30px;font-weight:800;margin-bottom:8px}
.h-gl .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 0;margin-top:30px;justify-items:center}
.h-gl .al{font-size:19px;font-weight:700;opacity:.85}
.h-gl .ic.gl{width:112px!important;height:112px!important}
.saver:has(.sv-gl) .photos{filter:brightness(.42) saturate(.8)}
.sv-gl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.sv-gl .clk{font-size:230px;font-weight:200;line-height:1;letter-spacing:-6px}
.sv-gl .dt{font-size:32px;opacity:.8}
.sv-gl .row{position:absolute;bottom:90px;left:24px;right:24px;display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
.sv-gl .row span{display:flex;gap:10px;align-items:center;padding:14px 22px;border-radius:99px;background:rgba(255,255,255,.1);border:2px solid color-mix(in srgb,var(--u) 70%,transparent);font-size:22px;backdrop-filter:blur(10px)}
/* dark app screens for this concept */
#scr[data-concept=glass] .appv{background:#0d0a1a;color:#f5f3ff}
#scr[data-concept=glass] .appv .ah{background:#15112a}
#scr[data-concept=glass] .appv .back{background:rgba(255,255,255,.1)!important}
#scr[data-concept=glass] .appv .li,#scr[data-concept=glass] .appv .chs,#scr[data-concept=glass] .appv .outfit,#scr[data-concept=glass] .appv .hrs div,#scr[data-concept=glass] .appv .tile,#scr[data-concept=glass] .appv .last,#scr[data-concept=glass] .appv .scn,#scr[data-concept=glass] .appv .tmr.soft,#scr[data-concept=glass] .appv .scanhint{background:#1b1631!important;color:#f5f3ff}
#scr[data-concept=glass] .appv .li .tm{color:var(--u)}
#scr[data-concept=glass] .appv .by{color:var(--pc,var(--u))}
#scr[data-concept=glass] .appv .nt{color:#1f1633}
'''),
'f': F, 'g': G, 'h': H, 'i': I, 'j': J,
'k': K, 'l': L, 'm': M, 'n': N, 'o': O,
}
