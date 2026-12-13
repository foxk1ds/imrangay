// Row Level Security tests for the LEVEL UP Supabase migrations.
// Runs the real migration files on PGlite (Postgres compiled to WebAssembly) with small stand-ins for the
// parts of Supabase that are not in plain Postgres: the anon/authenticated roles, auth.jwt() and the storage
// schema. Each check switches to a role with a fake Clerk JWT, exactly like PostgREST does.
// Run: npm run test:db
import { PGlite } from '@electric-sql/pglite';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const db = new PGlite();
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { if (cond) { pass++; console.log('  ✓', name); } else { fail++; console.log('  ✗', name, extra); } };

// ---- Supabase stand-ins
await db.exec(`
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  grant usage on schema public to anon, authenticated, service_role;
  create schema auth;
  create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
  grant usage on schema auth to anon, authenticated; grant execute on function auth.jwt() to anon, authenticated;
  create schema storage;
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text references storage.buckets(id), name text not null, owner text);
  create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
  alter table storage.objects enable row level security;
  grant usage on schema storage to anon, authenticated;
  grant select, insert, update, delete on storage.objects to authenticated; grant select on storage.buckets to anon, authenticated;
`);
for (const f of readdirSync(join(here, '..', 'migrations')).sort()) {
  try { await db.exec(readFileSync(join(here, '..', 'migrations', f), 'utf8')); }
  catch (e) { console.error('migration failed:', f, '-', e.message); process.exit(1); }
  console.log('migration applied:', f);
}
// a second run must be harmless (idempotent, nothing dropped)
for (const f of readdirSync(join(here, '..', 'migrations')).sort()) await db.exec(readFileSync(join(here, '..', 'migrations', f), 'utf8'));
console.log('migrations re-applied without errors');

// ---- helpers: run SQL as a role with a Clerk subject
async function as(role, sub, sql, params = []) {
  await db.exec('begin');
  try {
    await db.query(`select set_config('request.jwt.claims', $1, true)`, [sub ? JSON.stringify({ sub, role }) : '']);
    await db.exec(`set local role ${role}`);
    const r = await db.query(sql, params);
    await db.exec('commit');
    return { rows: r.rows, count: r.affectedRows ?? r.rows.length, error: null };
  } catch (e) { await db.exec('rollback'); return { rows: [], count: 0, error: String(e.message || e) }; }
}
const A = 'user_alice', B = 'user_bob', T = 'user_teacher', T2 = 'user_teacher2';
const su = (sql, p) => db.query(sql, p);

console.log('\nprofiles');
ok('student creates own profile', !(await as('authenticated', A, `insert into profiles (clerk_id, display_name) values ($1, 'Alice')`, [A])).error);
ok('student cannot create a profile for someone else', !!(await as('authenticated', A, `insert into profiles (clerk_id, display_name) values ($1, 'Fake')`, [B])).error);
ok('student cannot insert a role', !!(await as('authenticated', B, `insert into profiles (clerk_id, display_name, role) values ($1, 'Bob', 'Admin')`, [B])).error);
await as('authenticated', B, `insert into profiles (clerk_id, display_name) values ($1, 'Bob')`, [B]);
await su(`insert into profiles (clerk_id, display_name, role) values ($1, 'Teacher', 'Teacher'), ($2, 'Teacher 2', 'Teacher')`, [T, T2]);
const pid = async sub => (await su(`select id from profiles where clerk_id = $1`, [sub])).rows[0].id;
const [pA, pB, pT, pT2] = [await pid(A), await pid(B), await pid(T), await pid(T2)];
ok('student cannot promote themself to Admin', !!(await as('authenticated', A, `update profiles set role = 'Admin' where clerk_id = $1`, [A])).error);
ok('student can change their own display name', (await as('authenticated', A, `update profiles set display_name = 'Alice K' where clerk_id = $1`, [A])).count === 1);
ok('student cannot rename another student', (await as('authenticated', B, `update profiles set display_name = 'hacked' where clerk_id = $1`, [A])).count === 0);
ok('student sees only their own profile', (await as('authenticated', B, `select clerk_id from profiles`)).rows.every(r => r.clerk_id === B));
ok('anon cannot read profiles', !!(await as('anon', null, `select * from profiles`)).error);
ok('student cannot change their clerk_id', !!(await as('authenticated', A, `update profiles set clerk_id = 'user_x' where clerk_id = $1`, [A])).error);

