// Backup and restore, proved with invented data: fill a database, take a copy of every table, build a NEW empty database
// from the migrations, restore, and compare each table row by row. Then check that the rules still protect the data.
// Run: npm run test:restore   (the real project is copied with pg_dump, see docs/BACKUP_RESTORE.md)
import type { PGlite } from '@electric-sql/pglite';
import { freshDb, handle } from './local-api.mts';
import { allKeys } from '../export-keys';

let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : x); };
const req = (db: PGlite, sub: string, m: string, p: string, b: unknown = null, role?: string, prefer = 'return=representation', single = false) => handle(db, m, new URL('http://x/rest/v1/' + p), b, { sub, levelup_role: role }, prefer, single);
const tables = async (db: PGlite) => (await db.query<any>(`select tablename t from pg_tables where schemaname = 'public' order by 1`)).rows.map(r => r.t as string);
const print = async (db: PGlite, t: string) => (await db.query<any>(`select count(*)::int n, coalesce(md5(string_agg(r, '|' order by r)), '') h from (select to_jsonb(x)::text r from public."${t}" x) y`)).rows[0];

const a = await freshDb(), key = (await allKeys()).filter(k => k.kind === 'lesson')[0];
const T = (await req(a, 't', 'POST', 'profiles?select=id', { clerk_id: 't', display_name: 'Teacher Test' }, 'Teacher', undefined, true)).body as any; await req(a, 't', 'POST', 'rpc/sync_profile_role', {}, 'Teacher');
const C = (await req(a, 't', 'POST', 'classes?select=id,code', { teacher_id: T.id, name: '7A test', level: 'B1' }, 'Teacher', undefined, true)).body as any;
const H = (await req(a, 't', 'POST', 'assignments?select=id', { class_id: C.id, created_by: T.id, kind: 'writing', title: 'My day', instructions: 'Write', min_words: 3 }, 'Teacher', undefined, true)).body as any;
for (let i = 0; i < 12; i++) { const s = 's' + i, p = (await req(a, s, 'POST', 'profiles?select=id', { clerk_id: s, display_name: `Pupil${i} Қазақ` }, undefined, undefined, true)).body as any;
  await req(a, s, 'POST', 'rpc/join_class', { p_code: C.code }); await req(a, s, 'POST', 'rpc/record_answers', { p_answers: [{ id: key.id, v: key.accepted[0] }] });
  await req(a, s, 'POST', 'submissions', { assignment_id: H.id, student_id: p.id, body: `Text ${i} "quotes" 'and' \\ ünï`, words: 3 }); await req(a, s, 'POST', 'user_state', { profile_id: p.id, data: { deep: { list: [1, null, 'ё'] } }, client_version: 5 }); }
await a.query(`update submissions set score = 91, feedback = 'Good' where student_id = (select id from profiles where clerk_id = 's1')`);

const names = await tables(a), copy: Record<string, string> = {};
for (const t of names) copy[t] = (await a.query<any>(`select coalesce(jsonb_agg(to_jsonb(x)), '[]')::text j from public."${t}" x`)).rows[0].j;
const bytes = Object.values(copy).join('').length, before: Record<string, any> = {}; for (const t of names) before[t] = await print(a, t); await a.close();

const started = performance.now(), b = await freshDb(); ok('the empty database has the same tables', JSON.stringify(await tables(b)) === JSON.stringify(names));
await b.exec(`begin; set local session_replication_role = replica; truncate ${names.map(t => `public."${t}"`).join(', ')} cascade;`);
for (const t of names) { const cols = (await b.query<any>(`select string_agg(format('%I', column_name), ', ') c from information_schema.columns where table_schema = 'public' and table_name = $1 and is_generated = 'NEVER'`, [t])).rows[0].c; const ident = (await b.query<any>(`select count(*)::int n from information_schema.columns where table_schema = 'public' and table_name = $1 and is_identity = 'YES'`, [t])).rows[0].n;
  await b.query(`insert into public."${t}" (${cols}) ${ident ? 'overriding system value ' : ''}select ${cols} from jsonb_populate_recordset(null::public."${t}", $1::jsonb)`, [copy[t]]);
  for (const s of (await b.query<any>(`select column_name c, pg_get_serial_sequence('public.' || quote_ident(table_name), column_name) s from information_schema.columns where table_schema = 'public' and table_name = $1`, [t])).rows) if (s.s) await b.query(`select setval($1, greatest(1, (select coalesce(max("${s.c}"), 0) from public."${t}")))`, [s.s]); }
await b.exec('commit'); console.log(`  copied ${names.length} tables, ${(bytes / 1e6).toFixed(1)} MB, restored in ${((performance.now() - started) / 1000).toFixed(1)} s`);
const diff: string[] = []; for (const t of names) { const x = await print(b, t); if (x.n !== before[t].n || x.h !== before[t].h) diff.push(`${t} ${before[t].n}->${x.n}`); } ok('every row of every table is identical', !diff.length, diff.join(', '));
ok('students see their own homework and grade', ((await req(b, 's1', 'GET', 'submissions?select=score,body')).body as any)[0]?.score == 91);
ok('a student still cannot read another student\'s homework', ((await req(b, 's2', 'GET', 'submissions?select=body')).body as any).length === 1);
ok('the teacher sees all 12 works', ((await req(b, 't', 'GET', 'submissions?select=id', null, 'Teacher')).body as any).length === 12);
ok('points are not given twice after a restore', ((await req(b, 's3', 'POST', 'rpc/record_answers', { p_answers: [{ id: key.id, v: key.accepted[0] }] })).body as any).gained === 0);
ok('new rows can be added after a restore', (await req(b, 'new', 'POST', 'profiles?select=id', { clerk_id: 'new', display_name: 'New Pupil' })).status === 201 && (await req(b, 'new', 'POST', 'rpc/join_class', { p_code: C.code })).status < 300);
console.log(`restore: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
