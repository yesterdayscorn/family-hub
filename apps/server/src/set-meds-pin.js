// Sets or changes the 4-digit PIN for the Meds list. Medications already saved stay as they are.
// Run on the Pi:  node apps/server/src/set-meds-pin.js   then type the PIN and press Enter.
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import { openMeds } from './meds.js';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const pin = (await rl.question('New 4-digit PIN: ')).trim();
rl.close();
try {
  openMeds(process.env.DATA_DIR || path.join(os.homedir(), 'familyhub', 'data')).setPin(pin);
  console.log('Meds PIN saved.');
} catch (err) { console.error(err.message); process.exitCode = 1; }
