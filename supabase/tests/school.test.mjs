// Row Level Security tests for the school system (migration 4: classes, codes, homework, submissions, recordings).
// Same approach as rls.test.mjs: the real migrations run on PGlite with small stand-ins for Supabase, and every
// check switches to the "authenticated" role with a fake Clerk JWT, as PostgREST does.
// Run: npm run test:school
import { PGlite } from '@electric-sql/pglite';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const db = new PGlite();
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { if (cond) { pass++; console.log('  ✓', name); } else { fail++; console.log('  ✗', name, extra); } };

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
const files = readdirSync(join(here, '..', 'migrations')).sort();
for (const f of files) {
  try { await db.exec(readFileSync(join(here, '..', 'migrations', f), 'utf8')); }
  catch (e) { console.error('migration failed:', f, '-', e.message); process.exit(1); }
}
for (const f of files) await db.exec(readFileSync(join(here, '..', 'migrations', f), 'utf8'));
console.log('migrations applied twice without errors');

async function as(sub, sql, params = [], extra = {}) {
  await db.exec('begin');
  try {
    await db.query(`select set_config('request.jwt.claims', $1, true)`, [sub ? JSON.stringify({ sub, role: 'authenticated', ...extra }) : '']);
    await db.exec(`set local role ${sub ? 'authenticated' : 'anon'}`);
    const r = await db.query(sql, params);
    await db.exec('commit');
    return { rows: r.rows, count: r.affectedRows ?? r.rows.length, error: null };
  } catch (e) { await db.exec('rollback'); return { rows: [], count: 0, error: String(e.message || e) }; }
}
const su = (sql, p) => db.query(sql, p);
const S1 = 'user_s1', S2 = 'user_s2', S3 = 'user_s3', T1 = 'user_t1', T2 = 'user_t2';
for (const [c, n] of [[S1, 'Aida'], [S2, 'Bek'], [S3, 'Dana'], [T1, 'Ms Smith'], [T2, 'Mr Brown']]) await as(c, `insert into profiles (clerk_id, display_name) values ($1, $2)`, [c, n]);
await su(`update profiles set role = 'Teacher' where clerk_id = $1`, [T2]);
const pid = async c => (await su(`select id from profiles where clerk_id = $1`, [c])).rows[0].id;
const [pS1, pS2, pS3, pT1, pT2] = [await pid(S1), await pid(S2), await pid(S3), await pid(T1), await pid(T2)];

console.log('\nroles from the Clerk session token');
ok('student cannot create a class', !!(await as(T1, `insert into classes (teacher_id, name) values ($1, '7A')`, [pT1])).error);
ok('a forged "role" column in the request is refused', !!(await as(S1, `update profiles set role = 'Teacher' where clerk_id = $1`, [S1])).error);
ok('without the levelup_role claim, sync keeps the current role', (await as(T1, `select public.sync_profile_role() r`)).rows[0]?.r === 'Student');
ok('signed claim levelup_role=Teacher makes the account a Teacher', (await as(T1, `select public.sync_profile_role() r`, [], { levelup_role: 'Teacher' })).rows[0]?.r === 'Teacher');
ok('an invalid claim value becomes Student', (await as(S3, `select public.sync_profile_role() r`, [], { levelup_role: 'Superuser' })).rows[0]?.r === 'Student');

