// Tests for migration 8 (points, levels, audit, support, privacy, consent, AI limits, reports, reviews).
// The real migrations and the real answer keys run on PGlite; every check acts as a signed-in browser user, as PostgREST does.
// Run: npm run test:hardening
import { PGlite } from '@electric-sql/pglite';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { allKeys, keysSql } from '../export-keys';
import { BANK_BY_ID, CEFR, isCorrect, pickNextId, isDone, computePlacement, type PAns } from '../../src/assessment';
import { answerKey, choiceText, noteAnswer, readQueue, flushAnswers } from '../../src/points';

const here = dirname(fileURLToPath(import.meta.url)), db = new PGlite();
let pass = 0, fail = 0;
const ok = (name: string, cond: any, extra: any = '') => { if (cond) { pass++; console.log('  ✓', name); } else { fail++; console.log('  ✗', name, extra); } };
await db.exec(`
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  grant usage on schema public to anon, authenticated, service_role;
  create schema auth; create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
  grant usage on schema auth to anon, authenticated; grant execute on function auth.jwt() to anon, authenticated;
  create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text references storage.buckets(id), name text not null, owner text);
  create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
  alter table storage.objects enable row level security; grant usage on schema storage to anon, authenticated;
  grant select, insert, update, delete on storage.objects to authenticated; grant select on storage.buckets to anon, authenticated;
  -- Supabase gives new functions and tables in "public" to the browser roles by default: the migration must take them away itself
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
`);
const files = readdirSync(join(here, '..', 'migrations')).sort(), sql = (f: string) => readFileSync(join(here, '..', 'migrations', f), 'utf8');
for (const f of files.slice(0, 7)) await db.exec(sql(f));
type R = { rows: any[]; count: number; error: string | null };
async function as(sub: string | null, q: string, params: any[] = [], extra = {}): Promise<R> {
  await db.exec('begin');
  try {
    await db.query(`select set_config('request.jwt.claims', $1, true)`, [sub ? JSON.stringify({ sub, role: 'authenticated', ...extra }) : '']);
    await db.exec(`set local role ${sub ? 'authenticated' : 'anon'}`);
    const r = await db.query(q, params); await db.exec('commit');
    return { rows: r.rows as any[], count: r.affectedRows ?? r.rows.length, error: null };
  } catch (e: any) { await db.exec('rollback'); return { rows: [], count: 0, error: String(e.message || e) }; }
}
const su = async (q: string, p: any[] = []) => (await db.query(q, p)).rows as any[];
const one = async (sub: string, q: string, p: any[] = []) => { const r = await as(sub, q, p); return r.error ? 'ERR ' + r.error : Object.values(r.rows[0] || {})[0]; };
const U = { s1: 'user_s1', s2: 'user_s2', s3: 'user_s3', t1: 'user_t1', t2: 'user_t2', a: 'user_admin', d: 'user_dir', old: 'user_old' };
const P: Record<string, string> = {};
for (const [k, c] of Object.entries(U)) { await as(c, `insert into profiles (clerk_id, display_name) values ($1, $2)`, [c, k === 's1' ? 'Aida Serik' : k === 's2' ? 'Bek Omarov' : k]); P[k] = (await su(`select id from profiles where clerk_id = $1`, [c]))[0].id; }
await su(`insert into user_state (profile_id, data) values ($1, $2)`, [P.old, JSON.stringify({ xpAll: 999999, tasksAll: 70, xpWeek: 999 })]);
await db.exec(sql(files[7])); const keys = await allKeys(); await db.exec(keysSql(keys)); await db.exec(sql(files[7])); await db.exec(keysSql(keys));
// migration 10 (faster read rules): apply, take back, apply again; every check below then runs against the new rules
const down10 = readFileSync(join(here, '..', 'rollback', '20261213000010_down.sql'), 'utf8'); await db.exec(sql(files[9])); await db.exec(down10); await db.exec(sql(files[9])); await db.exec(sql(files[10])); await db.exec(sql(files[10]));
console.log(`migration 8 and ${keys.length} answer keys applied twice`);
for (const t of ['t1', 't2'] as const) await as(U[t], `select sync_profile_role()`, [], { levelup_role: 'Teacher' });
await as(U.a, `select sync_profile_role()`, [], { levelup_role: 'Admin' });
await as(U.d, `select sync_profile_role()`, [], { levelup_role: 'Director' });
const cls = (await as(U.t1, `insert into classes (teacher_id, name, level) values ($1, '7A', 'B1') returning id, code`, [P.t1])).rows[0];
for (const s of ['s1', 's2'] as const) await as(U[s], `select * from join_class($1)`, [cls.code]);

