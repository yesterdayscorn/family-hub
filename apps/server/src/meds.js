// The Meds list. It has its own file on the Pi (meds.json), kept apart from hub.json so that
// medications never reach /api/state, live updates, the lock screen or the daily copies.
// The server checks the PIN before it sends anything. Set the PIN with set-meds-pin.js.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const FREE_TRIES = 5;             // wrong PINs in a row before each new try has to wait
const WAIT = 5 * 60e3;
const SESSION = 5 * 60e3;         // an unlocked list closes this long after its last use
const MAX = 200;                  // longer text is refused, never cut: a cut dosage would be wrong
const SLOTS = ['am', 'pm'];

const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// A real calendar day that isn't in the future: "2026-02-30" and tomorrow are refused.
function pastDay(v) {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [y, m, d] = v.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d)) === v && v <= dayKey(new Date());
}
const scrypt = (pin, salt) => crypto.scryptSync(String(pin), Buffer.from(salt, 'hex'), 32);

export function openMeds(dir) {
  const file = path.join(dir, 'meds.json');
  const read = () => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { pin: null, rows: [] });
  const write = (db) => {
    const tmp = file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db), { mode: 0o600 });
    fs.renameSync(tmp, file);
  };
  const view = (db) => ({ rows: db.rows, updated: db.updated || null }); // updated: the day the list was last known to be right
  const sessions = new Map();     // token -> when it closes
  let wrong = 0; let waitUntil = 0;

  const open = (token) => {
    const ends = sessions.get(token);
    if (!ends || ends < Date.now()) { sessions.delete(token); return false; }
    sessions.set(token, Date.now() + SESSION);
    return true;
  };
  const text = (v) => (typeof v === 'string' && v.trim() && v.trim().length <= MAX ? v.trim() : null);

  return {
    setPin(pin) {
      if (!/^\d{4}$/.test(pin)) throw new Error('The PIN must be 4 digits');
      const salt = crypto.randomBytes(16).toString('hex');
      write({ ...read(), pin: { salt, hash: scrypt(pin, salt).toString('hex') } });
    },
    // Returns [http status, body].
    handle(method, action, body, token) {
      if (action === 'unlock' && method === 'POST') {
        const { pin } = read();
        if (!pin) return [409, { error: 'no pin' }];
        const left = waitUntil - Date.now();
        if (left > 0) return [429, { error: 'wait', seconds: Math.ceil(left / 1000) }];
        if (!crypto.timingSafeEqual(scrypt(body.pin, pin.salt), Buffer.from(pin.hash, 'hex'))) {
          wrong += 1;
          if (wrong < FREE_TRIES) return [403, { error: 'wrong pin' }];
          waitUntil = Date.now() + WAIT;
          return [429, { error: 'wait', seconds: WAIT / 1000 }];
        }
        wrong = 0;
        for (const [t, ends] of sessions) if (ends < Date.now()) sessions.delete(t);
        const fresh = crypto.randomBytes(24).toString('hex');
        sessions.set(fresh, Date.now() + SESSION);
        return [200, { token: fresh, ...view(read()) }];
      }
      if (action === 'lock' && method === 'POST') { sessions.delete(token); return [200, { ok: true }]; }
      if (!open(token)) return [401, { error: 'locked' }];

      const db = read();
      if (action === 'updated' && method === 'POST') {
        if (!pastDay(body.date)) return [400, { error: 'bad date' }];
        db.updated = body.date;
        write(db);
        return [200, view(db)];
      }
      if (!action && method === 'POST') {
        const name = text(body.name); const dose = text(body.dose);
        const slots = SLOTS.filter((s) => Array.isArray(body.slots) && body.slots.includes(s));
        if (!name || !dose || !slots.length) return [400, { error: 'bad medication' }];
        for (const slot of slots) db.rows.push({ id: crypto.randomUUID(), slot, name, dose });
      } else if (action && method === 'PATCH') {
        const row = db.rows.find((r) => r.id === action);
        if (!row) return [404, { error: 'not found' }];
        for (const k of ['name', 'dose']) if (k in body) { if (!text(body[k])) return [400, { error: 'bad medication' }]; row[k] = text(body[k]); }
        if ('slot' in body) { if (!SLOTS.includes(body.slot)) return [400, { error: 'bad medication' }]; row.slot = body.slot; }
      } else if (action && method === 'DELETE') {
        if (!db.rows.some((r) => r.id === action)) return [404, { error: 'not found' }];
        db.rows = db.rows.filter((r) => r.id !== action);
      } else return [404, { error: 'not found' }];
      db.updated = dayKey(new Date()); // any change to a medication counts as an update
      write(db);
      return [200, view(db)];
    },
  };
}
