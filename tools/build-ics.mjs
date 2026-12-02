// Regenerates mia-7th-birthday.ics from the CONFIG block in index.html.
// Run:  node tools/build-ics.mjs
// Why a real file instead of a runtime Blob: iOS Safari ignores `download` on
// blob: URLs, so tapping the .ics option on an iPhone did nothing. A real
// https .ics (text/calendar) makes iOS show its "Add to Calendar" sheet.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');

const m = html.match(/const CONFIG = (\{[\s\S]*?\n\});/);
if (!m) throw new Error('CONFIG block not found in index.html');
const CONFIG = new Function('return ' + m[1])();

const icsDate = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const START = new Date(CONFIG.start);
const END = new Date(CONFIG.end);
const mapURL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONFIG.mapQuery);

const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const enc = new TextEncoder();
function fold(line) {
  if (enc.encode(line).length <= 73) return line;
  const out = [];
  let cur = '', bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    const limit = out.length ? 72 : 73;
    if (bytes + b > limit) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  if (cur) out.push(cur);
  return out.join('\r\n ');
}

const lines = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//MIA TURNS 7//Birthday Invitation//EN',
  'CALSCALE:GREGORIAN',
  'METHOD:PUBLISH',
  'X-WR-CALNAME:' + esc("Mia's 7th Birthday"),
  'BEGIN:VEVENT',
  'UID:mia-turns-7-' + icsDate(START) + '@birthday-invite',
  'DTSTAMP:' + icsDate(new Date()),
  'DTSTART:' + icsDate(START),
  'DTEND:' + icsDate(END),
  'SUMMARY:' + esc(CONFIG.title),
  'LOCATION:' + esc(CONFIG.venue + ' - ' + CONFIG.address),
  'DESCRIPTION:' + esc(CONFIG.desc.join('\n')),
  'URL:' + mapURL,
  'STATUS:CONFIRMED',
  'TRANSP:OPAQUE',
  'BEGIN:VALARM',
  'TRIGGER:-PT60M',
  'ACTION:DISPLAY',
  'DESCRIPTION:' + esc("Mia's birthday party starts in 1 hour"),
  'END:VALARM',
  'END:VEVENT',
  'END:VCALENDAR'
];

writeFileSync(join(root, 'mia-7th-birthday.ics'), lines.map(fold).join('\r\n') + '\r\n');
console.log('wrote mia-7th-birthday.ics ·', icsDate(START), '→', icsDate(END));