console.log('\nclasses and invitation codes');
const c1 = await as(T1, `insert into classes (teacher_id, name, level) values ($1, '7A English', 'B1') returning id, code`, [pT1]);
ok('teacher creates a class', !c1.error && c1.rows.length === 1, c1.error || '');
const class1 = c1.rows[0]?.id, code1 = c1.rows[0]?.code;
ok('the database generates an 8-character code', /^[A-HJ-NP-Z2-9]{8}$/.test(code1 || ''), code1);
ok('teacher cannot choose the code', !!(await as(T1, `insert into classes (teacher_id, name, code) values ($1, 'X', 'AAAAAAAA')`, [pT1])).error);
ok('teacher cannot create a class in another teacher\'s name', !!(await as(T1, `insert into classes (teacher_id, name) values ($1, 'Fake')`, [pT2])).error);
const c2 = await as(T2, `insert into classes (teacher_id, name) values ($1, '8B English') returning id, code`, [pT2]);
const class2 = c2.rows[0]?.id, code2 = c2.rows[0]?.code;
ok('codes are unique', code1 !== code2);
const many = new Set(); for (let i = 0; i < 40; i++) many.add((await su(`select public.new_class_code() c`)).rows[0].c);
ok('40 generated codes are all different', many.size === 40);
ok('teacher sees only their own classes', (await as(T1, `select id from classes`)).rows.every(r => r.id === class1));
ok('student outside the class sees no classes', (await as(S1, `select id from classes`)).rows.length === 0);
ok('student cannot add themself to a class directly', !!(await as(S1, `insert into class_members (class_id, student_id) values ($1, $2)`, [class1, pS1])).error);

console.log('\njoining by code');
ok('wrong code is refused (error before migration 15, no class after it)', (r => !!r.error || r.rows.length === 0)(await as(S1, `select * from public.join_class('ZZZZZZZZ')`)));
const j = await as(S1, `select * from public.join_class($1)`, [code1.toLowerCase() + ' ']);
ok('student joins with the code (case and spaces ignored)', !j.error && j.rows[0]?.class_name === '7A English', j.error || '');
ok('joining twice is harmless', !(await as(S1, `select * from public.join_class($1)`, [code1])).error);
await as(S2, `select * from public.join_class($1)`, [code1]);
await as(S3, `select * from public.join_class($1)`, [code2]);
ok('student now sees the class', (await as(S1, `select id from classes`)).rows.some(r => r.id === class1));
ok('student does not see another class', (await as(S1, `select id from classes where id = $1`, [class2])).rows.length === 0);
ok('teacher sees the members of their class', (await as(T1, `select student_id from class_members where class_id = $1`, [class1])).rows.length === 2);
ok('teacher does not see members of another class', (await as(T1, `select * from class_members where class_id = $1`, [class2])).rows.length === 0);
ok('teacher sees their students\' names', (await as(T1, `select display_name from profiles where id = $1`, [pS1])).rows[0]?.display_name === 'Aida');
ok('teacher cannot see a student from another class', (await as(T1, `select * from profiles where id = $1`, [pS3])).rows.length === 0);
ok('student sees their teacher\'s name', (await as(S1, `select display_name from profiles where id = $1`, [pT1])).rows.length === 1);
ok('student cannot see classmates\' profiles', (await as(S1, `select * from profiles where id = $1`, [pS2])).rows.length === 0);
await su(`update classes set archived = true where id = $1`, [class2]);
ok('an archived class cannot be joined', (r => !!r.error || r.rows.length === 0)(await as(S1, `select * from public.join_class($1)`, [code2])));
await su(`update classes set archived = false where id = $1`, [class2]);
ok('teacher cannot join their own class as a student', !!(await as(T1, `select * from public.join_class($1)`, [code1])).error);

console.log('\nhomework with deadlines');
const a1 = await as(T1, `insert into assignments (class_id, created_by, kind, title, instructions, min_words, due_at) values ($1, $2, 'writing', 'My weekend', 'Write 120 words', 100, now() + interval '7 days') returning id`, [class1, pT1]);
ok('teacher sets writing homework with a deadline', !a1.error, a1.error || '');
const a2 = await as(T1, `insert into assignments (class_id, created_by, kind, title, due_at) values ($1, $2, 'speaking', 'Describe your town', now() + interval '3 days') returning id`, [class1, pT1]);
const aW = a1.rows[0]?.id, aS = a2.rows[0]?.id;
ok('teacher cannot set homework for another teacher\'s class', !!(await as(T1, `insert into assignments (class_id, created_by, kind, title) values ($1, $2, 'writing', 'x')`, [class2, pT1])).error);
ok('student cannot create homework', !!(await as(S1, `insert into assignments (class_id, created_by, kind, title) values ($1, $2, 'writing', 'x')`, [class1, pS1])).error);
ok('student sees the homework of their class', (await as(S1, `select id from assignments`)).rows.length === 2);
ok('student in another class sees none of it', (await as(S3, `select id from assignments where class_id = $1`, [class1])).rows.length === 0);
ok('class teacher can change a deadline', (await as(T1, `update assignments set due_at = now() + interval '5 days' where id = $1`, [aW])).count === 1);
ok('another teacher cannot change it', (await as(T2, `update assignments set due_at = now() + interval '30 days' where id = $1`, [aW])).count === 0);
ok('student cannot change a deadline', (await as(S1, `update assignments set due_at = now() + interval '30 days' where id = $1`, [aW])).count === 0);