console.log('\npoints');
const K = (kind: string, n: number) => keys.filter(k => k.kind === kind)[n];
const send = (u: string, list: any[]) => one(u, `select record_answers($1::jsonb)`, [JSON.stringify(list)]) as Promise<any>;
const k0 = K('lesson', 0), k1 = K('lesson', 1);
ok('right answer on the first try gives 10 points', (await send(U.s1, [{ id: k0.id, v: k0.accepted[0] }])).gained === 10);
ok('the same answer again gives nothing', (await send(U.s1, [{ id: k0.id, v: k0.accepted[0] }])).gained === 0);
ok('a wrong answer gives nothing', (await send(U.s1, [{ id: k1.id, v: 'nonsense' }])).gained === 0);
ok('right on the second try gives less', (await send(U.s1, [{ id: k1.id, v: k1.accepted[0] }])).gained === 4);
ok('claiming points or "correct" in the request has no effect', (await send(U.s1, [{ id: K('lesson', 2).id, v: 'wrong', xp: 9999, correct: true }])).gained === 0);
ok('an unknown question gives nothing', (await send(U.s1, [{ id: 'made-up', v: 'x' }])).gained === 0);
ok('odd input is refused or ignored', String(await send(U.s1, { id: 1 } as any)).startsWith('ERR') && (await send(U.s1, ['a', 5, null, [], {}] as any)).gained === 0);
ok('more than 100 answers in one request are refused', String(await send(U.s1, Array(101).fill({ id: 'x', v: 'y' }))).includes('too many'));
ok('students cannot read the answer keys', (await as(U.s1, `select * from answer_keys`)).error);
ok('teachers and anon cannot read the answer keys', (await as(U.t1, `select * from answer_keys`)).error && (await as(null, `select * from answer_keys`)).error);
ok('stored answers of the lesson tables are closed too', (await as(null, `select answer from lesson_activities`)).error && (await as(U.s1, `select answer from question_bank`)).error);
ok('points cannot be inserted, changed or deleted directly', (await as(U.s1, `insert into xp_events (profile_id, reason, xp) values ($1, 'x', 999)`, [P.s1])).error && (await as(U.s1, `update xp_events set xp = 999`)).error && (await as(U.s1, `delete from xp_events`)).error);
ok('points of another person cannot be read', (await as(U.s2, `select * from xp_events`)).rows.length === 0 && (await as(U.s2, `select * from points_of($1)`, [P.s1])).error);
await as(U.s1, `insert into user_state (profile_id, data) values ($1, '{"xpWeek": 999999, "xpAll": 999999, "streak": 500}')`, [P.s1]);
const lb = await as(U.s2, `select * from class_leaderboard()`);
ok('fabricated browser numbers do not reach the Leaderboard', lb.rows.find(r => r.first_name === 'Aida S.')?.xp_all === 14, JSON.stringify(lb.rows));
ok('week, tasks and streak are counted from real answers', (() => { const r = lb.rows.find(x => x.first_name === 'Aida S.'); return r.xp_week === 14 && r.tasks_all === 2 && r.streak === 1; })());
ok('earlier points are carried over once, limited, and not into this week', await one(U.old, `select xp_all from my_points()`) === 20000 && await one(U.old, `select xp_week from my_points()`) === 0 && await one(U.old, `select tasks_all from my_points()`) === 70);
ok('a later change of browser numbers is not imported', await (async () => { await db.exec(sql(files[7])); return (await su(`select count(*)::int n from xp_events where profile_id = $1 and reason = 'opening'`, [P.s1]))[0].n === 0; })());
await su(`insert into xp_events (profile_id, reason, xp, at) values ($1, 't1', 1, now() - interval '1 day'), ($1, 't2', 1, now() - interval '2 days'), ($1, 't4', 1, now() - interval '4 days')`, [P.s1]);
ok('a streak stops at a missed day', await one(U.s1, `select streak from my_points()`) === 3);
await su(`update answer_rate set n = 599, hour = date_trunc('hour', now())`);
ok('more than 600 answers an hour are refused', String(await send(U.s1, [{ id: k0.id, v: 'x' }, { id: k0.id, v: 'y' }])).includes('this hour'));
await su(`delete from answer_rate`);

