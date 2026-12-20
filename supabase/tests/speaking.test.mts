// Migration 18: Speaking results (who may read, write and delete) and the limits for paid speech services. Invented people,
// isolated local database (PGlite), nothing leaves this computer. Run: npm run test:speaking-db
import { readFileSync } from 'node:fs';
import { freshDb, handle } from './local-api.mts';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : JSON.stringify(x).slice(0, 300)); };
const db = await freshDb(18), file = (f: string) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const up = file('migrations/20261220000018_speaking.sql'), down = file('rollback/20261220000018_down.sql');
await db.exec(up); // a second time must be safe
const go = (who: string | null, m: string, p: string, b: unknown = null, role?: string) => handle(db, m, new URL('http://x/rest/v1/' + p), b, who ? { sub: who, levelup_role: role } : null, 'return=representation');
const id: Record<string, string> = {}, R: Record<string, string> = { teach: 'Teacher', other: 'Teacher', boss: 'Admin' };
const as = (who: string, m: string, p: string, b: unknown = null) => go(who, m, p, b, R[who]);
for (const u of ['anna', 'boris', 'teach', 'other', 'boss']) { id[u] = ((await as(u, 'POST', 'profiles?select=id', { clerk_id: u, display_name: u })).body as any)[0].id; await as(u, 'POST', 'rpc/sync_profile_role', {}); }
const cls = ((await as('teach', 'POST', 'classes?select=id,code', { teacher_id: id.teach, name: '9C', level: 'B1' })).body as any)[0]; await as('anna', 'POST', 'rpc/join_class', { p_code: cls.code });
const row = (who: string, cid: string, more: object = {}) => as(who, 'POST', 'speaking_results?select=id,overall', { profile_id: id[who], client_id: cid, mode: 'situation', title: 'Airport check-in', level: 'B1', cefr_estimate: 'B1', seconds: 240, overall: 71, scores: { fluency: 70, grammar: 64 }, summary: { next: ['Practise /θ/'] }, ...more });

const a1 = await row('anna', 's1'); ok('a student saves her own result', a1.status === 201, a1);
ok('the same session cannot be saved twice', (await row('anna', 's1')).status >= 400);
ok('nobody can save a result for someone else', (await as('boris', 'POST', 'speaking_results', { profile_id: id.anna, client_id: 'fake', mode: 'ielts', title: 'x', level: 'C2', overall: 100 })).status >= 400);
ok('a teacher cannot write results for a student either', (await as('teach', 'POST', 'speaking_results', { profile_id: id.anna, client_id: 'fake2', mode: 'ielts', title: 'x', level: 'C2', overall: 100 })).status >= 400);
await row('boris', 'b1');
const list = async (who: string) => ((await as(who, 'GET', 'speaking_results?select=client_id,profile_id&order=client_id')).body as any[]).map(r => r.client_id).join(',');
ok('the owner sees only her own results', await list('anna') === 's1');
ok('another student cannot read them', await list('boris') === 'b1');
ok('the class teacher sees the results of a student in the class', await list('teach') === 's1');
ok('a teacher of another class sees nothing', await list('other') === '');
ok('the administrator sees all', await list('boss') === 'b1,s1');
ok('guests see nothing', (await go(null, 'GET', 'speaking_results?select=id')).status === 401 || ((await go(null, 'GET', 'speaking_results?select=id')).body as any[]).length === 0);
ok('a result cannot be changed afterwards', (await as('anna', 'PATCH', 'speaking_results?client_id=eq.s1', { overall: 100 })).status >= 400);
ok('scores out of range are refused', (await row('anna', 's2', { overall: 140 })).status >= 400 && (await row('anna', 's3', { band: 9.5 })).status >= 400);
ok('a huge summary is refused (no transcripts or audio in the database)', (await row('anna', 's4', { summary: { text: 'x'.repeat(9000) } })).status >= 400);
ok('another person cannot delete her result', (await as('boris', 'DELETE', `speaking_results?client_id=eq.s1`)).status < 300 && await list('anna') === 's1');
ok('the teacher cannot delete it', (await as('teach', 'DELETE', `speaking_results?client_id=eq.s1`)).status < 300 && await list('anna') === 's1');
await row('anna', 's5');
ok('the owner deletes one result', (await as('anna', 'DELETE', 'speaking_results?client_id=eq.s5')).status < 300 && await list('anna') === 's1');
await row('anna', 's6');
ok('the owner deletes all her results at once', (await as('anna', 'POST', 'rpc/delete_my_speaking', {})).body === 2 && await list('anna') === '' && await list('boris') === 'b1');
for (let i = 0; i < 503; i++) await db.query(`insert into speaking_results (profile_id, client_id, mode, title, level, finished_at) values ('${id.boris}', 'cap${i}', 'conversation', 't', 'A2', now() - interval '${i} minutes')`);
await row('boris', 'latest');
ok('at most 500 results per learner are kept (the oldest go)', (await db.query<any>(`select count(*)::int n from speaking_results where profile_id = '${id.boris}'`)).rows[0].n === 500 && (await db.query<any>(`select count(*)::int n from speaking_results where client_id = 'latest'`)).rows[0].n === 1);

