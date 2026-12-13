// Load test with invented users on an isolated database in this computer's memory. It NEVER touches Supabase.
// Every simulated student does what a real first lesson does (17 requests). Run: npm run test:load -- 100 300 700 1000
// What it shows: errors, wrong or mixed-up data, and how the cost of each request grows with the number of students.
// What it does not show: the speed of the hosted project (its network, connection pool and plan limits). PGlite runs one
// request at a time, so "requests/s" here is the floor of one database process, not the limit of Supabase.
import { freshDb, handle } from './local-api.mts';
import { allKeys } from '../export-keys';

const sizes = process.argv.slice(2).map(Number).filter(Boolean), keys = (await allKeys()).filter(k => k.kind === 'lesson').slice(0, 40);
let bad = 0;
for (const N of sizes.length ? sizes : [100]) {
  const db = await freshDb(), times = new Map<string, number[]>(), errors: string[] = []; let requests = 0;
  const call = async (sub: string, role: string | undefined, method: string, path: string, body?: unknown, prefer = '', single = false) => {
    const t = performance.now(), r = await handle(db, method, new URL('http://x/rest/v1/' + path), body ?? null, { sub, levelup_role: role }, prefer, single);
    const name = method + ' ' + path.split('?')[0]; requests++; (times.get(name) || times.set(name, []).get(name)!).push(performance.now() - t);
    if (r.status >= 400) errors.push(`${sub} ${name} ${r.status} ${JSON.stringify(r.body)}`.slice(0, 220));
    return r.body as any;
  };
  const rep = 'return=representation', classes: { code: string; id: string; hw: string }[] = [];
  for (let c = 0; c < Math.ceil(N / 25); c++) {
    const T = 'load_teacher_' + c, p = await call(T, 'Teacher', 'POST', 'profiles?select=id', { clerk_id: T, display_name: 'Teacher ' + c, cefr_level: 'C1', placed: true }, rep, true);
    await call(T, 'Teacher', 'POST', 'rpc/sync_profile_role', {});
    const k = await call(T, 'Teacher', 'POST', 'classes?select=id,code', { teacher_id: p.id, name: 'Load ' + c, level: 'B1' }, rep, true);
    const a = await call(T, 'Teacher', 'POST', 'assignments?select=id', { class_id: k.id, created_by: p.id, kind: 'writing', title: 'Load homework', instructions: 'Write.', min_words: 5 }, rep, true);
    classes.push({ ...k, hw: a.id });
  }
  times.clear(); requests = 0; const start = performance.now();
  await Promise.all(Array.from({ length: N }, async (_, i) => {
    const S = 'load_student_' + i, C = classes[Math.floor(i / 25)];
    await call(S, undefined, 'GET', `profiles?select=id&clerk_id=eq.${S}`);
    const p = await call(S, undefined, 'POST', 'profiles?select=id', { clerk_id: S, display_name: `Pupil${i} Load`, cefr_level: 'A2', placed: true }, rep, true);
    await call(S, undefined, 'POST', 'rpc/sync_profile_role', {});
    await call(S, undefined, 'GET', `user_state?select=data,updated_at&profile_id=eq.${p.id}`);
    await call(S, undefined, 'POST', 'rpc/join_class', { p_code: C.code });
    await call(S, undefined, 'GET', 'classes?select=id,name,level,code&order=created_at.desc');
    await call(S, undefined, 'GET', `assignments?select=id,title,due_at&class_id=in.(${C.id})`);
    for (let k = 0; k < 4; k++) await call(S, undefined, 'POST', 'rpc/record_answers', { p_answers: keys.slice(k * 5, k * 5 + 5).map(x => ({ id: x.id, v: x.accepted[0] })) });
    for (let k = 0; k < 2; k++) await call(S, undefined, 'POST', 'user_state?on_conflict=profile_id', { profile_id: p.id, data: { n: k, who: S }, client_version: 5, updated_at: new Date().toISOString() }, 'resolution=merge-duplicates');
    await call(S, undefined, 'POST', 'submissions', { assignment_id: C.hw, student_id: p.id, body: 'I wrote this text ' + S, words: 5 });
    const board = await call(S, undefined, 'POST', 'rpc/class_leaderboard', {});
    if (!Array.isArray(board) || !board.length || board.length > 25 || board.some((b: any) => b.class_id !== C.id)) errors.push(S + ' sees a wrong leaderboard');
    const own = await call(S, undefined, 'GET', 'submissions?select=body'); if (own?.length !== 1 || !own[0].body.endsWith(S)) errors.push(S + ' sees wrong homework');
    await call(S, undefined, 'POST', 'rpc/class_roster', {});
  }));
  const sec = (performance.now() - start) / 1000, q = async (s: string) => (await db.query<any>(s)).rows[0].n;
  if (await q('select count(*)::int n from submissions') !== N) errors.push('lost homework');
  if (await q('select count(*)::int n from class_members') !== N) errors.push('lost members');
  const points = keys.slice(0, 20).reduce((a, k) => a + k.xp, 0); if (await q(`select count(*)::int n from (select profile_id from xp_events group by 1 having sum(xp) = ${points}) x`) !== N) errors.push('wrong points');
  if (await q(`select count(*)::int n from user_state where data->>'n' = '1'`) !== N) errors.push('lost progress');
  // cost of one request without waiting in the queue, at this size
  const solo: string[] = []; for (const [m, p, b] of [['POST', 'rpc/class_leaderboard', {}], ['POST', 'rpc/class_roster', {}], ['POST', 'rpc/record_answers', { p_answers: keys.slice(20, 25).map(x => ({ id: x.id, v: x.accepted[0] })) }], ['GET', 'submissions?select=body', null]] as any[]) {
    const ms: number[] = []; for (let i = 0; i < 20; i++) { const t = performance.now(); await handle(db, m, new URL('http://x/rest/v1/' + p), b, { sub: 'load_student_' + i }); ms.push(performance.now() - t); } ms.sort((a, b) => a - b); solo.push(`${p.split('?')[0].replace('rpc/', '')} ${ms[10].toFixed(1)}/${ms[18].toFixed(1)}`); }
  console.log(`${N} students: ${requests} requests in ${sec.toFixed(1)} s (${Math.round(requests / sec)}/s), errors ${errors.length}; ms per request p50/p95: ${solo.join(', ')}`);
  [...new Set(errors)].slice(0, 5).forEach(e => console.log('   ', e)); bad += errors.length; await db.close();
}
process.exit(bad ? 1 : 0);