console.log('\nhiding from the Leaderboard');
await as(U.s1, `update profiles set hide_on_board = true where clerk_id = $1`, [U.s1]);
ok('classmates no longer see the student', !(await as(U.s2, `select first_name from class_leaderboard()`)).rows.some(r => r.first_name === 'Aida S.'));
ok('the student and the teacher still do', (await as(U.s1, `select * from class_leaderboard()`)).rows.some(r => r.is_me) && (await as(U.t1, `select * from class_leaderboard()`)).rows.length === 2);
ok('nobody can hide someone else', (await as(U.s2, `update profiles set hide_on_board = true where id = $1`, [P.s1])).count === 0);

console.log('\nlevels');
await as(U.s2, `update profiles set cefr_level = 'C2', display_name = 'Bek Omarov Jr' where clerk_id = $1`, [U.s2]);
ok('a level without evidence stays where it was, the name is saved', (await su(`select cefr_level, display_name from profiles where id = $1`, [P.s2]))[0].cefr_level === 'A1' && (await su(`select display_name from profiles where id = $1`, [P.s2]))[0].display_name === 'Bek Omarov Jr');
await as('user_new', `insert into profiles (clerk_id, display_name, cefr_level) values ('user_new', 'New', 'C2')`);
ok('a new profile cannot start at C2', (await su(`select cefr_level from profiles where clerk_id = 'user_new'`))[0].cefr_level === 'A1');
// simulated learners take the real adaptive test; the database must accept every level the test itself gives
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let sims = 0, accepted = 0, tooHigh = 0; const missed: string[] = [];
for (let i = 0; i < 120; i++) {
  const able = i % 6, ans: PAns[] = [];
  while (!isDone(ans, true)) { const id = pickNextId(ans, true); if (!id) break; const it = BANK_BY_ID[id], l = CEFR.indexOf(it.level), good = rnd() < (l <= able ? 0.85 : l === able + 1 ? 0.35 : 0.2);
    const value = good ? (typeof it.answer === 'number' ? it.answer : it.answer[0]) : typeof it.answer === 'number' ? (it.answer + 1) % (it.options || [1, 2]).length : 'zzz'; ans.push({ qid: id, value, correct: isCorrect(it, value) }); }
  const lvl = computePlacement(ans, null).cefr, c = `user_sim${i}`;
  await as(c, `insert into profiles (clerk_id, display_name) values ($1, 'Sim')`, [c]); const r = await send(c, ans.map(a => ({ id: a.qid, v: answerKey(choiceText(BANK_BY_ID[a.qid], a.value)) })));
  if (typeof r === 'string') throw new Error(r);
  await as(c, `update profiles set cefr_level = $2, placed = true where clerk_id = $1`, [c, lvl]);
  const got = (await su(`select cefr_level from profiles where clerk_id = $1`, [c]))[0].cefr_level; sims++; if (got === lvl) accepted++; else missed.push(`${lvl}→${got}`);
  if (lvl !== 'C2' && lvl !== 'C1') { await as(c, `update profiles set cefr_level = 'C2' where clerk_id = $1`, [c]); if ((await su(`select cefr_level from profiles where clerk_id = $1`, [c]))[0].cefr_level === 'C2') tooHigh++; }
}
ok(`every level given by the real placement test is accepted (${accepted} of ${sims})`, accepted === sims, missed.join(' '));
ok('none of them could then claim C2', tooHigh === 0, tooHigh);
const a1 = keys.filter(k => k.kind === 'lesson' && k.level === 'A1').slice(0, 50);
await send(U.s2, a1.map(k => ({ id: k.id, v: k.accepted[0] }))); await as(U.s2, `update profiles set cefr_level = 'A2' where clerk_id = $1`, [U.s2]);
ok('50 right A1 tasks allow A2, but not B1', (await su(`select cefr_level from profiles where id = $1`, [P.s2]))[0].cefr_level === 'A2' && await (async () => { await as(U.s2, `update profiles set cefr_level = 'B1' where clerk_id = $1`, [U.s2]); return (await su(`select cefr_level from profiles where id = $1`, [P.s2]))[0].cefr_level; })() === 'A2');

