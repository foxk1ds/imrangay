// Voice recordings: one account must not be able to fill the school's storage. Local database, invented people.
// Run: npm run test:quota
import { readFileSync } from 'node:fs';
import { freshDb } from './local-api.mts';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : x); };
async function upload(db: any, who: string, name: string) { return db.transaction(async (t: any) => { await t.query(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: who, role: 'authenticated' })]); await t.exec('set local role authenticated');
  await t.query(`insert into storage.objects (bucket_id, name) values ('recordings', $1)`, [name]); return true; }).catch(() => false); }
const many = async (db: any, who: string, n: number, f: (i: number) => string) => { let c = 0; for (let i = 0; i < n; i++) if (await upload(db, who, f(i))) c++; return c; };
const before = await freshDb(13), db = await freshDb();
ok('before migration 14 nothing stopped 30 files for one homework', await many(before, 'anna', 30, i => `anna/hw1/answer-${i}.webm`) === 30);
ok('now 10 recordings for one homework are accepted, not more', await many(db, 'anna', 30, i => `anna/hw1/answer-${i}.webm`) === 10);
ok('the next homework still works', await upload(db, 'anna', 'anna/hw2/answer-1.webm'));
ok('another student is not affected', await upload(db, 'boris', 'boris/hw1/answer-1.webm'));
ok('another student\'s folder stays closed', !(await upload(db, 'boris', 'anna/hw3/answer-1.webm')));
ok('200 files for one student at most', await many(db, 'anna', 260, i => `anna/h${i}/answer-1.webm`) === 189);
ok('files outside a homework folder are counted too', !(await upload(db, 'anna', 'anna/loose.webm')));
await db.exec(readFileSync(new URL('../rollback/20261215000014_down.sql', import.meta.url), 'utf8')); ok('rollback brings the earlier rule back', await upload(db, 'anna', 'anna/hw1/answer-99.webm') && !(await upload(db, 'boris', 'anna/hw1/answer-99.webm')));
console.log(`recording quota: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
