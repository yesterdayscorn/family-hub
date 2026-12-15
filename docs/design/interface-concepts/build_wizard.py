import json, os, sys, html
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D)
from concepts import CONCEPTS
base=open(f'{D}/base.css').read(); engine=open(f'{D}/engine.js').read()
links=json.load(open(f'{D}/links.json'))
order='abceg'+'klmno'
allcss='\n'.join(CONCEPTS[k]['css'] for k in order)
data=[dict(k='ABCDEFGHIJ'[n],name=CONCEPTS[k]['name'],blurb=CONCEPTS[k]['blurb'],why=CONCEPTS[k]['why'],sheetbg=CONCEPTS[k]['sheetbg'],sheetfg=CONCEPTS[k]['sheetfg'],
  cfg=dict(home=CONCEPTS[k]['home'],icon=CONCEPTS[k]['icon'],demoApp=CONCEPTS[k]['demo']),link='') for n,k in enumerate(order)]
first=data[0]['cfg']
page=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Interface Concepts Wizard · Family Hub OS</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Orbitron:wght@400;700&family=Bangers&family=Comic+Neue:wght@700&family=Righteous&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Quicksand:wght@500;700&family=Fredoka:wght@400;500;600&family=Lora:ital,wght@0,400;0,700;1,400&family=Playfair+Display:wght@900&family=Cabin+Sketch:wght@400;700&family=Archivo:wght@400;700;900&family=Caveat:wght@700&family=Patrick+Hand&family=Press+Start+2P&family=VT323&family=Nunito:wght@300;400;700;800;900&display=swap" rel="stylesheet">
<style>{base}
{allcss}
.steps{{display:flex;gap:6px;flex-wrap:wrap;padding:4px 24px 0}}
.steps button{{font:inherit;font-weight:800;font-size:14px;padding:9px 14px;border-radius:99px;border:2px solid #c4b5fd;background:#fff;color:#1f1633;cursor:pointer;min-height:40px}}
.steps button[aria-current=step]{{background:#2e1065;color:#fff;border-color:#2e1065}}
.steps button.seen::after{{content:" ✓";color:#0f766e}}
.steps button[aria-current=step].seen::after{{color:#5eead4}}
.panel{{margin:12px 24px 30px;background:#fff;border-radius:18px;padding:22px 26px;box-shadow:0 6px 24px rgba(60,20,120,.08);max-width:900px}}
.panel h2{{margin:0 0 8px}}
.panel ol,.panel ul{{line-height:1.55}}
.cards{{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin:14px 0}}
.cards button{{font:inherit;text-align:left;padding:14px 16px;border-radius:14px;border:2px solid #e9e3f7;background:#faf8ff;cursor:pointer}}
.cards b{{display:block;font-size:17px}}.cards span{{font-size:13px;color:#4a3d63}}
.nextbar{{display:flex;justify-content:space-between;gap:10px;margin-top:14px}}
.nextbar button,.pick button.copy{{font:inherit;font-weight:900;font-size:15px;padding:12px 20px;border-radius:99px;border:0;background:#2e1065;color:#fff;cursor:pointer;min-height:44px}}
.nextbar button.ghost{{background:#ede9fe;color:#2e1065}}
.pick fieldset{{border:2px solid #e9e3f7;border-radius:14px;margin:0 0 12px;padding:10px 16px 14px}}
.pick legend{{font-weight:900;padding:0 6px}}
.pick label{{display:inline-flex;align-items:center;gap:6px;margin:6px 14px 0 0;font-weight:700;min-height:32px}}
.pick textarea{{width:100%;min-height:90px;font:inherit;padding:10px;border-radius:10px;border:2px solid #e9e3f7}}
.pick output{{display:block;white-space:pre-wrap;background:#f6f3fc;border-radius:12px;padding:12px;margin-top:10px;font-size:14px}}
.hide{{display:none!important}}
</style></head><body>
<header class="pg"><div><small>Salois Family Hub · software interface decisions</small><h1>Interface Concepts Wizard</h1><p>Walk through the ten fridge interface concepts one at a time, try each with a family member picked, then choose what to build for Family Hub OS 0.1.</p></div>
<span class="ver">Family Hub OS 0.0.6 concept · Concepts Wizard v2.0</span></header>
<nav class="steps" id="steps" aria-label="Wizard steps"></nav>
<section class="panel" id="intro"><h2>How this works</h2>
<ol><li>Open each concept. A to E are your favourites so far (Bloom, Poster, Planner, Glass night, Chalkboard); F to J are new. They all show the lavender portrait Fridge Hub on the fridge.</li><li>Tap a person (Family, Jerry, Abby, Hope or Mackenzie). The whole screen switches to that person's colour.</li><li>Try <b>Home</b>, <b>An app</b> and the <b>Screensaver</b>, and tap the apps on the screen itself.</li><li>Then go to <b>Pick</b> and choose a home layout, an app icon style and a screensaver. Mixing concepts is fine.</li></ol>
<div class="cards" id="cards"></div>
<p class="note">Sample data for Monday, Dec 14. Photos are drawn samples. No sound in v1.</p>
<div class="nextbar"><span></span><button type="button" data-go="1">Start with concept A ›</button></div></section>
<main id="concept" class="hide"><section id="stage" aria-label="Fridge Hub on the fridge, portrait"><div id="dev"><div class="frame"></div><div class="glass"></div><div id="scr" role="application" aria-label="Fridge screen"></div><div class="seam"></div><div class="scanner" title="Barcode scanner"><i></i></div><div class="brand">Fridge Hub</div></div></section>
<aside class="side"><h2 id="cname"></h2><p id="cblurb" style="margin:0 0 6px;font-size:14px"></p>
<p class="l">Who is using the fridge?</p><div id="who"></div>
<p class="l">Screen</p><div class="views"><button type="button" data-show="home">Home</button><button type="button" data-show="apps">An app</button><button type="button" data-show="saver">Screensaver</button></div>
<h2>Apps in this style</h2><div id="sheet"></div>
<h2>Why this layout</h2><ul id="cwhy"></ul>
<div class="nextbar"><button type="button" class="ghost" id="prev">‹ Back</button><button type="button" id="next">Next ›</button></div>
<p class="note" id="clink"></p></aside></main>
<section class="panel pick hide" id="pick"><h2>Pick the interface direction</h2>
<p>Choose the parts you like. Your picks are saved on this device. Send them to Claude with the copy button, and they become the design for Family Hub OS 0.1.</p>
<form id="pf"></form>
<button type="button" class="copy" id="copy">Copy my picks</button><output id="sum" aria-live="polite"></output>
<div class="nextbar"><button type="button" class="ghost" id="backlast">‹ Back to J</button><span></span></div></section>
<script>window.CONCEPT={json.dumps(first)};const DATA={json.dumps(data)};</script>
<script>{engine}</script>
<script>
(()=>{{
const $=s=>document.querySelector(s);
const ND=DATA.length,NP=ND+1;document.getElementById('backlast').onclick=()=>go(ND);
const names=['Start',...DATA.map(d=>d.k+' · '+d.name),'Pick'];
let seen=new Set();try{{seen=new Set(JSON.parse(localStorage.getItem('icw2-seen')||'[]'))}}catch(e){{}}
let step=0;
function nav(){{$('#steps').innerHTML=names.map((n,i)=>`<button type="button" data-go="${{i}}" ${{i===step?'aria-current="step"':''}} class="${{seen.has(i)?'seen':''}}">${{n}}</button>`).join('')}}
$('#cards').innerHTML=DATA.map((d,i)=>`<button type="button" data-go="${{i+1}}"><b>${{d.k}} · ${{d.name}}</b><span>${{d.blurb}}</span></button>`).join('');
function go(i){{step=i;seen.add(i);try{{localStorage.setItem('icw2-seen',JSON.stringify([...seen]))}}catch(e){{}}
 $('#intro').classList.toggle('hide',i!==0);$('#pick').classList.toggle('hide',i!==NP);$('#concept').classList.toggle('hide',!(i>=1&&i<=ND));
 if(i>=1&&i<=ND){{const d=DATA[i-1];$('#cname').textContent=d.k+'. '+d.name;$('#cblurb').textContent=d.blurb;$('#cwhy').innerHTML=d.why.map(w=>`<li>${{w}}</li>`).join('');
  $('#sheet').style.setProperty('--sheetbg',d.sheetbg);$('#sheet').style.setProperty('--sheetfg',d.sheetfg);
  $('#clink').innerHTML=d.link?`Also on its own page: <a href="${{d.link}}" target="_blank" rel="noopener">Concept ${{d.k}}</a>`:'';
  $('#next').textContent=i===ND?'Pick ›':'Next: '+DATA[i].k+' · '+DATA[i].name+' ›';window.setConcept(d.cfg)}}
 if(i===NP)sumUp();nav();window.scrollTo({{top:0}})}}
document.addEventListener('click',e=>{{const g=e.target.closest('[data-go]');if(g){{go(+g.dataset.go)}}}});
$('#prev').onclick=()=>go(step-1);$('#next').onclick=()=>go(step+1);
const Q=[['home','Home screen layout'],['icons','App icon style'],['saver','Screensaver'],['night','Evening look']];
const opts=DATA.map(d=>d.k+' · '+d.name);
$('#pf').innerHTML=Q.map(([id,lab])=>`<fieldset><legend>${{lab}}</legend>${{(id==='night'?['Same as the day','D · Glass night after dark','Decide later']:opts.concat(['Mix, see notes'])).map(o=>`<label><input type="radio" name="${{id}}" value="${{o}}">${{o}}</label>`).join('')}}</fieldset>`).join('')+'<fieldset><legend>Notes for Claude</legend><textarea name="notes" placeholder="What did you like or not like? What did the kids pick?"></textarea></fieldset>';
let saved={{}};try{{saved=JSON.parse(localStorage.getItem('icw2-picks')||'{{}}')}}catch(e){{}}
for(const [k,v] of Object.entries(saved)){{const el=$('#pf').elements[k];if(!el)continue;if(el.length!==undefined&&el.tagName!=='TEXTAREA'){{[...el].forEach(r=>r.checked=r.value===v)}}else el.value=v}}
function sumUp(){{const f=new FormData($('#pf'));const o={{}};for(const [k,v] of f)o[k]=v;try{{localStorage.setItem('icw2-picks',JSON.stringify(o))}}catch(e){{}}
 $('#sum').textContent='Interface picks for Family Hub OS 0.1\\n'+Q.map(([id,lab])=>lab+': '+(o[id]||'not picked yet')).join('\\n')+(o.notes?'\\nNotes: '+o.notes:'');return $('#sum').textContent}}
$('#pf').addEventListener('input',sumUp);
$('#copy').onclick=async()=>{{const t=sumUp();try{{await navigator.clipboard.writeText(t);$('#copy').textContent='Copied'}}catch(e){{$('#copy').textContent='Select the text below to copy'}}}};
go(0);
}})();
</script></body></html>'''
os.makedirs(f'{D}/out/wizard',exist_ok=True)
open(f'{D}/out/wizard/index.html','w').write(page)
print('ok',len(page))