console.log('\nbrowser queue');
{ const m = new Map<string, string>(), st = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); }, removeItem: (k: string) => { m.delete(k); } };
  noteAnswer('a', ' The COLOR! ', st); noteAnswer('b', '', st); ok('answers are normalised, empty ones are not stored', JSON.stringify(readQueue(st)) === '[{"id":"a","v":"the colour"}]', JSON.stringify(readQueue(st)));
  let calls = 0; const bad = { rpc: async () => { calls++; return { error: { message: 'Failed to fetch' } }; } } as any; await flushAnswers(bad, st); ok('a failed send keeps the answers', readQueue(st).length === 1 && calls === 1);
  const good = { rpc: async () => { noteAnswer('c', 'late', st); calls = 9; return { data: { total: 5 }, error: null }; } } as any; let n = 0; const g2 = { rpc: async (...x: any[]) => { n++; if (n === 1) return good.rpc(...x); return { data: { total: 6 }, error: null }; } } as any;
  ok('answers given during a send are sent too', await flushAnswers(g2, st) === 6 && n === 2 && readQueue(st).length === 0);
  noteAnswer('d', 'x', st); await flushAnswers({ rpc: async () => ({ error: { code: 'PGRST202', message: 'Could not find the function' } }) } as any, st); ok('without the migration the queue is dropped quietly', readQueue(st).length === 0); }

console.log('\nhomework: AI rule, points, audit');
const hw = (await as(U.t1, `insert into assignments (class_id, created_by, kind, title) values ($1, $2, 'writing', 'Essay') returning id, ai_policy`, [cls.id, P.t1])).rows[0];
ok('new homework is "No AI" unless the teacher decides otherwise', hw.ai_policy === 'none');
const mode = (u: string, a: string | null = null) => one(u, `select ai_mode($1)`, [a]);
ok('No AI: refused for that homework, hints only elsewhere', await mode(U.s1, hw.id) === 'none' && await mode(U.s1) === 'limited');
ok('a student cannot change the rule', (await as(U.s1, `update assignments set ai_policy = 'allowed' where id = $1`, [hw.id])).count === 0 && await mode(U.s1, hw.id) === 'none');
ok('the teacher can', (await as(U.t1, `update assignments set ai_policy = 'limited' where id = $1`, [hw.id])).count === 1 && await mode(U.s1, hw.id) === 'limited');
ok('another teacher cannot', (await as(U.t2, `update assignments set ai_policy = 'allowed' where id = $1`, [hw.id])).count === 0);
ok('homework of a class the student is not in: refused', await mode(U.s3, hw.id) === 'none');
ok('an unknown rule is refused', (await as(U.t1, `update assignments set ai_policy = 'x' where id = $1`, [hw.id])).error);
const sub = (await as(U.s1, `insert into submissions (assignment_id, student_id, body, words) values ($1, $2, 'My text', 2) returning id`, [hw.id, P.s1])).rows[0].id;
const before = await one(U.s1, `select xp_all from my_points()`) as number;
await as(U.t1, `update submissions set score = 70, feedback = 'ok' where id = $1`, [sub]); await as(U.t1, `update submissions set score = 80 where id = $1`, [sub]);
ok('graded homework gives 30 points once', await one(U.s1, `select xp_all from my_points()`) === before + 30);
const log = (await as(U.a, `select action, detail from audit_log order by id`)).rows;
ok('role changes, classes, joining and both grades are in the log', ['role.change', 'class.create', 'class.join'].every(x => log.some(r => r.action === x)) && log.filter(r => r.action === 'grade.change').length === 2, JSON.stringify(log.map(r => r.action)));
ok('the log contains no names or e-mails', !/Aida|Bek|@/.test(JSON.stringify(log)));
ok('only an administrator reads the log', (await as(U.t1, `select * from audit_log`)).rows.length === 0 && (await as(U.s1, `select * from audit_log`)).rows.length === 0 && (await as(null, `select * from audit_log`)).error);
ok('nobody can write or erase the log', (await as(U.a, `delete from audit_log`)).error && (await as(U.a, `insert into audit_log (action) values ('x')`)).error && (await as(U.s1, `select audit('x', 'y', '{}')`)).error);