console.log('\nsubmissions: writing and speaking');
const w = await as(S1, `insert into submissions (assignment_id, student_id, body, words) values ($1, $2, 'On Saturday I went to the market with my sister.', 10) returning id, status`, [aW, pS1]);
ok('student submits writing', !w.error && w.rows[0]?.status === 'submitted', w.error || '');
const subW = w.rows[0]?.id;
ok('student cannot submit in another student\'s name', !!(await as(S2, `insert into submissions (assignment_id, student_id, body) values ($1, $2, 'fake')`, [aS, pS1])).error);
ok('student outside the class cannot submit', !!(await as(S3, `insert into submissions (assignment_id, student_id, body) values ($1, $2, 'x')`, [aW, pS3])).error);
ok('student cannot give themself a score on insert', (await as(S2, `insert into submissions (assignment_id, student_id, body, words) values ($1, $2, 'x', 1) returning score`, [aW, pS2])).rows[0]?.score == null);
ok('student cannot grade their own work', !!(await as(S1, `update submissions set score = 100 where id = $1`, [subW])).error);
ok('classmates cannot read each other\'s work', (await as(S2, `select * from submissions where id = $1`, [subW])).rows.length === 0);
await su(`insert into storage.objects (bucket_id, name) values ('recordings', $1), ('recordings', $2)`, [`${S1}/${aS}/answer.webm`, `${S2}/${aS}/answer.webm`]);
ok('speaking must point at the student\'s own folder', !!(await as(S1, `insert into submissions (assignment_id, student_id, recording_bucket, recording_path) values ($1, $2, 'recordings', $3)`, [aS, pS1, `${S2}/${aS}/answer.webm`])).error);
const sp = await as(S1, `insert into submissions (assignment_id, student_id, recording_bucket, recording_path, duration_seconds) values ($1, $2, 'recordings', $3, 42) returning id`, [aS, pS1, `${S1}/${aS}/answer.webm`]);
ok('student submits a speaking recording', !sp.error, sp.error || '');
const subS = sp.rows[0]?.id;
ok('student may resubmit before grading', (await as(S1, `update submissions set body = 'On Saturday I went to the big market with my sister.', words = 11 where id = $1`, [subW])).count === 1);

console.log('\nteacher review and feedback');
ok('teacher reads the writing of their student', (await as(T1, `select body from submissions where id = $1`, [subW])).rows.length === 1);
ok('teacher can open the student\'s recording', (await as(T1, `select name from storage.objects where name = $1`, [`${S1}/${aS}/answer.webm`])).rows.length === 1);
ok('teacher cannot open a recording not attached to their homework', (await as(T1, `select name from storage.objects where name = $1`, [`${S2}/${aS}/answer.webm`])).rows.length === 0);
ok('another teacher cannot read the work', (await as(T2, `select * from submissions where id = $1`, [subW])).rows.length === 0);
ok('another teacher cannot open the recording', (await as(T2, `select name from storage.objects where name = $1`, [`${S1}/${aS}/answer.webm`])).rows.length === 0);
const g = await as(T1, `update submissions set score = 78, feedback = 'Good past tense. Check articles.' where id = $1 returning status, graded_by`, [subW]);
ok('teacher grades with feedback', !g.error && g.rows[0]?.status === 'graded' && g.rows[0]?.graded_by === pT1, g.error || '');
ok('teacher cannot change the student\'s text', !!(await as(T1, `update submissions set body = 'changed' where id = $1`, [subW])).error);
ok('another teacher cannot grade', (await as(T2, `update submissions set score = 10 where id = $1`, [subS])).count === 0);
ok('student sees the score and feedback', (await as(S1, `select score, feedback from submissions where id = $1`, [subW])).rows[0]?.score === 78);
ok('student cannot change graded work', !!(await as(S1, `update submissions set body = 'new' where id = $1`, [subW])).error);
ok('student cannot withdraw graded work', (await as(S1, `delete from submissions where id = $1`, [subW])).count === 0);

