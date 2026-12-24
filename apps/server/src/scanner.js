// The barcode scanner in the chin (GM861 over USB, in "USB virtual serial port" mode).
// Linux shows it as /dev/ttyACM0. It sends the digits of each barcode followed by a return.
// The server reads it, not the browser, so a scan works on any screen, also from the screensaver.
import fs from 'node:fs';
import path from 'node:path';
import tty from 'node:tty';

const LOOKUP = process.env.PRODUCT_LOOKUP_URL || 'https://world.openfoodfacts.org/api/v3/product/';
const AGAIN = 4000;    // an item held in front of the scanner is read over and over: count it once
const RETRY = 5000;    // how often to look for the scanner while it is unplugged
const LOOKUP_WAIT = 5000; // give up on the product database after this long, and ask for a name instead

// A 12-digit UPC is the same product as its 13-digit form with a 0 in front.
export const cleanCode = (raw) => {
  const c = String(raw).trim();
  return /^\d{8,14}$/.test(c) ? (c.length === 12 ? '0' + c : c) : null;
};

// onChange is called when the scanner is plugged in or unplugged.
export function openReader(onCode, onChange, device = process.env.SCANNER_DEVICE) {
  let connected = false; let warned = '';
  let last = ''; let lastAt = 0;
  const find = () => {
    if (device) return device;
    const name = fs.readdirSync('/dev').filter((f) => /^ttyACM\d+$/.test(f)).sort()[0];
    return name && path.join('/dev', name);
  };
  const line = (raw) => {
    const code = cleanCode(raw);
    if (!code) return;
    const now = Date.now(); const held = code === last && now - lastAt < AGAIN;
    last = code; lastAt = now;
    if (!held) onCode(code);
  };
  const start = () => {
    let input; let buf = ''; let quiet = null; let done = false; let fd = null;
    const retry = (why) => {
      if (done) return;
      done = true; clearTimeout(quiet);
      const was = connected;
      if (was) console.log('scanner unplugged');
      else if (why && why !== warned) { warned = why; console.warn('scanner:', why); }
      connected = false;
      if (was) onChange();
      if (input) input.destroy();
      else if (fd !== null) fs.closeSync(fd);
      setTimeout(start, RETRY).unref();
    };
    try {
      const dev = find();
      if (!dev) return retry();
      fd = fs.openSync(dev, fs.constants.O_RDWR | fs.constants.O_NOCTTY | fs.constants.O_NONBLOCK);
      input = new tty.ReadStream(fd);
      input.setRawMode(true);
      input.setEncoding('latin1');
      connected = true; warned = '';
      console.log('scanner ready on', dev);
      onChange();
    } catch (err) { return retry(err.message); }
    input.on('data', (s) => {
      clearTimeout(quiet);
      const parts = (buf + s).split(/[\r\n]+/);
      buf = parts.pop().slice(-64);
      parts.forEach(line);
      // Still works if the scanner is ever set to send no return after the digits.
      if (buf) quiet = setTimeout(() => { const b = buf; buf = ''; line(b); }, 200);
    });
    input.on('error', (err) => retry(err.message));
    input.on('end', () => retry());
    input.on('close', () => retry());
  };
  start();
  return { get connected() { return connected; } };
}

// Names a barcode from Open Food Facts, a free product database. Only the barcode is sent.
// Answers { name, size }, or null when the product isn't listed. Throws when it can't be reached.
export async function lookUp(code, version) {
  const res = await fetch(`${LOOKUP}${code}?fields=product_name,brands,quantity`, {
    signal: AbortSignal.timeout(LOOKUP_WAIT), headers: { 'User-Agent': `FamilyHubOS/${version}` } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const p = (await res.json()).product || {};
  const title = String(p.product_name || '').trim();
  if (!title) return null;
  // "Jif" + "Creamy Peanut Butter", but just "Cheerios" when the title already holds a brand.
  const brands = String(p.brands || '').split(',').map((x) => x.trim()).filter(Boolean);
  const name = brands.length && !brands.some((x) => title.toLowerCase().includes(x.toLowerCase())) ? `${brands[0]} ${title}` : title;
  return { name: name.slice(0, 80), size: String(p.quantity || '').trim().slice(0, 30) };
}
