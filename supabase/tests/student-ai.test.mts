// Migration 13: who may use the student AI tutor, homework rules, permission of a parent, statement about AI use, rollback.
// Invented people, isolated local database. Run: npm run test:student-ai
import { readFileSync } from 'node:fs';
import { freshDb, handle } from './local-api.mts';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : JSON.stringify(x).slice(0, 300)); };
const db = await freshDb(13), file = (f: string) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const up = file('migrations/20261214000013_student_ai.sql'), down = file('rollback/20261214000013_down.sql');
await db.exec(up); // a second time
const go = (who: string | null, m: string, p: string, b: unknown = null, role?: string) => handle(db, m, new URL('http://x/rest/v1/' + p), b, who ? { sub: who, levelup_role: role } : null, 'return=representation');
const id: Record<string, string> = {}, R: Record<string, string> = { teach: 'Teacher', other: 'Teacher', boss: 'Admin' };
const as = (who: string, m: string, p: string, b: unknown = null) => go(who, m, p, b, R[who]);
for (const u of ['anna', 'boris', 'teach', 'other', 'boss']) { id[u] = ((await as(u, 'POST', 'profiles?select=id', { clerk_id: u, display_name: u })).body as any)[0].id; await as(u, 'POST', 'rpc/sync_profile_role', {}); }
const cls = ((await as('teach', 'POST', 'classes?select=id,code', { teacher_id: id.teach, name: '7A', level: 'B1' })).body as any)[0]; await as('anna', 'POST', 'rpc/join_class', { p_code: cls.code });
const hw = async (title: string) => ((await as('teach', 'POST', 'assignments?select=id', { class_id: cls.id, created_by: id.teach, kind: 'writing', title })).body as any)[0].id;
const mode = async (who: string, a: string | null = null) => (await as(who, 'POST', 'rpc/ai_mode', { p_assignment: a })).body;
const consent = (who: string, d: string, s = id.anna) => as(who, 'POST', 'rpc/record_ai_consent', { p_student: s, p_version: 'test', p_decision: d });

ok('without permission of a parent: no AI', await mode('anna') === 'no_consent');
ok('a student cannot record the permission', (await consent('anna', 'given')).status === 403 && await mode('anna') === 'no_consent');
ok('nor insert it directly', (await as('anna', 'POST', 'consents', { profile_id: id.anna, doc: 'parent_ai', version: '1', decision: 'given', method: 'paper' })).status >= 400);
ok('nor can a teacher of another class', (await consent('other', 'given')).status === 403);
ok('the class teacher records the paper form', (await consent('teach', 'given')).status === 204 && await mode('anna') === 'allowed');
ok('it is listed for the class teacher only', ((await as('teach', 'POST', 'rpc/class_ai_consents', { p_class: cls.id })).body as any)[0]?.decision === 'given' && (await as('other', 'POST', 'rpc/class_ai_consents', { p_class: cls.id })).status === 403 && (await as('boris', 'POST', 'rpc/class_ai_consents', { p_class: cls.id })).status === 403);
await db.query(`select pg_sleep(0.01)`); await as('teach', 'POST', 'rpc/record_parent_consent', { p_student: id.anna, p_version: 't', p_decision: 'withdrawn' });
ok('withdrawing the general consent also stops the tutor', await mode('anna') === 'no_consent'); await db.query(`select pg_sleep(0.01)`); await as('teach', 'POST', 'rpc/record_parent_consent', { p_student: id.anna, p_version: 't', p_decision: 'given' });
ok('teachers are not affected', await mode('teach') === 'allowed');

const a = await hw('No AI'), b = await hw('Limited'); await as('teach', 'PATCH', `assignments?id=eq.${b}`, { ai_policy: 'limited' });
ok('homework "No AI" and "Limited AI"', await mode('anna', a) === 'none' && await mode('anna', b) === 'limited');
const text = (x: string, more: object = {}) => as('anna', 'POST', 'submissions?select=id,ai_used,ai_tool', { assignment_id: x, student_id: id.anna, body: 'my work', words: 2, ...more });
ok('not handed in "No AI" work: hints only everywhere', await mode('anna') === 'limited'); await text(a);
ok('open "Limited AI" work cannot be avoided outside the homework', await mode('anna') === 'limited');
const s = ((await text(b, { ai_used: true, ai_tool: 'LEVEL UP tutor' })).body as any)[0]; ok('after handing in, the tutor is free again', await mode('anna') === 'allowed');
ok('the student states that AI was used and which tool', s.ai_used === true && s.ai_tool === 'LEVEL UP tutor', s);
ok('the teacher sees the statement and cannot rewrite it', ((await as('teach', 'GET', `submissions?select=ai_used,ai_tool&id=eq.${s.id}`)).body as any)[0].ai_used === true && (await as('teach', 'PATCH', `submissions?id=eq.${s.id}`, { ai_used: false })).status === 403);
ok('the teacher can still grade', (await as('teach', 'PATCH', `submissions?id=eq.${s.id}`, { score: 70, feedback: 'ok' })).status === 200);
const c = await hw('Third'); const t = ((await text(c, { ai_used: false, ai_tool: 'hidden' })).body as any)[0]; ok('"no AI" keeps no tool name', t.ai_used === false && t.ai_tool === null, t);
ok('a tool name over 80 letters is refused', (await as('anna', 'PATCH', `submissions?id=eq.${t.id}`, { ai_used: true, ai_tool: 'x'.repeat(81) })).status === 400);
ok('old pages that do not send the answer still work', ((await text(await hw('Fourth'))).body as any)[0].ai_used === null);

ok('only the administrator switches student AI', (await as('teach', 'POST', 'rpc/set_student_ai', { p_students: false, p_consent: false })).status === 403 && (await as('anna', 'POST', 'rpc/set_student_ai', { p_students: true, p_consent: false })).status === 403);
await as('boss', 'POST', 'rpc/set_student_ai', { p_students: false, p_consent: true }); ok('switched off: students get "off", teachers keep it', await mode('anna') === 'off' && await mode('teach') === 'allowed');
await as('boss', 'POST', 'rpc/set_student_ai', { p_students: true, p_consent: true }); const rep = (await as('boss', 'POST', 'rpc/ai_report', {})).body as any; ok('the report shows both switches', rep.students === true && rep.student_consent === true && 'month_used' in rep, rep);
ok('the action is in the log', (await db.query<any>(`select count(*)::int n from audit_log where action = 'ai.students'`)).rows[0].n === 2);
ok('guests are refused', (await go(null, 'POST', 'rpc/ai_mode', {})).status === 401 && (await go(null, 'POST', 'rpc/has_ai_consent', { p: id.anna })).status === 401);

const count = async () => (await db.query<any>(`select (select count(*)::int from submissions) s, (select count(*)::int from consents) c, (select count(*)::int from assignments) a, (select score from submissions where id = '${s.id}') g`)).rows[0];
const before = await count(); await db.exec(down);
ok('rollback keeps homework, grades and consent records', JSON.stringify(await count()) === JSON.stringify(before));
ok('after the rollback the rules of migration 8 work', await mode('anna', b) === 'limited' && (await as('boss', 'POST', 'rpc/ai_report', {})).status === 200 && (await as('boss', 'POST', 'rpc/set_student_ai', { p_students: true, p_consent: true })).status === 404);
await db.exec(up); ok('and the migration can be installed again', await mode('anna', b) === 'limited' && JSON.stringify(await count()) === JSON.stringify(before));
console.log(`\nStudent AI: ${pass}/${pass + fail} passed`); if (fail) process.exit(1);
