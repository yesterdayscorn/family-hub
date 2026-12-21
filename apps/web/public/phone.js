/* Family Hub OS 0.0.7: phone view of To-dos and Shopping.
   Same server and data as the fridge screen, so a tick here shows on the fridge
   within a second (and the other way round, through /api/live).
   Rules match the fridge app: ticked to-dos stay until tomorrow, pinned shopping
   items stay on the list when ticked, adding an item already on the list bumps its count. */
'use strict';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const todayKey = () => key(new Date());
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ANYONE = { id: '', name: 'Anyone', colour: '#9333ea', ink: '#ffffff' };
const CHECK = (c) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const XICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

let S = null;
const ui = {
  tab: localStorage.getItem('fh.tab') || 'todos',
  me: localStorage.getItem('fh.me') || '',
  who: 'all', shop: 'need', sheet: null, toast: null, edit: false,
};

/* ---------- server ---------- */
async function api(method, path, body) {
  const res = await fetch(path, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status}`);
  return res.json();
}
async function load() {
  try { S = await api('GET', '/api/state'); $('#off').hidden = true; } catch { $('#off').hidden = false; }
  render();
}
const create = async (c, d) => { const r = await api('POST', `/api/c/${c}`, d); await load(); return r; };
const patch = async (c, id, d) => { const r = await api('PATCH', `/api/c/${c}/${id}`, d); await load(); return r; };
const remove = async (c, id) => { await api('DELETE', `/api/c/${c}/${id}`); await load(); };
function live() {
  const es = new EventSource('/api/live');
  let t = null;
  es.onmessage = (m) => { const k = JSON.parse(m.data).kind; if (k === 'todos' || k === 'shopping' || k === 'settings') { clearTimeout(t); t = setTimeout(load, 120); } };
  es.onerror = () => { $('#off').hidden = false; };
  es.onopen = () => { $('#off').hidden = true; };
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });

/* ---------- helpers ---------- */
const person = (id) => (S && S.people.find((p) => p.id === id)) || ANYONE;
const av = (id) => { const p = person(id); return `<span class="av" style="--pc:${p.colour};--pi:${p.ink}">${esc(p.name[0])}</span>`; };
function toast(text, undo) {
  ui.toast = { text, undo };
  clearTimeout(toast.t); toast.t = setTimeout(() => { ui.toast = null; renderLayer(); }, 5000);
  renderLayer();
}
function lastGotLabel(s) {
  if (!s.lastGot) return 'Every time';
  const d = new Date(s.lastGot); const days = Math.round((fromKey(todayKey()) - fromKey(key(d))) / 864e5);
  return days === 0 ? 'Got today' : days === 1 ? 'Got yesterday' : days < 7 ? `Got ${DAYS[d.getDay()]}` : 'Every time';
}

/* ---------- views ---------- */
function vTodos() {
  const tk = todayKey(); const wk = key(addDays(new Date(), 7)); const f = ui.who;
  const open = S.todos.filter((t) => (!t.done || t.doneDate === tk) && (f === 'all' || t.who === f || !t.who));
  const grp = (t) => (t.due && t.due <= tk ? 'Today' : t.due && t.due <= wk ? 'This week' : t.due ? 'Later' : 'Someday');
  const order = ['Today', 'This week', 'Later', 'Someday'];
  open.sort((a, b) => order.indexOf(grp(a)) - order.indexOf(grp(b)) || (a.due || '9').localeCompare(b.due || '9') || a.created.localeCompare(b.created));
  const chips = `<div class="chips">${[['all', 'Everyone'], ...S.people.map((p) => [p.id, p.name])].map(([id, n]) => `<button class="chip${f === id ? ' on' : ''}" data-act="who" data-id="${id}"${id !== 'all' ? ` style="--pc:${person(id).colour}"` : ''}>${id !== 'all' ? '<i class="d"></i>' : ''}${esc(n)}</button>`).join('')}<button class="chip${ui.edit ? ' on' : ''}" data-act="edit">${ui.edit ? 'Done editing' : 'Edit'}</button></div>`;
  let rows = ''; let last = '';
  for (const t of open) {
    const g = grp(t); if (g !== last) { rows += `<h2>${g}</h2>`; last = g; }
    const p = person(t.who || ''); const late = t.due && t.due < tk && !t.done;
    const due = t.due ? `<span class="tag${late ? ' late' : ''}">${t.due === tk ? 'Today' : late ? 'Late' : DAYS[fromKey(t.due).getDay()] + ' ' + fromKey(t.due).getDate()}</span>` : '';
    rows += `<div class="row${t.done ? ' done' : ''}" style="--pc:${p.colour}"><button class="tick" data-act="tickTodo" data-id="${t.id}" aria-label="${t.done ? 'Not done' : 'Done'}, ${esc(t.title)}"><span class="box">${t.done ? CHECK('#fff') : ''}</span><span class="tx"><b>${esc(t.title)}</b><small>${esc(t.who ? p.name : 'Anyone')}</small></span>${due}</button>${ui.edit ? `<button class="x" data-act="delTodo" data-id="${t.id}" aria-label="Delete ${esc(t.title)}">${XICON}</button>` : ''}</div>`;
  }
  return chips + (rows || '<div class="empty">Nothing to do. Nice!</div>');
}
function vShopping() {
  const need = S.shopping.filter((s) => !s.got).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || a.created.localeCompare(b.created));
  const got = S.shopping.filter((s) => s.got).sort((a, b) => b.updated.localeCompare(a.updated));
  const items = ui.shop === 'need' ? need : got;
  const seg = `<div class="chips"><button class="chip${ui.shop === 'need' ? ' on' : ''}" data-act="shopTab" data-v="need">To get (${need.length})</button><button class="chip${ui.shop === 'got' ? ' on' : ''}" data-act="shopTab" data-v="got">Got it (${got.length})</button><button class="chip${ui.edit ? ' on' : ''}" data-act="edit">${ui.edit ? 'Done editing' : 'Edit'}</button></div>`;
  const rows = items.map((s) => {
    const p = person(s.by);
    const meta = s.pinned ? `<span class="tag pin">${esc(lastGotLabel(s))}</span>` : '';
    const qty = s.qty && s.qty !== '1' ? ` × ${esc(s.qty)}` : '';
    return `<div class="row${s.got ? ' done' : ''}" style="--pc:${p.colour}"><button class="tick" data-act="tickShop" data-id="${s.id}" aria-label="${s.got ? 'Not got' : 'Got'}, ${esc(s.title)}"><span class="box">${s.got ? CHECK(p.ink) : ''}</span><span class="tx"><b>${esc(s.title)}${qty}</b><small>${esc(p.name)}</small></span>${meta}</button>${ui.edit ? `<button class="x" data-act="delShop" data-id="${s.id}" aria-label="Delete ${esc(s.title)}">${XICON}</button>` : ''}</div>`;
  }).join('');
  return seg + (rows || `<div class="empty">${ui.shop === 'need' ? 'The list is empty.' : 'Nothing ticked yet.'}</div>`);
}
function render() {
  document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.tab === ui.tab));
  const me = person(ui.me);
  $('#me').innerHTML = ui.me ? `${av(ui.me)}${esc(me.name)}` : '<span class="av" style="--pc:#e4dcf3;--pi:#5b4d78">?</span>Who are you?';
  if (!S) { $('#main').innerHTML = '<div class="empty">Loading…</div>'; return; }
  $('#nTodos').textContent = S.todos.filter((t) => !t.done).length || '';
  $('#nShop').textContent = S.shopping.filter((s) => !s.got).length || '';
  $('#main').innerHTML = ui.tab === 'todos' ? vTodos() : vShopping();
  renderLayer();
  if (!ui.me && !ui.sheet) { ui.sheet = { type: 'me' }; renderLayer(); }
}

/* ---------- sheets ---------- */
function sheetHtml() {
  const s = ui.sheet;
  if (s.type === 'me') {
    return `<h3>Who's using this phone?</h3><p style="margin:-6px 0 0;color:#5b4d78;font-size:15px">New shopping items are added under this name.</p>
<div class="whog">${S.people.map((p) => `<button data-act="setMe" data-id="${p.id}">${av(p.id)}${esc(p.name)}</button>`).join('')}</div>`;
  }
  if (s.type === 'todo') {
    const tk = new Date();
    const when = [[key(tk), 'Today'], [key(addDays(tk, 1)), 'Tomorrow'], [key(addDays(tk, 7)), 'Next week'], ['', 'Someday']];
    return `<h3>New to-do</h3><input id="txt" placeholder="Call the dentist…" maxlength="200" enterkeyhint="done" value="${esc(s.title || '')}">
<div class="lbl">Who</div><div class="chips">${[ANYONE, ...S.people].map((p) => `<button class="chip${(s.who || '') === p.id ? ' on' : ''}" data-act="sheetSet" data-f="who" data-v="${p.id}">${esc(p.name)}</button>`).join('')}</div>
<div class="lbl">When</div><div class="chips">${when.map(([v, l]) => `<button class="chip${(s.due ?? '') === v ? ' on' : ''}" data-act="sheetSet" data-f="due" data-v="${v}">${l}</button>`).join('')}</div>
<button class="go" data-act="saveTodo">Save to-do</button><button class="ghost" data-act="close">Cancel</button>`;
  }
  if (s.type === 'shop') {
    return `<h3>Add to shopping</h3><input id="txt" placeholder="Milk, eggs…" maxlength="200" enterkeyhint="done" value="${esc(s.title || '')}">
<div class="chips"><button class="chip${s.pin ? ' on' : ''}" data-act="sheetSet" data-f="pin" data-v="${s.pin ? '' : '1'}">Every time</button><span style="font-size:14px;color:#5b4d78;align-self:center">${s.pin ? 'Stays on the list after it is ticked' : 'Pin it to buy it every trip'}</span></div>
<button class="go" data-act="saveShop">Add for ${esc(person(ui.me).name)}</button><button class="ghost" data-act="close">Cancel</button>`;
  }
  return '';
}
function renderLayer() {
  const l = $('#layer');
  let h = '';
  if (ui.sheet && S) h += `<div class="scrim" data-act="${ui.sheet.type === 'me' && !ui.me ? '' : 'close'}"></div><div class="sheet">${sheetHtml()}</div>`;
  if (ui.toast) h += `<div class="toast"><span>${esc(ui.toast.text)}</span>${ui.toast.undo ? '<button data-act="undo">Undo</button>' : ''}</div>`;
  l.innerHTML = h;
  const t = $('#txt');
  if (t) {
    if (!ui.sheet.focused) { ui.sheet.focused = true; t.focus(); }
    t.addEventListener('input', () => { ui.sheet.title = t.value; });
    t.addEventListener('keydown', (e) => { if (e.key === 'Enter') act(ui.sheet.type === 'todo' ? 'saveTodo' : 'saveShop', {}); });
  }
}

/* ---------- actions ---------- */
const A = {
  who: (d) => { ui.who = d.id; render(); },
  edit: () => { ui.edit = !ui.edit; render(); },
  shopTab: (d) => { ui.shop = d.v; render(); },
  setMe: (d) => { ui.me = d.id; localStorage.setItem('fh.me', d.id); ui.sheet = null; render(); },
  close: () => { ui.sheet = null; renderLayer(); },
  undo: async () => { const u = ui.toast && ui.toast.undo; ui.toast = null; renderLayer(); if (u) await u(); },
  sheetSet: (d) => { ui.sheet[d.f] = d.f === 'pin' ? !!d.v : d.v; renderLayer(); },
  tickTodo: async (d) => {
    const t = S.todos.find((x) => x.id === d.id); if (!t) return;
    await patch('todos', t.id, { done: !t.done, doneDate: t.done ? null : todayKey() });
    if (!t.done) toast(`Done: ${t.title}`, () => patch('todos', t.id, { done: false, doneDate: null }));
  },
  delTodo: async (d) => { const t = S.todos.find((x) => x.id === d.id); await remove('todos', d.id); toast(`Removed ${t.title}`, () => patch('todos', d.id, { deleted: false })); },
  saveTodo: async () => {
    const s = ui.sheet; const title = (s.title || '').trim(); if (!title) return;
    ui.sheet = null; renderLayer();
    const r = await create('todos', { title, who: s.who || null, due: s.due || null, done: false });
    toast('To-do added', () => remove('todos', r.id));
  },
  tickShop: async (d) => {
    const s = S.shopping.find((x) => x.id === d.id); if (!s) return;
    if (s.pinned && !s.got) {
      const was = { lastGot: s.lastGot || null, qty: s.qty };
      await patch('shopping', s.id, { lastGot: new Date().toISOString(), qty: '1' });
      return toast(`Got ${s.title}. It stays on the list`, () => patch('shopping', s.id, was));
    }
    await patch('shopping', s.id, { got: !s.got });
    if (!s.got) toast(`Got ${s.title}`, () => patch('shopping', s.id, { got: false }));
  },
  delShop: async (d) => { const s = S.shopping.find((x) => x.id === d.id); await remove('shopping', d.id); toast(`Removed ${s.title}`, () => patch('shopping', d.id, { deleted: false })); },
  saveShop: async () => {
    const s = ui.sheet; const title = (s.title || '').trim(); if (!title) return;
    ui.sheet = null; renderLayer();
    await addShopItem(title, ui.me || 'jerry', !!s.pin);
  },
};
async function addShopItem(title, by, pinned) {
  const ex = S.shopping.find((s) => !s.got && s.title.toLowerCase() === title.toLowerCase());
  if (ex && pinned && !ex.pinned) { await patch('shopping', ex.id, { pinned: true }); return toast(`${ex.title} pinned`, () => patch('shopping', ex.id, { pinned: false })); }
  if (ex) { const q = String((parseInt(ex.qty, 10) || 1) + 1); await patch('shopping', ex.id, { qty: q }); return toast(`${ex.title} × ${q}`, () => patch('shopping', ex.id, { qty: ex.qty })); }
  const old = S.shopping.find((s) => s.got && s.title.toLowerCase() === title.toLowerCase());
  if (old) { await patch('shopping', old.id, { got: false, by, qty: '1', pinned }); return toast(`${title} added`, () => patch('shopping', old.id, { got: true, pinned: !!old.pinned })); }
  const r = await create('shopping', { title, qty: '1', by, got: false, pinned });
  toast(`${title} added`, () => remove('shopping', r.id));
}
async function act(name, data) {
  if (!A[name]) return;
  try { await A[name](data); } catch (e) { console.error(e); toast("Couldn't save. Check Tailscale and try again."); }
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || !b.dataset.act) return;
  act(b.dataset.act, { ...b.dataset });
});
document.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => { ui.tab = b.dataset.tab; ui.edit = false; localStorage.setItem('fh.tab', ui.tab); render(); window.scrollTo(0, 0); }));
$('#add').addEventListener('click', () => {
  if (!S) return;
  ui.sheet = ui.tab === 'todos' ? { type: 'todo', title: '', who: ui.who === 'all' ? '' : ui.who, due: todayKey() } : { type: 'shop', title: '', pin: false };
  renderLayer();
});
$('#me').addEventListener('click', () => { if (S) { ui.sheet = { type: 'me' }; renderLayer(); } });

load().then(live);