console.log('\nclass leaderboard (migration 5)');
await su(`insert into user_state (profile_id, data) values ($1, $2), ($3, $4), ($5, $6)`, [pS1, JSON.stringify({ xpWeek: 120, xpAll: 900, tasksWeek: 6, tasksAll: 40, streak: 3, email: 'secret@x' }), pS2, JSON.stringify({ xpWeek: 300, xpAll: 500, tasksWeek: 9, tasksAll: 20, streak: 1 }), pS3, JSON.stringify({ xpWeek: 999, xpAll: 999, tasksWeek: 99, tasksAll: 99, streak: 9 })]);
// since migration 8 the numbers come from xp_events (checked answers), never from user_state (written by the browser)
await su(`insert into xp_events (profile_id, reason, xp, n) values ($1, 'test', 300, 9)`, [pS2]);
const lb1 = await as(S1, `select * from public.class_leaderboard()`);
ok('student sees their classmates on the class leaderboard', !lb1.error && lb1.rows.length === 2 && lb1.rows.some(r => r.first_name === 'Bek' && r.xp_week === 300), lb1.error || JSON.stringify(lb1.rows));
ok('the leaderboard marks the caller', lb1.rows.filter(r => r.is_me).length === 1 && lb1.rows.find(r => r.is_me)?.first_name === 'Aida');
ok('students of another class are not on it', !lb1.rows.some(r => r.first_name === 'Dana'));
ok('only first names and counters are returned (no ids, no e-mail)', lb1.rows.every(r => !('profile_id' in r) && !('email' in r) && Object.keys(r).length === 9));
await su(`update xp_events set at = now() - interval '9 days' where profile_id = $1`, [pS2]);
ok('weekly XP is 0 if the points were earned earlier', (await as(S1, `select xp_week, xp_all from public.class_leaderboard() where first_name = 'Bek'`)).rows[0]?.xp_week === 0);
ok('teacher sees the leaderboard of their own class only', (await as(T1, `select first_name from public.class_leaderboard()`)).rows.map(r => r.first_name).sort().join() === 'Aida,Bek');
ok('a user in no class gets an empty leaderboard', (await as(T2, `select * from public.class_leaderboard() where class_id = $1`, [class1])).rows.length === 0);
ok('anon cannot call the leaderboard', !!(await as(null, `select * from public.class_leaderboard()`)).error);

