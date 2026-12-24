/* Family Hub OS "Alpha - Bloom" (started as 0.0.1).
   One page, tap-only, built for the 800 x 1280 portrait fridge screen.
   Phones (0.0.8) run this same page: index.html adds the class "phone" and phone.css
   rearranges it. PHONE below covers the few things that behave differently there.
   Everything is saved on the Pi through the small API in apps/server. */
'use strict';

/* ================= basics ================= */
const scr = document.getElementById('scr');
const viewEl = document.getElementById('view');
const layerEl = document.getElementById('layer');
const PHONE = document.documentElement.classList.contains('phone');
const FAMILY = { id: 'family', name: 'Family', colour: '#9333ea', ink: '#ffffff' };
const GRAD = 'linear-gradient(135deg,#14b8a6,#9333ea 40%,#a78bfa 70%,#f472b6)';
const PAL = ['#14b8a6', '#9333ea', '#a78bfa', '#f472b6'];
const APPS = {
  calendar: ['Calendar', PAL[0]], chores: ['Chores', PAL[1]], dinner: ['Dinner', PAL[2]], shopping: ['Shopping', PAL[3]],
  todos: ['To-dos', PAL[0]], notes: ['Notes', PAL[1]], weather: ['Weather', PAL[2]], recipes: ['Recipes', PAL[1]],
  timers: ['Timers', PAL[0]], scan: ['Scan', PAL[1]], photos: ['Photos', PAL[2]], apps: ['All apps', PAL[3]],
  school: ['Before school', '#f472b6'], countdowns: ['Countdowns', PAL[0]], dog: ['Dog', PAL[1]], meds: ['Meds', PAL[2]], settings: ['Settings', '#6b5b8a'],
};
const GRID = ['calendar', 'chores', 'dinner', 'shopping', 'todos', 'recipes', 'weather', 'school'];
const DOCK = ['timers', 'scan', 'photos', 'apps'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

let S = null;            // everything saved on the Pi
let W = null;            // last weather forecast
let photos = [];         // screensaver photo urls
const ui = { view: 'home', who: 'family', whoAt: 0, page: {}, edit: false, sheet: null, toast: null, saver: false, cal: { offset: 0, filter: [] }, dinnerOffset: 0 };
let lastTouch = Date.now();

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const gl = (n, size = 28, col = 'currentColor', w = 2.2) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[n] || ''}</svg>`;
const person = (id) => (S.people.find((p) => p.id === id) || FAMILY);
const pc = (id) => person(id).colour;

/* ================= dates ================= */
const pad = (n) => String(n).padStart(2, '0');
const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const todayKey = () => key(new Date());
const dogDay = () => key(new Date(Date.now() - 4 * 3600e3));   // dog meals reset at 4 AM
const t12 = (hhmm) => { if (!hhmm) return 'All day'; let [h, m] = hhmm.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${pad(m)} ${ap}`; };
const t12s = (hhmm) => (hhmm ? t12(hhmm).replace(' AM', '').replace(' PM', '') : 'All day');
const clockNow = () => { const d = new Date(); let h = d.getHours() % 12 || 12; return { hm: `${h}:${pad(d.getMinutes())}`, ap: d.getHours() >= 12 ? 'PM' : 'AM' }; };
const longDate = (d) => `${DAYS_LONG[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
const dayDiff = (a, b) => Math.round((fromKey(key(b)) - fromKey(key(a))) / 864e5);

function eventsOn(k, filter) {
  const d = fromKey(k);
  return S.events.filter((e) => {
    if (filter && filter.length && !(e.who || []).some((w) => filter.includes(w)) && (e.who || []).length) return false;
    if ((e.skip || []).includes(k)) return false;
    if (e.date === k) return true;
    if (!e.repeat || e.repeat === 'none' || k < e.date) return false;
    const s = fromKey(e.date);
    if (e.repeat === 'weekly') return s.getDay() === d.getDay();
    if (e.repeat === 'biweekly') return s.getDay() === d.getDay() && Math.round((d - s) / 864e5) % 14 === 0;
    if (e.repeat === 'monthly') return s.getDate() === d.getDate();
    if (e.repeat === 'yearly') return s.getDate() === d.getDate() && s.getMonth() === d.getMonth();
    return false;
  }).sort((a, b) => (a.time || '00:00').localeCompare(b.time || '00:00'));
}
const choresFor = (pid, k) => S.chores.filter((c) => c.who === pid && (!(c.days || []).length || c.days.includes(fromKey(k).getDay())));
const choreDone = (cid, k) => S.choreLog.find((l) => l.choreId === cid && l.date === k);
const dinnerOn = (k) => S.dinners.filter((d) => d.date === k).sort((a, b) => b.updated.localeCompare(a.updated))[0];
function nextCountdowns() {
  const now = new Date(); const t = fromKey(key(now));
  return S.countdowns.map((c) => {
    let d = new Date(c.year || now.getFullYear(), c.month - 1, c.day);
    if (c.yearly && d < t) d = new Date(now.getFullYear() + 1, c.month - 1, c.day);
    return { ...c, when: d, days: dayDiff(t, d) };
  }).filter((c) => c.days >= 0).sort((a, b) => a.days - b.days);
}
const dogMeal = (meal, day = dogDay()) => S.dogMeals.find((m) => m.date === day && m.meal === meal);

/* ================= weather ================= */
const wxIcon = (c) => (c == null ? 'weather' : c <= 1 ? 'sun' : c <= 48 ? 'cloud' : (c >= 71 && c <= 77) || c === 85 || c === 86 ? 'snow' : 'rain');
const wxText = (c) => ({ 0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Cloudy', 45: 'Fog', 48: 'Fog' })[c] ||
  (c >= 51 && c <= 57 ? 'Drizzle' : c >= 61 && c <= 67 ? 'Rain' : c >= 71 && c <= 77 ? 'Snow' : c >= 80 && c <= 82 ? 'Showers' : c >= 85 && c <= 86 ? 'Snow showers' : c >= 95 ? 'Thunderstorms' : '');
function wxToday() {
  const d = W && W.data; if (!d || !d.hourly) return null;
  const tk = todayKey(); const h = d.hourly; const hours = [];
  h.time.forEach((t, i) => { if (t.startsWith(tk)) hours.push({ hour: Number(t.slice(11, 13)), temp: h.temperature_2m[i], feels: h.apparent_temperature[i], rain: h.precipitation_probability[i] || 0, snow: h.snowfall[i] || 0, code: h.weather_code[i], uv: h.uv_index[i] || 0 }); });
  return { now: d.current, hours, hi: d.daily.temperature_2m_max[0], lo: d.daily.temperature_2m_min[0], code: d.daily.weather_code[0],
    tomorrow: d.daily.temperature_2m_max[1] != null ? { hi: d.daily.temperature_2m_max[1], lo: d.daily.temperature_2m_min[1], code: d.daily.weather_code[1] } : null };
}
function whatToWear(wx, offset = 0) {
  if (!wx) return null;
  const school = wx.hours.filter((x) => (x.hour >= 7 && x.hour < 8) || (x.hour >= 15 && x.hour < 16));
  const src = school.length ? school : wx.hours;
  const feels = Math.min(...src.map((x) => x.feels)) + offset;
  const rain = Math.max(...src.map((x) => x.rain)); const snow = src.some((x) => x.snow > 0); const uv = Math.max(...wx.hours.map((x) => x.uv));
  const outfit = feels >= 75 ? 'Shorts and a T-shirt' : feels >= 60 ? 'T-shirt, bring a light layer' : feels >= 45 ? 'Hoodie or light jacket' : feels >= 32 ? 'Winter coat' : 'Winter coat, hat and gloves';
  const extras = []; if (rain >= 40) extras.push('rain jacket'); if (snow) extras.push('snow boots'); if (uv >= 6) extras.push('sunscreen');
  return { outfit, extras, text: outfit + (extras.length ? ', ' + extras.join(', ') : '') };
}

/* ================= before school ================= */
const SCHOOL_KIDS = ['mackenzie'];
const BIG_ICONS = ['mackenzie'];
const SCHOOL_ICONS = ['shirt', 'tooth', 'comb', 'bottle', 'backpack', 'lunch', 'coat', 'boot', 'glove', 'jacket', 'shoe', 'hat', 'sunscreen', 'star'];
function schoolWeather() {
  const wx = wxToday();
  if (wx && wx.hours.length) {
    const morning = wx.hours.filter((h) => h.hour >= 7 && h.hour < 9); const src = morning.length ? morning : wx.hours;
    const feels = Math.round(Math.min(...src.map((h) => h.feels)));
    const kind = feels < 45 ? 'cold' : feels < 60 ? 'mild' : 'warm';
    return { kind, feels, text: `${kind === 'cold' ? 'Cold' : kind === 'mild' ? 'Cool' : 'Warm'} morning, feels like ${feels}°` };
  }
  const m = new Date().getMonth();
  const kind = [10, 11, 0, 1, 2].includes(m) ? 'cold' : [3, 9].includes(m) ? 'mild' : 'warm';
  return { kind, feels: null, text: `No forecast yet, using ${kind === 'cold' ? 'winter' : kind === 'mild' ? 'spring and fall' : 'summer'} clothes` };
}
const schoolItems = (who, kind = schoolWeather().kind) => S.schoolItems.filter((i) => i.who === who && (!(i.when || []).length || i.when.includes(kind))).sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.created.localeCompare(b.created));
const schoolDone = (itemId, who, k = todayKey()) => S.schoolLog.find((l) => l.itemId === itemId && l.who === who && l.date === k);
const schoolProgress = (who) => { const items = schoolItems(who); return { done: items.filter((i) => schoolDone(i.id, who)).length, total: items.length }; };
const schoolMorning = () => { const n = new Date(); const m = n.getHours() * 60 + n.getMinutes(); return n.getDay() >= 1 && n.getDay() <= 5 && m >= 300 && m < 570; };

/* ================= server ================= */
async function api(method, path, body) {
  const res = await fetch(path, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status}`);
  return res.json();
}
const create = async (c, data) => { const r = await api('POST', `/api/c/${c}`, data); await load(); return r; };
const patch = async (c, id, data) => { const r = await api('PATCH', `/api/c/${c}/${id}`, data); await load(); return r; };
const remove = async (c, id) => { await api('DELETE', `/api/c/${c}/${id}`); await load(); };
let pageVersion = null;  // the version this page was opened with
let updated = false;     // the Pi now runs another version, so this page is out of date
function sawVersion(v) { pageVersion ??= v; updated = v !== pageVersion; }
async function load() { S = await api('GET', '/api/state'); sawVersion(S.version); render(); }
// Waits for Home or the lock screen, so an update never interrupts someone. Asks the server first,
// because reloading while it is down would leave the fridge on a browser error page.
let reloading = false;
async function reloadWhenFree(idle) {
  if (!updated || reloading || ui.sheet || !(ui.saver || (ui.view === 'home' && idle > 10e3))) return;
  reloading = true;
  try {
    if ((await fetch('/')).ok && (ui.saver || (ui.view === 'home' && !ui.sheet))) {
      if (ui.saver) sessionStorage.setItem('fh.saver', '1');
      return location.reload();
    }
  } catch { /* the server is still starting: try again shortly */ }
  setTimeout(() => { reloading = false; }, 5000);
}
async function loadWeather() { try { W = await api('GET', '/api/weather'); } catch { /* keep last */ } render(); }
async function loadPhotos() { try { photos = (await api('GET', '/api/photos')).photos; } catch { photos = []; } }
let es = null;
function live() {
  if (es) es.close();
  es = new EventSource('/api/live');
  let t = null;
  es.onmessage = (m) => { const msg = JSON.parse(m.data); const k = msg.kind; if (k === 'hello') return sawVersion(msg.version); if (k === 'scan') return onScan(msg.scan); if (k === 'scans') return loadScans().catch(() => {}); clearTimeout(t); t = setTimeout(() => (k === 'weather' ? loadWeather() : load()), 120); };
}

/* ================= theme + building blocks ================= */
function applyTheme() {
  const tid = ui.view === 'school' && !SCHOOL_KIDS.includes(ui.who) ? SCHOOL_KIDS[0] : ui.who;
  const p = person(tid);
  const fam = tid === 'family';
  scr.style.setProperty('--u', p.colour);
  scr.style.setProperty('--ui', p.ink);
  scr.style.setProperty('--us', fam ? '#f3ecfd' : `color-mix(in srgb,${p.colour} 14%,#fff)`);
  scr.style.setProperty('--ug', fam ? GRAD : `linear-gradient(135deg,${p.colour},color-mix(in srgb,${p.colour} 55%,#fff))`);
}
const ic = (app, size = 92) => `<span class="ic sq" style="--ac:${ui.who === 'family' || app === 'school' ? APPS[app][1] : 'var(--u)'};width:${size}px;height:${size}px">${gl(app, Math.round(size * 0.5), '#fff')}</span>`;
function av(pid, size = 84, on = false, fs) {
  if (pid === 'family') return `<span class="av fam${on ? ' on' : ''}" style="--pc:#9333ea;width:${size}px;height:${size}px"><i></i></span>`;
  const p = person(pid);
  return `<span class="av${on ? ' on' : ''}" style="--pc:${p.colour};--pi:${p.ink};width:${size}px;height:${size}px;font-size:${fs || Math.round(size * 0.38)}px">${esc(p.name[0])}</span>`;
}
const dots = (ids) => (ids || []).map((x) => `<span class="dot" style="--pc:${pc(x)}"></span>`).join('');
const btn = (act, inner, cls = '', args = {}) => `<button type="button" class="${cls}" data-a="${act}"${Object.entries(args).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')}>${inner}</button>`;
function header(app, title, extra = '', back = 'home', backLabel = 'Home') {
  return `<div class="ah">${btn('go', gl('left', 26, 'currentColor', 3) + `<span class="bl">${backLabel}</span>`, 'back', { v: back })}${ic(app, 64)}<h2>${esc(title || APPS[app][0])}</h2>${extra}${btn('go', av(ui.who, 64), '', { v: 'home' })}</div>`;
}
const addBtn = (act, label = 'Add') => btn(act, gl('plus', 26, 'currentColor', 3) + `<span class="bl">${label}</span>`, 'pill on');
const editBtn = () => btn('toggleEdit', ui.edit ? 'Done' : gl('trash', 28, 'currentColor', 2.4), 'pill' + (ui.edit ? ' on' : ''), {}).replace('class="pill', `aria-label="Delete items" style="${ui.edit ? '' : 'width:64px;padding:0;justify-content:center'}" class="pill`);
const xBtn = (act, args) => btn(act, gl('trash', 28, '#b91c1c', 2.4), 'x', args);
function paged(list, per, k) {
  if (PHONE && k !== 'photos') per = Math.max(1, list.length); // phones scroll instead of turning pages
  const pages = Math.max(1, Math.ceil(list.length / per));
  const pg = Math.min(ui.page[k] || 0, pages - 1);
  return { items: list.slice(pg * per, pg * per + per), pager: pages > 1 ? `<div class="pager">${btn('page', gl('up', 34, 'currentColor', 3), 'pg', { k, d: -1 })}Page ${pg + 1} of ${pages}${btn('page', gl('down', 34, 'currentColor', 3), 'pg', { k, d: 1 })}</div>` : '' };
}
const pagerFix = (html, k, pages) => html; // (kept simple: buttons are disabled by bounds in the action)

/* ================= toast + who ================= */
let toastTimer = null;
function toast(text, undo) {
  ui.toast = { text, undo };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { ui.toast = null; renderLayer(); }, 6000);
  renderLayer();
}
let whoThen = null;
function needPerson(title, then) {
  if (ui.who !== 'family' && Date.now() - ui.whoAt < 120000) return then(ui.who);
  if (ui.who !== 'family') return then(ui.who);
  whoThen = then;
  ui.sheet = { type: 'who', title };
  renderLayer();
}
function setWho(id) { ui.who = id; ui.whoAt = Date.now(); if (PHONE) localStorage.setItem('fh.who', id); applyTheme(); }