console.log('\nHelp');
const sid = await one(U.s1, `select send_support('Other', 'The page is blank', '#home', 'Test')`) as string;
ok('a request is stored', !String(sid).startsWith('ERR'), sid); for (let i = 0; i < 4; i++) await one(U.s1, `select send_support('Other', 'again and again')`);
ok('the sixth request in a day is refused', String(await one(U.s1, `select send_support('Other', 'again and again')`)).includes('today'));
ok('too short and anonymous requests are refused', String(await one(U.s2, `select send_support('Other', 'hi')`)).startsWith('ERR') && (await as(null, `select send_support('Other', 'hello there')`)).error);
ok('other students and teachers do not see it, the administrator does', (await as(U.s2, `select * from support_requests`)).rows.length === 0 && (await as(U.t1, `select * from support_requests`)).rows.length === 0 && (await as(U.a, `select * from support_requests`)).rows.length === 5);
ok('only the administrator answers', (await as(U.t1, `select close_support($1, 'x')`, [sid])).error && !(await as(U.a, `select close_support($1, 'Fixed')`, [sid])).error && (await as(U.s1, `select reply from support_requests where id = $1`, [sid])).rows[0].reply === 'Fixed');

console.log('\nprivacy');
const rq = await one(U.s2, `select ask_privacy('deletion', 'Leaving the school')`) as string;
ok('asking twice gives the same open request', await one(U.s2, `select ask_privacy('deletion')`) === rq);
ok('an unknown kind is refused', String(await one(U.s2, `select ask_privacy('anything')`)).startsWith('ERR'));
ok('the account is not erased without approval and the typed word', (await as(U.a, `select erase_account($1, 'ERASE')`, [rq])).error && (await as(U.a, `select answer_privacy($1, 'done')`, [rq])).error);
ok('students and teachers cannot approve', (await as(U.s2, `select answer_privacy($1, 'approved')`, [rq])).error && (await as(U.t1, `select answer_privacy($1, 'approved')`, [rq])).error);
await as(U.a, `select answer_privacy($1, 'approved')`, [rq]);
ok('still refused without the typed word, and for a teacher', (await as(U.a, `select erase_account($1, 'yes')`, [rq])).error && (await as(U.t1, `select erase_account($1, 'ERASE')`, [rq])).error);
const er = await one(U.a, `select erase_account($1, 'ERASE')`, [rq]) as any;
ok('erasing removes every private row of this student only', er.clerk_user === U.s2 && (await su(`select (select count(*) from profiles where id = $1) + (select count(*) from answer_attempts where profile_id = $1) + (select count(*) from xp_events where profile_id = $1) + (select count(*) from class_members where student_id = $1) n`, [P.s2]))[0].n == 0 && (await su(`select count(*)::int n from profiles where id = $1`, [P.s1]))[0].n === 1, JSON.stringify(er));
ok('the finished request stays without the person', (await su(`select profile_id, status, note from privacy_requests where id = $1`, [rq]))[0].profile_id === null && (await su(`select status from privacy_requests where id = $1`, [rq]))[0].status === 'done');
const rt = await one(U.t1, `select ask_privacy('deletion')`) as string; await as(U.a, `select answer_privacy($1, 'approved')`, [rt]);
ok('a teacher with classes is never erased by this function', (await as(U.a, `select erase_account($1, 'ERASE')`, [rt])).error);
ok('reading the policy is recorded once per version', !(await as(U.s1, `select record_reading('privacy', 'd1')`)).error && !(await as(U.s1, `select record_reading('privacy', 'd1')`)).error && (await as(U.s1, `select * from consents`)).rows.length === 1);
ok('a student cannot record a parent\'s consent', (await as(U.s1, `select record_reading('parent', 'd1')`)).error && (await as(U.s1, `select record_parent_consent($1, 'd1', 'given')`, [P.s1])).error && (await as(U.s1, `insert into consents (profile_id, doc, version, decision, method) values ($1, 'parent', '1', 'given', 'paper')`, [P.s1])).error);
ok('the class teacher records the paper form, another teacher cannot', !(await as(U.t1, `select record_parent_consent($1, 'd1', 'given')`, [P.s1])).error && (await as(U.t2, `select record_parent_consent($1, 'd1', 'given')`, [P.s1])).error);
await as(U.t1, `select record_parent_consent($1, 'd1', 'withdrawn')`, [P.s1]);
ok('a withdrawal is added, the history stays', (await as(U.t1, `select consent from class_report($1) where student_id = $2`, [cls.id, P.s1])).rows[0].consent === 'withdrawn' && (await as(U.s1, `select * from consents where doc = 'parent'`)).rows.length === 2);

