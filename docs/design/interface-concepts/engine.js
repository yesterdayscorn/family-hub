/* Family Hub OS interface concepts: shared engine. Sample data only. */
{
let C = window.CONCEPT;
const PEOPLE = [
  { id: 'jerry', name: 'Jerry', c: '#14b8a6', i: '#042f2e' },
  { id: 'abby', name: 'Abby', c: '#9333ea', i: '#ffffff' },
  { id: 'hope', name: 'Hope', c: '#a78bfa', i: '#2e1065' },
  { id: 'mackenzie', name: 'Mackenzie', c: '#f472b6', i: '#4a0425' }
];
const FAMILY = { id: 'family', name: 'Family', c: '#9333ea', i: '#ffffff' };
const PAL = ['#14b8a6', '#9333ea', '#a78bfa', '#f472b6'];
const GRAD = 'linear-gradient(135deg,#14b8a6,#9333ea 40%,#a78bfa 70%,#f472b6)';
const per = id => PEOPLE.find(p => p.id === id) || FAMILY;

const G = {
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  chores: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7.5 12l3 3 6-6.5"/>',
  dinner: '<path d="M5 3v8a2 2 0 0 0 4 0V3M7 11v10"/><circle cx="16" cy="12" r="5"/>',
  shopping: '<path d="M2.5 4h2.5l2.4 11h10.3l2-8H6.3"/><circle cx="9.5" cy="19.5" r="1.5"/><circle cx="16.5" cy="19.5" r="1.5"/>',
  recipes: '<path d="M5 5a2 2 0 0 1 2-2h11v15H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 0 2 2h11v-4"/>',
  notes: '<path d="M4 4h16v10l-6 6H4z"/><path d="M14 20v-6h6"/>',
  weather: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M2 8h1.5M3.8 3.8l1 1M12.2 3.8l-1 1"/><path d="M8 20h9a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.5 1.3A2.9 2.9 0 0 0 8 20z"/>',
  photos: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.5" cy="10" r="1.8"/><path d="M21 16l-5-5-9 8"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  timers: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  scan: '<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4M7 8v8M10.5 8v8M14 8v8M17 8v8"/>',
  todos: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5"/>'
};
const APPS = [
  ['calendar', 'Calendar'], ['chores', 'Chores'], ['dinner', 'Dinner'], ['shopping', 'Shopping'],
  ['todos', 'To-dos'], ['notes', 'Notes'], ['weather', 'Weather'], ['photos', 'Photos'],
  ['recipes', 'Recipes'], ['timers', 'Timers'], ['scan', 'Scan'], ['home', 'Home']
].map(([id, name], k) => ({ id, name, col: PAL[k % 4] }));
const APP = id => APPS.find(a => a.id === id);
const glyph = (id, size, col, w) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${col}" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[id]}</svg>`;

/* sample day: Monday Dec 14, 2026 */
const DAY = { long: 'Monday, December 14', short: 'Mon, Dec 14', time: '7:42', ampm: 'AM' };
const EVENTS = [
  { t: '6:00 AM', h: 6, title: "Abby's workout", who: ['abby'] },
  { t: '7:40 AM', h: 7.7, title: 'School drop-off', who: ['hope', 'mackenzie'] },
  { t: 'All day', h: 9, title: 'Dad off work', who: ['jerry'] },
  { t: '3:30 PM', h: 15.5, title: 'Pickup', who: ['jerry'] },
  { t: '4:15 PM', h: 16.25, title: 'Dance', who: ['hope', 'mackenzie'] },
  { t: '6:00 PM', h: 18, title: 'Dinner: Tacos', who: [] }
];
const CHORES = {
  jerry: [['Pay bills', false]],
  abby: [['Laundry', false], ['Plan menu', true]],
  hope: [['Make bed', true], ['Unload dishwasher', false], ['Feed the cat', false]],
  mackenzie: [['Take out recycling', false], ['Tidy room', false], ['Piano practice', true]]
};
const SHOP = [['Milk', 'jerry', '1 gal'], ['Eggs', 'abby', '18'], ['Apples', 'hope', ''], ['Cheerios', 'mackenzie', '18 oz · scanned'], ['Tortillas', 'abby', ''], ['Shredded cheese', 'jerry', ''], ['Bananas', 'hope', '']];
const MENU = [['Mon', 'Tacos'], ['Tue', 'Chicken alfredo'], ['Wed', 'Leftovers'], ['Thu', 'Chili'], ['Fri', 'Pizza night'], ['Sat', 'Sheet-pan fajitas'], ['Sun', 'Lasagna']];
const NOTES = [['abby', 'Pizza night Friday! Who wants pepperoni?', true], ['jerry', 'Hope: library books are due Tuesday', false], ['mackenzie', 'I fed the cat already :)', false]];
const WX = { now: 28, feels: 21, hi: 31, lo: 18, sky: 'Cloudy, snow after 3 PM', snow: 60, outfit: 'Winter coat, hat and gloves', extra: 'Snow boots', hours: [['7 AM', 22, 'Cloudy'], ['10 AM', 26, 'Cloudy'], ['1 PM', 30, 'Cloudy'], ['3 PM', 31, 'Snow 60%'], ['6 PM', 27, 'Snow 50%'], ['9 PM', 22, 'Clear']] };
const TODOS = [['Book dentist for Hope', 'jerry'], ['Return library books', 'hope'], ['Christmas cards', 'abby'], ['Wrap presents', ''], ['Call Grandma', '']];
const RECIPES = ['Tacos', 'Chicken alfredo', 'Chili', 'Sheet-pan fajitas', 'Lasagna', 'Pancakes'];
const HOMECTL = [['Thermostat', '68°', 'Heat'], ['Kitchen lights', 'On', '80%'], ['Front door', 'Locked', ''], ['Garage', 'Closed', '']];

/* sample photos: drawn scenes */
function scene(n) {
  const S = [
    ['#2e1065', '#9333ea', '#f9a8d4', `<circle cx="400" cy="640" r="120" fill="#fde68a"/><path d="M0 700 L180 470 L330 640 L470 430 L640 610 L800 500 V760 H0Z" fill="#3b1466"/><rect y="760" width="800" height="520" fill="#4c1d95"/><g fill="#fde68a" opacity=".5"><rect x="330" y="800" width="140" height="8" rx="4"/><rect x="350" y="840" width="100" height="6" rx="3"/><rect x="370" y="880" width="60" height="5" rx="3"/></g>`],
    ['#bfdbfe', '#e0f2fe', '#f8fafc', `<path d="M0 820 Q400 720 800 820 V1280 H0Z" fill="#fff"/>${[80, 190, 310, 520, 650, 740].map((x, i) => `<path d="M${x} ${560 + i % 3 * 50} l${70 + i % 2 * 20} ${280 - i % 3 * 30} h-${140 + i % 2 * 40}z" fill="${i % 2 ? '#0f766e' : '#115e59'}"/><path d="M${x} ${560 + i % 3 * 50} l30 90 h-60z" fill="#fff"/>`).join('')}`],
    ['#38bdf8', '#7dd3fc', '#e0f2fe', `<circle cx="620" cy="300" r="80" fill="#fef9c3"/><rect y="700" width="800" height="200" fill="#0ea5e9"/><path d="M0 760 Q200 740 400 770 T800 760" stroke="#e0f2fe" stroke-width="10" fill="none"/><path d="M0 880 Q400 820 800 900 V1280 H0Z" fill="#fde68a"/><circle cx="200" cy="1050" r="40" fill="#f472b6"/><path d="M160 1050 h80" stroke="#fff" stroke-width="8"/>`],
    ['#fdba74', '#fed7aa', '#fff7ed', `<path d="M0 640 Q250 520 500 620 T800 580 V1280 H0Z" fill="#ea580c"/><path d="M0 780 Q300 660 600 760 T800 740 V1280 H0Z" fill="#c2410c"/><path d="M0 930 Q400 840 800 940 V1280 H0Z" fill="#9a3412"/>${[120, 260, 600].map(x => `<rect x="${x}" y="820" width="10" height="90" fill="#431407"/><circle cx="${x + 5}" cy="800" r="45" fill="#f59e0b"/>`).join('')}`],
    ['#0f0a1e', '#1e1b4b', '#4c1d95', `${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 137) % 800}" cy="${(i * 89) % 700}" r="${1 + i % 3}" fill="#fff" opacity="${0.4 + (i % 5) / 10}"/>`).join('')}<circle cx="580" cy="260" r="70" fill="#f5f3ff"/><circle cx="610" cy="240" r="62" fill="#1e1b4b"/><path d="M0 900 Q300 760 520 880 T800 840 V1280 H0Z" fill="#0b0716"/>`]
  ][n % 5];
  return `<svg viewBox="0 0 800 1280" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="sk${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S[0]}"/><stop offset=".6" stop-color="${S[1]}"/><stop offset="1" stop-color="${S[2]}"/></linearGradient></defs><rect width="800" height="1280" fill="url(#sk${n})"/>${S[3]}</svg>`;
}

/* hand-drawn wobble for the planner concept */
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wob"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></svg>');

/* state */
const st = { user: 'family', view: 'home', photo: 0 };
const $ = s => document.querySelector(s);
const scr = $('#scr');

function theme() {
  const u = per(st.user), fam = st.user === 'family';
  scr.style.setProperty('--u', u.c);
  scr.style.setProperty('--ui', u.i);
  scr.style.setProperty('--ug', fam ? GRAD : `linear-gradient(135deg,${u.c},color-mix(in srgb,${u.c} 55%,#ffffff))`);
  scr.style.setProperty('--us', `color-mix(in srgb,${u.c} 14%,#ffffff)`);
  scr.dataset.active = st.user;
  scr.dataset.concept = C.home;
  document.documentElement.style.setProperty('--u', u.c);
}

const avatar = (p, size, extra = '') => `<button type="button" class="av" data-user="${p.id}" style="--pc:${p.c};--pi:${p.i};width:${size}px;height:${size}px" aria-pressed="${st.user === p.id}" ${extra}>${p.id === 'family' ? '<span class="fam"></span>' : p.name[0]}</button>`;
const whoDots = w => (w.length ? w.map(per) : [FAMILY]).map(p => `<i class="dot" style="background:${p.id === 'family' ? GRAD : p.c}"></i>`).join('');
const myEvents = () => EVENTS.filter(e => st.user === 'family' || !e.who.length || e.who.includes(st.user));
const myChores = () => st.user === 'family' ? Object.entries(CHORES) : [[st.user, CHORES[st.user]]];

/* icons per concept style */
function icon(a, size) {
  const s = size;
  switch (C.icon) {
    case 'squircle': return `<span class="ic sq" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .52, '#fff', 2.2)}</span>`;
    case 'ring': return `<span class="ic ring" style="width:${s}px;height:${s}px">${glyph(a.id, s * .5, 'var(--u)', 2)}</span>`;
    case 'pill': return `<span class="ic pill" style="--ac:${a.col};height:${s}px">${glyph(a.id, s * .5, a.col, 2.2)}<b>${a.name}</b></span>`;
    case 'magnet': return `<span class="ic mag" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .46, '#fff', 2.4)}</span>`;
    case 'block': return `<span class="ic blk" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .56, '#111', 2.6)}</span>`;
    case 'doodle': return `<span class="ic ddl" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .62, '#1e1b4b', 2.1)}</span>`;
    case 'pixel': return `<span class="ic px" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .52, '#fff', 2.8)}</span>`;
    case 'dial': return `<span class="ic dl" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .46, 'var(--ac)', 2.2)}</span>`;
    case 'chalk': return `<span class="ic chk" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .6, 'color-mix(in srgb,var(--ac) 45%,#fff)', 2.4)}</span>`;
    case 'leaf': return `<span class="ic lf" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .46, '#fff', 2.4)}</span>`;
    case 'news': return `<span class="ic nw" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .5, '#111', 1.8)}</span>`;
    case 'station': return `<span class="ic st" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .46, '#1f1633', 2.4)}</span>`;
    case 'knob': return `<span class="ic kb" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .42, '#3f3f46', 2.4)}</span>`;
    case 'comic': return `<span class="ic cm" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .58, '#111', 2.8)}</span>`;
    case 'room': return `<span class="ic rm" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .44, '#fff', 2.4)}</span>`;
    case 'jelly': return `<span class="ic jl" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .46, '#fff', 2.6)}</span>`;
    case 'pebble': return `<span class="ic pb" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .44, '#2b2622', 1.7)}</span>`;
    case 'glass': return `<span class="ic gl" style="--ac:${a.col};width:${s}px;height:${s}px">${glyph(a.id, s * .48, a.col, 2)}</span>`;
  }
}
const appBtn = (a, size, label = true) => `<button type="button" class="app" data-app="${a.id}" aria-label="${a.name}">${icon(a, size)}${label && C.icon !== 'pill' ? `<span class="al">${a.name}</span>` : ''}</button>`;
const left = id => CHORES[id].filter(c => !c[1]).length;
const nextFor = id => EVENTS.find(e => e.who.includes(id));

/* ---------- HOME layouts ---------- */
const HOME = {
  bloom() {
    const ev = myEvents().slice(0, 4);
    return `<div class="h-bloom">
      <div class="top"><div><div class="clock">${DAY.time}<small>${DAY.ampm}</small></div><div class="date">${DAY.long}</div></div>
      <button type="button" class="wxpill" data-app="weather">${glyph('weather', 40, '#fff')}<span><b>${WX.now}°</b> feels ${WX.feels}°<br>${WX.outfit}</span></button></div>
      <div class="people">${[FAMILY, ...PEOPLE].map(p => `<div class="pp">${avatar(p, 84)}<span>${p.name}</span></div>`).join('')}</div>
      <div class="card today"><h3>${st.user === 'family' ? 'Today' : per(st.user).name + "'s day"}</h3>${ev.map(e => `<div class="row"><span class="tm">${e.t}</span><span class="ti">${e.title}</span>${whoDots(e.who)}</div>`).join('')}
      <div class="row din">${glyph('dinner', 30, 'var(--u)')}<span class="ti">Tonight: <b>Tacos</b></span></div></div>
      <div class="grid">${APPS.slice(0, 8).map(a => appBtn(a, 120)).join('')}</div>
      <div class="dock">${APPS.slice(8).map(a => appBtn(a, 100, false)).join('')}</div></div>`;
  },
  ribbons() {
    const rows = PEOPLE.map(p => {
      const ch = CHORES[p.id], left = ch.filter(c => !c[1]).length, ne = EVENTS.find(e => e.who.includes(p.id));
      const on = st.user === p.id;
      return `<button type="button" class="rib${on ? ' on' : ''}" data-user="${p.id}" style="--pc:${p.c};--pi:${p.i}"><span class="nm">${p.name}</span>
        <span class="nx">${ne ? `<small>Next</small>${ne.t} · ${ne.title}` : '<small>Next</small>Nothing scheduled'}</span>
        <span class="cd">${ch.map(c => `<i class="${c[1] ? 'y' : ''}"></i>`).join('')}<em>${left ? left + ' to do' : 'All done'}</em></span>
        ${on ? `<span class="more">${ch.map(c => `<span class="ch${c[1] ? ' y' : ''}">${c[1] ? '✓ ' : ''}${c[0]}</span>`).join('')}</span>` : ''}</button>`;
    }).join('');
    return `<div class="h-rib"><nav class="rail">${APPS.map(a => appBtn(a, 78)).join('')}</nav>
      <div class="main"><div class="top"><div class="clock">${DAY.time}</div><div><div class="date">${DAY.long}</div>
      <button type="button" class="wxline" data-app="weather"><b>${WX.now}°</b> · ${WX.outfit}, ${WX.extra.toLowerCase()}</button></div></div>
      <button type="button" class="famrib${st.user === 'family' ? ' on' : ''}" data-user="family"><span class="nm">Everyone</span><span>Tonight: <b>Tacos</b> · Shopping: 7 · 📌 Pizza night Friday!</span></button>
      ${rows}</div></div>`;
  },
  timeline() {
    const ev = myEvents(), y = h => (h - 6) / 15 * 100;
    return `<div class="h-tl"><div class="top"><div><div class="clock">${DAY.time} <small>${DAY.ampm}</small></div><div class="date">${DAY.long}</div></div>
      <button type="button" class="wxcard" data-app="weather"><b>${WX.now}°</b><span>${WX.outfit}<br><em>${WX.extra} · snow ${WX.snow}% after 3 PM</em></span></button></div>
      <div class="chips">${[FAMILY, ...PEOPLE].map(p => `<button type="button" class="chip" data-user="${p.id}" style="--pc:${p.c};--pi:${p.i}" aria-pressed="${st.user === p.id}">${p.name}</button>`).join('')}</div>
      <div class="tl"><div class="hours">${[6, 9, 12, 15, 18, 21].map(h => `<span style="top:${y(h)}%">${h > 12 ? h - 12 : h} ${h >= 12 ? 'PM' : 'AM'}</span>`).join('')}</div>
      <div class="now" style="top:${y(7.7)}%"><i></i></div>
      ${ev.map((e, k) => `<div class="blk" style="top:${y(e.h)}%;${k && e.h - ev[k - 1].h < 1 ? 'left:320px;' : ''}--bc:${e.who.length ? per(e.who[0]).c : '#9333ea'};${e.who.length ? '' : 'background:' + GRAD + ';color:#fff'}"><b>${e.title}</b><span>${e.t}</span>${whoDots(e.who)}</div>`).join('')}</div>
      <div class="side"><div class="mini"><h4>Chores left</h4>${myChores().map(([id, l]) => `<div class="mc" style="--pc:${per(id).c}"><b>${per(id).name}</b><span>${l.filter(c => !c[1]).length}</span></div>`).join('')}</div>
      <div class="mini"><h4>Tonight</h4><p class="bigt">Tacos</p></div></div>
      <div class="bar">${APPS.map(a => appBtn(a, 64)).join('')}</div></div>`;
  },
  magnets() {
    const pos = [[40, 690, -6], [225, 670, 4], [410, 700, -3], [600, 675, 7], [55, 870, 5], [240, 850, -5], [425, 885, 3], [610, 860, -8], [40, 1050, -2], [230, 1040, 6], [420, 1060, -6], [605, 1045, 3]];
    return `<div class="h-mag"><div class="top"><div class="clock">${DAY.time}</div><div class="date">${DAY.long}</div></div>
      <div class="polar wx" data-app="weather" role="button" tabindex="0">${glyph('weather', 64, '#7c3aed')}<b>${WX.now}°</b><span>${WX.outfit}</span><em>+ ${WX.extra}</em></div>
      <div class="sticky s1" style="--sc:#fde68a"><b>Tonight</b><p>Tacos</p></div>
      <div class="sticky s2" style="--sc:#fbcfe8"><b>Abby</b><p>Pizza night Friday!</p></div>
      <div class="whobar">${[FAMILY, ...PEOPLE].map(p => avatar(p, 76)).join('')}</div>
      <div class="list"><b>${st.user === 'family' ? 'Today' : per(st.user).name}</b>${myEvents().slice(0, 3).map(e => `<span>${e.t} · ${e.title}</span>`).join('')}</div>
      ${APPS.map((a, k) => `<div class="mg" style="left:${pos[k][0]}px;top:${pos[k][1]}px;--r:${pos[k][2]}deg">${appBtn(a, 116)}</div>`).join('')}</div>`;
  },
  poster() {
    const bands = [FAMILY, ...PEOPLE].map(p => {
      const fam = p.id === 'family', ne = fam ? EVENTS[5] : nextFor(p.id);
      const ch = fam ? [] : CHORES[p.id];
      return `<button type="button" class="band${st.user === p.id ? ' on' : ''}" data-user="${p.id}" style="--pc:${fam ? '#1f1633' : p.c};--pi:${fam ? '#fff' : p.i}">
        <span class="ini">${fam ? '<i class="q"></i>' : p.name[0]}</span><span class="bn"><b>${fam ? 'Everyone' : p.name}</b><em>${ne ? ne.t + ' · ' + ne.title : 'Free day'}</em></span>
        <span class="sqs">${ch.map(c => `<i class="${c[1] ? 'y' : ''}"></i>`).join('')}</span></button>`;
    }).join('');
    return `<div class="h-po"><div class="po-clock"><b>${DAY.time}</b><small>${DAY.ampm}</small></div>
      <button type="button" class="po-wx" data-app="weather"><i class="sun"></i><b>${WX.now}°</b><span>Coat · hat · gloves</span></button>
      <div class="po-date"><b>Mon</b><span>Dec 14</span></div><div class="po-din"><small>Tonight</small><b>Tacos</b></div>
      <div class="po-bands">${bands}</div>
      <div class="po-apps">${APPS.map(a => appBtn(a, 92)).join('')}</div></div>`;
  },
  planner() {
    const ev = myEvents();
    const ch = myChores().flatMap(([id, l]) => l.map(c => [id, ...c])).slice(0, 6);
    return `<div class="h-pl"><div class="rings">${Array.from({ length: 12 }, () => '<i></i>').join('')}</div>
      <div class="pl-page"><div class="pl-head"><div><div class="pl-day">Monday</div><div class="pl-date">December 14 · ${DAY.time} AM</div></div>
      <button type="button" class="pl-wx" data-app="weather">${glyph('weather', 64, '#1e1b4b', 2)}<span><b>${WX.now}°</b> snow later!<br>coat + hat + gloves</span></button></div>
      <div class="pl-who">${[FAMILY, ...PEOPLE].map(p => `<button type="button" data-user="${p.id}" style="--pc:${p.id === 'family' ? '#a78bfa' : p.c}" aria-pressed="${st.user === p.id}">${p.name}</button>`).join('')}</div>
      <h3 class="pl-h">${st.user === 'family' ? 'Today' : per(st.user).name + "'s day"}</h3>
      <div class="pl-sched">${ev.map(e => `<div class="pl-ev"><span class="tm">${e.t}</span><mark style="--hc:${e.who.length ? per(e.who[0]).c : '#a78bfa'}">${e.title}</mark></div>`).join('')}</div>
      <div class="pl-din"><i class="tape"></i>Dinner: <b>Tacos!</b></div>
      <h3 class="pl-h">Chores</h3>
      <div class="pl-ch">${ch.map(c => `<button type="button" class="pl-c${c[2] ? ' y' : ''}" data-tick style="--hc:${per(c[0]).c}"><i></i>${c[1]}<small>${per(c[0]).name}</small></button>`).join('')}</div></div>
      <nav class="pl-tabs">${APPS.map(a => `<button type="button" class="tab" data-app="${a.id}" style="--ac:${a.col}">${icon(a, 54)}<span>${a.name}</span></button>`).join('')}</nav></div>`;
  },
  pixel() {
    const ev = myEvents(), more = ev.length - 4;
    return `<div class="h-px"><div class="hud"><b>${DAY.time}</b><span>MON DEC 14</span><button type="button" data-app="weather">${glyph('weather', 40, '#1f1633', 2.6)} ${WX.now}°</button></div>
      <div class="party-h"><span>PARTY</span><button type="button" class="all" data-user="family" aria-pressed="${st.user === 'family'}">ALL</button></div>
      <div class="party">${PEOPLE.map(p => `<button type="button" class="pc${st.user === p.id ? ' on' : ''}" data-user="${p.id}" style="--pc:${p.c};--pi:${p.i}"><span class="pa">${p.name[0]}</span><span class="pn">${p.name.toUpperCase()}</span><span class="hp">${CHORES[p.id].map(c => `<i class="${c[1] ? 'y' : ''}">♥</i>`).join('')}</span><span class="pq">${left(p.id) ? left(p.id) + ' QUEST' + (left(p.id) > 1 ? 'S' : '') + ' LEFT' : 'ALL CLEAR!'}</span></button>`).join('')}</div>
      <div class="pbox quest"><h4>▶ ${st.user === 'family' ? 'TODAY' : per(st.user).name.toUpperCase() + "'S DAY"}</h4>${ev.slice(0, 4).map(e => `<p><span>${e.t}</span>${e.title}</p>`).join('')}${more > 0 ? `<p class="mo">+${more} MORE</p>` : ''}</div>
      <div class="pbox loot"><span>TONIGHT'S FEAST</span><b>TACOS</b></div>
      <div class="inv">${APPS.map(a => appBtn(a, 96)).join('')}</div></div>`;
  },
  orbit() {
    const R = 215, C0 = 250, ang = h => h / 24 * 360 - 90;
    const pt = (a, r) => [C0 + r * Math.cos(a * Math.PI / 180), C0 + r * Math.sin(a * Math.PI / 180)];
    const arc = (h0, h1, r) => { const [x0, y0] = pt(ang(h0), r), [x1, y1] = pt(ang(h1), r); return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`; };
    const arcs = myEvents().map(e => `<path d="${arc(e.h, e.h + 0.9, R)}" stroke="${e.who.length ? per(e.who[0]).c : '#9333ea'}" stroke-width="30" fill="none" stroke-linecap="round"/>`).join('');
    const ticks = Array.from({ length: 24 }, (_, i) => { const [x0, y0] = pt(ang(i), 243), [x1, y1] = pt(ang(i), i % 6 ? 236 : 228); return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#b8acd6" stroke-width="${i % 6 ? 2 : 4}"/>`; }).join('');
    const lab = [0, 6, 12, 18].map(i => { const [x, y] = pt(ang(i), 262); return `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="#7c6f9a">${['12a', '6a', '12p', '6p'][i / 6]}</text>`; }).join('');
    const [hx, hy] = pt(ang(7.7), 236);
    const place = (list, R2, a0, a1, cy) => list.map((a, k) => { const t = (a0 + (a1 - a0) * k / (list.length - 1)) * Math.PI / 180; return `<div class="orb" style="left:${400 + R2 * Math.cos(t) - 60}px;top:${cy + R2 * Math.sin(t) - 48}px">${appBtn(a, 92)}</div>`; }).join('');
    return `<div class="h-or"><div class="dialw"><svg viewBox="-20 -20 540 540" width="540" height="540"><circle cx="250" cy="250" r="${R}" fill="none" stroke="#ece6fa" stroke-width="30"/>${ticks}${lab}${arcs}<line x1="250" y1="250" x2="${hx}" y2="${hy}" stroke="var(--u)" stroke-width="6" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="12" fill="var(--u)" stroke="#fff" stroke-width="4"/></svg>
      <div class="dc"><b>${DAY.time}</b><span>${DAY.short}</span><button type="button" data-app="weather">${glyph('weather', 30, 'var(--u)')} ${WX.now}° · coat, hat</button></div></div>
      <div class="or-who">${[FAMILY, ...PEOPLE].map(p => avatar(p, 70)).join('')}</div>
      <div class="or-pills"><span>Next <b>${(myEvents().find(e => e.h >= 7.7) || EVENTS[5]).t} ${(myEvents().find(e => e.h >= 7.7) || EVENTS[5]).title}</b></span><span>Tonight <b>Tacos</b></span></div>
      ${place(APPS.slice(0, 7), 560, 233, 307, 1400)}${place(APPS.slice(7), 330, 225, 315, 1400)}</div>`;
  },
  chalk() {
    const rows = PEOPLE.filter(p => st.user === 'family' || p.id === st.user);
    return `<div class="h-chk"><div class="board">
      <div class="ck-top"><div><div class="ck-day">Monday</div><div class="ck-date">Dec 14 · ${DAY.time} AM</div></div>
      <button type="button" class="ck-wx" data-app="weather">${glyph('weather', 76, '#fef9c3', 2)}<span><b>${WX.now}°</b> snow at 3<br>coat · hat · gloves</span></button></div>
      <div class="ck-who">${[FAMILY, ...PEOPLE].map(p => `<button type="button" data-user="${p.id}" style="--pc:${p.id === 'family' ? '#e9d5ff' : p.c}" aria-pressed="${st.user === p.id}">${p.name}</button>`).join('')}</div>
      <div class="ck-cols"><div><h3>Today</h3>${myEvents().map(e => `<p><span>${e.t}</span> ${e.title}</p>`).join('')}</div>
      <div class="ck-din"><small>Dinner</small><b>Tacos</b></div></div>
      <h3>Chore chart</h3><table class="ck-tab">${rows.map(p => `<tr style="--pc:${p.c}"><th>${p.name}</th>${CHORES[p.id].map(c => `<td class="${c[1] ? 'y' : ''}">${c[0]}</td>`).join('')}</tr>`).join('')}</table>
      <div class="ck-apps">${APPS.map(a => appBtn(a, 84)).join('')}</div></div><div class="tray"><i></i><i></i><i></i><b></b></div></div>`;
  },
  garden() {
    const flower = (p, k) => {
      const ch = CHORES[p.id], done = ch.filter(c => c[1]).length, h = 120 + done * 50 + k % 2 * 20;
      const pet = Array.from({ length: Math.max(ch.length, 3) }, (_, i) => { const a = i / Math.max(ch.length, 3) * 360; const on = ch[i] && ch[i][1]; return `<ellipse cx="0" cy="-26" rx="16" ry="26" transform="rotate(${a})" fill="${on ? p.c : '#fff'}" stroke="${p.c}" stroke-width="4"/>`; }).join('');
      return `<button type="button" class="fl${st.user === p.id ? ' on' : ''}" data-user="${p.id}" style="--pc:${p.c}"><svg viewBox="-60 -70 120 ${h + 80}" width="120" height="${h + 80}"><path d="M0 0 C 10 ${h * .4} -10 ${h * .7} 0 ${h}" stroke="#3f8f4a" stroke-width="7" fill="none"/><ellipse cx="14" cy="${h * .55}" rx="18" ry="8" fill="#5bb36a" transform="rotate(-30 14 ${h * .55})"/>${pet}<circle r="17" fill="#fde047" stroke="#b45309" stroke-width="3"/><text y="7" text-anchor="middle" font-size="20" font-weight="900" fill="#7c2d12">${p.name[0]}</text></svg><span>${p.name}</span><em>${left(p.id) ? left(p.id) + ' to grow' : 'In bloom!'}</em></button>`;
    };
    return `<div class="h-gd"><div class="sky"><div class="gd-t"><b>${DAY.time}</b><span>${DAY.long}</span></div>
      <button type="button" class="sunb" data-app="weather"><i></i><b>${WX.now}°</b><span>snow at 3</span></button>
      <div class="cloud c1"></div><div class="cloud c2"></div>
      <div class="sign"><b>${st.user === 'family' ? 'Today' : per(st.user).name + "'s day"}</b>${myEvents().slice(0, 4).map(e => `<span>${e.t} · ${e.title}</span>`).join('')}</div>
      <button type="button" class="gd-all" data-user="family" aria-pressed="${st.user === 'family'}">Whole family</button></div>
      <div class="bed">${PEOPLE.map(flower).join('')}</div>
      <div class="grass"><div class="basket"><small>Tonight's picnic</small><b>Tacos</b></div><div class="gd-apps">${APPS.map(a => appBtn(a, 86)).join('')}</div></div></div>`;
  },
  news() {
    const ev = myEvents();
    return `<div class="h-nw"><div class="mast"><span>Mon., Dec. 14, 2026</span><span>${DAY.time} AM</span><span>${WX.now}° · Snow later</span></div>
      <h1 class="nw-title">The Salois Daily</h1><nav class="nw-sec">${[FAMILY, ...PEOPLE].map(p => `<button type="button" data-user="${p.id}" style="--pc:${p.id === 'family' ? '#111' : p.c}" aria-pressed="${st.user === p.id}">${p.id === 'family' ? 'All sections' : p.name}</button>`).join('')}</nav>
      <button type="button" class="nw-lead" data-app="weather"><h2>Snow After 3 PM: Coats, Hats and Gloves Required</h2><p>High of ${WX.hi}°, low of ${WX.lo}°. Feels like ${WX.feels}° this morning. Snow boots advised for the walk home.</p></button>
      <div class="nw-cols"><div><h3>${st.user === 'family' ? "Today's Schedule" : per(st.user).name + "'s Schedule"}</h3>${ev.map(e => `<p><b>${e.t}</b> ${e.title}</p>`).join('')}</div>
      <div><h3>Dinner</h3><p class="nw-din">Tacos</p><p class="nw-cap">Served at 6. Pizza night returns Friday.</p><h3>Chores</h3>${myChores().map(([id, l]) => `<p><b style="color:${per(id).c}">${per(id).name}:</b> ${l.filter(c => !c[1]).map(c => c[0]).join(', ') || 'all done'}</p>`).join('')}</div></div>
      <div class="nw-idx"><h3>Index</h3><div>${APPS.map(a => appBtn(a, 56)).join('')}</div></div></div>`;
  },
  metro() {
    const ev = myEvents(), nx = ev.find(e => e.h >= 7.7) || ev[0];
    const r1 = APPS.slice(0, 6), r2 = APPS.slice(6);
    return `<div class="h-mt"><div class="board"><div class="br"><span>${DAY.time}</span><span>MON 14 DEC</span><span>${WX.now}°F</span></div>
      <div class="br sm"><span>NEXT</span><span>${nx.t} ${nx.title.toUpperCase()}</span></div><div class="br sm"><span>WEAR</span><span>COAT · HAT · GLOVES · BOOTS</span></div><div class="br sm"><span>DINNER</span><span>TACOS 6:00 PM</span></div></div>
      <div class="lines">${[FAMILY, ...PEOPLE].map(p => `<button type="button" data-user="${p.id}" style="--pc:${p.id === 'family' ? '#1f1633' : p.c}" aria-pressed="${st.user === p.id}"><i></i>${p.id === 'family' ? 'All lines' : p.name + ' Line'}</button>`).join('')}</div>
      <div class="route"><div class="trunk"></div>${ev.map((e, k) => `<div class="stop${e.h < 7.7 ? ' past' : ''}${e === nx ? ' here' : ''}" style="--sc:${e.who.length ? per(e.who[0]).c : '#9333ea'}"><i></i><span class="tm">${e.t}</span><b>${e.title}</b>${e === nx ? '<em>Next stop</em>' : ''}</div>`).join('')}</div>
      <div class="net"><svg class="nl" viewBox="0 0 800 260" preserveAspectRatio="none"><path d="M40 60 H760" stroke="#14b8a6" stroke-width="12"/><path d="M40 200 H760" stroke="#f472b6" stroke-width="12"/><path d="M400 60 V200" stroke="#9333ea" stroke-width="12"/></svg>
      <div class="r r1">${r1.map(a => appBtn(a, 76)).join('')}</div><div class="r r2">${r2.map(a => appBtn(a, 76)).join('')}</div></div></div>`;
  },
  appliance() {
    const ppl = [FAMILY, ...PEOPLE], AN = [150, 200, 270, 340, 30];
    const cur = ppl.findIndex(p => p.id === st.user), ang = k => AN[k];
    const knob = ppl.map((p, k) => { const t = ang(k) * Math.PI / 180; return `<button type="button" class="kl" data-user="${p.id}" style="left:${180 + 138 * Math.cos(t) - 60}px;top:${175 + 138 * Math.sin(t) - 14}px;--pc:${p.id === 'family' ? '#9333ea' : p.c}" aria-pressed="${st.user === p.id}"><i></i>${p.name}</button>`; }).join('');
    return `<div class="h-ap"><div class="lcd"><div class="l1"><b>${DAY.time}</b><span>AM</span><em>${WX.now}°F</em></div><div class="l2">MON 14 DEC · SNOW 3PM · COAT HAT GLOVES</div></div>
      <div class="ap-mid"><div class="knobw">${knob}<div class="knob" style="--r:${ang(cur) - 270}deg"><i></i></div><span class="kt">WHO</span></div>
      <div class="leds"><h4>TODAY</h4>${myEvents().slice(0, 5).map(e => `<p><i style="--lc:${e.who.length ? per(e.who[0]).c : '#9333ea'}"></i><span>${e.t}</span>${e.title}</p>`).join('')}<p class="din"><i style="--lc:#f59e0b"></i><span>DINNER</span>Tacos · 6:00</p></div></div>
      <div class="ap-pad">${APPS.map(a => appBtn(a, 100)).join('')}</div><div class="vent">${Array.from({ length: 14 }, () => '<i></i>').join('')}</div></div>`;
  },
  comic() {
    const ev = myEvents();
    return `<div class="h-cm"><div class="cm-row1"><div class="burst"><b>MONDAY!</b><span>Dec 14 · ${DAY.time} AM</span></div>
      <button type="button" class="pnl wx" data-app="weather"><span class="cap">The forecast</span><b>BRRR! ${WX.now}°</b><span class="bub">Snow at 3! Coat, hat and gloves!</span></button></div>
      <div class="cm-who">${[FAMILY, ...PEOPLE].map(p => `<button type="button" data-user="${p.id}" style="--pc:${p.id === 'family' ? '#facc15' : p.c}" aria-pressed="${st.user === p.id}">${p.id === 'family' ? 'ALL' : p.name}</button>`).join('')}</div>
      <div class="cm-row2"><div class="pnl today"><span class="cap">${st.user === 'family' ? 'Today, at the Salois house...' : 'Today, ' + per(st.user).name + '...'}</span>${ev.slice(0, 5).map(e => `<p><b>${e.t}</b> ${e.title}</p>`).join('')}</div>
      <div class="pnl din"><span class="pow">TACO<br>NIGHT!</span></div></div>
      <div class="pnl notes"><span class="sb s1"><b>Abby:</b> Pizza night Friday!</span><span class="sb s2"><b>Mackenzie:</b> I fed the cat already :)</span></div>
      <div class="cm-ch">${myChores().map(([id, l]) => `<div class="pnl" style="--pc:${per(id).c}"><b>${per(id).name}</b><span>${left(id) ? left(id) + ' chore' + (left(id) > 1 ? 's' : '') + ' to go!' : 'ALL DONE!'}</span></div>`).join('')}</div>
      <div class="cm-apps">${APPS.map(a => appBtn(a, 100)).join('')}</div></div>`;
  },
  house() {
    const rooms = [['calendar', 'Office'], ['todos', 'Kids room'], ['notes', 'Hallway'], ['dinner', 'Kitchen'], ['shopping', 'Pantry'], ['recipes', 'Cookbooks'], ['chores', 'Laundry'], ['photos', 'Living room'], ['timers', 'Clock'], ['home', 'Garage'], ['scan', 'Front door'], ['weather', 'Roof']];
    const where = { jerry: 'Office', abby: 'Laundry', hope: 'Kids room', mackenzie: 'Kids room' };
    const R = rooms.slice(0, 9).map(([id, nm]) => { const a = APP(id); const here = PEOPLE.filter(p => where[p.id] === nm && (st.user === 'family' || st.user === p.id)); return `<button type="button" class="room" data-app="${id}" style="--ac:${a.col}">${icon(a, 66)}<b>${nm}</b><span>${a.name}</span><em>${here.map(p => `<i style="--pc:${p.c};--pi:${p.i}">${p.name[0]}</i>`).join('')}</em>${id === 'dinner' ? '<small>Tacos at 6</small>' : ''}</button>`; }).join('');
    return `<div class="h-hs"><div class="hs-sky"><div class="hs-t"><b>${DAY.time}</b><span>${DAY.long}</span></div><button type="button" class="hs-wx" data-app="weather">${glyph('weather', 44, '#1e3a5f')}<b>${WX.now}°</b><span>snow at 3</span></button>${Array.from({ length: 18 }, (_, i) => `<i class="fl" style="left:${(i * 47) % 790}px;top:${(i * 31) % 160 + 140}px"></i>`).join('')}</div>
      <div class="house"><div class="roof"><span>The Salois House</span></div><div class="rooms">${R}</div>
      <div class="ground">${rooms.slice(9).map(([id, nm]) => `<button type="button" class="room g" data-app="${id}" style="--ac:${APP(id).col}">${icon(APP(id), 56)}<b>${nm}</b></button>`).join('')}</div></div>
      <div class="hs-who">${[FAMILY, ...PEOPLE].map(p => avatar(p, 62)).join('')}<span>Next: ${(myEvents().find(e => e.h >= 7.7) || EVENTS[5]).t} ${(myEvents().find(e => e.h >= 7.7) || EVENTS[5]).title}</span></div></div>`;
  },
  y2k() {
    return `<div class="h-yk">${Array.from({ length: 14 }, (_, i) => `<i class="spk" style="left:${(i * 113) % 760 + 10}px;top:${(i * 197) % 1200 + 20}px;--s:${0.5 + (i % 4) * .3}">✦</i>`).join('')}
      <div class="yk-time">${DAY.time}</div><div class="yk-date">${DAY.long}</div>
      <div class="yk-who">${[FAMILY, ...PEOPLE].map(p => `<button type="button" class="charm" data-user="${p.id}" style="--pc:${p.id === 'family' ? '#c084fc' : p.c};--pi:${p.i}" aria-pressed="${st.user === p.id}"><i>${p.id === 'family' ? '★' : p.name[0]}</i><span>${p.name}</span></button>`).join('')}</div>
      <div class="cpsw"><button type="button" class="cps c1" data-app="weather"><b>${WX.now}°</b> snow at 3 · coat, hat, gloves</button><div class="cps c2">Tonight <b>Tacos</b></div><div class="cps c3">Next <b>${(myEvents().find(e => e.h >= 7.7) || EVENTS[5]).t} ${(myEvents().find(e => e.h >= 7.7) || EVENTS[5]).title}</b></div></div>
      <div class="yk-apps">${APPS.map(a => appBtn(a, 112)).join('')}</div></div>`;
  },
  zen() {
    const ev = myEvents();
    return `<div class="h-zn"><div class="zn-v">${DAY.long}</div>
      <div class="enso"><svg viewBox="0 0 400 400" width="400" height="400"><path d="M200 30 C 320 30 380 120 370 210 C 360 310 280 372 196 370 C 100 368 32 300 34 200 C 36 120 90 52 170 36" fill="none" stroke="var(--zink)" stroke-width="22" stroke-linecap="round" opacity=".9" style="filter:url(#wob)"/></svg><div><b>${DAY.time}</b><span>morning</span></div></div>
      <div class="zn-wx" data-app="weather" role="button" tabindex="0">${WX.now}° · snow after three · coat, hat, gloves</div>
      <div class="zn-who">${[FAMILY, ...PEOPLE].map(p => `<button type="button" class="seal" data-user="${p.id}" style="--pc:${p.id === 'family' ? '#b91c1c' : p.c}" aria-pressed="${st.user === p.id}"><i>${p.id === 'family' ? '家' : p.name[0]}</i><span>${p.name}</span></button>`).join('')}</div>
      <div class="zn-list">${ev.map(e => `<p><span>${e.t}</span>${e.title}</p>`).join('')}<p class="din"><span>evening</span>Tacos</p></div>
      <div class="zn-apps">${APPS.map(a => appBtn(a, 80)).join('')}</div></div>`;
  },
  glass() {
    const ev = myEvents().slice(0, 3);
    return `<div class="h-gl"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
      <div class="hero"><div class="clock">${DAY.time}</div><div class="date">${DAY.long}</div>
      <button type="button" class="wx" data-app="weather">${glyph('weather', 44, 'var(--u)')}<span><b>${WX.now}°</b> · ${WX.outfit}</span></button></div>
      <div class="who">${[FAMILY, ...PEOPLE].map(p => avatar(p, 72)).join('')}</div>
      <div class="cards"><div class="gc"><h4>Next up</h4>${ev.map(e => `<p><span>${e.t}</span>${e.title}</p>`).join('')}</div>
      <div class="gc"><h4>Tonight</h4><p class="bigt">Tacos</p><h4>Shopping</h4><p class="bigt">7 items</p></div></div>
      <div class="grid">${APPS.map(a => appBtn(a, 128)).join('')}</div></div>`;
  }
};

/* ---------- APP screens (shared content, styled per concept) ---------- */
function appHead(id) {
  const a = APP(id);
  return `<header class="ah"><button type="button" class="back" data-view="home" aria-label="Back to home">‹ Home</button>${icon(a, 64)}<h2>${a.name}</h2><span class="whoami">${avatar(per(st.user), 56)}</span></header>`;
}
const APPVIEW = {
  calendar: () => `<div class="ab"><h3>${DAY.long}</h3>${myEvents().map(e => `<div class="li ev" style="--pc:${e.who.length ? per(e.who[0]).c : '#9333ea'}"><span class="tm">${e.t}</span><b>${e.title}</b>${whoDots(e.who)}</div>`).join('')}<h3>Coming up</h3><div class="li ev" style="--pc:#9333ea"><span class="tm">Thu 24</span><b>Christmas Eve</b>${whoDots([])}</div><div class="li ev" style="--pc:#9333ea"><span class="tm">Fri 25</span><b>Christmas</b>${whoDots([])}</div><button type="button" class="big add">+ Add to the calendar</button></div>`,
  chores: () => `<div class="ab">${myChores().map(([id, l]) => `<section class="chs" style="--pc:${per(id).c};--pi:${per(id).i}"><h3>${per(id).name}<small>${l.filter(c => c[1]).length} of ${l.length} done</small></h3>${l.map(c => `<button type="button" class="tick${c[1] ? ' y' : ''}" data-tick><i></i>${c[0]}</button>`).join('')}</section>`).join('')}</div>`,
  dinner: () => `<div class="ab">${MENU.map((m, k) => `<div class="li${k === 0 ? ' hl' : ''}"><span class="tm">${m[0]}</span><b>${m[1]}</b>${k === 0 ? '<em>Tonight</em>' : ''}</div>`).join('')}<button type="button" class="big add">Pick from recipes</button></div>`,
  shopping: () => `<div class="ab"><button type="button" class="scanhint" data-app="scan">${glyph('scan', 40, 'var(--u)')}<span><b>Scan an empty box</b> under the screen to add it</span></button>${SHOP.map(s => `<button type="button" class="li shop" data-tick style="--pc:${per(s[1]).c}"><i class="box"></i><b>${s[0]}</b><span class="tm">${s[2]}</span><span class="by">${per(s[1]).name}</span></button>`).join('')}<button type="button" class="big add">+ Add an item</button></div>`,
  todos: () => `<div class="ab">${TODOS.map(t => `<button type="button" class="li shop" data-tick style="--pc:${t[1] ? per(t[1]).c : '#9333ea'}"><i class="box"></i><b>${t[0]}</b><span class="by">${t[1] ? per(t[1]).name : 'Everyone'}</span></button>`).join('')}</div>`,
  notes: () => `<div class="ab notes">${NOTES.map((n, k) => `<div class="nt${n[2] ? ' pin' : ''}" style="--pc:${per(n[0]).c};--r:${[-2, 1.5, -1][k]}deg"><small>${per(n[0]).name}${n[2] ? ' · pinned' : ''}</small><p>${n[1]}</p></div>`).join('')}<button type="button" class="big add">+ Write a note</button></div>`,
  weather: () => `<div class="ab"><div class="wxbig"><div class="tmp">${WX.now}°<small>feels ${WX.feels}°</small></div><div><b>${WX.sky}</b><br>High ${WX.hi}° · Low ${WX.lo}°</div></div>
    <div class="outfit"><h3>${st.user === 'family' ? 'What to wear today' : 'What ' + per(st.user).name + ' should wear'}</h3><div class="wear"><span class="w">🧥</span><b>${WX.outfit}</b></div><div class="wear"><span class="w">🥾</span><b>${WX.extra}</b><em>Snow ${WX.snow}% after 3 PM</em></div></div>
    <div class="hrs">${WX.hours.map(h => `<div><small>${h[0]}</small><b>${h[1]}°</b><span>${h[2]}</span></div>`).join('')}</div></div>`,
  photos: () => `<div class="ab phg">${[0, 1, 2, 3, 4, 0].map((n, k) => `<div class="ph">${scene((n + k) % 5)}</div>`).join('')}<p class="cap">Sample photos. Real ones come from the photo card in the Pi.</p></div>`,
  recipes: () => `<div class="ab">${RECIPES.map(r => `<div class="li"><b>${r}</b><span class="by">Add to a day ›</span></div>`).join('')}</div>`,
  timers: () => `<div class="ab tim"><div class="tmr"><b>12:30</b><span>Tacos in the oven</span></div><div class="tmr soft"><b>4:00</b><span>Eggs</span></div><button type="button" class="big add">+ New timer</button></div>`,
  scan: () => `<div class="ab scan"><div class="scn">${glyph('scan', 120, 'var(--u)', 1.6)}<h3>Hold an item under the screen</h3><p>The scanner is in the chin, just below.</p><div class="arrow">↓</div></div><div class="last"><small>Last scan</small><b>Cheerios, 18 oz</b><span>Added to shopping by Mackenzie</span></div></div>`,
  home: () => `<div class="ab hc">${HOMECTL.map(h => `<div class="tile"><small>${h[0]}</small><b>${h[1]}</b><span>${h[2]}</span></div>`).join('')}<p class="cap">Home controls arrive with Home Assistant, later.</p></div>`
};

/* ---------- SCREENSAVER layouts ---------- */
const photos = () => `<div class="photos">${[0, 1, 2, 3, 4].map(n => `<div class="pf${n === st.photo ? ' on' : ''}">${scene(n)}</div>`).join('')}</div>`;
const SAVER = {
  bloom: () => `${photos()}<div class="sv-bloom"><div class="t"><b>${DAY.time}</b><span>${DAY.long}</span></div>
    <div class="bar"><div>${glyph('weather', 34, '#fff')}<span><b>${WX.now}°</b> ${WX.outfit}</span></div><div>${glyph('dinner', 34, '#fff')}<span>Tonight <b>Tacos</b></span></div>
    <div>${glyph('calendar', 34, '#fff')}<span>Next <b>4:15 Dance</b></span></div></div></div>`,
  ribbons: () => `${photos()}<div class="sv-rib"><div class="t"><b>${DAY.time}</b><span>${DAY.short} · ${WX.now}° · ${WX.outfit}</span></div>
    ${PEOPLE.map(p => { const ne = EVENTS.find(e => e.who.includes(p.id)); const l = CHORES[p.id].filter(c => !c[1]).length; return `<div class="r${st.user === p.id ? ' me' : ''}" style="--pc:${p.c};--pi:${p.i}"><b>${p.name}</b><span>${ne ? ne.t + ' ' + ne.title : 'Free day'}</span><em>${l ? l + ' chores' : 'done'}</em></div>`; }).join('')}
    <div class="r fam"><b>Dinner</b><span>Tacos at 6</span></div></div>`,
  timeline: () => `${photos()}<div class="sv-tl"><div class="t"><b>${DAY.time}</b><span>${DAY.long}</span></div>
    <div class="wx"><b>${WX.now}°</b><span>${WX.outfit}<br>${WX.extra}</span></div>
    <div class="ag">${EVENTS.slice(1).map(e => `<p><span>${e.t}</span>${e.title}${whoDots(e.who)}</p>`).join('')}</div></div>`,
  magnets: () => `<div class="sv-mag"><div class="pol" style="--r:-3deg">${photos()}<span class="cap">Lake trip, summer</span></div>
    <div class="note n1" style="--sc:#fde68a"><b>${DAY.time}</b><span>${DAY.short}</span></div>
    <div class="note n2" style="--sc:#ddd6fe"><b>${WX.now}°</b><span>${WX.outfit}</span></div>
    <div class="note n3" style="--sc:#fbcfe8"><b>Tonight</b><span>Tacos</span></div>
    <div class="note n4" style="--sc:#ccfbf1"><b>Today</b><span>4:15 Dance · 3:30 Pickup</span></div></div>`,
  poster: () => `${photos()}<div class="sv-po"><div class="c k"><b>${DAY.time}</b><span>Mon · Dec 14</span></div><div class="c c1"><i class="sun"></i><b>${WX.now}°</b><span>Coat · hat · gloves</span></div><div class="c c2"><small>Tonight</small><b>Tacos</b></div><div class="c c3"><small>Next</small><b>4:15 Dance</b></div></div>`,
  planner: () => `<div class="sv-pl"><div class="pl-photo"><i class="tape t1"></i><i class="tape t2"></i>${photos()}</div>
    <div class="pl-note"><b>Monday, Dec 14 · ${DAY.time}</b><p>${glyph('calendar', 34, '#1e1b4b', 2)} <mark style="--hc:#a78bfa">4:15 Dance</mark> · 3:30 Pickup</p><p>${glyph('dinner', 34, '#1e1b4b', 2)} Dinner: <mark style="--hc:#f472b6">Tacos!</mark></p><p>${glyph('weather', 34, '#1e1b4b', 2)} ${WX.now}° and snow later: <mark style="--hc:#14b8a6">coat, hat, gloves</mark></p></div></div>`,
  pixel: () => `${photos()}<div class="sv-px"><div class="hud"><b>${DAY.time}</b><span>${WX.now}°</span></div><div class="pbox dlg"><span class="tag">FRIDGE</span><p>Today: 4:15 Dance, 3:30 Pickup.</p><p>Tonight's feast: TACOS!</p><p>${WX.now}° and snow later. Equip coat, hat and gloves!</p><i class="nx">▼</i></div></div>`,
  orbit: () => `${photos()}<div class="sv-or"><div class="ring"><b>${DAY.time}</b><span>${DAY.short}</span></div><span class="moon m1">${WX.now}° · coat, hat, gloves</span><span class="moon m2">Tonight · Tacos</span><span class="moon m3">4:15 · Dance</span></div>`,
  chalk: () => `<div class="sv-ck"><div class="board"><div class="pin">${photos()}</div><p class="n1">${DAY.time} · Monday</p><p class="n2">Tonight: Tacos!</p><p class="n3">${WX.now}° · snow at 3 → coat, hat, gloves</p><p class="n4">4:15 Dance · 3:30 Pickup</p></div><div class="tray"><i></i><i></i><b></b></div></div>`,
  garden: () => `${photos()}<div class="sv-gd"><div class="t"><b>${DAY.time}</b><span>${DAY.long}</span></div><div class="meadow"></div><div class="sign"><b>Today</b><span>4:15 Dance · 3:30 Pickup</span><span>Tonight: Tacos</span><span>${WX.now}° · coat, hat, gloves</span></div></div>`,
  news: () => `<div class="sv-nw"><div class="mast"><span>Mon., Dec. 14</span><span>${DAY.time} AM</span><span>${WX.now}°</span></div><h1 class="nw-title">The Salois Daily</h1><div class="nw-photo">${photos()}</div><p class="nw-cap">Family photo of the day. Sample image.</p><h2>Tacos Tonight; Snow Expected at 3</h2><p class="dek">Dance at 4:15, pickup at 3:30. Bundle up: coat, hat and gloves.</p></div>`,
  metro: () => `${photos()}<div class="sv-mt"><div class="board"><div class="br"><span>${DAY.time}</span><span>${WX.now}°F</span></div><div class="br sm"><span>NEXT</span><span>4:15 DANCE</span></div><div class="br sm"><span>DINNER</span><span>TACOS 6:00</span></div><div class="br sm"><span>WEAR</span><span>COAT HAT GLOVES</span></div></div></div>`,
  appliance: () => `${photos()}<div class="sv-ap"><div class="lcd"><div class="l1"><b>${DAY.time}</b><span>AM</span><em>${WX.now}°F</em></div><div class="l2">NEXT 4:15 DANCE · DINNER TACOS · COAT HAT GLOVES</div></div></div>`,
  comic: () => `<div class="sv-cm"><div class="pnl cph"><span class="cap">Meanwhile, at the Salois house...</span>${photos()}<span class="bub cb1">Tacos tonight!</span><span class="bub cb2">Dance at 4:15!</span></div><div class="burst sm"><b>${WX.now}°!</b><span>coat · hat · gloves</span></div><div class="pnl tm"><b>${DAY.time}</b></div></div>`,
  house: () => `<div class="sv-hs"><div class="frame">${photos()}</div><div class="tbl"><div class="card"><b>${DAY.time} · Monday</b><span>4:15 Dance · Tacos at 6</span><span>${WX.now}° · coat, hat, gloves</span></div></div></div>`,
  y2k: () => `${photos()}<div class="sv-yk"><div class="yk-time">${DAY.time}</div><span class="stk k1">✦ ${WX.now}° coat + hat ✦</span><span class="stk k2">Tacos tonight ♥</span><span class="stk k3">4:15 Dance ★</span></div>`,
  zen: () => `<div class="sv-zn"><div class="zp">${photos()}</div><div class="haiku"><p>Snow after three,</p><p>tacos warm at six,</p><p>dance at four fifteen.</p></div><div class="zt">${DAY.time} · ${WX.now}° · coat, hat, gloves</div></div>`,
  glass: () => `${photos()}<div class="sv-gl"><div class="clk">${DAY.time}</div><div class="dt">${DAY.long}</div>
    <div class="row"><span>${glyph('weather', 30, '#fff')} ${WX.now}° · ${WX.outfit}</span><span>${glyph('dinner', 30, '#fff')} Tacos</span><span>${glyph('calendar', 30, '#fff')} 4:15 Dance</span></div></div>`
};

function render() {
  theme();
  let h;
  if (st.view === 'home') h = HOME[C.home]();
  else if (st.view === 'saver') h = `<div class="saver" data-view="home" role="button" tabindex="0" aria-label="Wake the screen">${SAVER[C.home]()}<span class="tap">Tap to wake</span></div>`;
  else h = `<div class="appv">${appHead(st.view)}${APPVIEW[st.view]()}</div>`;
  scr.innerHTML = h;
  document.querySelectorAll('[data-show]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.show === st.view || (b.dataset.show === 'apps' && !['home', 'saver'].includes(st.view)))));
  document.querySelectorAll('.side [data-user]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.user === st.user)));
}

document.addEventListener('click', e => {
  const u = e.target.closest('[data-user]'); if (u) { st.user = u.dataset.user; render(); return; }
  const a = e.target.closest('[data-app]'); if (a) { st.view = a.dataset.app; render(); return; }
  const v = e.target.closest('[data-view]'); if (v) { st.view = v.dataset.view; render(); return; }
  const s = e.target.closest('[data-show]'); if (s) { st.view = s.dataset.show === 'apps' ? C.demoApp : s.dataset.show; render(); return; }
  const t = e.target.closest('[data-tick]'); if (t) { t.classList.toggle('y'); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.click(); } });

/* sheet of all apps in this style */
function buildSheet() { $('#sheet').innerHTML = APPS.map(a => `<div class="si">${icon(a, 64)}<span>${a.name}</span></div>`).join(''); }
buildSheet();
window.setConcept = cfg => { C = cfg; st.view = 'home'; buildSheet(); render(); fit(); };
$('#who').innerHTML = [FAMILY, ...PEOPLE].map(p => `<button type="button" data-user="${p.id}" style="--pc:${p.c};--pi:${p.i}" aria-pressed="false">${p.name}</button>`).join('');

/* scale the device to fit */
const stage = $('#stage'), dev = $('#dev');
function fit() {
  const w = stage.clientWidth - 32, h = Math.max(560, Math.min(window.innerHeight - 40, 980));
  const k = Math.min(w / 420, h / 740, 1.35);
  dev.style.transform = `scale(${k})`;
  stage.style.height = Math.ceil(740 * k + 60) + 'px';
}
const ro = new ResizeObserver(fit); ro.observe(stage); fit();

/* photo crossfade on the screensaver */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
setInterval(() => {
  if (st.view !== 'saver' || still) return;
  st.photo = (st.photo + 1) % 5;
  document.querySelectorAll('.pf').forEach((p, k) => p.classList.toggle('on', k === st.photo));
}, 5000);

const start = location.hash.slice(1);
if (start === 'saver' || APP(start)) st.view = start;
render();
}