/* ================= text entry (on-screen keyboard) ================= */
function openText(o) {
  ui.sheet = { type: 'text', text: o.value || '', caps: !o.value, num: false, ...o };
  renderLayer();
}
function keyboard(go) {
  const s = ui.sheet;
  const rows = s.num ? ['1234567890', '-/:;()$&@"', '.,?!\''] : ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
  const k = (c) => btn('key', s.num || s.caps ? esc(c) : esc(c.toLowerCase()), 'k', { c: s.num || s.caps ? c : c.toLowerCase() });
  return `<div class="kb"><div class="kr">${[...rows[0]].map(k).join('')}</div><div class="kr">${[...rows[1]].map(k).join('')}</div>
<div class="kr">${btn('caps', s.num ? '' : gl('up', 26, 'currentColor', 3), 'k d' + (s.caps ? ' go' : ''), {}).replace('class="k d', 'style="flex-basis:100px" class="k d')}${[...rows[2]].map(k).join('')}${btn('bksp', gl('left', 26, 'currentColor', 3), 'k d').replace('class="k d"', 'style="flex-basis:100px" class="k d"')}</div>
<div class="kr">${btn('num', s.num ? 'ABC' : '123', 'k d').replace('class="k d"', 'style="flex-basis:110px" class="k d"')}${btn('key', '', 'k w', { c: ' ' })}${btn('textDone', esc(go || 'Done'), 'k go').replace('class="k go"', 'style="flex-basis:170px" class="k go"')}</div></div>`;
}
const sugHTML = (s) => { const x = (s.suggest ? s.suggest(s.text) : []).slice(0, 6); return x.length ? `<p class="eyebrow">Tap one, or keep typing</p><div class="sug">${x.map((t) => btn('sugPick', gl('plus', 22, 'var(--u)', 3) + esc(t), '', { v: t })).join('')}</div>` : ''; };
// Phones type with their own keyboard. The sheet sits at the top so that keyboard never covers it.
function phoneTextSheet() {
  const s = ui.sheet;
  const attrs = `id="ptext" class="field" placeholder="${esc(s.placeholder || '')}" maxlength="${s.max || 200}" autocapitalize="sentences" autocomplete="off" enterkeyhint="done" aria-label="${esc(s.title)}"${s.plain ? ' autocorrect="off" spellcheck="false"' : ''}`;
  return `<div class="sheet txt"><div class="shd"><h3>${esc(s.title)}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
${s.max ? `<textarea ${attrs} rows="3">${esc(s.text)}</textarea><span class="sm" id="pcount">${s.text.length} / ${s.max}</span>` : `<input ${attrs} value="${esc(s.text)}">`}
<div id="pextra">${s.extra ? s.extra() : ''}</div>${btn('textDone', esc(s.go || 'Done'), 'big')}<div id="psug">${sugHTML(s)}</div></div>`;
}
let textShown = null;
// Redraws around the text box, never the box itself: replacing it would close the phone's keyboard.
function refreshPhoneText() {
  const s = ui.sheet;
  document.getElementById('psug').innerHTML = sugHTML(s);
  document.getElementById('pextra').innerHTML = s.extra ? s.extra() : '';
  const c = document.getElementById('pcount'); if (c) c.textContent = `${s.text.length} / ${s.max}`;
  layerEl.querySelector('.toast')?.remove();
  if (ui.toast) layerEl.insertAdjacentHTML('beforeend', toastHTML());
}
layerEl.addEventListener('input', (e) => { if (e.target.id !== 'ptext') return; lastTouch = Date.now(); ui.sheet.text = e.target.value; refreshPhoneText(); });
layerEl.addEventListener('keydown', (e) => { if (e.target.id === 'ptext' && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); A.textDone(); } });
function textSheet() {
  if (PHONE) return phoneTextSheet();
  const s = ui.sheet;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${esc(s.title)}</h3>${s.max ? `<span class="sm">${s.text.length} / ${s.max}</span>` : btn('closeSheet', 'Cancel', 'pill')}</div>
<div class="field">${s.text ? esc(s.text) : `<span class="ph">${esc(s.placeholder || '')}</span>`}<span class="caret"></span></div>
${sugHTML(s)}
${s.extra ? s.extra() : ''}${keyboard(s.go)}</div>`;
}

/* ================= views ================= */
const V = {};

V.home = () => {
  const now = new Date(); const tk = todayKey(); const c = clockNow(); const fam = ui.who === 'family'; const p = person(ui.who);
  const wx = wxToday(); const wear = wx && whatToWear(wx, fam ? 0 : (p.warmCold || 0));
  const wxCard = wx ? btn('go', `${gl(wxIcon(wx.now.weather_code), 44, '#fff', 2)}<span><b>${Math.round(wx.now.temperature_2m)}°</b> <span class="f">feels ${Math.round(wx.now.apparent_temperature)}°</span><p>${esc(wear.text)}</p></span>`, 'wx', { v: 'weather' })
    : btn('go', `${gl('weather', 44, '#fff', 2)}<span><b style="font-size:30px">Weather</b><p>Tap to set your town</p></span>`, 'wx', { v: 'weather' });
  const people = ['family', ...S.people.map((x) => x.id)].map((id) => btn('who', `${av(id, 84, id === ui.who)}<span>${esc(person(id).name)}</span>`, 'pp', { id })).join('');
  let today;
  const din = dinnerOn(tk);
  const pinned = S.notes.filter((n) => n.pinned && !expired(n)).sort((a, b) => b.updated.localeCompare(a.updated))[0];
  if (fam) {
    const evs = eventsOn(tk); const nowHM = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const upcoming = evs.filter((e) => !e.time || e.time >= nowHM);
    const shown = (upcoming.length ? upcoming : evs).slice(0, 3);
    today = `<button type="button" class="gcard today" data-a="go" data-v="calendar"><h3>Today <small>${evs.length ? `${evs.length} event${evs.length > 1 ? 's' : ''}` : 'Tap to open the calendar'}</small></h3>
${shown.map((e) => `<div class="row"><span class="tm">${t12(e.time)}</span><span class="ti">${esc(e.title)}</span><span class="ds">${e.who && e.who.length ? dots(e.who) : '<span class="dot" style="--pc:#9333ea"></span>'}</span></div>`).join('') || '<div class="row"><span class="ti" style="color:#8b7da6">Nothing on the calendar today</span></div>'}
${schoolMorning() ? `<div class="row">${gl('school', 28, 'var(--u)')}<span class="ti">Before school: <b>${SCHOOL_KIDS.map((k) => { const p = schoolProgress(k); return `${esc(person(k).name)} ${p.done === p.total ? 'ready' : p.done + '/' + p.total}`; }).join(' · ')}</b></span></div>` : ''}
<div class="row din">${gl('dinner', 28, 'var(--u)')}<span class="ti">Tonight: <b>${din ? esc(din.title) : 'not planned yet'}</b></span>${evs.length > 3 ? `<span class="sm">+${evs.length - 3} more</span>` : ''}</div>
${pinned ? `<div class="row">${gl('pin', 28, '#ca8a04')}<span class="ti"><b style="color:color-mix(in srgb,${pc(pinned.from)} 60%,#000)">${esc(person(pinned.from).name)}:</b> ${esc(pinned.text)}</span></div>` : ''}</button>`;
  } else {
    const evs = eventsOn(tk).filter((e) => !(e.who || []).length || e.who.includes(ui.who)).slice(0, 2);
    const ch = choresFor(ui.who, tk); const left = ch.filter((x) => !choreDone(x.id, tk)).length;
    const forMe = S.notes.filter((n) => !expired(n) && (n.to || []).includes(ui.who)).length;
    today = `<div class="gcard today"><h3>${esc(p.name)}'s day <small>${ch.length ? `${left} of ${ch.length} chores left` : 'No chores today'}</small></h3>
${evs.map((e) => `<div class="row"><span class="tm">${t12(e.time)}</span><span class="ti">${esc(e.title)}</span><span class="ds">${dots(e.who)}</span></div>`).join('') || '<div class="row"><span class="ti" style="color:#8b7da6">No events today</span></div>'}
<div class="din" style="display:grid;grid-template-columns:1fr 1fr;column-gap:14px">${ch.slice(0, 4).map((x) => { const d = choreDone(x.id, tk); return btn('tickChore', `<span class="ring${d ? ' y' : ''}" style="width:34px;height:34px;--pc:var(--u)">${d ? gl('check', 20, 'var(--ui)', 3.4) : ''}</span><span class="t">${esc(x.title)}</span>`, 'tk' + (d ? ' done' : ''), { id: x.id }).replace('class="tk', 'style="height:44px;font-size:22px" class="tk'); }).join('')}</div>
${SCHOOL_KIDS.includes(ui.who) && schoolMorning() ? (() => { const sp = schoolProgress(ui.who); return btn('go', `${gl('school', 28, 'var(--u)')}<span class="ti">Before school: <b>${sp.done === sp.total ? 'all ready!' : sp.done + ' of ' + sp.total + ' done'}</b></span>`, 'row', { v: 'school' }).replace('class="row"', 'class="row" style="width:100%;text-align:left"'); })() : ''}
<div class="row">${gl('dinner', 28, 'var(--u)')}<span class="ti">Tonight: <b>${din ? esc(din.title) : 'not planned yet'}</b></span>${forMe ? `<span class="sm">${gl('notes', 22, 'var(--u)')} ${forMe} note${forMe > 1 ? 's' : ''} for you</span>` : ''}</div></div>`;
  }
  const cd = nextCountdowns()[0];
  const bf = dogMeal('breakfast'); const dn = dogMeal('dinner');
  const nudge = !dn && now.getHours() * 60 + now.getMinutes() >= 18 * 60 + 30;
  const dogTile = (meal, rec, label) => btn('dog', `<b>${gl('dog', 26, rec ? '#15803d' : 'var(--u)')} ${label}</b><span${rec ? '' : ' style="color:#5b4d78"'}>${rec ? `Fed · ${esc(person(rec.by).name)} ${t12(rec.at).replace(/ (AM|PM)/, '')}` : 'Not yet'}</span>`, 'dogt' + (rec ? ' fed' : '') + (meal === 'dinner' && nudge ? ' nudge' : ''), { meal });
  const timer = runningTimers()[0];
  return `<div class="home" style="position:absolute;inset:0">
${timer ? `<span class="tchip" data-timer="${timer.id}">${esc(timer.name)} ${fmtLeft(timer)}</span>` : ''}<span class="ver">Family Hub OS ${esc(S.version)} · Alpha</span>
<div class="top"><div><div class="clock">${c.hm}<small>${c.ap}</small></div><div class="date">${longDate(now)}</div></div>${wxCard}</div>
<div class="people">${people}</div>
${today}
<div class="mini">${cd ? btn('go', `${ic('countdowns', 64)}<b>${cd.days}</b><span>${cd.days === 0 ? 'Today is' : cd.days === 1 ? 'day to' : 'days to'}<br>${esc(cd.name)}</span>`, 'cd', { v: 'countdowns' }) : btn('go', `${ic('countdowns', 64)}<span>Add a<br>countdown</span>`, 'cd', { v: 'countdowns' })}
${dogTile('breakfast', bf, 'Breakfast')}${dogTile('dinner', dn, 'Dinner')}</div>
<div class="grid">${GRID.map((a) => btn('go', `${ic(a, 96)}<span>${APPS[a][0]}</span>`, 'app', { v: a })).join('')}</div>
<div class="dock">${DOCK.map((a) => btn('go', `${ic(a, 96)}<span>${APPS[a][0]}</span>`, 'app', { v: a })).join('')}</div></div>`;
};

V.apps = () => {
  const g = (title, apps) => `<p class="eyebrow">${title}</p><div class="agrid">${apps.map((a) => btn('go', `${ic(a, 96)}<span style="display:flex;align-items:center;gap:6px">${APPS[a][0]}${a === 'meds' ? gl('lock', 20, '#6b5b8a', 2.6) : ''}</span>`, 'app', { v: a })).join('')}</div>`;
  return header('apps', 'All apps') + `<div class="ab" style="gap:16px">${g('Every day', GRID)}${g('Kitchen and family', ['notes', 'timers', 'scan', 'photos', 'countdowns', 'dog', 'meds', 'settings'])}<p class="foot" style="margin-top:auto">Every app is one tap from Home. Back is always top left.</p></div>`;
};

/* ----- calendar ----- */
V.calendar = () => {
  const start = addDays(fromKey(todayKey()), ui.cal.offset * 7 - ((new Date().getDay() + 6) % 7)); // weeks start Monday
  const f = ui.cal.filter;
  const rows = [...Array(7)].map((_, i) => {
    const d = addDays(start, i); const k = key(d); const evs = eventsOn(k, f);
    const din = dinnerOn(k);
    const chips = evs.map((e) => `<span class="ev${(e.who || []).length ? '' : ' fam'}" style="--pc:${(e.who || []).length ? pc(e.who[0]) : '#9333ea'}"><i>${t12s(e.time)}</i>${esc(e.title)}</span>`).join('') +
      (din ? `<span class="ev fam"><i>${gl('dinner', 20, '#6b21a8')}</i>${esc(din.title)}</span>` : '');
    return btn('calDay', `<span class="dl"><small>${DAYS[d.getDay()]}</small><b>${d.getDate()}</b></span><span class="evs">${chips || '<span class="none">Nothing planned</span>'}</span>`, 'day' + (k === todayKey() ? ' now' : ''), { k });
  }).join('');
  const end = addDays(start, 6);
  const filt = `<div class="flt"><span class="sm" style="font-weight:900">Show</span>${['family', ...S.people.map((p) => p.id)].map((id) => btn('calFilter', av(id, 56, id === 'family' ? !f.length : f.includes(id), 22), '', { id })).join('')}<span class="sm" style="margin-left:auto">${f.length ? f.map((x) => person(x).name).join(', ') : 'Everyone'}</span></div>`;
  return header('calendar', 'Calendar', addBtn('addEvent')) + `<div class="ab" style="gap:10px">
<div class="top2"><p class="h3" style="flex:1">${MONTHS[start.getMonth()].slice(0, 3)} ${start.getDate()} to ${start.getMonth() !== end.getMonth() ? MONTHS[end.getMonth()].slice(0, 3) + ' ' : ''}${end.getDate()}</p>
${ui.cal.offset ? btn('calWeek', 'This week', 'pill', { d: 0 }) : ''}${btn('calWeek', gl('left', 32, 'currentColor', 3), 'pg', { d: -1 })}${btn('calWeek', gl('right', 32, 'currentColor', 3), 'pg', { d: 1 })}</div>
${filt}${rows}<p class="foot" style="margin-top:auto">Tap a day to see it, add to it or delete an event.</p></div>`;
};

/* ----- chores ----- */
V.chores = () => {
  const tk = todayKey();
  const cards = S.people.map((p) => {
    const items = choresFor(p.id, tk); const done = items.filter((c) => choreDone(c.id, tk)).length;
    const ticks = items.map((c) => { const d = choreDone(c.id, tk); return `<div style="display:flex;align-items:center;gap:8px;min-width:0">${btn('tickChore', `<span class="ring${d ? ' y' : ''}" style="--pc:${p.colour}">${d ? gl('check', 26, p.ink, 3.4) : ''}</span><span class="t">${esc(c.title)}</span>`, 'tk' + (d ? ' done' : ''), { id: c.id })}${ui.edit ? xBtn('delChore', { id: c.id }) : ''}</div>`; }).join('');
    const stars = items.map((_, i) => gl('star', 24, i < done ? '#eab308' : '#d9d0ea', 2)).join('');
    return `<div class="pcard" style="--pc:${p.colour}"><div class="hd">${av(p.id, 52, false, 22)}<b>${esc(p.name)}</b><span class="stars">${stars}</span><span class="sm">${items.length ? `${done} of ${items.length}` : 'Free day'}</span></div><div class="tk2">${ticks}</div></div>`;
  }).join('');
  return header('chores', 'Chores', editBtn() + addBtn('addChore')) + `<div class="ab" style="gap:12px"><p class="h3">${longDate(new Date())}</p>${cards}<p class="foot" style="margin-top:auto">Tap a circle to tick it. Chores reset every night at midnight.</p></div>`;
};

/* ----- shopping ----- */
V.shopping = () => {
  const tab = ui.shopTab || 'need';
  // 0.0.6: pinned items are bought every time. Ticking one never moves it to Got it;
  // it stays on To get (pinned first) and just shows when it was last bought.
  const need = S.shopping.filter((s) => !s.got).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || a.created.localeCompare(b.created));
  const got = S.shopping.filter((s) => s.got).sort((a, b) => b.updated.localeCompare(a.updated));
  const list = tab === 'need' ? need : got;
  const { items, pager } = paged(list, 8, 'shop' + tab);
  const rows = items.map((s) => `<div class="lrow">${btn('tickShop', `<span class="box${s.got ? ' y' : ''}">${s.got ? gl('check', 26, person(s.by).ink, 3.4) : ''}</span>${s.pinned ? `<span class="spin">${gl('pin', 24, '#a16207', 2.6)}</span>` : ''}<b>${esc(s.title)}</b>${s.qty && s.qty !== '1' ? `<span class="qty">${esc(s.qty)}</span>` : ''}${s.pinned ? `<span class="every">${esc(lastGotLabel(s))}</span>` : `<span class="by">${esc(person(s.by).name)}</span>`}`, 'li' + (s.got ? ' done' : ''), { id: s.id }).replace('class="li', `style="--pc:${pc(s.by)}" class="li`)}${ui.edit && !s.got ? btn('pinShop', gl('pin', 28, s.pinned ? '#fff' : '#a16207', 2.6), 'pinb' + (s.pinned ? ' on' : ''), { id: s.id }).replace('<button', `<button aria-label="${s.pinned ? 'Unpin' : 'Pin'} ${esc(s.title)}"`) : ''}${ui.edit ? xBtn('delShop', { id: s.id }) : ''}</div>`).join('');
  return header('shopping', 'Shopping', editBtn()) + `<div class="ab">
<div class="seg">${btn('shopTab', `To get · ${need.length}`, tab === 'need' ? 'on' : '', { v: 'need' })}${btn('shopTab', `Got it · ${got.length}`, tab === 'got' ? 'on' : '', { v: 'got' })}</div>
${rows || `<div class="empty">${gl('shopping', 80, 'var(--u)', 1.6)}${tab === 'need' ? 'The list is empty.' : 'Nothing ticked yet.'}</div>`}
${pager}<div style="margin-top:auto;display:flex;flex-direction:column;gap:12px">${tab === 'got' && got.length ? btn('clearGot', gl('trash', 26, 'currentColor') + 'Clear ticked items', 'ghost', {}).replace('class="ghost"', 'class="ghost" style="flex:none"') : ''}
${btn('addShop', gl('plus', 32, '#fff', 3) + 'Add an item', 'big')}</div></div>`;
};

/* ----- to-dos ----- */
V.todos = () => {
  const tk = todayKey(); const wk = key(addDays(new Date(), 7));
  const f = ui.todoFilter || 'family';
  const open = S.todos.filter((t) => (!t.done || t.doneDate === tk) && (f === 'family' || t.who === f || !t.who));
  const grp = (t) => (t.due && t.due <= tk ? 'Today' : t.due && t.due <= wk ? 'This week' : t.due ? 'Later' : 'Someday');
  const order = ['Today', 'This week', 'Later', 'Someday'];
  const sorted = open.sort((a, b) => order.indexOf(grp(a)) - order.indexOf(grp(b)) || (a.due || '9').localeCompare(b.due || '9'));
  const { items, pager } = paged(sorted, 8, 'todos');
  let last = ''; let rows = '';
  for (const t of items) {
    const g = grp(t); if (g !== last) { rows += `<p class="eyebrow" style="margin-top:4px">${g}</p>`; last = g; }
    const late = t.due && t.due < tk && !t.done;
    const dueTag = t.due ? `<span class="tag${late ? ' warn' : ''}">${t.due === tk ? 'Today' : late ? 'Late' : DAYS[fromKey(t.due).getDay()] + ' ' + fromKey(t.due).getDate()}</span>` : '';
    rows += `<div class="lrow">${btn('tickTodo', `<span class="box${t.done ? ' y' : ''}">${t.done ? gl('check', 26, '#fff', 3.4) : ''}</span><b>${esc(t.title)}</b>${dueTag}<span class="by">${t.who ? esc(person(t.who).name) : 'Anyone'}</span>`, 'li' + (t.done ? ' done' : ''), { id: t.id }).replace('class="li', `style="--pc:${t.who ? pc(t.who) : '#9333ea'}" class="li`)}${btn('editTodo', gl('edit', 28, 'currentColor'), 'pg', { id: t.id }).replace('class="pg"', 'class="pg" aria-label="Change"')}${ui.edit ? xBtn('delTodo', { id: t.id }) : ''}</div>`;
  }
  const filt = `<div class="flt"><span class="sm" style="font-weight:900">Show</span>${['family', ...S.people.map((p) => p.id)].map((id) => btn('todoFilter', av(id, 56, id === f, 22), '', { id })).join('')}</div>`;
  return header('todos', 'To-dos', editBtn() + addBtn('addTodo')) + `<div class="ab" style="gap:10px">${filt}${rows || `<div class="empty">${gl('todos', 80, 'var(--u)', 1.6)}Nothing to do. Nice!</div>`}${pager}<p class="foot" style="margin-top:auto">Ticked items leave the list tomorrow.</p></div>`;
};

/* ----- notes ----- */
const expired = (n) => !n.pinned && n.until && n.until < todayKey();
V.notes = () => {
  const tab = ui.noteTab || 'all';
  let list = S.notes.filter((n) => !expired(n));
  if (tab === 'me') list = list.filter((n) => ui.who !== 'family' && (n.to || []).includes(ui.who));
  if (tab === 'pinned') list = list.filter((n) => n.pinned);
  list.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.created.localeCompare(a.created));
  const { items, pager } = paged(list, 6, 'notes' + tab);
  const cards = items.map((n, i) => {
    const hearts = Object.keys(n.hearts || {}).filter((k) => n.hearts[k]);
    const to = (n.to || []).length ? n.to.map((x) => person(x).name).join(', ') : 'everyone';
    return `<div class="nt${n.pinned ? ' pin' : ''}" style="--pc:${pc(n.from)};--r:${[-1.4, 1.1, .9, -1, .7, -.7][i % 6]}deg">${ui.edit ? xBtn('delNote', { id: n.id }) : ''}<small>${n.pinned ? gl('pin', 20, '#a16207', 2.4) : ''}${esc(person(n.from).name)} to ${esc(to)}</small><p>${esc(n.text)}</p>
<span class="ft">${btn('pinNote', n.pinned ? 'Unpin' : n.until ? 'Until ' + DAYS[fromKey(n.until).getDay()] : 'Pin', 'tag', { id: n.id })}${btn('heartNote', gl('heart', 24, '#db2777', 2.4) + hearts.map((h) => `<span class="dot" style="--pc:${pc(h)};width:16px;height:16px"></span>`).join(''), 'hb', { id: n.id })}</span></div>`;
  }).join('');
  return header('notes', 'Notes', editBtn() + addBtn('addNote', 'Write')) + `<div class="ab">
<div class="seg">${btn('noteTab', 'All notes', tab === 'all' ? 'on' : '', { v: 'all' })}${btn('noteTab', 'For me', tab === 'me' ? 'on' : '', { v: 'me' })}${btn('noteTab', 'Pinned', tab === 'pinned' ? 'on' : '', { v: 'pinned' })}</div>
${cards ? `<div class="board">${cards}</div>` : `<div class="empty">${gl('notes', 80, 'var(--u)', 1.6)}${tab === 'me' && ui.who === 'family' ? 'Tap your face on Home first to see notes for you.' : 'No notes yet. Tap Write to leave one.'}</div>`}
<div style="margin-top:auto">${pager}</div></div>`;
};

/* ----- dinner ----- */
V.dinner = () => {
  const tk = todayKey(); const start = addDays(fromKey(tk), ui.dinnerOffset * 7);
  const tonight = dinnerOn(tk);
  const rows = [...Array(7)].map((_, i) => {
    const d = addDays(start, i); const k = key(d); const m = dinnerOn(k);
    return btn('pickDinner', `<span class="d">${DAYS[d.getDay()]} ${d.getDate()}</span>${m ? `<b>${esc(m.title)}</b>${k === tk ? '<span class="tag">Tonight</span>' : ''}` : `<span class="em">Nothing yet, tap to pick</span>${gl('plus', 30, 'var(--u)', 3)}`}`, 'dl2' + (k === tk ? ' t' : ''), { k });
  }).join('');
  return header('dinner', 'Dinner') + `<div class="ab">
<div class="hero" style="display:flex;align-items:center;gap:24px">${`<span class="ic" style="width:110px;height:110px;border-radius:30px;background:rgba(255,255,255,.22)">${gl('dinner', 64, '#fff', 2)}</span>`}
<div><p style="font-size:24px;font-weight:800;opacity:.95">Tonight</p><p style="font-size:56px;font-weight:900;line-height:1.05">${tonight ? esc(tonight.title) : 'Not planned yet'}</p></div></div>
<div class="top2"><p class="h3" style="flex:1">${ui.dinnerOffset ? 'Week of ' + MONTHS[start.getMonth()].slice(0, 3) + ' ' + start.getDate() : 'Next 7 days'}</p>${btn('dinnerWeek', gl('left', 32, 'currentColor', 3), 'pg', { d: -1 })}${btn('dinnerWeek', gl('right', 32, 'currentColor', 3), 'pg', { d: 1 })}</div>
${rows}<p class="foot" style="margin-top:auto">Tap a day to choose or change dinner. It shows on Home and the screensaver.</p></div>`;
};

/* ----- recipes ----- */
const FOOD = [['#fde68a', '#f59e0b'], ['#fecaca', '#ef4444'], ['#bbf7d0', '#16a34a'], ['#fed7aa', '#ea580c'], ['#e9d5ff', '#9333ea'], ['#bae6fd', '#0284c7']];
const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const rcard = (r, act = 'openRecipe', sub) => { const [a, b] = FOOD[hash(r.title) % 6]; return btn(act, `<span class="im" style="background:linear-gradient(160deg,${a},${b})">${gl('dinner', 54, '#fff', 2)}</span><b>${esc(r.title)}</b><span class="sm">${esc(sub ?? ((r.ingredients || []).length ? r.ingredients.length + ' ingredients' : 'No ingredients yet'))}</span>`, 'rc', { id: r.id, t: r.title }); };
V.recipes = () => {
  const list = [...S.recipes].sort((a, b) => a.title.localeCompare(b.title));
  const { items, pager } = paged(list, 6, 'recipes');
  return header('recipes', 'Recipes', editBtn() + addBtn('addRecipe')) + `<div class="ab">
${items.length ? `<div class="rgrid">${items.map((r) => `<div style="position:relative;display:flex;flex-direction:column">${rcard(r)}${ui.edit ? `<span style="position:absolute;right:10px;top:10px">${xBtn('delRecipe', { id: r.id })}</span>` : ''}</div>`).join('')}</div>` : `<div class="empty">${gl('recipes', 80, 'var(--u)', 1.6)}No recipes yet. Tap Add to start the Make Again list.</div>`}
<div style="margin-top:auto">${pager}</div></div>`;
};
V.recipe = () => {
  const r = S.recipes.find((x) => x.id === ui.recipeId); if (!r) { ui.view = 'recipes'; return V.recipes(); }
  const onList = new Set(S.shopping.filter((s) => !s.got).map((s) => s.title.toLowerCase()));
  const have = ui.have || {};
  const ing = (r.ingredients || []).map((t, i) => `<div style="display:flex;align-items:center;gap:12px">${btn('haveIng', `<span class="box${have[i] ? ' y' : ''}" style="width:38px;height:38px">${have[i] ? gl('check', 22, '#fff', 3.4) : ''}</span>${esc(t)}`, '', { i }).replace('class=""', 'style="display:flex;align-items:center;gap:14px;height:56px;font-size:24px;font-weight:800;flex:1;min-width:0"')}${onList.has(t.toLowerCase()) ? '<span class="tag">On the list</span>' : ''}</div>`).join('');
  const missing = (r.ingredients || []).filter((t, i) => !have[i] && !onList.has(t.toLowerCase()));
  const [a, b] = FOOD[hash(r.title) % 6];
  return header('recipes', r.title, '', 'recipes', 'Recipes') + `<div class="ab">
<div style="height:160px;border-radius:30px;background:linear-gradient(160deg,${a},${b});display:grid;place-items:center;flex:none">${gl('dinner', 90, '#fff', 1.8)}</div>
<div class="card" style="display:flex;flex-direction:column;gap:2px;overflow:hidden"><div class="shd"><p class="h3">Ingredients</p>${btn('addIng', gl('plus', 22, 'currentColor', 3) + 'Add', 'pill')}</div><p class="sm">Tick what we already have. The rest can go on the shopping list.</p>${ing || '<p class="sm" style="padding:16px 0">No ingredients yet.</p>'}</div>
<div style="display:flex;gap:14px;margin-top:auto">${btn('recipeMenu', gl('calendar', 30, '#fff') + 'Put on the menu', 'big').replace('class="big"', 'class="big" style="flex:1"')}${btn('recipeShop', gl('shopping', 28, 'currentColor') + `Add ${missing.length} missing`, 'ghost', {}).replace('class="ghost"', `class="ghost" style="height:88px"${missing.length ? '' : ' disabled'}`)}</div></div>`;
};

/* ----- before school ----- */
V.school = () => {
  const kid = SCHOOL_KIDS.includes(ui.who) ? ui.who : SCHOOL_KIDS.includes(ui.schoolKid) ? ui.schoolKid : SCHOOL_KIDS[0];
  const sw = schoolWeather(); const items = schoolItems(kid, sw.kind); const big = BIG_ICONS.includes(kid);
  const done = items.filter((i) => schoolDone(i.id, kid)).length;
  const tabs = SCHOOL_KIDS.map((k) => { const p = schoolProgress(k); return btn('schoolKid', `${av(k, 52, false, 22)}<span>${esc(person(k).name)}</span><small>${p.done === p.total && p.total ? 'Ready!' : p.done + ' of ' + p.total}</small>`, k === kid ? 'on' : '', { id: k }); }).join('');
  const tiles = items.map((i) => { const d = schoolDone(i.id, kid); return `<div class="stw">${btn('schoolTick', `<span class="si">${gl(i.icon || 'star', big ? 96 : 64, d ? '#fff' : 'var(--u)', 2)}</span><b>${esc(i.title)}</b>${d ? `<span class="ck">${gl('check', big ? 34 : 26, '#fff', 3.4)}</span>` : ''}`, 'st' + (d ? ' done' : '') + (big ? ' lg' : ''), { id: i.id, kid })}${ui.edit ? `<span class="sx">${xBtn('delSchool', { id: i.id })}</span>` : ''}</div>`; }).join('');
  const all = items.length && done === items.length;
  return header('school', 'Before school', btn('addSchool', gl('plus', 30, 'currentColor', 3), 'pill on', {}).replace('class="pill on"', 'class="pill on" aria-label="Add" style="width:64px;padding:0;justify-content:center"')) + `<div class="ab" style="gap:14px">
${SCHOOL_KIDS.length > 1 ? `<div class="kidtabs">${tabs}</div>` : `<div class="kidone">${av(kid, 64, false, 28)}<b>${esc(person(kid).name)}'s checklist</b><span class="sm">${done === items.length && items.length ? 'Ready!' : done + ' of ' + items.length + ' done'}</span></div>`}
<div class="wxnote">${gl(sw.kind === 'warm' ? 'sun' : sw.kind === 'mild' ? 'cloud' : 'snow', 30, 'var(--u)')}<span>${esc(sw.text)}${sw.kind === 'cold' ? ': coat, boots and gloves today' : sw.kind === 'mild' ? ': jacket and shoes today' : ': shoes and sunscreen today'}</span></div>
${all ? `<div class="hero" style="text-align:center;padding:22px"><p style="font-size:44px;font-weight:900">All ready for school!</p><p style="font-size:24px;font-weight:800">Great job, ${esc(person(kid).name)}!</p></div>` : ''}
<div class="sgrid${big ? ' lg' : ''}">${tiles || `<div class="empty">${gl('school', 80, 'var(--u)', 1.6)}No checklist yet. Tap Add.</div>`}</div>
<div style="margin-top:auto;display:flex;align-items:center;gap:14px"><p class="foot" style="flex:1;text-align:left">Tap a picture when it's done. Clothes change with the weather. Resets every night.</p>${btn('toggleEdit', ui.edit ? 'Done' : gl('trash', 24, 'currentColor', 2.4) + 'Remove items', 'pill' + (ui.edit ? ' on' : ''))}</div></div>`;
};

