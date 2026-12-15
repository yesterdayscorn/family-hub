import json, os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
from concepts import CONCEPTS
D = os.path.dirname(os.path.abspath(__file__))
base = open(f'{D}/base.css').read()
engine = open(f'{D}/engine.js').read()
links = json.load(open(f'{D}/links.json')) if os.path.exists(f'{D}/links.json') else {}
order = 'abcde'
for k in order:
    c = CONCEPTS[k]
    letter = k.upper()
    nav = ''.join(
        (f'<b>{o.upper()} · {CONCEPTS[o]["name"]} (this one)</b>' if o == k else
         (f'<a href="{links[o]}" target="_blank" rel="noopener">{o.upper()} · {CONCEPTS[o]["name"]}</a>' if o in links else f'<span>{o.upper()} · {CONCEPTS[o]["name"]}</span>'))
        for o in order)
    cfg = json.dumps(dict(home=c['home'], icon=c['icon'], demoApp=c['demo']))
    page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Concept {letter}: {c["name"]} · Family Hub OS</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;700;900&family=Caveat:wght@700&family=Patrick+Hand&family=Press+Start+2P&family=VT323&family=Nunito:wght@300;400;700;800;900&display=swap" rel="stylesheet">
<style>{base}
#sheet{{--sheetbg:{c["sheetbg"]};--sheetfg:{c["sheetfg"]}}}
{c["css"]}</style></head><body>
<header class="pg"><div><small>Salois Family Hub · interface concept {letter} of 5</small><h1>{letter}. {c["name"]}</h1><p>{html.escape(c["blurb"])}</p></div>
<span class="ver">Family Hub OS 0.0.6 concept · Concept {letter} v0.1</span></header>
<main><section id="stage" aria-label="Fridge Hub on the fridge, portrait"><div id="dev"><div class="frame"></div><div class="glass"></div><div id="scr" role="application" aria-label="Fridge screen"></div><div class="seam"></div><div class="scanner" title="Barcode scanner"><i></i></div><div class="brand">Fridge Hub</div></div></section>
<aside class="side">
<h2>Try it</h2>
<p class="l">Who is using the fridge?</p><div id="who"></div>
<p class="l">Screen</p><div class="views"><button type="button" data-show="home">Home</button><button type="button" data-show="apps">An app</button><button type="button" data-show="saver">Screensaver</button></div>
<p class="note">Everything on the fridge screen can be tapped: faces, apps, ribbons, the weather and the screensaver.</p>
<h2>Apps in this style</h2><div id="sheet"></div>
<h2>Why this layout</h2><ul>{''.join(f"<li>{html.escape(w)}</li>" for w in c["why"])}</ul>
<h2>All five concepts</h2><nav>{nav}</nav>
<p class="note">Sample data for Monday, Dec 14. Photos are drawn samples. No sound in v1. Portrait Fridge Hub housing in lavender with the scanner in the chin.</p>
</aside></main>
<script>window.CONCEPT={cfg};</script>
<script>{engine}</script>
</body></html>'''
    os.makedirs(f'{D}/out/{k}', exist_ok=True)
    open(f'{D}/out/{k}/index.html', 'w').write(page)
print('built', len(order))