console.log('\nAI limits');
ok('a request is allowed and counted', await one(U.t1, `select ai_take(1000)`) === 'ok' && (await su(`select tokens::int t from ai_totals`))[0].t === 1000);
await as(U.a, `select set_ai_limits(true, 2, 100, 5000)`);
ok('the personal daily limit holds', await one(U.t1, `select ai_take(1000)`) === 'ok' && await one(U.t1, `select ai_take(1000)`) === 'user_limit');
ok('the monthly budget holds for everyone', await one(U.t2, `select ai_take(4000)`) === 'budget' && await one(U.t2, `select ai_take(2500)`) === 'ok');
ok('the administrator is warned at 80%', (await su(`select count(*)::int n from audit_log where action = 'ai.budget80'`))[0].n === 1);
ok('a negative amount cannot refill the budget', await one(U.t2, `select ai_take(-99999)`) === 'ok' && (await su(`select sum(tokens)::int t from ai_totals`))[0].t === 4500);
await as(U.a, `select set_ai_limits(false, 2, 100, 5000)`); ok('the switch turns everything off', await one(U.t2, `select ai_take(1)`) === 'off');
ok('only the administrator changes limits or sees the report', (await as(U.t1, `select set_ai_limits(true, 999, 999, 999)`)).error && (await as(U.t1, `select ai_report()`)).error && (await one(U.a, `select ai_report()`) as any).today === 4);
ok('usage tables are closed to the browser', (await as(U.t1, `select * from ai_usage`)).error && (await as(U.t1, `update ai_settings set enabled = true`)).error);