/* ----- countdowns ----- */
V.countdowns = () => {
  const list = nextCountdowns(); const first = list[0];
  const { items, pager } = paged(list.slice(1), 6, 'cd');
  const col = { Holiday: '#9333ea', Birthday: '#f472b6', Trip: '#14b8a6', School: '#a78bfa', Other: '#6b5b8a' };
  return header('countdowns', 'Countdowns', editBtn() + addBtn('addCountdown')) + `<div class="ab">
${first ? `<div class="hero" style="display:flex;align-items:center;gap:26px"><span style="font-size:140px;font-weight:900;line-height:.9;letter-spacing:-4px">${first.days}</span><span><span style="font-size:26px;font-weight:800">${first.days === 0 ? 'Today is' : first.days === 1 ? 'day until' : 'days until'}</span><br><b style="font-size:48px;font-weight:900;line-height:1.05">${esc(first.name)}</b><br><span style="font-size:24px;font-weight:800">${longDate(first.when)}</span></span></div>
<p class="sm">The nearest one shows on Home and on the screensaver.</p>` : ''}
<p class="eyebrow">Coming up</p>
${items.map((c) => `<div class="lrow"><div class="cdl" style="--pc:${col[c.kind] || '#9333ea'}"><span class="n">${c.days}<small>days</small></span><span style="flex:1"><b>${esc(c.name)}</b><span class="sm">${longDate(c.when)}</span></span><span class="tag">${esc(c.kind || 'Other')}</span></div>${ui.edit ? xBtn('delCountdown', { id: c.id }) : ''}</div>`).join('')}
${ui.edit && first ? `<div class="sm">${btn('delCountdown', 'Delete "' + esc(first.name) + '"', 'pill', { id: first.id })}</div>` : ''}
<div style="margin-top:auto">${pager}</div></div>`;
};

