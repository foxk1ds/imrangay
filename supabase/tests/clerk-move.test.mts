// Moving accounts from the Clerk development instance to production: migration 17 and scripts/clerk-prod-move.mjs.
// Local database (PGlite), invented people, fake Clerk and Storage answers. Run: npm run test:clerk-move
import { readFileSync } from 'node:fs';
import { freshDb, handle } from './local-api.mts';
import { plan, importBody, moveOne } from '../../scripts/clerk-prod-move.mjs';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : JSON.stringify(x).slice(0, 300)); };
const db = await freshDb();
const OLD = 'user_devAAAAAAAAAAAA1', NEW = 'user_prodBBBBBBBBBBB1', OTHER = 'user_devCCCCCCCCCCCC2';
const as = (sub: string, method: string, path: string, body: unknown = null) => handle(db, method, new URL('http://x/rest/v1/' + path), body, { sub }, 'return=representation') as Promise<{ status: number; body: any }>;
await as(OLD, 'POST', 'profiles?select=id', { clerk_id: OLD, display_name: 'Test Student' });
await as(OTHER, 'POST', 'profiles?select=id', { clerk_id: OTHER, display_name: 'Other Student' });
const pid = (await db.query<{ id: string }>(`select id from public.profiles where clerk_id = $1`, [OLD])).rows[0].id;
await db.query(`insert into public.xp_events (profile_id, reason, xp) values ($1, 'answer:test', 25)`, [pid]);
const sp = (await db.query<{ table_name: string }>(`select table_name from information_schema.columns where table_schema='public' and column_name='recording_path'`)).rows.map(r => r.table_name);
ok('recording paths live in: ' + sp.join(', '), sp.length > 0);

let r = await as(OLD, 'POST', 'rpc/move_clerk_account', { p_old: OLD, p_new: NEW });
ok('a student cannot call move_clerk_account', r.status >= 400, r);
r = await handle(db, 'POST', new URL('http://x/rest/v1/rpc/move_clerk_account'), { p_old: OLD, p_new: NEW }, {}, 'return=representation') as any;
ok('a visitor cannot call it either', r.status >= 400, r);
const run = async (a: string, b: string) => (await db.query<{ r: any }>(`select public.move_clerk_account($1, $2) as r`, [a, b])).rows[0].r;
let e = ''; try { await run('not-an-id', NEW); } catch (x: any) { e = x.message; }
let e2 = ''; try { await run(OLD, OLD); } catch (x: any) { e2 = x.message; }
ok('a bad or identical id is refused', /two different Clerk user ids/.test(e) && /two different/.test(e2), [e, e2]);
const moved = await run(OLD, NEW);
ok('the owner moves the profile', moved.moved === true && moved.profile === pid, moved);
r = await as(NEW, 'GET', 'profiles?select=id,display_name');
ok('signed in with the new production id, the person gets the same profile', r.body?.[0]?.id === pid && r.body[0].display_name === 'Test Student', r.body);
r = await as(OLD, 'GET', 'profiles?select=id');
ok('the old development id no longer opens it', Array.isArray(r.body) && r.body.length === 0, r.body);
const xp = (await db.query<{ s: number }>(`select coalesce(sum(xp),0)::int as s from public.xp_events where profile_id = $1`, [pid])).rows[0].s;
ok('points stay with the person', xp === 25, xp);
e = ''; try { await run(OTHER, NEW); } catch (x: any) { e = x.message; }
ok('refuses when the new id already has a profile (nothing is overwritten)', /already has a profile/.test(e), e);
ok('no profile with the old id: reported, nothing changed', (await run('user_nobodyDDDDDDDD', 'user_nobodyEEEEEEEE')).moved === false);
ok('moving back (undo) works', (await run(NEW, OLD)).moved === true && (await run(OLD, NEW)).moved === true);
await db.exec(readFileSync(new URL('../rollback/20261216000017_down.sql', import.meta.url), 'utf8'));
e = ''; try { await run(NEW, OLD); } catch (x: any) { e = x.message; }
ok('rollback removes the function', /does not exist/.test(e), e);

// the script, with fake Clerk and Storage
const mk = (id: string, mail: string, role?: string) => ({ id, primary_email_address_id: 'e_' + id, email_addresses: [{ id: 'e_' + id, email_address: mail }], first_name: 'Test', last_name: null, public_metadata: role ? { role } : {} });
const p = plan([mk('user_d1', 'A@example.com', 'Teacher'), mk('user_d2', 'b@example.com'), { id: 'user_d3', email_addresses: [] }], [mk('user_p1', 'a@example.com')]);
ok('pairs by e-mail, case does not matter', p.pairs.length === 1 && p.pairs[0].old === 'user_d1' && p.pairs[0].new === 'user_p1', p);
ok('lists who is missing in production and who has no e-mail', p.missing.length === 1 && p.missing[0].id === 'user_d2' && p.noMail[0] === 'user_d3', p);
const body = importBody(mk('user_d9', 'c@example.com', 'Teacher'));
ok('a created user keeps the role and remembers the old id, no password', body.public_metadata.role === 'Teacher' && body.external_id === 'user_d9' && body.skip_password_requirement === true && !('password' in body), body);
const calls: string[] = [];
const fake = async (u: string, o: any = {}) => {
  const b = o.body ? JSON.parse(o.body) : {}; calls.push(u.replace('http://s', '') + ' ' + (b.prefix || b.sourceKey || b.p_old || ''));
  if (u.endsWith('/object/list/recordings')) return new Response(JSON.stringify(b.prefix === 'user_d1/' ? [{ name: 'hw1', id: null }] : [{ name: 'a.webm', id: 'f1' }]));
  return new Response(JSON.stringify({ moved: true }));
};
await moveOne({ old: 'user_d1', new: 'user_p1' }, { base: 'http://s', key: 'k', apply: false, f: fake as any, log: () => {} });
ok('dry run lists files and changes nothing', calls.every(c => c.includes('/object/list/')), calls);
calls.length = 0;
const res = await moveOne({ old: 'user_d1', new: 'user_p1' }, { base: 'http://s', key: 'k', apply: true, f: fake as any, log: () => {} });
ok('apply: files are moved into the new folder first, then the database', res.files === 1 && calls[2].startsWith('/storage/v1/object/move user_d1/hw1/a.webm') && calls[3].startsWith('/rest/v1/rpc/move_clerk_account'), calls);
console.log(`clerk move: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
