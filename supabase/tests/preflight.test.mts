// The read-only check for the owner says the truth on an old and on a fully updated database.
import { readFileSync } from 'node:fs'; import { freshDb } from './local-api.mts';
const q = readFileSync(new URL('../preflight.sql', import.meta.url), 'utf8'); let bad = 0;
for (const [v, want] of [[7, 'not installed'], [99, 'installed']] as const) { const db = await freshDb(v); const r = Object.fromEntries(((await db.query(q)).rows as any[]).map(x => [x.step, x.state]));
  for (const [k, s] of Object.entries(r)) { const exp = /^(8|9|12|13|14) /.test(k) ? want : /^\d/.test(k) ? 'installed' : k === 'access rules' ? 'ok' : /^\d+$/.test(String(s)) ? s : '?'; if (s !== exp) { bad++; console.log('  ✗', v, k, s); } } }
console.log(bad ? `preflight: ${bad} failed` : 'preflight: passed'); if (bad) process.exit(1);