/* ----- dog ----- */
V.dog = () => {
  const name = S.settings.dogName || 'Dog'; const bf = dogMeal('breakfast'); const dn = dogMeal('dinner');
  const now = new Date(); const nudge = !dn && now.getHours() * 60 + now.getMinutes() >= 18 * 60 + 30;
  const tile = (meal, rec, label) => btn('dog', `<span class="ic" style="width:110px;height:110px;border-radius:50%;background:${rec ? '#22c55e' : '#f3ecfd'}">${rec ? gl('check', 64, '#fff', 3) : gl('dog', 64, 'var(--u)', 2)}</span><b>${label}</b><span style="font-size:24px;font-weight:800">${rec ? `Fed by ${esc(person(rec.by).name)} at ${t12(rec.at)}` : 'Not fed yet'}</span>`, 'meal' + (rec ? ' fed' : '') + (meal === 'dinner' && nudge ? ' nudge' : ''), { meal });
  const days = [...Array(14)].map((_, i) => key(addDays(fromKey(dogDay()), i - 13)));
  const paw = (ok) => gl('dog', 24, ok ? '#16a34a' : '#d9d0ea', 2.2);
  const week = days.slice(7); const counts = {};
  S.dogMeals.filter((m) => week.includes(m.date)).forEach((m) => { counts[m.by] = (counts[m.by] || 0) + 1; });
  return header('dog', name) + `<div class="ab">
<div style="display:flex;gap:18px">${tile('breakfast', bf, 'Breakfast')}${tile('dinner', dn, 'Dinner')}</div>
<p class="sm" style="text-align:center">One tap marks a meal fed. Tap again within 5 minutes to undo. Resets at 4 AM.</p>
<p class="h3" style="margin-top:6px">Last 14 days</p>
<div class="paws">${days.map((k) => `<div>${DAYS[fromKey(k).getDay()]}<span>${paw(dogMeal('breakfast', k))}${paw(dogMeal('dinner', k))}</span></div>`).join('')}</div>
<p class="h3" style="margin-top:6px">Who fed this week</p>
<div class="chips">${Object.keys(counts).length ? Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([id, n]) => `<span class="pill" style="box-shadow:inset 0 0 0 3px ${pc(id)}">${av(id, 40, false, 18)}${n}</span>`).join('') : '<span class="sm">No meals ticked yet this week.</span>'}</div></div>`;
};

/* ----- timers ----- */
const runningTimers = () => S.timers.filter((t) => !t.dismissed).sort((a, b) => leftMs(a) - leftMs(b));
const leftMs = (t) => (t.pausedLeft != null ? t.pausedLeft : t.endsAt - Date.now());
const fmtLeft = (t) => { const s = Math.max(0, Math.ceil(leftMs(t) / 1000)); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); return (h ? h + ':' + pad(m) : m) + ':' + pad(s % 60); };
const TEAS = [
  // name, °F, °C, seconds, colour, note
  ['White', 175, 80, 240, '#e7d9a8', '4 to 5 min'],
  ['Green', 175, 80, 150, '#7cb342', '2 to 3 min'],
  ['Yerba mate', 165, 74, 240, '#9ccc65', '3 to 5 min, never boiling'],
  ['Oolong', 195, 90, 180, '#c8a14a', '3 to 5 min'],
  ['Black', 205, 96, 240, '#8d4e2a', '3 to 5 min'],
  ['Chai', 212, 100, 300, '#b5651d', '5 min'],
  ['Pu-erh', 205, 96, 180, '#5d3a1a', '3 to 4 min'],
  ['Herbal', 212, 100, 360, '#e57373', '5 to 7 min'],
  ['Rooibos', 212, 100, 360, '#c0502e', '5 to 7 min'],
];
const fmtSec = (s) => (s % 60 ? `${Math.floor(s / 60)}:${pad(s % 60)}` : `${s / 60}`);
function teaRunning(cards) {
  return header('timers', 'Timers') + `<div class="ab">${cards}
<div class="seg">${btn('timerTab', 'Kitchen', '', { v: 'kitchen' })}${btn('timerTab', 'Tea', 'on', { v: 'tea' })}</div>
<p class="sm">Heat the water to the temperature, pour, then tap the tea to start its steep timer.</p>
<div class="teas">${TEAS.map(([n, f, c, sec, col, note]) => btn('startTea', `<span class="cup" style="background:${col}">${gl('tea', 34, '#fff', 2.2)}</span><span class="tn"><b>${n}</b><span class="tt">${f}°F <small>${c}°C</small></span><span class="sm">${note}</span></span><span class="go">${fmtSec(sec)}<small>min</small></span>`, 'tea', { n, s: sec })).join('')}</div></div>`;
}
V.timers = () => {
  const run = runningTimers();
  const nm = ui.timerName || 'Timer';
  const cards = run.map((t, i) => {
    const pct = t.total ? Math.max(0, Math.min(100, 100 - (leftMs(t) / t.total) * 100)) : 0; const col = PAL[i % 4];
    return `<div class="tmr"><span class="rg" style="background:conic-gradient(${col} 0 ${pct}%,#efe9f8 0)"><span>${gl('timers', 48, col, 2)}</span></span><div style="flex:1;min-width:0"><span class="nm">${esc(t.name)}</span><b data-timer="${t.id}">${fmtLeft(t)}</b><span class="sm">${t.pausedLeft != null ? 'Paused' : 'Done at ' + t12(`${pad(new Date(t.endsAt).getHours())}:${pad(new Date(t.endsAt).getMinutes())}`)}</span></div>
<div style="display:flex;flex-direction:column;gap:10px">${btn('pauseTimer', gl(t.pausedLeft != null ? 'play' : 'pause', 30, 'currentColor', 3), 'pg', { id: t.id })}${btn('stopTimer', gl('stop', 30, 'currentColor', 3), 'pg', { id: t.id })}</div></div>`;
  }).join('');
  if (ui.timerTab === 'tea') return teaRunning(run.map((t) => `<div class="tmr mini2"><span class="nm">${esc(t.name)}</span><b data-timer="${t.id}">${fmtLeft(t)}</b>${btn('pauseTimer', gl(t.pausedLeft != null ? 'play' : 'pause', 28, 'currentColor', 3), 'pg', { id: t.id })}${btn('stopTimer', gl('stop', 28, 'currentColor', 3), 'pg', { id: t.id })}</div>`).join(''));
  const names = ['Timer', 'Pizza', 'Pasta', 'Cookies', 'Eggs', 'Rice', 'Oven', 'Screen time'];
  return header('timers', 'Timers') + `<div class="ab">${cards}
<div class="seg">${btn('timerTab', 'Kitchen', 'on', { v: 'kitchen' })}${btn('timerTab', 'Tea', '', { v: 'tea' })}</div>
<p class="h3" style="margin-top:4px">Start a timer${run.length ? '' : ''}</p>
<div class="name">${names.map((n) => btn('timerName', esc(n), n === nm ? 'on' : '', { v: n })).join('')}</div>
<div class="pre">${(run.length > 1 ? [1, 3, 5, 10, 15, 20, 30, 60] : [1, 3, 5, 8, 10, 12, 15, 20, 25, 30, 45, 60]).map((m) => btn('startTimer', `${m}<small>min</small>`, '', { m })).join('')}</div>
<p class="foot" style="margin-top:auto">Timers keep running when you leave. No sound yet: the whole screen flashes when one is done.</p></div>`;
};

/* ----- weather ----- */
V.weather = () => {
  const loc = S.settings.weather; const wx = wxToday();
  if (!loc) return header('weather', 'Weather') + `<div class="ab"><div class="empty" style="flex:1">${gl('weather', 110, 'var(--u)', 1.6)}<p class="h3">Which town should the forecast use?</p><p class="sm">The forecast comes from Open-Meteo (free, no account). It updates every 30 minutes and keeps the last one if the internet drops.</p>${btn('setWeather', gl('search', 30, '#fff', 3) + 'Choose the town', 'big')}</div></div>`;
  if (!wx) return header('weather', 'Weather') + `<div class="ab"><div class="empty" style="flex:1">${gl('cloud', 100, 'var(--u)', 1.6)}<p class="h3">Getting the forecast for ${esc(loc.name)}…</p><p class="sm">If this stays here, the Pi may be offline.</p>${btn('setWeather', 'Change town', 'pill')}</div></div>`;
  const people = S.people.map((p) => { const w = whatToWear(wx, p.warmCold || 0); return `<div class="wear" style="--pc:${p.colour}">${av(p.id, 52, false, 22)}<span style="flex:1"><b>${esc(p.name)}</b><span class="sm">${esc(w.text)}</span></span></div>`; }).join('');
  const hrs = wx.hours.filter((h) => h.hour >= new Date().getHours()).filter((_, i) => i % 3 === 0).slice(0, 6);
  return header('weather', 'Weather', btn('setWeather', esc(loc.name.split(',')[0]), 'pill')) + `<div class="ab" style="gap:12px">
<div class="hero" style="display:flex;gap:26px;align-items:center"><span style="font-size:116px;font-weight:900;line-height:1;letter-spacing:-3px">${Math.round(wx.now.temperature_2m)}°</span><span style="font-size:24px;font-weight:800;line-height:1.35;flex:1">${esc(wxText(wx.now.weather_code))}<br>Feels like ${Math.round(wx.now.apparent_temperature)}°<br>High ${Math.round(wx.hi)}° · Low ${Math.round(wx.lo)}°</span>${gl(wxIcon(wx.now.weather_code), 90, '#fff', 1.6)}</div>
<p class="h3">What to wear for school</p><p class="sm" style="margin-top:-8px">Uses the colder of drop-off (7 to 8 AM) and pickup (3 to 4 PM).</p>${people}
<p class="h3" style="margin-top:4px">Today</p><div class="hrs">${hrs.map((h) => `<div>${t12(pad(h.hour) + ':00').replace(':00', '')}${gl(wxIcon(h.code), 30, 'var(--u)')}<b>${Math.round(h.temp)}°</b>${h.snow > 0 ? 'Snow' : h.rain >= 20 ? h.rain + '%' : esc(wxText(h.code)).split(' ')[0]}</div>`).join('')}</div>
<div style="display:flex;gap:12px;margin-top:auto"><span class="sm" style="flex:1">${wx.tomorrow ? `Tomorrow: ${Math.round(wx.tomorrow.lo)}° to ${Math.round(wx.tomorrow.hi)}°, ${esc(wxText(wx.tomorrow.code).toLowerCase())}` : ''}</span><span class="sm">Updated ${t12(new Date(W.fetched).toTimeString().slice(0, 5))}</span></div></div>`;
};

/* ----- photos ----- */
V.photos = () => {
  const { items, pager } = paged(photos, 6, 'photos');
  return header('photos', 'Photos') + `<div class="ab">
<div style="display:flex;gap:14px">${btn('startSaver', gl('play', 30, '#fff', 2.6) + 'Play slideshow', 'big').replace('class="big"', 'class="big" style="flex:1.4"')}${btn('rescan', gl('refresh', 28, 'currentColor') + 'Look for new', 'ghost', {}).replace('class="ghost"', 'class="ghost" style="height:88px"')}</div>
<p class="sm">${photos.length ? `${photos.length} photos in the slideshow. ${PHONE ? 'On the fridge it' : 'It'} starts by itself after ${S.settings.screensaverMinutes} minutes without a tap.` : 'No photos found on the Pi yet.'}</p>
<div class="pgrid">${items.map((u) => `<div class="pt"><img src="${esc(u)}" loading="lazy" alt=""></div>`).join('')}</div>${pager}</div>`;
};

/* ----- settings ----- */
V.settings = () => {
  const s = S.settings;
  const row = (act, icon, t, v, warn) => btn(act, `${gl(icon, 32, 'var(--u)')}${t}<span class="v"${warn ? ' style="color:#c2410c"' : ''}>${esc(v)}${gl('right', 24, '#8b7da6', 3)}</span>`, 'sr');
  return header('settings', 'Settings') + `<div class="ab" style="gap:12px">
<p class="eyebrow">Screen</p><div class="sg">${row('setSaver', 'photos', 'Screensaver after', s.screensaverMinutes + ' minute' + (s.screensaverMinutes > 1 ? 's' : ''))}${row('setNight', 'moon', 'Night mode', `${t12(s.nightOff)} to ${t12(s.nightOn)}`)}</div>
<p class="eyebrow">Family</p><div class="sg">${row('setDog', 'dog', "Dog's name", s.dogName || 'Dog', !s.dogName || s.dogName === 'Dog')}${row('go', 'countdowns', 'Birthdays and countdowns', 'Open', false).replace('data-a="go"', 'data-a="go" data-v="countdowns"')}</div>
<p class="eyebrow">Devices and data</p><div class="sg">${row('setWeather', 'weather', 'Weather town', s.weather ? s.weather.name : 'Not set yet', !s.weather)}${row('go', 'photos', 'Photos', photos.length + ' found').replace('data-a="go"', 'data-a="go" data-v="photos"')}</div>
<div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:16px 24px;margin-top:auto"><span class="sm">Family Hub OS ${esc(S.version)} · Alpha - Bloom<br>Saved on the Pi, backed up daily.</span>${btn('reload', 'Reload', 'pill')}</div></div>`;
};

/* ----- scan (0.1.2): the server reads the scanner in the chin and announces each barcode ----- */
let scans = { connected: false, recent: [] };
const SCAN_WAIT = 20e3;   // the "Add it?" card closes itself after this long without a tap
let scanTimer = null;
const TEST_WAIT = 15e3;   // "Test the scanner" gives up after this long without a scan
let scanTest = null; let testTimer = null; // null, 'wait' or 'failed'
function endTest(state = null) { clearTimeout(testTimer); scanTest = state; if (ui.view === 'scan') render(); }
async function loadScans() { scans = await api('GET', '/api/scans'); if (ui.view === 'scan') render(); }
const scanWhen = (at) => { const d = new Date(at); const k = key(d); return `${k === todayKey() ? 'Today' : k === key(addDays(new Date(), -1)) ? 'Yesterday' : `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`}, ${t12(`${pad(d.getHours())}:${pad(d.getMinutes())}`)}`; };
V.scan = () => {
  const { items, pager } = paged(scans.recent, scanTest === 'failed' ? 5 : 6, 'scan');
  const rows = items.map((r) => btn('scanOpen', `<b>${esc(r.name || 'New item: tap to name it')}</b><span class="by">${esc(scanWhen(r.at))}</span>`, 'li', { code: r.code })).join('');
  return header('scan', 'Scan') + `<div class="ab">
<div class="card scanst"><span class="ring${scans.connected ? ' y' : ''}">${scans.connected ? gl('check', 26, 'var(--ui)', 3.4) : ''}</span><span class="sm">${scans.connected ? `Scanner ready. Hold a barcode in front of it${PHONE ? ' at the fridge' : ', just below this screen'}.` : 'The scanner is not plugged in. Items scanned before are still here.'}</span></div>
${scanTest === 'failed' ? `<div class="card scanfail"><p class="h3">No scan arrived</p><p class="sm">${scans.connected ? 'The Hub sees the scanner but got no barcode in 15 seconds. Hold the box still, 2 to 8 inches away. If its light stays off, check the wiring and scan the setup codes again.' : "The Hub can't see the scanner. Check its USB plug and the wiring, and that the setup codes were scanned."}</p></div>` : ''}
${scanTest === 'wait' ? btn('scanTestStop', 'Waiting for a scan… tap to stop', 'ghost').replace('class="ghost"', 'class="ghost" style="flex:none"') : btn('scanTest', gl('scan', 28, 'currentColor') + (scanTest === 'failed' ? 'Test again' : 'Test the scanner'), 'ghost').replace('class="ghost"', 'class="ghost" style="flex:none"')}
${rows ? `<p class="eyebrow">Scanned lately. Tap one to add it again</p>${rows}${pager}` : `<div class="empty" style="flex:1">${gl('scan', 130, 'var(--u)', 1.6)}<p class="h3">Nothing scanned yet</p><p class="sm">Scan an empty box and the fridge asks who is adding it to Shopping.</p></div>`}</div>`;
};
function openScan(s) {
  clearTimeout(scanTimer);
  ui.sheet = { type: 'scan', ...s };
  const mine = ui.sheet;
  scanTimer = setTimeout(() => { if (ui.sheet === mine) { ui.sheet = null; renderLayer(); } }, SCAN_WAIT);
  renderLayer();
}
// The card opens on the fridge only. A phone just updates its Scan page, so nobody's phone is interrupted.
function onScan(s) {
  loadScans().catch(() => {});
  if (scanTest) { endTest(); if (PHONE) toast('The scanner works'); }
  if (PHONE || !S) return;
  if (!s.isNew) { if (ui.sheet && ui.sheet.type === 'scan' && ui.sheet.id === s.id) openScan(s); return; }
  if (ui.sheet && ui.sheet.type !== 'scan') return toast(`Scanned ${s.name || 'an item'}. Find it in Scan`);
  lastTouch = Date.now();
  if (ui.saver) stopSaver();
  openScan(s);
}
/* ----- meds: the Pi checks the PIN, and nothing here is kept once the list locks ----- */
const med = { token: null, rows: [], updated: null, pin: '', msg: '', busy: false };
const MED_IDLE = 2 * 60e3;
function lockMeds() {
  if (med.token) fetch('/api/meds/lock', { method: 'POST', headers: { 'X-Meds-Token': med.token } }).catch(() => {});
  Object.assign(med, { token: null, rows: [], updated: null, pin: '', msg: '' });
  if (ui.sheet && ui.sheet.med) ui.sheet = null;
  if (ui.toast && ui.toast.med) ui.toast = null;
}
function medToast(text) { toast(text); ui.toast.med = true; }
async function medApi(method, path, body) {
  const res = await fetch('/api/meds' + path, { method, headers: { 'Content-Type': 'application/json', 'X-Meds-Token': med.token || '' }, body: JSON.stringify(body || {}) });
  const out = await res.json();
  if (res.status === 401) { lockMeds(); med.msg = 'Locked again. Enter the PIN.'; render(); }
  return { status: res.status, ...out };
}
async function medSave(method, path, body, done) {
  const r = await medApi(method, path, body);
  if (r.status === 401) return;
  if (r.status !== 200) return toast('That was not saved. Try again.');
  if (!med.token) return; // locked while saving
  med.rows = r.rows; med.updated = r.updated; render(); medToast(done);
}
const shortDate = (k) => { const d = fromKey(k); return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()}`; };
function medUpdated() {
  if (!med.updated) return `<span>Last updated<b>No date yet</b></span>${btn('medDate', 'Add date', 'pill')}`;
  const days = Math.max(0, Math.round((fromKey(todayKey()) - fromKey(med.updated)) / 864e5));
  return `<span>Last updated<b>${shortDate(med.updated)} <i>${days === 0 ? 'today' : days === 1 ? 'yesterday' : days + ' days ago'}</i></b></span>${btn('medDate', 'Change', 'pill')}`;
}
function medCard(slot) {
  const am = slot === 'am'; const rows = med.rows.filter((r) => r.slot === slot).sort((a, b) => a.name.localeCompare(b.name));
  const { items, pager } = paged(rows, 4, 'med' + slot);
  return `<div class="mc"><div class="mh">${gl(am ? 'sun' : 'moon', 40, am ? '#d97706' : '#7c3aed', 2.4)}<b>${am ? 'AM' : 'PM'}</b>${btn('medAdd', gl('plus', 22, 'currentColor', 3) + 'Add', 'pill', { slot })}</div>
