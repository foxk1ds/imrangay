// Migration 15: wrong class codes are counted (10 per hour), old counters can be cleaned. Local database, invented people.
// Run: npm run test:pilot
import { readFileSync } from 'node:fs';
import { freshDb, handle } from './local-api.mts';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : JSON.stringify(x)); };
const db = await freshDb();
const call = (sub: string, role: string | undefined, method: string, path: string, body?: unknown, prefer = '', single = false) =>
  handle(db, method, new URL('http://x/rest/v1/' + path), body ?? null, { sub, levelup_role: role }, prefer, single) as Promise<{ status: number; body: any }>;
const rep = 'return=representation';
const t = (await call('pt_teacher', 'Teacher', 'POST', 'profiles?select=id', { clerk_id: 'pt_teacher', display_name: 'T', cefr_level: 'C1', placed: true }, rep, true)).body;
await call('pt_teacher', 'Teacher', 'POST', 'rpc/sync_profile_role', {});
const k = (await call('pt_teacher', 'Teacher', 'POST', 'classes?select=id,code', { teacher_id: t.id, name: '9A', level: 'B1' }, rep, true)).body;
for (const s of ['pt_guesser', 'pt_honest']) await call(s, undefined, 'POST', 'profiles?select=id', { clerk_id: s, display_name: s }, rep, true);
const wrong = (i: number) => 'ZZZZZZ' + 'ABCDEFGHJK'[i] + 'Z';
let empty = 0; for (let i = 0; i < 10; i++) { const r = await call('pt_guesser', undefined, 'POST', 'rpc/join_class', { p_code: wrong(i) }); if (r.status === 200 && Array.isArray(r.body) && r.body.length === 0) empty++; }
ok('10 wrong codes: no class, no error, each try is saved', empty === 10, empty);
let r = await call('pt_guesser', undefined, 'POST', 'rpc/join_class', { p_code: k.code });
ok('11th try in the same hour is refused, even with the right code', r.status >= 400 && /too many wrong class codes/.test(JSON.stringify(r.body)), r);
r = await call('pt_honest', undefined, 'POST', 'rpc/join_class', { p_code: k.code });
ok('another student joins with the right code', r.status === 200 && r.body[0] && r.body[0].class_id === k.id, r);
await db.exec(`update public.join_failures set at = now() - interval '61 minutes'`);
r = await call('pt_guesser', undefined, 'POST', 'rpc/join_class', { p_code: k.code });
ok('after an hour the student can join', r.status === 200 && r.body[0] && r.body[0].class_id === k.id, r);
r = await call('pt_honest', undefined, 'POST', 'join_failures?select=*');
ok('the wrong-code table is closed to the browser', r.status >= 400 || (Array.isArray(r.body) && r.body.length === 0), r);
r = await call('pt_honest', undefined, 'POST', 'rpc/cleanup_old_counters', {});
ok('a student cannot run the cleanup', r.status >= 400, r);
await db.exec(`update public.join_failures set at = now() - interval '91 days'`);
const res = (await db.query<{ j: any }>(`select public.cleanup_old_counters() j`)).rows[0].j;
ok('the owner cleanup removes counters older than 90 days', res.join_failures === 10, res);
await db.exec(readFileSync(new URL('../rollback/20261216000015_down.sql', import.meta.url), 'utf8'));
r = await call('pt_honest', undefined, 'POST', 'rpc/join_class', { p_code: wrong(0) });
ok('rollback: a wrong code is an error again', r.status >= 400 && /class code not found/.test(JSON.stringify(r.body)), r);
console.log(`pilot limits: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