console.log('\nprivate progress (user_state, reading_progress, bookmarks, test_attempts)');
await su(`insert into books (id, title, level, format, license) values ('alice', 'Alice', 'B2', 'text', 'Public domain')`);
ok('INSERT own user_state', !(await as('authenticated', A, `insert into user_state (profile_id, data) values ($1, '{"xp": 10}')`, [pA])).error);
ok('INSERT user_state for another student is refused', !!(await as('authenticated', B, `insert into user_state (profile_id, data) values ($1, '{"xp": 999}')`, [pA])).error);
ok('SELECT returns only own rows', (await as('authenticated', B, `select * from user_state`)).rows.length === 0);
ok('SELECT own row works', (await as('authenticated', A, `select data from user_state`)).rows[0]?.data?.xp === 10);
ok('UPDATE of another student\'s row changes nothing', (await as('authenticated', B, `update user_state set data = '{"xp":0}' where profile_id = $1`, [pA])).count === 0);
ok('UPDATE cannot move a row to another owner', !!(await as('authenticated', A, `update user_state set profile_id = $1 where profile_id = $2`, [pB, pA])).error);
ok('DELETE of another student\'s row changes nothing', (await as('authenticated', B, `delete from user_state where profile_id = $1`, [pA])).count === 0);
ok('reading progress: own upsert works', !(await as('authenticated', A, `insert into reading_progress (profile_id, book_id, position, percent) values ($1, 'alice', 12, 0.1) on conflict (profile_id, book_id) do update set position = excluded.position`, [pA])).error);
ok('reading progress: invisible to others', (await as('authenticated', B, `select * from reading_progress`)).rows.length === 0);
ok('bookmarks: own insert works', !(await as('authenticated', A, `insert into bookmarks (profile_id, book_id, position) values ($1, 'alice', 12)`, [pA])).error);
ok('bookmarks: cannot add to another student', !!(await as('authenticated', B, `insert into bookmarks (profile_id, book_id, position) values ($1, 'alice', 1)`, [pA])).error);
ok('bookmarks: own delete works', (await as('authenticated', A, `delete from bookmarks where profile_id = $1`, [pA])).count === 1);
const att = await as('authenticated', A, `insert into test_attempts (profile_id, kind, client_id, cefr_estimate) values ($1, 'placement', 'c1', 'B2') returning id`, [pA]);
ok('test attempt: own insert works', !att.error && att.rows.length === 1);
const attId = att.rows[0]?.id;
ok('test answers: own insert works', !(await as('authenticated', A, `insert into test_answers (attempt_id, position, question_id, correct) values ($1, 1, 'p-B2-g1', true)`, [attId])).error);
ok('test answers: cannot add to another student\'s attempt', !!(await as('authenticated', B, `insert into test_answers (attempt_id, position, question_id, correct) values ($1, 2, 'p-B2-g2', true)`, [attId])).error);
ok('test answers: immutable (no UPDATE policy)', (await as('authenticated', A, `update test_answers set correct = false where attempt_id = $1`, [attId])).count === 0);
ok('test answers: hidden from others', (await as('authenticated', B, `select * from test_answers`)).rows.length === 0);
ok('anon cannot read test attempts', !!(await as('anon', null, `select * from test_attempts`)).error);

console.log('\nshared content');
await su(`insert into lessons (id, level, skill, title) values ('N-A1-1', 'A1', 'grammar', 'Test lesson')`);
await su(`insert into question_bank (id, level, skill, sub, difficulty, type, question, answer, explanation, source) values ('p-A1-g1', 'A1', 'grammar', 'x', 1, 'mcq', 'Q', '0', 'E', 'test')`);
ok('anon can read lessons', (await as('anon', null, `select * from lessons`)).rows.length === 1);
ok('anon cannot read the placement bank (answers)', !!(await as('anon', null, `select * from question_bank`)).error);
// changed with migration 8: the bank holds the right answers and the app never reads it from the database
ok('student cannot read the placement bank (answers)', !!(await as('authenticated', A, `select * from question_bank`)).error);
ok('student cannot edit lessons', !!(await as('authenticated', A, `update lessons set title = 'x'`)).error);
ok('student cannot add books', !!(await as('authenticated', A, `insert into books (id, title, level, format, license) values ('x', 'x', 'A1', 'text', 'x')`)).error);

