// Family Hub OS "Alpha - Bloom". VERSION below is the release: open pages reload when it changes.
// One small Node server with no dependencies: it serves the Bloom web app,
// saves everything to a data file on the Pi, lists the screensaver photos,
// and keeps a weather forecast once a location is set.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { openStore, COLLECTIONS } from './store.js';
import { openMeds } from './meds.js';
import { openReader, lookUp, cleanCode } from './scanner.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const VERSION = '0.1.2';
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '0.0.0.0';
const DATA_DIR = process.env.DATA_DIR || path.join(os.homedir(), 'familyhub', 'data');
const WEB_DIR = process.env.WEB_DIR || path.resolve(here, '../../web/public');
const PHOTO_DIRS = (process.env.PHOTO_DIRS ||
  ['/mnt/photos/display', path.join(os.homedir(), 'familyhub/photos/display'),
   '/mnt/photos/originals', path.join(os.homedir(), 'familyhub/photos/originals'), '/mnt/photos'].join(':'))
  .split(':').filter(Boolean);

const store = openStore(DATA_DIR);
const meds = openMeds(DATA_DIR);

/* ---------- live updates (Server-Sent Events) ---------- */
const clients = new Set();
function broadcast(kind, more) {
  for (const res of clients) res.write(`data: ${JSON.stringify({ kind, at: Date.now(), ...more })}\n\n`);
}
setInterval(() => { for (const res of clients) res.write(': ping\n\n'); }, 25000).unref();

/* ---------- photos ---------- */
const IMG = /\.(jpe?g|png|webp|gif)$/i;
let photoRoot = null;
let photos = [];
// Same name + same size counts as a duplicate (e.g. a "highlights" copy of a folder).
function walk(dir, base, out, seen = new Set()) {
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  entries.sort((a, b) => Number(a.isDirectory()) - Number(b.isDirectory()) || a.name.localeCompare(b.name));
  for (const e of entries) {
    if (e.name.startsWith('.')) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { walk(full, base, out, seen); continue; }
    if (!IMG.test(e.name)) continue;
    let size = 0; try { size = fs.statSync(full).size; } catch { continue; }
    const k = e.name.toLowerCase() + ':' + size;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(path.relative(base, full));
  }
}
function scanPhotos() {
  for (const d of PHOTO_DIRS) {
    const out = [];
    walk(d, d, out);
    if (out.length) { photoRoot = d; photos = out.sort(); return; }
  }
  photoRoot = null; photos = [];
}
scanPhotos();
setInterval(scanPhotos, 10 * 60 * 1000).unref();

/* ---------- weather (Open-Meteo, only once a location is set) ---------- */
let weather = null;
async function refreshWeather() {
  const loc = store.state.settings.weather;
  if (!loc || typeof loc.lat !== 'number' || typeof loc.lon !== 'number') return;
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + loc.lat + '&longitude=' + loc.lon +
    '&current=temperature_2m,apparent_temperature,weather_code' +
    '&hourly=temperature_2m,apparent_temperature,precipitation_probability,snowfall,weather_code,uv_index' +
    '&daily=temperature_2m_max,temperature_2m_min,weather_code' +
    '&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=auto&forecast_days=2';
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'FamilyHubOS/' + VERSION } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    weather = { fetched: new Date().toISOString(), data: await res.json() };
    broadcast('weather');
  } catch (err) {
    console.warn('weather refresh failed; keeping the last forecast:', err.message);
  }
}
refreshWeather();
setInterval(refreshWeather, 30 * 60 * 1000).unref();

/* ---------- barcode scanner (0.1.2) ---------- */
// Each scan is announced once with isNew. If the name had to be looked up, a second message brings it.
const scanRow = (code) => { const p = store.product(code) || {}; return { code, name: p.name || '', size: p.size || '', at: p.at || null }; };
async function scanned(code) {
  const known = store.product(code, { at: Date.now() });
  const id = `${code}-${known.at}`;
  if (known.name) return broadcast('scan', { scan: { ...scanRow(code), id, isNew: true } });
  broadcast('scan', { scan: { ...scanRow(code), id, isNew: true, looking: true } });
  let offline = false;
  try {
    const found = await lookUp(code, VERSION);
    if (found && !store.product(code).name) store.product(code, found);
  } catch (err) { offline = true; console.warn('product lookup failed:', err.message); }
  broadcast('scan', { scan: { ...scanRow(code), id, offline } });
}
const scanner = openReader((code) => scanned(code).catch((err) => console.error(err)), () => broadcast('scans'));
const recentScans = () => Object.keys(store.state.products).map(scanRow).filter((r) => r.at).sort((a, b) => b.at - a.at).slice(0, 20);