const take = (who: string, sec: number, kind = 'pronunciation') => as(who, 'POST', 'rpc/speaking_take', { p_kind: kind, p_seconds: sec }).then(r => r.body);
ok('paid speech services are OFF by default', await take('anna', 10) === 'off' && await take('boss', 10) === 'off');
ok('only the administrator switches them on', (await as('teach', 'POST', 'rpc/set_speaking_limits', { p_enabled: true, p_user_day: 60, p_all_day: 100, p_month: 1000 })).status === 403 && (await as('anna', 'POST', 'rpc/set_speaking_limits', { p_enabled: true, p_user_day: 60, p_all_day: 100, p_month: 1000 })).status === 403);
await as('boss', 'POST', 'rpc/set_speaking_limits', { p_enabled: true, p_user_day: 60, p_all_day: 100, p_month: 1000 });
ok('seconds are counted per person per day', await take('anna', 30) === 'ok' && await take('anna', 30) === 'ok' && await take('anna', 5) === 'user_limit');
ok('the whole school has a daily limit', await take('boris', 40) === 'ok' && await take('teach', 5) === 'day_limit');
ok('an unknown kind is refused', (await as('anna', 'POST', 'rpc/speaking_take', { p_kind: 'video', p_seconds: 5 })).status >= 400);
ok('guests cannot take seconds', (await go(null, 'POST', 'rpc/speaking_take', { p_kind: 'pronunciation', p_seconds: 5 })).status === 401);
ok('students cannot read the counters', (await as('anna', 'GET', 'speaking_usage?select=seconds')).status >= 400 && (await as('anna', 'POST', 'rpc/speaking_report', {})).status === 403);
const rep = (await as('boss', 'POST', 'rpc/speaking_report', {})).body as any; ok('the administrator sees today\'s use', rep.today_seconds === 100 && rep.enabled === true, rep);
ok('the change is in the audit log', (await db.query<any>(`select count(*)::int n from audit_log where action = 'speaking.limits'`)).rows[0].n === 1);
ok('cleanup is for the owner only', (await as('boss', 'POST', 'rpc/cleanup_speaking', { p_days: 30 })).status >= 400);

const before = (await db.query<any>(`select (select count(*)::int from profiles) p, (select count(*)::int from classes) c, (select count(*)::int from class_members) m`)).rows[0];
await db.exec(down);
ok('rollback removes only this migration', JSON.stringify((await db.query<any>(`select (select count(*)::int from profiles) p, (select count(*)::int from classes) c, (select count(*)::int from class_members) m`)).rows[0]) === JSON.stringify(before) && (await db.query<any>(`select to_regclass('public.speaking_results') r`)).rows[0].r === null);
await db.exec(up); ok('and the migration installs again', (await row('anna', 'again')).status === 201);
console.log(`\nSpeaking database: ${pass}/${pass + fail} passed`); if (fail) process.exit(1);
