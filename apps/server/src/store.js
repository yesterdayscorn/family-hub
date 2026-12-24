// Tiny JSON-file store for the alpha.
// Every write goes to a temp file first and is then renamed over the real one,
// so a power cut mid-write never leaves a half-written file.
// A later version moves this to SQLite (see the build plan); the API stays the same.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const COLLECTIONS = [
  'events', 'chores', 'choreLog', 'shopping', 'todos', 'notes',
  'dinners', 'recipes', 'countdowns', 'dogMeals', 'timers', 'schoolItems', 'schoolLog',
];

const PEOPLE = [
  { id: 'jerry', name: 'Jerry', colour: '#14b8a6', ink: '#042f2e', warmCold: 0 },
  { id: 'abby', name: 'Abby', colour: '#9333ea', ink: '#ffffff', warmCold: 0 },
  { id: 'hope', name: 'Hope', colour: '#a78bfa', ink: '#2e1065', warmCold: 0 },
  { id: 'mackenzie', name: 'Mackenzie', colour: '#f472b6', ink: '#4a0425', warmCold: 0 },
];

const DEFAULT_SETTINGS = {
  screensaverMinutes: 2,
  nightOff: '22:30',
  nightOn: '06:00',
  dogName: 'Dog',
  weather: null, // { name, lat, lon } once Jerry confirms the town
};

// Before School checklists (0.0.4). `when` lists the weather kinds an item shows on:
// cold (feels below 45°F), mild (45 to 59°F), warm (60°F and up). Empty = every day.
function seedSchool() {
  const now = new Date().toISOString();
  const rows = [];
  const add = (who, list) => list.forEach(([title, icon, when = []], i) =>
    rows.push({ id: id(), who, title, icon, when, order: i, created: now, updated: now, deleted: false }));
  const base = [['Get dressed', 'shirt'], ['Brush teeth', 'tooth']];
  const clothes = [['Coat', 'coat', ['cold']], ['Boots', 'boot', ['cold']], ['Gloves', 'glove', ['cold']],
    ['Jacket', 'jacket', ['mild']], ['Shoes', 'shoe', ['mild', 'warm']], ['Sunscreen', 'sunscreen', ['warm']]];
  add('mackenzie', [...base, ['Comb hair', 'comb'], ['Water bottle', 'bottle'], ...clothes]);
  add('hope', [...base, ['Brush hair', 'comb'], ['Water bottle', 'bottle'], ['Backpack', 'backpack'], ['Lunch', 'lunch'], ...clothes]);
  return rows;
}

function seed() {
  const now = new Date().toISOString();
  const cd = (name, month, day, kind = 'Holiday') => ({ id: id(), name, month, day, yearly: true, kind, created: now, updated: now });
  return {
    version: 1,
    people: PEOPLE,
    settings: DEFAULT_SETTINGS,
    products: {}, // scanned barcodes and their names (0.1.2)
    events: [], chores: [], choreLog: [], shopping: [], todos: [], notes: [],
    dinners: [], recipes: [], dogMeals: [], timers: [],
    schoolItems: seedSchool(), schoolLog: [],
    countdowns: [
      cd('Christmas', 12, 25), cd("New Year's Day", 1, 1), cd("Valentine's Day", 2, 14),
      cd('Halloween', 10, 31), cd('Fourth of July', 7, 4),
    ],
  };
}

export function id() {
  return crypto.randomUUID().slice(0, 12);
}

export function openStore(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'hub.json');
  let db;
  if (fs.existsSync(file)) {
    db = JSON.parse(fs.readFileSync(file, 'utf8'));
    db.schoolItems ??= seedSchool();
    for (const c of COLLECTIONS) db[c] ??= [];
    db.settings = { ...DEFAULT_SETTINGS, ...(db.settings || {}) };
    db.people ??= PEOPLE;
    db.products ??= {};
  } else {
    db = seed();
  }
  let timer = null;
  const flush = () => {
    timer = null;
    const tmp = file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, file);
  };
  const save = () => { if (!timer) timer = setTimeout(flush, 150); };
  flush();

  // Daily safety copy of the data file (keeps 14 days).
  const backup = () => {
    const bdir = path.join(dir, 'backups');
    fs.mkdirSync(bdir, { recursive: true });
    const day = new Date().toISOString().slice(0, 10);
    const target = path.join(bdir, `hub-${day}.json`);
    if (!fs.existsSync(target)) fs.copyFileSync(file, target);
    const old = fs.readdirSync(bdir).filter((f) => f.startsWith('hub-')).sort().slice(0, -14);
    for (const f of old) fs.unlinkSync(path.join(bdir, f));
  };
  backup();
  setInterval(backup, 60 * 60 * 1000).unref();

  // Soft-deleted rows are removed after 30 days.
  const tidy = () => {
    const cutoff = Date.now() - 30 * 864e5;
    for (const c of COLLECTIONS) db[c] = db[c].filter((r) => !(r.deleted && Date.parse(r.updated) < cutoff));
    save();
  };
  tidy();

  return {
    get state() { return db; },
    create(coll, data) {
      const now = new Date().toISOString();
      const row = { ...data, id: id(), created: now, updated: now, deleted: false };
      db[coll].push(row);
      save();
      return row;
    },
    update(coll, rid, patch) {
      const row = db[coll].find((r) => r.id === rid);
      if (!row) return null;
      Object.assign(row, patch, { id: row.id, created: row.created, updated: new Date().toISOString() });
      save();
      return row;
    },
    product(code, patch) {
      if (patch) { db.products[code] = { ...db.products[code], ...patch }; save(); }
      return db.products[code] || null;
    },
    settings(patch) {
      db.settings = { ...db.settings, ...patch };
      save();
      return db.settings;
    },
    flush,
  };
}