console.log('\nreports and administration');
const au = await as(U.a, `select * from admin_users('aida', '', 10, 0)`);
ok('the administrator finds a user by name, with classes', au.rows.length === 1 && au.rows[0].classes === '7A' && !('clerk_id' in au.rows[0]), au.error || JSON.stringify(au.rows));
ok('paging and role filter work', (await as(U.a, `select * from admin_users('', 'Teacher', 1, 0)`)).rows[0].total == 2 && (await as(U.a, `select * from admin_users('', '', 1000, 0)`)).rows.length === 100);
ok('a search with % or quotes is taken literally', (await as(U.a, `select * from admin_users($1)`, [`%' or 1=1 --`])).rows.length === 0 && (await as(U.a, `select * from admin_users('%')`)).rows.length === 0);
ok('nobody else can list users', (await as(U.t1, `select * from admin_users()`)).error && (await as(U.s1, `select * from admin_users()`)).error && (await as(U.d, `select * from admin_users()`)).error && (await as(null, `select * from admin_users()`)).error);
const cr = await as(U.t1, `select * from class_report($1)`, [cls.id]); ok('the teacher sees the class report', cr.rows.length === 1 && cr.rows[0].handed_in === 1 && Number(cr.rows[0].average) === 80, JSON.stringify(cr));
ok('another teacher, a student and the director do not', (await as(U.t2, `select * from class_report($1)`, [cls.id])).error && (await as(U.s1, `select * from class_report($1)`, [cls.id])).error && (await as(U.d, `select * from class_report($1)`, [cls.id])).error);
const tk = keys.filter(k => k.kind === 'topic' && k.topic === K('topic', 0).topic).slice(0, 6); await send(U.s1, tk.map((k, i) => ({ id: k.id, v: i < 2 ? k.accepted[0] : 'wrong' })));
const wt = await as(U.t1, `select * from class_weak_topics($1)`, [cls.id]); ok('weak topics are found from first answers', wt.rows[0]?.topic === tk[0].topic && wt.rows[0].right_share === 33, JSON.stringify(wt));
ok('weak topics are closed to others', (await as(U.t2, `select * from class_weak_topics($1)`, [cls.id])).error && (await as(U.s1, `select * from class_weak_topics($1)`, [cls.id])).error);
const sr = await as(U.d, `select * from school_report()`); ok('the director sees totals without student names', sr.rows.length === 1 && sr.rows[0].students === 1 && !/Aida|Serik/.test(JSON.stringify(sr.rows)) && sr.rows[0].average === null, JSON.stringify(sr));
ok('teachers and students do not see the school report', (await as(U.t1, `select * from school_report()`)).error && (await as(U.s1, `select * from school_report()`)).error);
ok('the director cannot read students, work or the log', (await as(U.d, `select * from profiles`)).rows.length === 1 && (await as(U.d, `select * from submissions`)).rows.length === 0 && (await as(U.d, `select * from audit_log`)).rows.length === 0);

console.log('\nreviews of learning material');
const rv = (u: string, st: string, c: string | null) => as(u, `insert into content_reviews (item_id, status, comment, content_version) values ('a1-greetings', $1, $2, 'v1')`, [st, c]);
ok('a teacher approves or asks for changes with a comment', !(await rv(U.t1, 'approved', null)).error && !(await rv(U.t2, 'needs_changes', 'Task 3 has two right answers')).error && (await rv(U.t2, 'needs_changes', null)).error);
ok('students can neither review nor read reviews', (await rv(U.s1, 'approved', null)).error && (await as(U.s1, `select * from content_reviews`)).rows.length === 0);
ok('a review cannot be rewritten or signed with another name', (await as(U.t1, `update content_reviews set status = 'approved'`)).error && (await as(U.t1, `insert into content_reviews (item_id, status, content_version, reviewer) values ('x', 'approved', 'v1', $1)`, [P.t2])).error);

console.log('\ncoverage');
ok('every table has Row Level Security', (await su(`select relname from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'public' and relkind = 'r' and not relrowsecurity`)).length === 0);
const anonFn = (await su(`select p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.prosecdef and has_function_privilege('anon', p.oid, 'execute')`)).map(r => r.proname);
ok('visitors without an account can call no function with elevated rights', anonFn.length === 0, anonFn.join(', '));
ok('a student cannot look up the sign-in id of another person', await one(U.s1, `select profile_clerk_id($1)`, [P.t1]) === null && await one(U.s1, `select profile_clerk_id($1)`, [P.s1]) === U.s1);
const path = (await su(`select p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.prosecdef and (p.proconfig is null or not exists (select 1 from unnest(p.proconfig) x where x like 'search_path=%'))`)); ok('every function with elevated rights has a fixed search_path', path.length === 0, JSON.stringify(path));
console.log('\nrollback');
await db.exec(readFileSync(join(here, '..', 'rollback', '20261213000008_down.sql'), 'utf8'));
ok('after the rollback classes, homework and grades are still there and the old Leaderboard works', (await as(U.t1, `select score from submissions`)).rows[0].score === 80 && !(await as(U.s1, `select * from class_leaderboard()`)).error);
await db.exec(sql(files[7])); await db.exec(keysSql(keys)); ok('migration 8 can be applied again after a rollback', (await as(U.s1, `select * from class_leaderboard()`)).rows.length === 1);
console.log(`\n${pass} passed, ${fail} failed`); if (fail) process.exit(1);