console.log('\nspeaking submissions and teachers');
ok('student saves a practice recording', !(await as('authenticated', A, `insert into speaking_submissions (profile_id, prompt, status) values ($1, 'About me', 'practice')`, [pA])).error);
const sub = await as('authenticated', A, `insert into speaking_submissions (profile_id, teacher_id, prompt, status, recording_bucket, recording_path) values ($1, $2, 'Long turn', 'pending', 'recordings', $3) returning id`, [pA, pT, `${A}/take1.webm`]);
ok('student asks a teacher for an optional review', !sub.error);
const sid = sub.rows[0]?.id;
ok('student cannot grade themself', !!(await as('authenticated', A, `insert into speaking_submissions (profile_id, prompt, status, score) values ($1, 'x', 'graded', 100)`, [pA])).error);
ok('student cannot set a score on their own submission', (await as('authenticated', A, `update speaking_submissions set score = 100 where id = $1`, [sid])).error !== null);
ok('assigned teacher can read the submission', (await as('authenticated', T, `select * from speaking_submissions where id = $1`, [sid])).rows.length === 1);
ok('assigned teacher can see that student\'s profile', (await as('authenticated', T, `select * from profiles where id = $1`, [pA])).rows.length === 1);
ok('other teacher cannot read it', (await as('authenticated', T2, `select * from speaking_submissions`)).rows.length === 0);
ok('other student cannot read it', (await as('authenticated', B, `select * from speaking_submissions`)).rows.length === 0);
ok('assigned teacher can grade', (await as('authenticated', T, `update speaking_submissions set status = 'graded', score = 72, teacher_comment = 'Good range' where id = $1`, [sid])).count === 1);
ok('other teacher cannot grade', (await as('authenticated', T2, `update speaking_submissions set score = 1 where id = $1`, [sid])).count === 0);
ok('teacher cannot reassign the submission to another teacher', !!(await as('authenticated', T, `update speaking_submissions set teacher_id = $2 where id = $1`, [sid, pT2])).error);
ok('student cannot edit a graded submission', (await as('authenticated', A, `update speaking_submissions set prompt = 'x' where id = $1`, [sid])).count === 0);
ok('teacher cannot change the student text (column not granted)', !!(await as('authenticated', T, `update speaking_submissions set prompt = 'x' where id = $1`, [sid])).error);
await su(`update profiles set role = 'Student' where clerk_id = $1`, [T2]);
await su(`update speaking_submissions set teacher_id = $1 where id = $2`, [pT2, sid]);
ok('a non-teacher assigned as reviewer cannot grade', (await as('authenticated', T2, `update speaking_submissions set score = 5 where id = $1`, [sid])).count === 0);
await su(`update speaking_submissions set teacher_id = $1 where id = $2`, [pT, sid]);

console.log('\nstorage: private recordings');
ok('recordings bucket is private', (await su(`select public from storage.buckets where id = 'recordings'`)).rows[0].public === false);
ok('student uploads into their own folder', !(await as('authenticated', A, `insert into storage.objects (bucket_id, name) values ('recordings', $1)`, [`${A}/take1.webm`])).error);
ok('student cannot upload into another folder', !!(await as('authenticated', A, `insert into storage.objects (bucket_id, name) values ('recordings', $1)`, [`${B}/evil.webm`])).error);
ok('another student cannot list or read it', (await as('authenticated', B, `select * from storage.objects where bucket_id = 'recordings'`)).rows.length === 0);
ok('another student cannot delete it', (await as('authenticated', B, `delete from storage.objects where bucket_id = 'recordings'`)).count === 0);
ok('assigned teacher can read the attached recording', (await as('authenticated', T, `select * from storage.objects where bucket_id = 'recordings'`)).rows.length === 1);
ok('unassigned user cannot read it', (await as('authenticated', T2, `select * from storage.objects where bucket_id = 'recordings'`)).rows.length === 0);
ok('anon cannot read recordings', !!(await as('anon', null, `select * from storage.objects`)).error);

console.log('\nstorage: a student cannot borrow the teacher path to read someone else\'s recording');
await su(`insert into storage.objects (bucket_id, name) values ('recordings', $1)`, [`${B}/private-bob.webm`]);
ok('student cannot name themself as teacher', !!(await as('authenticated', A, `insert into speaking_submissions (profile_id, teacher_id, prompt, status) values ($1, $1, 'x', 'pending')`, [pA])).error);
ok('student cannot assign a non-teacher as teacher', !!(await as('authenticated', A, `insert into speaking_submissions (profile_id, teacher_id, prompt, status) values ($1, $2, 'x', 'pending')`, [pA, pB])).error);
ok('student cannot attach another student\'s recording', !!(await as('authenticated', A, `insert into speaking_submissions (profile_id, teacher_id, prompt, status, recording_bucket, recording_path) values ($1, $2, 'x', 'pending', 'recordings', $3)`, [pA, pT, `${B}/private-bob.webm`])).error);
ok('student cannot re-point an existing submission at another student\'s recording', (await as('authenticated', A, `update speaking_submissions set recording_path = $1 where profile_id = $2 and status <> 'graded' returning id`, [`${B}/private-bob.webm`, pA])).count === 0);
ok('the self-assign attack no longer reveals the file', (await as('authenticated', A, `select name from storage.objects where name = $1`, [`${B}/private-bob.webm`])).rows.length === 0);
ok('assigned teacher still reads the attached recording', (await as('authenticated', T, `select * from storage.objects where bucket_id = 'recordings' and name like $1`, [`${A}/%`])).rows.length === 1);
ok('assigned teacher cannot read files outside the student\'s folder', (await as('authenticated', T, `select * from storage.objects where name = $1`, [`${B}/private-bob.webm`])).rows.length === 0);

console.log('\ncoverage: every table in public has RLS enabled');
const noRls = (await su(`select relname from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity`)).rows;
ok('no public table without RLS', noRls.length === 0, JSON.stringify(noRls));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