/* ---------- http helpers ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.json': 'application/json', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };

function send(res, code, body, type = 'application/json') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(type === 'application/json' ? JSON.stringify(body) : body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > 64 * 1024) { reject(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
function serveFile(res, root, rel, cache) {
  const file = path.resolve(root, '.' + path.sep + rel);
  if (!file.startsWith(path.resolve(root) + path.sep)) return send(res, 403, { error: 'forbidden' });
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, { error: 'not found' });
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': st.size, 'Cache-Control': cache ? 'public, max-age=86400' : 'no-cache' });
    fs.createReadStream(file).pipe(res);
  });
}
const clean = (row) => {
  // Keep payloads small and plain: strings up to 500 chars, simple values only.
  const out = {};
  for (const [k, v] of Object.entries(row || {})) {
    if (['id', 'created', 'updated'].includes(k)) continue;
    if (typeof v === 'string') out[k] = v.slice(0, 500);
    else if (typeof v === 'number' || typeof v === 'boolean' || v === null) out[k] = v;
    else if (Array.isArray(v)) out[k] = v.slice(0, 50).map((x) => (typeof x === 'string' ? x.slice(0, 200) : x));
    else if (typeof v === 'object') out[k] = v;
  }
  return out;
};

/* ---------- routes ---------- */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = decodeURIComponent(url.pathname);
  try {
    if (p === '/api/state' && req.method === 'GET') {
      const s = store.state;
      const out = { version: VERSION, people: s.people, settings: s.settings, photoCount: photos.length };
      for (const c of COLLECTIONS) out[c] = s[c].filter((r) => !r.deleted);
      return send(res, 200, out);
    }
    if (p === '/api/live') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
      // Open pages reconnect after an update restarts the server, and learn the new version here.
      res.write(`retry: 3000\ndata: ${JSON.stringify({ kind: 'hello', version: VERSION })}\n\n`);
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }
    let m = p.match(/^\/api\/c\/(\w+)(?:\/([\w-]+))?$/);
    if (m && COLLECTIONS.includes(m[1])) {
      const [, coll, rid] = m;
      if (req.method === 'POST' && !rid) {
        const row = store.create(coll, clean(await readBody(req)));
        broadcast(coll);
        return send(res, 201, row);
      }
      if (req.method === 'PATCH' && rid) {
        const row = store.update(coll, rid, clean(await readBody(req)));
        if (!row) return send(res, 404, { error: 'not found' });
        broadcast(coll);
        return send(res, 200, row);
      }
      if (req.method === 'DELETE' && rid) {
        const row = store.update(coll, rid, { deleted: true });
        if (!row) return send(res, 404, { error: 'not found' });
        broadcast(coll);
        return send(res, 200, row);
      }
    }
    m = p.match(/^\/api\/meds(?:\/([\w-]+))?$/);
    if (m) {
      // Errors here are answered without details, so a PIN or a medication never reaches the log.
      try { return send(res, ...meds.handle(req.method, m[1], await readBody(req), req.headers['x-meds-token'])); }
      catch { console.error('meds request failed'); return send(res, 400, { error: 'meds request failed' }); }
    }
    if (p === '/api/scans' && req.method === 'GET') return send(res, 200, { connected: scanner.connected, recent: recentScans() });
    m = p.match(/^\/api\/scans\/(\d+)$/);
    if (m && req.method === 'PATCH') { // the family's own name for a product
      const code = cleanCode(m[1]); const name = String((await readBody(req)).name || '').trim().slice(0, 80);
      if (!code || !store.product(code)) return send(res, 404, { error: 'not found' });
      if (!name) return send(res, 400, { error: 'name needed' });
      store.product(code, { name });
      broadcast('scans');
      return send(res, 200, scanRow(code));
    }
    if (p === '/api/settings' && req.method === 'PATCH') {
      const body = await readBody(req);
      const allowed = ['screensaverMinutes', 'nightOff', 'nightOn', 'dogName', 'weather'];
      const patch = Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));
      const s = store.settings(patch);
      if ('weather' in patch) refreshWeather();
      broadcast('settings');
      return send(res, 200, s);
    }
    if (p === '/api/weather') return send(res, 200, weather || { fetched: null, data: null });
    if (p === '/api/photos') {
      if (url.searchParams.has('rescan')) scanPhotos();
      return send(res, 200, { root: photoRoot, count: photos.length, photos: photos.map((f) => '/photos/' + f.split(path.sep).map(encodeURIComponent).join('/')) });
    }
    if (p.startsWith('/photos/')) {
      if (!photoRoot) return send(res, 404, { error: 'no photos' });
      return serveFile(res, photoRoot, p.slice('/photos/'.length), true);
    }
    if (p === '/api/health') return send(res, 200, { ok: true, version: VERSION, uptime: process.uptime(), photos: photos.length });
    // 0.0.8: phones use the full app at /. Icons saved from 0.0.7 still point here.
    if (p === '/phone') { res.writeHead(302, { Location: '/', 'Cache-Control': 'no-store' }); return res.end(); }
    if (req.method === 'GET') return serveFile(res, WEB_DIR, p === '/' ? 'index.html' : p.slice(1), false);
    return send(res, 404, { error: 'not found' });
  } catch (err) {
    console.error(err);
    return send(res, 400, { error: String(err.message || err) });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Family Hub OS ${VERSION} on http://${HOST}:${PORT}  data=${DATA_DIR}  photos=${photoRoot || 'none'} (${photos.length})`);
});
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { store.flush(); process.exit(0); });