console.log('\nfriends between classmates (migration 6)');
const roster = await as(S1, `select * from public.class_roster()`);
ok('student sees classmates in the roster', !roster.error && roster.rows.length === 1 && roster.rows[0].first_name === 'Bek' && roster.rows[0].state === 'none', roster.error || JSON.stringify(roster.rows));
ok('roster never lists students of another class', !roster.rows.some(r => r.first_name === 'Dana'));
ok('a student cannot add a student from another class', !!(await as(S1, `select public.send_friend_request($1)`, [pS3])).error);
ok('a student cannot add themself', !!(await as(S1, `select public.send_friend_request($1)`, [pS1])).error);
ok('a student cannot add a teacher', !!(await as(S1, `select public.send_friend_request($1)`, [pT1])).error);
ok('a teacher cannot use friend requests', !!(await as(T1, `select public.send_friend_request($1)`, [pS1])).error);
ok('direct inserts into friendships are refused', !!(await as(S1, `insert into friendships (requester, addressee, status) values ($1, $2, 'accepted')`, [pS1, pS2])).error);
const fr = await as(S1, `select public.send_friend_request($1) r`, [pS2]);
ok('student sends a request to a classmate', !fr.error && fr.rows[0]?.r === 'sent', fr.error || '');
ok('sending twice is harmless', (await as(S1, `select public.send_friend_request($1) r`, [pS2])).rows[0]?.r === 'sent');
ok('the receiver sees the request', (await as(S2, `select state from public.class_roster() where first_name = 'Aida'`)).rows[0]?.state === 'received');
ok('the sender sees it as sent', (await as(S1, `select state from public.my_friends()`)).rows[0]?.state === 'sent');
ok('the sender cannot accept their own request', !!(await as(S1, `select public.respond_friend_request($1, true)`, [pS2])).error);
ok('an outsider cannot see the friendship', (await as(S3, `select * from friendships`)).rows.length === 0 && (await as(S3, `select * from public.my_friends()`)).rows.length === 0);
ok('an outsider cannot remove it', (await as(S3, `select public.remove_friend($1)`, [pS1])).error === null && (await su(`select count(*)::int n from friendships`)).rows[0].n === 1);
ok('a direct update to accepted is refused', (await as(S1, `update friendships set status = 'accepted'`)).error !== null || (await su(`select status from friendships`)).rows[0].status === 'pending');
const acc = await as(S2, `select public.respond_friend_request($1, true) r`, [pS1]);
ok('the receiver accepts', !acc.error && acc.rows[0]?.r === 'friends', acc.error || '');
ok('both now see each other as friends', (await as(S1, `select state from public.my_friends()`)).rows[0]?.state === 'friends' && (await as(S2, `select state from public.class_roster()`)).rows[0]?.state === 'friends');
ok('either side can remove the friendship', !(await as(S2, `select public.remove_friend($1)`, [pS1])).error && (await as(S1, `select * from public.my_friends()`)).rows.length === 0);
await as(S2, `select public.send_friend_request($1)`, [pS1]);
ok('a declined request disappears', !(await as(S1, `select public.respond_friend_request($1, false)`, [pS2])).error && (await su(`select count(*)::int n from friendships`)).rows[0].n === 0);
ok('anon cannot read the roster', !!(await as(null, `select * from public.class_roster()`)).error);

console.log('\nclassmates with the same first name (migration 7)');
const sn = async n => (await su(`select public.short_name($1) r`, [n])).rows[0].r;
ok('first name plus surname initial', await sn('Aigerim Kasymova') === 'Aigerim K.' && await sn('  aida   maria  serik ') === 'aida S.');
ok('Cyrillic and Kazakh names work', await sn('Айгерим Қасымова') === 'Айгерим Қ.' && await sn('Айгерим серік') === 'Айгерим С.');
ok('a single word stays as it is, digits are not an initial', await sn('Bek') === 'Bek' && await sn('Student 7') === 'Student');
await su(`update profiles set display_name = 'Bek Omarov' where id = $1`, [pS2]);
ok('leaderboard shows the initial', (await as(S1, `select first_name from public.class_leaderboard() where not is_me`)).rows[0]?.first_name === 'Bek O.');
ok('roster shows the initial, never the surname', (await as(S1, `select first_name from public.class_roster()`)).rows[0]?.first_name === 'Bek O.');
await as(S1, `select public.send_friend_request($1)`, [pS2]);
ok('friends list shows the initial', (await as(S1, `select first_name from public.my_friends()`)).rows[0]?.first_name === 'Bek O.');
await as(S1, `select public.remove_friend($1)`, [pS2]);
ok('anon still cannot call them', !!(await as(null, `select * from public.class_leaderboard()`)).error && !!(await as(null, `select * from public.my_friends()`)).error);
ok('users cannot call the helper directly', !!(await as(S1, `select public.short_name('a b')`)).error);

console.log('\nleaving and removing');
ok('teacher removes a student from the class', (await as(T1, `delete from class_members where class_id = $1 and student_id = $2`, [class1, pS2])).count === 1);
ok('a removed student no longer sees the homework', (await as(S2, `select * from assignments where class_id = $1`, [class1])).rows.length === 0);
ok('anon sees nothing', !!(await as(null, `select * from classes`)).error || (await as(null, `select * from classes`)).rows.length === 0);

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