${items.length ? `<div class="mt"><span>Medication</span><span>Dosage</span></div>${items.map((r) => btn('medOpen', `<span>${esc(r.name)}</span>${r.dose.length <= 14 ? `<em class="one">${esc(r.dose)}</em>` : `<em>${esc(r.dose).replace(/(\d) (?=[a-z])/gi, '$1&nbsp;')}</em>`}`, 'mr', { id: r.id })).join('')}${pager}` : `<p class="sm" style="padding:6px 0 18px">Nothing in the ${am ? 'AM' : 'PM'} list yet.</p>`}</div>`;
}
V.meds = () => {
  if (med.token) return header('meds', 'Meds', btn('medLock', gl('lock', 24, 'currentColor', 2.6) + 'Lock', 'pill')) + `<div class="ab meds"><div class="mup">${medUpdated()}</div>${medCard('am')}${medCard('pm')}<p class="foot" style="margin-top:auto">Tap a medication to change or delete it. Locks when you leave.</p></div>`;
  return header('meds', 'Meds') + `<div class="ab"><div class="mpin">${gl('lock', 76, 'var(--u)', 2)}<p class="h3" role="status">${esc(med.msg || 'Enter the PIN')}</p>
<div class="mdots" aria-label="${med.pin.length} of 4 digits entered">${[0, 1, 2, 3].map((i) => `<i class="${i < med.pin.length ? 'y' : ''}"></i>`).join('')}</div>
<div class="mpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => btn('medKey', n, '', { n })).join('')}${btn('go', 'Cancel', 'n', { v: 'home' })}${btn('medKey', 0, '', { n: 0 })}${btn('medBack', 'Delete', 'n')}</div></div></div>`;
};

