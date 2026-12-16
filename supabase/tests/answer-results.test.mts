// Migration 16: the database says which answers were right, without ever sending the right answer. Local database, invented people.
// Run: npm run test:results
import { readFileSync } from 'node:fs';
import { freshDb, handle } from './local-api.mts';
import { allKeys } from '../export-keys';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : JSON.stringify(x).slice(0, 300)); };
const db = await freshDb(), keys = await allKeys();
const call = (sub: string, path: string, body: unknown) => handle(db, 'POST', new URL('http://x/rest/v1/' + path), body, { sub }, 'return=representation') as Promise<{ status: number; body: any }>;
await call('ar_student', 'profiles?select=id', { clerk_id: 'ar_student', display_name: 'Test Student' });
const lesson = keys.filter(k => k.kind === 'lesson')[0], place = keys.filter(k => k.kind === 'placement')[0];
const wrongOf = (k: any) => 'definitely-not-' + String(k.accepted[0]);
let r = await call('ar_student', 'rpc/record_answers', { p_answers: [{ id: lesson.id, v: lesson.accepted[0] }, { id: place.id, v: wrongOf(place) }, { id: 'no-such-question', v: 'x' }] });
const res = r.body && r.body.results;
ok('reply lists one result per known question', r.status === 200 && Array.isArray(res) && res.length === 2, r.body);
ok('a right answer is marked right', res && res.find((x: any) => x.id === lesson.id)?.right === true, res);
ok('a wrong answer is marked wrong', res && res.find((x: any) => x.id === place.id)?.right === false, res);
ok('the reply never contains an accepted answer', !JSON.stringify(r.body).includes(JSON.stringify(place.accepted[0])) && !('accepted' in (res[0] || {})), r.body);
ok('points are still given by the database', r.body.gained === lesson.xp && r.body.total >= lesson.xp, r.body);
r = await call('ar_student', 'rpc/record_answers', { p_answers: [{ id: lesson.id, v: lesson.accepted[0] }] });
ok('the same right answer gives no second points', r.body.gained === 0 && r.body.results[0].right === true, r.body);
r = await call('ar_student', 'answer_keys?select=*', null);
ok('the answer key table stays closed to students', r.status >= 400 || (Array.isArray(r.body) && r.body.length === 0), r.body);
await db.exec(readFileSync(new URL('../rollback/20261216000016_down.sql', import.meta.url), 'utf8'));
r = await call('ar_student', 'rpc/record_answers', { p_answers: [{ id: place.id, v: place.accepted[0] }] });
ok('rollback: the migration 8 reply comes back (no results), points still work', r.status === 200 && !('results' in r.body) && r.body.gained > 0, r.body);
console.log(`answer results: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