/* ================= sheets ================= */
const SHEETS = {};
SHEETS.who = () => `<div class="sheet"><span class="grab"></span><h3 style="text-align:center">${esc(ui.sheet.title || "Who's this?")}</h3>
<p class="sm" style="text-align:center">Tap your face. ${PHONE ? "You'll stay picked on this phone." : "You'll stay picked for 2 minutes."}</p>
<div class="whog">${S.people.map((p) => btn('whoPick', `${av(p.id, 120)}<span>${esc(p.name)}</span>`, '', { id: p.id })).join('')}</div>${btn('closeSheet', 'Cancel', 'ghost').replace('class="ghost"', 'class="ghost" style="flex:none"')}</div>`;
SHEETS.text = textSheet;
SHEETS.event = () => {
  const s = ui.sheet; const tk = todayKey();
  const dayChips = [...Array(7)].map((_, i) => { const k = key(addDays(fromKey(tk), i)); const d = fromKey(k); return btn('sheetSet', i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `${DAYS[d.getDay()]} ${d.getDate()}`, 'pill' + (s.date === k ? ' on' : ''), { f: 'date', v: k }); }).join('');
  const [h, m] = (s.time || '15:30').split(':').map(Number);
  const step = (f, d, label) => `<div class="step">${btn('timeStep', gl('up', 32, 'currentColor', 3), 'pg', { f, d: 1 })}<b>${label}</b>${btn('timeStep', gl('down', 32, 'currentColor', 3), 'pg', { f, d: -1 })}</div>`;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${s.onlyFrom ? 'Change just this day' : s.id ? 'Change event' : 'New event'}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
${btn('eventTitle', `${esc(s.title)} <span class="sm" style="margin-left:auto">Change</span>`, 'field')}
<p class="eyebrow">Who</p><div class="flt" style="gap:22px">${btn('sheetWho', av('family', 72, !s.who.length), '', { id: 'family' })}${S.people.map((p) => btn('sheetWho', av(p.id, 72, s.who.includes(p.id)), '', { id: p.id })).join('')}<span class="sm">Tap more than one</span></div>
<p class="eyebrow">Day</p><div class="chips">${dayChips}${s.date > key(addDays(fromKey(tk), 6)) ? `<span class="pill on">${DAYS[fromKey(s.date).getDay()]} ${MONTHS[fromKey(s.date).getMonth()].slice(0, 3)} ${fromKey(s.date).getDate()}</span>` : ''}${btn('dateJump', gl('right', 22, 'currentColor', 3) + 'Later', 'pill')}</div>
<p class="eyebrow">Time</p><div class="tsteps" style="display:flex;align-items:center;gap:22px">${s.time ? step('h', 1, h % 12 || 12) + '<b style="font-size:56px">:</b>' + step('m', 1, pad(m)) + step('ap', 1, h >= 12 ? 'PM' : 'AM') : '<p class="h3" style="flex:1">All day</p>'}
<div style="display:flex;flex-direction:column;gap:12px;margin-left:auto">${btn('sheetSet', 'All day', 'pill' + (s.time ? '' : ' on'), { f: 'allday', v: '1' })}</div></div>
<p class="eyebrow">Repeat</p><div class="chips">${[['none', 'Never'], ['weekly', 'Every week'], ['biweekly', 'Every 2 weeks'], ['monthly', 'Every month'], ['yearly', 'Every year']].map(([v, l]) => btn('sheetSet', l, 'pill' + (s.repeat === v ? ' on' : ''), { f: 'repeat', v })).join('')}</div>
${btn('saveEvent', gl('check', 32, '#fff', 3) + (s.id || s.onlyFrom ? 'Save changes' : 'Save to calendar'), 'big')}</div>`;
};
SHEETS.day = () => {
  const k = ui.sheet.k; const d = fromKey(k); const evs = eventsOn(k);
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${longDate(d)}</h3>${btn('closeSheet', 'Close', 'pill')}</div>
${evs.map((e) => `<div class="lrow">${btn('evOpen', `<span class="sm" style="width:110px;font-weight:900">${t12(e.time)}</span><b>${esc(e.title)}</b>${e.repeat && e.repeat !== 'none' ? '<span class="tag">Repeats</span>' : ''}<span class="ds" style="display:flex;gap:4px">${dots(e.who)}</span>`, 'li', { id: e.id, k }).replace('class="li"', `class="li" style="--pc:${(e.who || []).length ? pc(e.who[0]) : '#9333ea'}"`)}${btn('evEdit', gl('edit', 28, 'currentColor'), 'pg', { id: e.id, k })}${xBtn('evDel', { id: e.id, k })}</div>`).join('') || '<p class="sm">Nothing planned.</p>'}
${evs.length ? '<p class="sm">Tap an event to change or delete it.</p>' : ''}
${btn('addEventOn', gl('plus', 32, '#fff', 3) + 'Add to this day', 'big', { k })}</div>`;
};
SHEETS.evActs = () => {
  const s = ui.sheet; const e = S.events.find((x) => x.id === s.id); if (!e) return '';
  const rep = e.repeat && e.repeat !== 'none'; const d = fromKey(s.k);
  const who = (e.who || []).length ? e.who.map((x) => person(x).name).join(', ') : 'Everyone';
  const repText = { weekly: 'Every week', biweekly: 'Every 2 weeks', monthly: 'Every month', yearly: 'Every year' }[e.repeat] || '';
  let acts;
  if (s.mode === 'del') acts = rep
    ? `${btn('evDelOne', gl('trash', 28, 'currentColor') + `Delete just ${DAYS_LONG[d.getDay()]} ${d.getDate()}`, 'ghost danger')}${btn('evDelAll', gl('trash', 28, 'currentColor') + 'Delete every one', 'ghost danger')}`
    : btn('evDelAll', gl('trash', 28, 'currentColor') + 'Delete this event', 'ghost danger');
  else if (s.mode === 'edit') acts = `${btn('evEditOne', gl('edit', 28, 'currentColor') + `Change just ${DAYS_LONG[d.getDay()]} ${d.getDate()}`, 'ghost')}${btn('evEditAll', gl('edit', 28, 'currentColor') + 'Change every one', 'ghost')}`;
  else acts = `${btn('evEdit', gl('edit', 28, 'currentColor') + 'Change it', 'ghost', { id: e.id, k: s.k })}${btn('evDel', gl('trash', 28, 'currentColor') + 'Delete it', 'ghost danger', { id: e.id, k: s.k })}`;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${s.mode === 'del' ? 'Delete which?' : s.mode === 'edit' ? 'Change which?' : 'Event'}</h3>${btn('calDay', 'Back', 'pill', { k: s.k })}</div>
<div class="evd" style="--pc:${(e.who || []).length ? pc(e.who[0]) : '#9333ea'}"><b>${esc(e.title)}</b><span class="sm">${DAYS_LONG[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()} · ${t12(e.time)}${rep ? ' · ' + repText : ''}</span><span class="sm">${esc(who)}</span></div>
<div class="acts">${acts}</div></div>`;
};
SHEETS.school = () => {
  const s = ui.sheet;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${esc(person(s.who).name)}: ${esc(s.title)}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
<p class="eyebrow">Picture</p><div class="icpick">${SCHOOL_ICONS.map((n) => btn('sheetSet', gl(n, 48, s.icon === n ? 'var(--ui)' : 'var(--u)', 2), s.icon === n ? 'on' : '', { f: 'icon', v: n })).join('')}</div>
<p class="eyebrow">Show it on</p><div class="chips">${[['', 'Every day'], ['cold', 'Cold days'], ['mild', 'Cool days'], ['warm', 'Warm days']].map(([v, l]) => btn('schoolWhen', l, 'pill' + ((v === '' ? !s.when.length : s.when.includes(v)) ? ' on' : ''), { v })).join('')}</div>
${btn('saveSchool', gl('check', 32, '#fff', 3) + 'Add to the checklist', 'big')}</div>`;
};
SHEETS.chore = () => {
  const s = ui.sheet;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>New chore: ${esc(s.title)}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
<p class="eyebrow">Whose chore</p><div class="whog">${S.people.map((p) => btn('sheetSet', `${av(p.id, 90)}<span>${esc(p.name)}</span>`, s.who === p.id ? 'on' : '', { f: 'who', v: p.id }).replace('<button', `<button style="--pc:${p.colour}"`)).join('')}</div>
<p class="eyebrow">Which days</p><div class="chips">${btn('sheetSet', 'Every day', 'pill' + (!s.days.length ? ' on' : ''), { f: 'days', v: 'all' })}${[1, 2, 3, 4, 5, 6, 0].map((d) => btn('sheetSet', DAYS[d], 'pill' + (s.days.includes(d) ? ' on' : ''), { f: 'days', v: d })).join('')}</div>
${btn('saveChore', gl('check', 32, '#fff', 3) + 'Save chore', 'big').replace('class="big"', `class="big"${s.who ? '' : ' disabled'}`)}</div>`;
};
SHEETS.todo = () => {
  const s = ui.sheet; const tk = todayKey();
  const when = [['', 'Someday'], [tk, 'Today'], [key(addDays(new Date(), 1)), 'Tomorrow'], [key(addDays(new Date(), 3)), 'In 3 days'], [key(addDays(new Date(), 7)), 'Next week']];
  if (s.due && !when.some(([v]) => v === s.due)) { const d = fromKey(s.due); when.push([s.due, `${DAYS[d.getDay()]} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`]); }
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${s.id ? 'Change to-do' : 'New to-do'}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
${btn('todoTitle', `${esc(s.title)} <span class="sm" style="margin-left:auto">Change</span>`, 'field')}
<p class="eyebrow">Who</p><div class="chips">${btn('sheetSet', 'Anyone', 'pill' + (!s.who ? ' on' : ''), { f: 'who', v: '' })}${S.people.map((p) => btn('sheetSet', esc(p.name), 'pill' + (s.who === p.id ? ' on' : ''), { f: 'who', v: p.id })).join('')}</div>
<p class="eyebrow">When</p><div class="chips">${when.map(([v, l]) => btn('sheetSet', l, 'pill' + ((s.due || '') === v ? ' on' : ''), { f: 'due', v })).join('')}</div>
<div class="chips">${btn('todoLater', gl('right', 22, 'currentColor', 3) + 'A week later', 'pill')}</div>
${btn('saveTodo', gl('check', 32, '#fff', 3) + (s.id ? 'Save changes' : 'Save to-do'), 'big')}</div>`;
};
SHEETS.note = () => {
  const s = ui.sheet;
  const keep = [['1', 'Tomorrow'], ['3', '3 days'], ['7', 'A week'], ['30', 'A month'], ['pin', 'Pin it']];
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Note from ${esc(person(s.from).name)}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
${btn('noteText', esc(s.text) + ' <span class="sm" style="margin-left:auto">Change</span>', 'field').replace('class="field"', `class="field" style="background:color-mix(in srgb,${pc(s.from)} 18%,#fff)"`)}
<p class="eyebrow">To</p><div class="chips">${btn('sheetTo', 'Everyone', 'pill' + (!s.to.length ? ' on' : ''), { id: '' })}${S.people.filter((p) => p.id !== s.from).map((p) => btn('sheetTo', esc(p.name), 'pill' + (s.to.includes(p.id) ? ' on' : ''), { id: p.id })).join('')}</div>
<p class="eyebrow">Keep it</p><div class="chips">${keep.map(([v, l]) => btn('sheetSet', l, 'pill' + (s.keep === v ? ' on' : ''), { f: 'keep', v })).join('')}</div>
${btn('saveNote', gl('check', 32, '#fff', 3) + 'Post note', 'big')}</div>`;
};
SHEETS.dinner = () => {
  const s = ui.sheet; const d = fromKey(s.k); const cur = dinnerOn(s.k);
  const list = [...S.recipes].sort((a, b) => a.title.localeCompare(b.title));
  const { items, pager } = paged(list, 4, 'dinnerPick');
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Dinner for ${DAYS_LONG[d.getDay()]}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
${items.length ? `<p class="eyebrow">Make Again recipes</p><div class="rgrid">${items.map((r) => rcard(r, 'setDinner', 'Tap to pick')).join('')}</div>${pager}` : '<p class="sm">No recipes yet; add them in Recipes, or type a dinner below.</p>'}
<div class="chips">${['Leftovers', 'Eat out', 'Takeout', 'Pizza night'].map((t) => btn('setDinner', t, 'pill', { t })).join('')}${btn('typeDinner', gl('edit', 22, 'currentColor') + 'Type it', 'pill')}</div>
${cur ? btn('clearDinner', gl('trash', 26, 'currentColor') + 'Clear ' + esc(cur.title), 'ghost danger').replace('class="ghost danger"', 'class="ghost danger" style="flex:none"') : ''}</div>`;
};
SHEETS.menuDay = () => {
  const tk = todayKey();
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Which day?</h3>${btn('closeSheet', 'Cancel', 'pill')}</div><div class="chips">${[...Array(7)].map((_, i) => { const k = key(addDays(fromKey(tk), i)); const d = fromKey(k); const cur = dinnerOn(k); return btn('menuDayPick', `${i === 0 ? 'Tonight' : i === 1 ? 'Tomorrow' : DAYS_LONG[d.getDay()]}${cur ? ' · ' + esc(cur.title) : ''}`, 'pill', { k }); }).join('')}</div></div>`;
};
SHEETS.countdown = () => {
  const s = ui.sheet;
  const step = (f, label) => `<div class="step">${btn('cdStep', gl('up', 32, 'currentColor', 3), 'pg', { f, d: 1 })}<b style="font-size:44px">${label}</b>${btn('cdStep', gl('down', 32, 'currentColor', 3), 'pg', { f, d: -1 })}</div>`;
  const when = new Date(new Date().getFullYear(), s.month - 1, s.day);
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Countdown: ${esc(s.title)}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
<p class="eyebrow">Date</p><div style="display:flex;gap:30px;align-items:center">${step('month', MONTHS[s.month - 1].slice(0, 3))}${step('day', s.day)}<span class="sm">${DAYS_LONG[when.getDay()]} this year</span></div>
<p class="eyebrow">Kind</p><div class="chips">${['Birthday', 'Holiday', 'Trip', 'School', 'Other'].map((k) => btn('sheetSet', k, 'pill' + (s.kind === k ? ' on' : ''), { f: 'kind', v: k })).join('')}</div>
<p class="eyebrow">Repeat</p><div class="chips">${btn('sheetSet', 'Every year', 'pill' + (s.yearly ? ' on' : ''), { f: 'yearly', v: '1' })}${btn('sheetSet', 'Just once', 'pill' + (!s.yearly ? ' on' : ''), { f: 'yearly', v: '' })}</div>
${btn('saveCountdown', gl('check', 32, '#fff', 3) + 'Save countdown', 'big')}</div>`;
};
SHEETS.places = () => {
  const s = ui.sheet;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Pick the town</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
${s.results === null ? '<p class="sm">Searching…</p>' : s.results.length ? s.results.map((r, i) => btn('placePick', `<b>${esc(r.name)}</b><span class="sm">${esc([r.admin1, r.country].filter(Boolean).join(', '))}</span>`, 'li', { i }).replace('class="li"', 'class="li" style="flex-direction:column;align-items:flex-start;justify-content:center;gap:0;padding:10px 22px"')).join('') : `<p class="sm">${esc(s.error || 'No towns found with that name.')}</p>`}
${btn('setWeather', 'Search again', 'ghost').replace('class="ghost"', 'class="ghost" style="flex:none"')}</div>`;
};
SHEETS.choices = () => {
  const s = ui.sheet;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${esc(s.title)}</h3>${btn('closeSheet', 'Cancel', 'pill')}</div><div class="chips">${s.options.map(([v, l]) => btn('choicePick', esc(l), 'pill' + (s.value === v ? ' on' : ''), { v })).join('')}</div></div>`;
};
SHEETS.med = () => {
  const r = med.rows.find((x) => x.id === ui.sheet.id); if (!r) return '';
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>${esc(r.name)}</h3>${btn('closeSheet', 'Close', 'pill')}</div><p class="sm">${r.slot.toUpperCase()} · ${esc(r.dose)}</p>
<div class="medacts">${btn('medEdit', 'Change name', 'ghost', { f: 'name' })}${btn('medEdit', 'Change dosage', 'ghost', { f: 'dose' })}${btn('medMove', `Move to ${r.slot === 'am' ? 'PM' : 'AM'}`, 'ghost')}${btn('medDel', 'Delete', 'ghost')}</div></div>`;
};
SHEETS.medDate = () => {
  const s = ui.sheet; const d = fromKey(s.date); const last = s.date === todayKey();
  const step = (f, label) => `<div class="step">${btn('medDateStep', gl('up', 32, 'currentColor', 3), 'pg', { f, d: 1 }).replace('<button', `<button aria-label="Later ${f}"${last ? ' disabled' : ''}`)}<b style="font-size:44px">${label}</b>${btn('medDateStep', gl('down', 32, 'currentColor', 3), 'pg', { f, d: -1 }).replace('<button', `<button aria-label="Earlier ${f}"`)}</div>`;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Last updated</h3>${btn('closeSheet', 'Cancel', 'pill')}</div>
<p class="sm">When was this list last checked or changed? Adding or changing a medication sets it to today.</p>
<div class="mdate">${step('month', MONTHS[d.getMonth()].slice(0, 3))}${step('day', d.getDate())}${step('year', d.getFullYear())}</div>
<div class="chips">${btn('medDateToday', 'Today', 'pill' + (last ? ' on' : ''))}<span class="sm" style="align-self:center">${DAYS_LONG[d.getDay()]}</span></div>
${btn('medDateSave', gl('check', 32, '#fff', 3) + 'Save date', 'big')}</div>`;
};
SHEETS.scan = () => {
  const s = ui.sheet;
  if (s.looking) return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Looking it up…</h3>${btn('closeSheet', 'Cancel', 'pill')}</div><p class="sm">Barcode ${esc(s.code)}</p></div>`;
  if (!s.name) return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>New item: what is it?</h3>${btn('closeSheet', 'Not now', 'pill')}</div><p class="sm">${s.offline ? "Couldn't look it up just now." : "This barcode isn't in the product list."} Name it once and the Hub remembers it.</p>${btn('scanName', gl('edit', 30, '#fff') + 'Type the name', 'big')}</div>`;
  return `<div class="sheet"><span class="grab"></span><div class="shd"><h3>Add ${esc(s.name)}?</h3>${btn('closeSheet', 'Not now', 'pill')}</div>
<div class="chips">${s.size ? `<span class="tag">${esc(s.size)}</span>` : ''}${btn('scanName', gl('edit', 22, 'currentColor') + 'Change the name', 'pill')}</div>
<p class="eyebrow">Who's adding it to Shopping?</p><div class="whog">${S.people.map((p) => btn('scanAdd', `${av(p.id, 90)}<span>${esc(p.name)}</span>`, '', { id: p.id })).join('')}</div></div>`;
};
SHEETS.confirm = () => {
  const s = ui.sheet;
  return `<div class="sheet"><span class="grab"></span><h3>${esc(s.title)}</h3>${s.body ? `<p class="sm">${esc(s.body)}</p>` : ''}<div style="display:flex;gap:14px">${btn('closeSheet', esc(s.no || 'Cancel'), 'ghost')}${btn('confirmYes', esc(s.yes || 'Yes'), 'ghost')}</div></div>`;
};

/* ================= screensaver ================= */
let saverTimer = null; let saverIdx = 0; let saverOrder = [];
function shuffle(a) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function isNight() {
  const n = new Date(); const hm = `${pad(n.getHours())}:${pad(n.getMinutes())}`; const { nightOff: off, nightOn: on } = S.settings;
  return off > on ? hm >= off || hm < on : hm >= off && hm < on;
}
// On a phone this is the lock screen: it shows when the Hub is opened, or reopened after 5 minutes away,
// and never while someone is reading.
// It keeps one photo there, since the originals are large to load over mobile data. Play slideshow still turns them.
function startSaver(turn = !PHONE) {
  ui.saver = true; ui.sheet = null; ui.view = 'home'; ui.edit = false; if (!PHONE) { setWho('family'); ui.whoAt = 0; }
  saverOrder = shuffle(photos); saverIdx = 0;
  render();
  clearInterval(saverTimer);
  if (turn) saverTimer = setInterval(nextPhoto, 20000);
}
function stopSaver() { ui.saver = false; clearInterval(saverTimer); lastTouch = Date.now(); render(); }
function nextPhoto() {
  if (!saverOrder.length) return;
  saverIdx = (saverIdx + 1) % saverOrder.length;
  if (saverIdx === 0) saverOrder = shuffle(photos);
  const layers = layerEl.querySelectorAll('.saver .ph'); if (layers.length < 2) return;
  const on = layerEl.querySelector('.saver .ph.on'); const off = [...layers].find((l) => l !== on);
  const url = saverOrder[saverIdx];
  const img = new Image(); img.onload = () => { off.style.backgroundImage = `url("${url}")`; off.classList.add('on'); on.classList.remove('on'); }; img.src = url;
}
function notifications() {
  const tk = todayKey(); const out = [];
  const din = dinnerOn(tk);
  out.push({ icon: 'dinner', col: '#a78bfa', label: 'Dinner tonight', title: din ? din.title : 'Not planned yet', sub: din ? '' : 'Pick one in the Dinner app' });
  const now = new Date(); const hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const next = eventsOn(tk).filter((e) => e.time && e.time >= hm)[0];
  if (next) out.push({ icon: 'calendar', col: '#14b8a6', label: 'Next · ' + t12(next.time), title: next.title, sub: (next.who || []).map((x) => person(x).name).join(', ') });
  const ch = S.people.map((p) => { const c = choresFor(p.id, tk); const left = c.filter((x) => !choreDone(x.id, tk)).length; return c.length ? `${p.name} ${left ? left + ' left' : 'done'}` : null; }).filter(Boolean);
  if (ch.length) out.push({ icon: 'chores', col: '#9333ea', label: 'Chores today', title: ch.slice(0, 2).join(' · '), sub: ch.slice(2).join(' · ') });
  if (schoolMorning()) out.push({ icon: 'school', col: '#f59e0b', label: 'Before school', title: SCHOOL_KIDS.map((k) => { const p = schoolProgress(k); return `${person(k).name} ${p.done === p.total ? 'ready' : p.done + '/' + p.total}`; }).join(' · '), sub: '' });
  const dn = dogMeal('dinner'); const bf = dogMeal('breakfast');
  out.push({ icon: 'dog', col: '#f472b6', label: S.settings.dogName || 'Dog', title: `Breakfast ${bf ? '✓' : 'not fed'} · Dinner ${dn ? '✓' : 'not fed'}`, sub: '' });
  const need = S.shopping.filter((s) => !s.got).length;
  const wx = wxToday(); const wear = wx && whatToWear(wx);
  if (wear) out.push({ icon: wxIcon(wx.now.weather_code), col: '#0ea5e9', label: `${Math.round(wx.now.temperature_2m)}° now`, title: wear.text, sub: '' });
  else if (need) out.push({ icon: 'shopping', col: '#f472b6', label: 'Shopping', title: `${need} item${need > 1 ? 's' : ''} on the list`, sub: '' });
  return out.slice(0, 5);
}
function saverHTML() {
  const night = !PHONE && isNight(); const c = clockNow(); const cd = nextCountdowns()[0];
  const first = saverOrder[saverIdx];
  const ns = notifications().map((n) => `<div class="notif"><span class="ni" style="background:${n.col}">${gl(n.icon, 32, '#fff', 2.2)}</span><span class="nb"><small>${esc(n.label)}</small><b>${esc(n.title)}</b>${n.sub ? `<span class="s">${esc(n.sub)}</span>` : ''}</span></div>`).join('');
  return `<div class="saver${night ? ' night' : ''}" data-a="wake">
<div class="ph on" style="${first ? `background-image:url('${esc(first)}')` : `background:${GRAD}`}"></div><div class="ph"></div><div class="shade"></div>
<div class="t"><b data-clock>${c.hm}</b><span>${longDate(new Date())}</span></div>
${cd ? `<div class="cdb">${gl('countdowns', 40, '#fff')}<span><b>${cd.days}</b><br>${cd.days === 1 ? 'day' : 'days'} to ${esc(cd.name)}</span></div>` : ''}
<div class="notifs">${ns}</div><p class="tap">Tap anywhere to ${PHONE ? 'open' : 'wake'}</p></div>`;
}

/* ================= render ================= */
let shownView = null; let shownSheet = null;
const toastHTML = () => `<div class="toast"${ui.sheet ? ' style="top:24px;bottom:auto"' : ''}><span class="ok">${gl('check', 30, '#fff', 3.4)}</span><span class="t">${esc(ui.toast.text)}</span>${ui.toast.undo ? btn('undo', gl('undo', 24, 'currentColor', 2.6) + 'Undo', 'ub') : ''}</div>`;
function render() {
  if (!S) return;
  if (ui.view !== 'meds') lockMeds();
  applyTheme();
  const v = V[ui.view] || V.home;
  const top = shownView === ui.view ? viewEl.querySelector('.ab,.home')?.scrollTop : 0;
  viewEl.innerHTML = v();
  shownView = ui.view;
  if (top) viewEl.querySelector('.ab,.home').scrollTop = top; // phones scroll: stay put when something changes
  renderLayer();
}
function renderLayer() {
  if (!S) return;
  const ring = S.timers.find((t) => !t.dismissed && t.pausedLeft == null && t.endsAt <= Date.now());
  if (textShown && textShown === ui.sheet && !ring) return refreshPhoneText();
  let h = '';
  if (ui.sheet && SHEETS[ui.sheet.type]) h += `<div class="scrim" data-a="closeSheet"></div>${SHEETS[ui.sheet.type]()}`;
  if (ui.toast) h += toastHTML();
  if (ring) h += `<div class="alarm"><p style="font-size:30px;font-weight:900;opacity:.9">${ring.name === 'Timer' ? 'Timer' : esc(ring.name) + ' timer'}</p><div class="bell">${gl('timers', 140, '#fff', 1.6)}</div><p style="font-size:100px;font-weight:900;line-height:1">${esc(ring.name === 'Timer' ? 'Time\'s up!' : ring.name + ' is done!')}</p>
${btn('stopTimer', gl('stop', 40, '#1f1633', 3) + 'Stop', 'big', { id: ring.id })}<div style="display:flex;gap:16px;width:100%">${btn('snooze', '+1 min', 'ghost', { id: ring.id, m: 1 })}${btn('snooze', '+5 min', 'ghost', { id: ring.id, m: 5 })}</div></div>`;
  if (ui.saver && !ring) h += saverHTML();
  const type = ui.sheet ? ui.sheet.type : null;
  const top = type && type === shownSheet ? layerEl.querySelector('.sheet')?.scrollTop : 0;
  layerEl.innerHTML = h;
  shownSheet = type;
  if (top) layerEl.querySelector('.sheet').scrollTop = top;
  const box = PHONE && !ring ? document.getElementById('ptext') : null;
  textShown = box ? ui.sheet : null;
  if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
}

/* ================= actions ================= */
let undoFn = null;
const A = {
  go: (d) => { if (scanTest) endTest(); ui.view = d.v; ui.edit = false; ui.page = {}; if (d.v === 'photos' && !photos.length) loadPhotos().then(render); if (d.v === 'scan') loadScans().catch(() => {}); render(); },
  who: (d) => { setWho(d.id); if (d.id === 'family') ui.whoAt = 0; render(); },
  toggleEdit: () => { ui.edit = !ui.edit; render(); },
  page: (d) => { ui.page[d.k] = Math.max(0, (ui.page[d.k] || 0) + Number(d.k && d.d)); render(); },
  closeSheet: () => { ui.sheet = null; whoThen = null; renderLayer(); },
  whoPick: (d) => { setWho(d.id); ui.sheet = null; const f = whoThen; whoThen = null; render(); if (f) f(d.id); },
  undo: async () => { const f = ui.toast && ui.toast.undo; ui.toast = null; renderLayer(); if (f) await f(); },
  sheetSet: (d) => {
    const s = ui.sheet;
    if (d.f === 'allday') s.time = s.time ? null : '15:30';
    else if (d.f === 'days') { if (d.v === 'all') s.days = []; else { const n = Number(d.v); s.days = s.days.includes(n) ? s.days.filter((x) => x !== n) : [...s.days, n]; } }
    else if (d.f === 'yearly') s.yearly = !!d.v;
    else s[d.f] = d.v;
    renderLayer();
  },

  /* meds */
  medKey: async (d) => {
    if (med.busy || med.pin.length >= 4) return;
    med.pin += d.n; med.msg = ''; render();
    if (med.pin.length < 4) return;
    med.busy = true;
    try {
      const r = await medApi('POST', '/unlock', { pin: med.pin });
      if (r.status === 200) { med.token = r.token; med.rows = r.rows; med.updated = r.updated; }
      else med.msg = r.status === 429 ? `Too many wrong PINs. Wait ${Math.ceil(r.seconds / 60)} min.` : r.status === 409 ? 'No PIN is set on the Pi yet' : r.status === 403 ? 'Wrong PIN. Try again.' : 'Something went wrong. Try again.';
    } catch { med.msg = "Can't reach the Hub"; }
    med.pin = ''; med.busy = false; lastTouch = Date.now(); render();
  },
  medBack: () => { if (!med.busy) { med.pin = med.pin.slice(0, -1); render(); } },
  medLock: () => { lockMeds(); render(); },
  medAdd: (d) => openText({ med: true, plain: true, title: `${d.slot.toUpperCase()} medication`, placeholder: 'Name', go: 'Next',
    onDone: (name) => openText({ med: true, plain: true, num: true, title: `Dosage for ${name}`, placeholder: '10 mg', go: 'Save', slots: [d.slot],
      extra: () => `<div class="chips">${[['am', 'AM only'], ['pm', 'PM only'], ['am,pm', 'AM and PM']].map(([v, l]) => btn('medSlots', l, 'pill' + (ui.sheet.slots.join() === v ? ' on' : ''), { v })).join('')}</div>`,
      onDone: (dose, s) => medSave('POST', '', { name, dose, slots: s.slots }, 'Medication added') }) }),
  medDate: () => { ui.sheet = { type: 'medDate', med: true, date: med.updated || todayKey() }; renderLayer(); },
  medDateToday: () => { ui.sheet.date = todayKey(); renderLayer(); },
  medDateStep: (d) => {
    const s = ui.sheet; const n = Number(d.d); const t = fromKey(s.date);
    let to = addDays(t, n);
    if (d.f !== 'day') { // keep the day, or the month's last day when it is shorter
      const y = t.getFullYear() + (d.f === 'year' ? n : 0); const m = t.getMonth() + (d.f === 'month' ? n : 0);
      to = new Date(y, m, Math.min(t.getDate(), new Date(y, m + 1, 0).getDate()));
    }
    const k = key(to); s.date = k > todayKey() ? todayKey() : k; renderLayer();
  },
  medDateSave: () => { const { date } = ui.sheet; ui.sheet = null; renderLayer(); return medSave('POST', '/updated', { date }, 'Date saved'); },
  medSlots: (d) => { ui.sheet.slots = d.v.split(','); renderLayer(); },
  medOpen: (d) => { ui.sheet = { type: 'med', med: true, id: d.id }; renderLayer(); },
  medEdit: (d) => { const r = med.rows.find((x) => x.id === ui.sheet.id); openText({ med: true, plain: true, title: d.f === 'name' ? 'Change name' : `Dosage for ${r.name}`, value: r[d.f], go: 'Save', onDone: (t) => medSave('PATCH', '/' + r.id, { [d.f]: t }, 'Medication changed') }); },
  medMove: () => { const r = med.rows.find((x) => x.id === ui.sheet.id); ui.sheet = null; const to = r.slot === 'am' ? 'pm' : 'am'; return medSave('PATCH', '/' + r.id, { slot: to }, `Moved to ${to.toUpperCase()}`); },
  medDel: () => { const r = med.rows.find((x) => x.id === ui.sheet.id); ui.sheet = { type: 'confirm', med: true, title: `Delete ${r.name} from ${r.slot.toUpperCase()}?`, body: "This can't be undone.", yes: 'Delete', then: () => medSave('DELETE', '/' + r.id, null, 'Medication deleted') }; renderLayer(); },

  /* keyboard */
  key: (d) => { const s = ui.sheet; if (s.max && s.text.length >= s.max) return; s.text += d.c; if (s.caps && d.c !== ' ') s.caps = false; if (s.text.endsWith('. ')) s.caps = true; renderLayer(); },
  bksp: () => { const s = ui.sheet; s.text = s.text.slice(0, -1); if (!s.text) s.caps = true; renderLayer(); },
  caps: () => { if (!ui.sheet.num) { ui.sheet.caps = !ui.sheet.caps; renderLayer(); } },
  num: () => { ui.sheet.num = !ui.sheet.num; renderLayer(); },
  sugPick: (d) => { const s = ui.sheet; s.text = d.v; A.textDone(); },
  textDone: () => { const s = ui.sheet; const t = s.text.trim(); if (!t && !s.allowEmpty) return; ui.sheet = null; s.onDone(t, s); renderLayer(); },

  /* calendar */
  calWeek: (d) => { ui.cal.offset = Number(d.d) === 0 ? 0 : ui.cal.offset + Number(d.d); render(); },
  calFilter: (d) => { const f = ui.cal.filter; ui.cal.filter = d.id === 'family' ? [] : f.includes(d.id) ? f.filter((x) => x !== d.id) : [...f, d.id]; render(); },
  calDay: (d) => { ui.sheet = { type: 'day', k: d.k }; renderLayer(); },
  addEvent: () => A.addEventOn({ k: todayKey() }),
  addEventOn: (d) => openText({ title: 'What is it?', placeholder: 'Dentist, Dance, Pickup…', go: 'Next', suggest: (t) => uniq(S.events.map((e) => e.title)).filter((x) => x.toLowerCase().startsWith(t.toLowerCase()) && x.toLowerCase() !== t.toLowerCase()),
    onDone: (title) => { ui.sheet = { type: 'event', title, who: ui.who === 'family' ? [] : [ui.who], date: d.k, time: '15:30', repeat: 'none' }; renderLayer(); } }),
  eventTitle: () => { const ev = ui.sheet; openText({ title: 'What is it?', value: ev.title, go: 'Next', onDone: (t) => { ui.sheet = { ...ev, title: t }; renderLayer(); } }); },
  sheetWho: (d) => { const s = ui.sheet; s.who = d.id === 'family' ? [] : s.who.includes(d.id) ? s.who.filter((x) => x !== d.id) : [...s.who, d.id]; renderLayer(); },
  dateJump: () => { const s = ui.sheet; s.date = key(addDays(fromKey(s.date), 7)); renderLayer(); },
  timeStep: (d) => {
    const s = ui.sheet; let [h, m] = s.time.split(':').map(Number); const n = Number(d.d);
    if (d.f === 'h') h = (h + n + 24) % 24; if (d.f === 'm') { m += n * 15; if (m >= 60) m = 0; if (m < 0) m = 45; } if (d.f === 'ap') h = (h + 12) % 24;
    s.time = `${pad(h)}:${pad(m)}`; renderLayer();
  },
  saveEvent: async () => {
    const s = ui.sheet; ui.sheet = null;
    const data = { title: s.title, who: s.who, date: s.date, time: s.time, repeat: s.repeat };
    if (s.onlyFrom) {
      const src = S.events.find((x) => x.id === s.onlyFrom); const old = src.skip || [];
      await api('PATCH', `/api/c/events/${src.id}`, { skip: [...old, s.onlyDay].slice(-50) });
      const r = await create('events', data);
      toast(`${s.title} changed for ${DAYS_LONG[fromKey(s.onlyDay).getDay()]} only`, async () => { await api('DELETE', `/api/c/events/${r.id}`); await patch('events', src.id, { skip: old }); });
    } else if (s.id) { await patch('events', s.id, data); toast('Event updated'); }
    else { const r = await create('events', data); toast(`${s.title} added to ${DAYS_LONG[fromKey(s.date).getDay()]}`, () => remove('events', r.id)); }
  },
  evOpen: (d) => { ui.sheet = { type: 'evActs', id: d.id, k: d.k }; renderLayer(); },
  evEdit: (d) => { const e = S.events.find((x) => x.id === d.id); if (e.repeat && e.repeat !== 'none') { ui.sheet = { type: 'evActs', id: d.id, k: d.k, mode: 'edit' }; return renderLayer(); } A.editEvent(d); },
  evDel: (d) => { ui.sheet = { type: 'evActs', id: d.id, k: d.k, mode: 'del' }; renderLayer(); },
  evEditAll: () => A.editEvent({ id: ui.sheet.id }),
  evEditOne: () => { const { id, k } = ui.sheet; const e = S.events.find((x) => x.id === id); ui.sheet = { type: 'event', onlyFrom: id, onlyDay: k, title: e.title, who: e.who || [], date: k, time: e.time, repeat: 'none' }; renderLayer(); },
  evDelAll: async () => { const { id, k } = ui.sheet; const e = S.events.find((x) => x.id === id); ui.sheet = { type: 'day', k }; await remove('events', id); toast(`Deleted ${e.title}`, () => patch('events', id, { deleted: false })); },
  evDelOne: async () => { const { id, k } = ui.sheet; const e = S.events.find((x) => x.id === id); const old = e.skip || []; ui.sheet = { type: 'day', k }; await patch('events', id, { skip: [...old, k].slice(-50) }); toast(`${e.title} removed from ${DAYS_LONG[fromKey(k).getDay()]}`, () => patch('events', id, { skip: old })); },
  editEvent: (d) => { const e = S.events.find((x) => x.id === d.id); ui.sheet = { type: 'event', id: e.id, title: e.title, who: e.who || [], date: e.date, time: e.time, repeat: e.repeat || 'none' }; renderLayer(); },
  delEvent: async (d) => { const e = S.events.find((x) => x.id === d.id); await remove('events', d.id); toast(`Deleted ${e.title}`, () => patch('events', d.id, { deleted: false })); },

  /* chores */
  tickChore: (d) => {
    const c = S.chores.find((x) => x.id === d.id); const tk = todayKey(); const done = choreDone(c.id, tk);
    if (done) return remove('choreLog', done.id).then(() => toast(`${c.title} unticked`));
    create('choreLog', { choreId: c.id, date: tk, by: c.who }).then((r) => toast(`${c.title} done. Nice, ${person(c.who).name}!`, () => remove('choreLog', r.id)));
  },
  addChore: () => openText({ title: 'New chore', placeholder: 'Make bed, Feed the fish…', go: 'Next', suggest: (t) => uniq(S.chores.map((c) => c.title)).filter((x) => t && x.toLowerCase().startsWith(t.toLowerCase())),
    onDone: (title) => { ui.sheet = { type: 'chore', title, who: ui.who === 'family' ? '' : ui.who, days: [] }; renderLayer(); } }),
  saveChore: async () => { const s = ui.sheet; if (!s.who) return; ui.sheet = null; const r = await create('chores', { title: s.title, who: s.who, days: s.days }); toast(`${s.title} added for ${person(s.who).name}`, () => remove('chores', r.id)); },
  delChore: async (d) => { const c = S.chores.find((x) => x.id === d.id); await remove('chores', d.id); toast(`Deleted ${c.title}`, () => patch('chores', d.id, { deleted: false })); },

  /* shopping */
  shopTab: (d) => { ui.shopTab = d.v; render(); },
  addShop: () => openText({ title: 'Add to shopping', placeholder: 'Milk, eggs…', go: 'Add', pin: false,
    extra: () => `<div class="chips pinrow">${btn('shopPinNew', gl('pin', 24, ui.sheet.pin ? '#fff' : '#a16207', 2.6) + 'Every time', 'pill' + (ui.sheet.pin ? ' on' : ''))}<span class="sm">${ui.sheet.pin ? 'Pinned: stays on the list after it is ticked' : 'Pin it to buy it every trip'}</span></div>`,
    suggest: (t) => uniq(S.shopping.map((s) => s.title)).filter((x) => !t || x.toLowerCase().startsWith(t.toLowerCase())).filter((x) => !S.shopping.some((s) => !s.got && s.title === x)),
    onDone: (title, sh) => needPerson(`Who's adding ${title}?`, (by) => addShopItem(title, by, !!sh.pin)) }),
  shopPinNew: () => { ui.sheet.pin = !ui.sheet.pin; renderLayer(); },
  tickShop: async (d) => {
    const s = S.shopping.find((x) => x.id === d.id);
    if (s.pinned && !s.got) { // bought this trip, but it stays on the list for next time
      const was = { lastGot: s.lastGot || null, qty: s.qty };
      await patch('shopping', s.id, { lastGot: new Date().toISOString(), qty: '1' });
      return toast(`Got ${s.title}. It stays on the list`, () => patch('shopping', s.id, was));
    }
    await patch('shopping', s.id, { got: !s.got }); if (!s.got) toast(`Got ${s.title}`, () => patch('shopping', s.id, { got: false }));
  },
  pinShop: async (d) => { const s = S.shopping.find((x) => x.id === d.id); await patch('shopping', s.id, { pinned: !s.pinned }); toast(s.pinned ? `${s.title} unpinned` : `${s.title} pinned: on the list every time`, () => patch('shopping', s.id, { pinned: !!s.pinned })); },
  delShop: async (d) => { const s = S.shopping.find((x) => x.id === d.id); await remove('shopping', d.id); toast(`Removed ${s.title}`, () => patch('shopping', d.id, { deleted: false })); },
  clearGot: () => { ui.sheet = { type: 'confirm', title: 'Clear all ticked items?', yes: 'Clear them', then: async () => { const got = S.shopping.filter((s) => s.got); for (const s of got) await api('DELETE', `/api/c/shopping/${s.id}`); await load(); toast(`Cleared ${got.length} items`, async () => { for (const s of got) await api('PATCH', `/api/c/shopping/${s.id}`, { deleted: false }); await load(); }); } }; renderLayer(); },
  confirmYes: () => { const f = ui.sheet.then; ui.sheet = null; renderLayer(); f(); },

  /* scan */
  scanTest: () => { endTest('wait'); testTimer = setTimeout(() => endTest('failed'), TEST_WAIT); },
  scanTestStop: () => endTest(),
  scanOpen: (d) => openScan({ ...scans.recent.find((r) => r.code === d.code) }),
  scanAdd: (d) => { const { name } = ui.sheet; ui.sheet = null; renderLayer(); return addShopItem(name, d.id); },
  scanName: () => { const s = ui.sheet; openText({ title: 'What is it?', placeholder: 'Cereal, dish soap…', value: s.name, go: 'Save',
    suggest: (t) => uniq(S.shopping.map((x) => x.title)).filter((x) => !t || x.toLowerCase().startsWith(t.toLowerCase())),
    onDone: async (name) => { const row = await api('PATCH', `/api/scans/${s.code}`, { name }); await loadScans(); openScan(row); } }); },

  /* to-dos */
  todoFilter: (d) => { ui.todoFilter = d.id; render(); },
  addTodo: () => openText({ title: 'New to-do', placeholder: 'Call the dentist…', go: 'Next', onDone: (title) => { ui.sheet = { type: 'todo', title, who: ui.who === 'family' ? '' : ui.who, due: todayKey() }; renderLayer(); } }),
  editTodo: (d) => { const t = S.todos.find((x) => x.id === d.id); ui.sheet = { type: 'todo', id: t.id, title: t.title, who: t.who || '', due: t.due || '' }; renderLayer(); },
  todoTitle: () => { const t = ui.sheet; openText({ title: 'To-do', value: t.title, go: 'Next', onDone: (v) => { ui.sheet = { ...t, title: v }; renderLayer(); } }); },
  todoLater: () => { const s = ui.sheet; s.due = key(addDays(s.due ? fromKey(s.due) : new Date(), 7)); renderLayer(); },
  saveTodo: async () => { const s = ui.sheet; ui.sheet = null;
    if (s.id) { const old = S.todos.find((x) => x.id === s.id); const prev = { title: old.title, who: old.who || null, due: old.due || null }; await patch('todos', s.id, { title: s.title, who: s.who || null, due: s.due || null }); return toast('To-do changed', () => patch('todos', s.id, prev)); }
    const r = await create('todos', { title: s.title, who: s.who || null, due: s.due || null, done: false }); toast('To-do added', () => remove('todos', r.id)); },
  tickTodo: async (d) => { const t = S.todos.find((x) => x.id === d.id); await patch('todos', t.id, { done: !t.done, doneDate: t.done ? null : todayKey() }); if (!t.done) toast(`Done: ${t.title}`, () => patch('todos', t.id, { done: false, doneDate: null })); },
  delTodo: async (d) => { const t = S.todos.find((x) => x.id === d.id); await remove('todos', d.id); toast(`Deleted ${t.title}`, () => patch('todos', d.id, { deleted: false })); },

  /* notes */
  noteTab: (d) => { ui.noteTab = d.v; render(); },
  addNote: () => needPerson("Who's writing?", (from) => openText({ title: `Note from ${person(from).name}`, placeholder: 'Write a note…', max: 240, go: 'Next', onDone: (text) => { ui.sheet = { type: 'note', from, text, to: [], keep: '3' }; renderLayer(); } })),
  noteText: () => { const n = ui.sheet; openText({ title: `Note from ${person(n.from).name}`, value: n.text, max: 240, go: 'Next', onDone: (t) => { ui.sheet = { ...n, text: t }; renderLayer(); } }); },
  sheetTo: (d) => { const s = ui.sheet; s.to = !d.id ? [] : s.to.includes(d.id) ? s.to.filter((x) => x !== d.id) : [...s.to, d.id]; renderLayer(); },
  saveNote: async () => { const s = ui.sheet; ui.sheet = null; const pinned = s.keep === 'pin'; const r = await create('notes', { text: s.text, from: s.from, to: s.to, pinned, until: pinned ? null : key(addDays(new Date(), Number(s.keep))), hearts: {} }); toast('Note posted', () => remove('notes', r.id)); },
  pinNote: (d) => { const n = S.notes.find((x) => x.id === d.id); patch('notes', n.id, { pinned: !n.pinned }); },
  heartNote: (d) => needPerson('Who loves this note?', (by) => { const n = S.notes.find((x) => x.id === d.id); const h = { ...(n.hearts || {}) }; h[by] = !h[by]; patch('notes', n.id, { hearts: h }); }),
  delNote: async (d) => { await remove('notes', d.id); toast('Note deleted', () => patch('notes', d.id, { deleted: false })); },

  /* dinner + recipes */
  dinnerWeek: (d) => { ui.dinnerOffset = Math.max(0, ui.dinnerOffset + Number(d.d)); render(); },
  pickDinner: (d) => { ui.sheet = { type: 'dinner', k: d.k }; ui.page.dinnerPick = 0; renderLayer(); },
  setDinner: async (d) => { const k = ui.sheet.k; ui.sheet = null; await setDinner(k, d.t, d.id); },
  typeDinner: () => { const k = ui.sheet.k; openText({ title: 'What\'s for dinner?', placeholder: 'Tacos…', go: 'Save', suggest: (t) => uniq(S.dinners.map((x) => x.title)).filter((x) => t && x.toLowerCase().startsWith(t.toLowerCase())), onDone: (t) => setDinner(k, t) }); },
  clearDinner: async () => { const k = ui.sheet.k; ui.sheet = null; for (const x of S.dinners.filter((y) => y.date === k)) await api('DELETE', `/api/c/dinners/${x.id}`); await load(); toast('Dinner cleared'); },
  openRecipe: (d) => { ui.recipeId = d.id; ui.have = {}; ui.view = 'recipe'; render(); },
  addRecipe: () => openText({ title: 'Recipe name', placeholder: 'Chicken alfredo…', go: 'Save', onDone: async (title) => { const r = await create('recipes', { title, ingredients: [] }); ui.recipeId = r.id; ui.have = {}; ui.view = 'recipe'; render(); toast(`${title} added. Add its ingredients.`); } }),
  addIng: () => { const r = S.recipes.find((x) => x.id === ui.recipeId); openText({ title: `Ingredient for ${r.title}`, placeholder: 'Ground beef, 1 lb…', go: 'Add', suggest: (t) => uniq([...S.shopping.map((s) => s.title), ...S.recipes.flatMap((x) => x.ingredients || [])]).filter((x) => t && x.toLowerCase().startsWith(t.toLowerCase())), onDone: (t) => patch('recipes', r.id, { ingredients: [...(r.ingredients || []), t] }).then(() => A.addIng()) }); },
  haveIng: (d) => { ui.have = { ...(ui.have || {}), [d.i]: !(ui.have || {})[d.i] }; render(); },
  recipeMenu: () => { ui.sheet = { type: 'menuDay' }; renderLayer(); },
  menuDayPick: async (d) => { ui.sheet = null; const r = S.recipes.find((x) => x.id === ui.recipeId); await setDinner(d.k, r.title, r.id); },
  recipeShop: () => {
    const r = S.recipes.find((x) => x.id === ui.recipeId); const onList = new Set(S.shopping.filter((s) => !s.got).map((s) => s.title.toLowerCase()));
    const missing = (r.ingredients || []).filter((t, i) => !(ui.have || {})[i] && !onList.has(t.toLowerCase())); if (!missing.length) return;
    needPerson(`Who's adding ${missing.length} items?`, async (by) => { const ids = []; for (const t of missing) ids.push((await api('POST', '/api/c/shopping', { title: t, qty: '1', by, got: false })).id); await load(); toast(`${missing.length} items added to Shopping`, async () => { for (const i of ids) await api('DELETE', `/api/c/shopping/${i}`); await load(); }); });
  },
  delRecipe: async (d) => { const r = S.recipes.find((x) => x.id === d.id); await remove('recipes', d.id); toast(`Deleted ${r.title}`, () => patch('recipes', d.id, { deleted: false })); },

  /* countdowns */
  addCountdown: () => openText({ title: 'Count down to…', placeholder: "Hope's birthday, Camping trip…", go: 'Next', onDone: (title) => { const n = new Date(); ui.sheet = { type: 'countdown', title, month: n.getMonth() + 1, day: n.getDate(), kind: /birthday/i.test(title) ? 'Birthday' : 'Other', yearly: /birthday/i.test(title) }; renderLayer(); } }),
  cdStep: (d) => { const s = ui.sheet; const n = Number(d.d); if (d.f === 'month') s.month = ((s.month - 1 + n + 12) % 12) + 1; else { const max = new Date(2028, s.month, 0).getDate(); s.day = ((s.day - 1 + n + max) % max) + 1; } renderLayer(); },
  saveCountdown: async () => {
    const s = ui.sheet; ui.sheet = null; const now = new Date(); let year = now.getFullYear();
    if (!s.yearly && new Date(year, s.month - 1, s.day) < fromKey(todayKey())) year += 1;
    const r = await create('countdowns', { name: s.title, month: s.month, day: s.day, yearly: s.yearly, year: s.yearly ? null : year, kind: s.kind }); toast(`Counting down to ${s.title}`, () => remove('countdowns', r.id));
  },
  delCountdown: async (d) => { const c = S.countdowns.find((x) => x.id === d.id); await remove('countdowns', d.id); toast(`Deleted ${c.name}`, () => patch('countdowns', d.id, { deleted: false })); },

  /* before school */
  schoolKid: (d) => { ui.schoolKid = d.id; if (ui.who !== 'family') setWho(d.id); render(); },
  schoolTick: async (d) => {
    const it = S.schoolItems.find((x) => x.id === d.id); const done = schoolDone(d.id, d.kid);
    if (done) return remove('schoolLog', done.id);
    await create('schoolLog', { itemId: d.id, who: d.kid, date: todayKey() });
    const p = schoolProgress(d.kid);
    toast(p.done === p.total ? `${person(d.kid).name} is ready for school!` : `${it.title} done`, () => { const l = schoolDone(d.id, d.kid); if (l) return remove('schoolLog', l.id); });
  },
  addSchool: () => { const kid = SCHOOL_KIDS.includes(ui.who) ? ui.who : SCHOOL_KIDS.includes(ui.schoolKid) ? ui.schoolKid : SCHOOL_KIDS[0]; openText({ title: `Add to ${person(kid).name}'s checklist`, placeholder: 'Feed the fish, Library book…', go: 'Next', onDone: (title) => { ui.sheet = { type: 'school', who: kid, title, icon: 'star', when: [] }; renderLayer(); } }); },
  schoolWhen: (d) => { const s = ui.sheet; s.when = !d.v ? [] : s.when.includes(d.v) ? s.when.filter((x) => x !== d.v) : [...s.when, d.v]; renderLayer(); },
  saveSchool: async () => { const s = ui.sheet; ui.sheet = null; const r = await create('schoolItems', { who: s.who, title: s.title, icon: s.icon, when: s.when, order: 50 }); toast(`${s.title} added for ${person(s.who).name}`, () => remove('schoolItems', r.id)); },
  delSchool: async (d) => { const it = S.schoolItems.find((x) => x.id === d.id); await remove('schoolItems', d.id); toast(`Removed ${it.title}`, () => patch('schoolItems', d.id, { deleted: false })); },

  /* dog */
  dog: (d) => {
    const rec = dogMeal(d.meal); const label = d.meal === 'breakfast' ? 'Breakfast' : 'Dinner';
    if (rec) {
      const recent = Date.now() - Date.parse(rec.created) < 5 * 60e3;
      ui.sheet = { type: 'confirm', title: `Already fed at ${t12(rec.at)} by ${person(rec.by).name}`, body: recent ? 'Tapped by mistake? You can undo it.' : 'No need to feed again.', no: 'OK', yes: recent ? 'Undo it' : 'Untick anyway', then: () => remove('dogMeals', rec.id).then(() => toast(`${label} unticked`)) };
      return renderLayer();
    }
    needPerson(`Who fed ${S.settings.dogName || 'the dog'}?`, async (by) => { const n = new Date(); const r = await create('dogMeals', { date: dogDay(), meal: d.meal, by, at: `${pad(n.getHours())}:${pad(n.getMinutes())}` }); toast(`${label} fed by ${person(by).name}`, () => remove('dogMeals', r.id)); });
  },

  /* timers */
  timerName: (d) => { ui.timerName = d.v; render(); },
  timerTab: (d) => { ui.timerTab = d.v; render(); },
  startTea: async (d) => { const ms = Number(d.s) * 1000; const name = `${d.n} tea`; await create('timers', { name, endsAt: Date.now() + ms, total: ms, pausedLeft: null, dismissed: false }); toast(`${name}: ${fmtSec(Number(d.s))} min started`); },
  startTimer: async (d) => { const ms = Number(d.m) * 60e3; const name = ui.timerName || 'Timer'; await create('timers', { name, endsAt: Date.now() + ms, total: ms, pausedLeft: null, dismissed: false }); ui.timerName = 'Timer'; toast(`${name}: ${d.m} min started`); },
  pauseTimer: (d) => { const t = S.timers.find((x) => x.id === d.id); if (t.pausedLeft != null) patch('timers', t.id, { endsAt: Date.now() + t.pausedLeft, pausedLeft: null }); else patch('timers', t.id, { pausedLeft: Math.max(0, t.endsAt - Date.now()) }); },
  stopTimer: (d) => patch('timers', d.id, { dismissed: true }),
  snooze: (d) => { const ms = Number(d.m) * 60e3; patch('timers', d.id, { endsAt: Date.now() + ms, total: ms }); },

  /* weather + settings */
  setWeather: () => openText({ title: 'Town for the weather', placeholder: 'Type the town name', go: 'Search', onDone: async (q) => {
    ui.sheet = { type: 'places', results: null }; renderLayer();
    try { const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`); const j = await r.json(); ui.sheet.results = j.results || []; }
    catch { ui.sheet.results = []; ui.sheet.error = "Couldn't reach the internet to look that up."; }
    renderLayer();
  } }),
  placePick: async (d) => { const p = ui.sheet.results[Number(d.i)]; ui.sheet = null; S.settings = await api('PATCH', '/api/settings', { weather: { name: [p.name, p.admin1].filter(Boolean).join(', '), lat: p.latitude, lon: p.longitude } }); toast(`Weather set to ${p.name}`); setTimeout(loadWeather, 2500); render(); },
  setSaver: () => { ui.sheet = { type: 'choices', title: 'Screensaver after', value: String(S.settings.screensaverMinutes), options: [['1', '1 minute'], ['2', '2 minutes'], ['5', '5 minutes'], ['10', '10 minutes'], ['30', '30 minutes']], set: (v) => saveSetting({ screensaverMinutes: Number(v) }) }; renderLayer(); },
  setNight: () => { ui.sheet = { type: 'choices', title: 'Night mode (dim clock only)', value: S.settings.nightOff + '-' + S.settings.nightOn, options: [['21:30-06:00', '9:30 PM to 6:00 AM'], ['22:00-06:00', '10:00 PM to 6:00 AM'], ['22:30-06:00', '10:30 PM to 6:00 AM'], ['23:00-06:30', '11:00 PM to 6:30 AM'], ['00:00-00:00', 'Off']], set: (v) => { const [a, b] = v.split('-'); saveSetting({ nightOff: a, nightOn: b }); } }; renderLayer(); },
  choicePick: (d) => { const s = ui.sheet; ui.sheet = null; s.set(d.v); renderLayer(); },
  setDog: () => openText({ title: "Dog's name", value: S.settings.dogName === 'Dog' ? '' : S.settings.dogName, go: 'Save', onDone: (t) => saveSetting({ dogName: t }) }),
  reload: () => location.reload(),
  rescan: async () => { const r = await api('GET', '/api/photos?rescan=1'); photos = r.photos; render(); toast(`${photos.length} photos found`); },
  startSaver: () => { if (!photos.length) return toast('No photos found on the Pi yet'); startSaver(true); },
  wake: () => stopSaver(),
};
const uniq = (a) => [...new Set(a.filter(Boolean))];
function lastGotLabel(s) {
  if (!s.lastGot) return 'Every time';
  const d = new Date(s.lastGot); const days = Math.round((fromKey(todayKey()) - fromKey(key(d))) / 864e5);
  return days === 0 ? 'Got today' : days === 1 ? 'Got yesterday' : days < 7 ? `Got ${DAYS[d.getDay()]}` : 'Every time';
}
async function addShopItem(title, by, pinned = false) {
  const ex = S.shopping.find((s) => !s.got && s.title.toLowerCase() === title.toLowerCase());
  if (ex && pinned && !ex.pinned) { await patch('shopping', ex.id, { pinned: true }); return toast(`${ex.title} pinned: on the list every time`, () => patch('shopping', ex.id, { pinned: false })); }
  if (ex) { const q = String((parseInt(ex.qty, 10) || 1) + 1); await patch('shopping', ex.id, { qty: q }); return toast(`${ex.title} × ${q}`, () => patch('shopping', ex.id, { qty: ex.qty })); }
  const old = S.shopping.find((s) => s.got && s.title.toLowerCase() === title.toLowerCase());
  if (old) { await patch('shopping', old.id, { got: false, by, qty: '1', pinned }); return toast(`${title} added for ${person(by).name}`, () => patch('shopping', old.id, { got: true, pinned: !!old.pinned })); }
  const r = await create('shopping', { title, qty: '1', by, got: false, pinned });
  toast(pinned ? `${title} pinned for ${person(by).name}` : `${title} added for ${person(by).name}`, () => remove('shopping', r.id));
}
async function setDinner(k, title, recipeId) {
  const old = S.dinners.filter((x) => x.date === k);
  for (const x of old) await api('DELETE', `/api/c/dinners/${x.id}`);
  const r = await create('dinners', { date: k, title, recipeId: recipeId || null });
  toast(`${title} on ${k === todayKey() ? 'tonight' : DAYS_LONG[fromKey(k).getDay()]}`, async () => { await api('DELETE', `/api/c/dinners/${r.id}`); for (const x of old) await api('PATCH', `/api/c/dinners/${x.id}`, { deleted: false }); await load(); });
}
async function saveSetting(p) { S.settings = await api('PATCH', '/api/settings', p); toast('Saved'); render(); }

/* ================= input: taps, ripple, idle ================= */
scr.addEventListener('pointerdown', (e) => {
  lastTouch = Date.now();
  if (ui.who !== 'family') ui.whoAt = Date.now();
  const r = scr.getBoundingClientRect(); const k = r.width / scr.offsetWidth;
  const x = (e.clientX - r.left) / k; const y = (e.clientY - r.top) / k;
  const rip = document.createElement('span'); rip.className = 'rip'; rip.style.cssText = `left:${x}px;top:${y}px;width:150px;height:150px`;
  scr.appendChild(rip); setTimeout(() => rip.remove(), 420);
}, { passive: true });
scr.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  if (el.hasAttribute('disabled')) return;
  if (ui.saver && el.dataset.a !== 'wake') return stopSaver();
  const f = A[el.dataset.a]; if (!f) return;
  Promise.resolve(f({ ...el.dataset })).catch((err) => { console.error(err); toast('Something went wrong. Try again.'); });
});
document.addEventListener('contextmenu', (e) => { if (e.target.id !== 'ptext') e.preventDefault(); });

function fit() { if (PHONE) return; const k = Math.min(innerWidth / 800, innerHeight / 1280); scr.style.transform = `scale(${k})`; }
addEventListener('resize', fit);

/* clock, timers, idle */
let lastMinute = -1;
setInterval(() => {
  if (!S) return;
  const n = new Date();
  document.querySelectorAll('[data-timer]').forEach((el) => { const t = S.timers.find((x) => x.id === el.dataset.timer); if (t) el.textContent = (el.tagName === 'SPAN' ? t.name + ' ' : '') + fmtLeft(t); });
  const ringing = S.timers.some((t) => !t.dismissed && t.pausedLeft == null && t.endsAt <= Date.now());
  if (ringing && !layerEl.querySelector('.alarm')) { if (ui.saver) { ui.saver = false; clearInterval(saverTimer); } renderLayer(); }
  if (n.getMinutes() !== lastMinute) { lastMinute = n.getMinutes(); if (!ui.sheet) render(); else renderLayer(); }
  if (!PHONE && ui.who !== 'family' && Date.now() - ui.whoAt > 120000 && !ui.sheet) { setWho('family'); ui.whoAt = 0; render(); }
  const idle = Date.now() - lastTouch;
  if (med.token && idle > MED_IDLE) { lockMeds(); render(); }
  if (!PHONE && !ui.saver && !ringing && idle > (S.settings.screensaverMinutes || 2) * 60e3) startSaver();
  if (!ringing) reloadWhenFree(idle);
}, 1000);

/* phones pause pages in the background: catch up when the Hub is opened again */
let hiddenAt = 0;
if (PHONE) document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); lockMeds(); render(); return; }
  if (!S) return;
  if (hiddenAt && Date.now() - hiddenAt > 5 * 60e3 && !ui.sheet) startSaver();
  live(); loadWeather();
  load().catch(() => toast("Can't reach the Hub. Is Tailscale on?"));
});

/* start */
fit();
if (PHONE) ui.who = localStorage.getItem('fh.who') || 'family';
(async () => {
  try { await load(); } catch (e) { viewEl.innerHTML = `<div class="empty" style="height:100%">Can't reach the hub server.${PHONE ? ' Is Tailscale on?' : ''}<br><span class="sm">${esc(e.message)}</span></div>`; setTimeout(() => location.reload(), 10000); return; }
  const wasSaver = sessionStorage.getItem('fh.saver'); sessionStorage.removeItem('fh.saver');
  if (PHONE || wasSaver) startSaver();
  live(); loadWeather();
  loadPhotos().then(() => { if (ui.saver && !saverOrder.length) { saverOrder = shuffle(photos); renderLayer(); } });
  setInterval(loadPhotos, 15 * 60e3); setInterval(loadWeather, 10 * 60e3);
})();
