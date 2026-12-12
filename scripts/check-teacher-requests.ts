// Teacher access requests: runs the real api/teacher-requests.js with test tokens (signed by a key made here) and a
// stand-in for the Clerk Backend API, so every permission rule is checked without a real secret key.
import { generateKeyPairSync, createSign } from 'node:crypto';
let pass = 0, fail = 0;
const check = (name: string, ok: boolean, extra: any = '') => { if (ok) pass++; else { fail++; console.log('FAIL', name, extra); } };
const ISSUER = 'https://clerk.teacher-requests.test';
process.env.CLERK_PUBLISHABLE_KEY = 'pk_test_' + Buffer.from('clerk.teacher-requests.test$').toString('base64');
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const other = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
const b64 = (o: any) => Buffer.from(JSON.stringify(o)).toString('base64url');
const token = (sub: string, role: string | null, key = privateKey, exp = 600) => {
  const t = b64({ alg: 'RS256', kid: 'k', typ: 'JWT' }) + '.' + b64({ iss: ISSUER, sub, azp: 'https://lvlup.test', exp: Math.floor(Date.now() / 1000) + exp, ...(role ? { levelup_role: role } : {}) });
  return t + '.' + createSign('RSA-SHA256').update(t).sign(key).toString('base64url');
};
const U = (n: string) => 'user_' + n.padEnd(20, '0');
const mk = (n: string, o: any = {}) => ({ id: U(n), first_name: n, last_name: 'Demo', username: null, created_at: 1, banned: false, locked: false, primary_email_address_id: 'e', email_addresses: [{ id: 'e', email_address: n + '@example.com', verification: { status: o.verified === false ? 'unverified' : 'verified' } }], public_metadata: {}, unsafe_metadata: {}, private_metadata: {}, ...o });
let db: any[] = []; let writes: any[] = []; let down = false; let seenKey = '';
const reset = () => { down = false; writes = []; db = [
  mk('admin', { public_metadata: { role: 'Admin' } }), mk('fired', { public_metadata: {} }), mk('asks', { unsafe_metadata: { role: 'Teacher' }, public_metadata: { keep: 1 } }),
  mk('student', { unsafe_metadata: { role: 'Student' } }), mk('teacher', { unsafe_metadata: { role: 'Teacher' }, public_metadata: { role: 'Teacher' } }),
  mk('noemail', { unsafe_metadata: { role: 'Teacher' }, verified: false }), mk('banned', { unsafe_metadata: { role: 'Teacher' }, banned: true }),
  mk('wantsadmin', { unsafe_metadata: { role: 'Admin' } }), mk('declined', { unsafe_metadata: { role: 'Teacher' }, private_metadata: { teacher_review: { decision: 'declined' } } })]; };
(globalThis as any).fetch = async (url: string, init: any = {}) => {
  const u = new URL(String(url)), J = (o: any, status = 200) => new Response(JSON.stringify(o), { status });
  if (u.pathname.endsWith('/.well-known/jwks.json')) return J({ keys: [{ ...(publicKey.export({ format: 'jwk' }) as any), kid: 'k', alg: 'RS256', use: 'sig' }] });
  if (u.host !== 'api.clerk.com') throw new Error('unexpected ' + url);
  seenKey = init.headers.authorization; if (down) return J({}, 500);
  if (u.pathname === '/v1/users') { const o = Number(u.searchParams.get('offset')), l = Number(u.searchParams.get('limit')); return J(db.slice(o, o + l)); }
  const m = /^\/v1\/users\/([^/]+)(\/metadata)?$/.exec(u.pathname)!, x = db.find(y => y.id === m[1]); if (!x) return J({}, 404);
  if (m[2]) { const b = JSON.parse(init.body); writes.push({ id: x.id, method: init.method, b }); for (const k of Object.keys(b)) x[k] = { ...x[k], ...b[k] }; }
  return J(x);
};
const handler = (await import('../api/teacher-requests.js')).default;
async function call(body: any, t: string | null, o: any = {}) {
  const out: any = { code: 0, json: null }, res: any = { setHeader() {}, status(c: number) { out.code = c; return res; }, json(j: any) { out.json = j; return res; } };
  await handler({ method: o.method || 'POST', headers: { host: 'lvlup.test', ...(o.origin === null ? {} : { origin: o.origin || 'https://lvlup.test' }), ...(t ? { authorization: 'Bearer ' + t } : {}) }, body }, res); return out;
}
reset(); const A = token(U('admin'), 'Admin'); let r: any;
delete process.env.CLERK_SECRET_KEY;
check('no secret key → 503', (await call({ action: 'list' }, A)).code === 503);
check('no secret key: a student still gets 403', (await call({ action: 'list' }, token(U('student'), null))).code === 403);
process.env.CLERK_SECRET_KEY = 'test-only-not-a-real-key';
check('GET refused', (await call({}, A, { method: 'GET' })).code === 405);
check('other site refused', (await call({ action: 'list' }, A, { origin: 'https://evil.test' })).code === 403);
check('missing origin refused', (await call({ action: 'list' }, A, { origin: null })).code === 403);
check('signed out → 401', (await call({ action: 'list' }, null)).code === 401);
check('forged signature → 401', (await call({ action: 'list' }, token(U('admin'), 'Admin', other))).code === 401);
check('expired token → 401', (await call({ action: 'list' }, token(U('admin'), 'Admin', privateKey, -60))).code === 401);
for (const role of [null, 'Student', 'Teacher', 'Moderator', 'admin']) for (const action of ['list', 'approve', 'decline']) check(`${role} cannot ${action}`, (await call({ action, userId: U('asks') }, token(U('asks'), role))).code === 403);
check('removed administrator with an old token → 403', (await call({ action: 'approve', userId: U('asks') }, token(U('fired'), 'Admin'))).code === 403);
check('nothing was written by refused calls', writes.length === 0);
r = await call({ action: 'list' }, A);
check('list shows only the open request', r.code === 200 && r.json.requests.length === 1 && r.json.requests[0].id === U('asks') && r.json.complete === true, r.json);
check('list returns only id, name, email, date', Object.keys(r.json.requests[0]).sort().join() === 'at,email,id,name');
check('secret key goes to Clerk only, never to the browser', seenKey.includes('test-only') && !JSON.stringify(r.json).includes('test-only'));
for (const n of ['student', 'teacher', 'noemail', 'banned', 'wantsadmin', 'declined']) check(`cannot approve "${n}"`, (await call({ action: 'approve', userId: U(n) }, A)).code === 409);
check('administrator cannot act on their own account', (await call({ action: 'approve', userId: U('admin') }, A)).code === 400);
for (const id of ['', '../x', 'user_1/../../', U('asks') + '?x=1']) check('bad id refused ' + id, (await call({ action: 'approve', userId: id }, A)).code === 400);
check('unknown user → 404', (await call({ action: 'approve', userId: U('nobody') }, A)).code === 404);
check('unknown action → 400', (await call({ action: 'setRole', role: 'Admin', userId: U('asks') }, A)).code === 400);
check('still nothing written', writes.length === 0);
r = await call({ action: 'approve', userId: U('asks'), role: 'Admin' }, A);
check('approve writes role Teacher (never the role from the request)', r.code === 200 && writes.length === 1 && writes[0].method === 'PATCH' && writes[0].b.public_metadata.role === 'Teacher');
check('approve records who decided, for the server only', writes[0].b.private_metadata.teacher_review.by === U('admin') && Object.keys(writes[0].b.public_metadata).join() === 'role');
check('approve twice → 409', (await call({ action: 'approve', userId: U('asks') }, A)).code === 409);
reset(); r = await call({ action: 'decline', userId: U('asks') }, A);
check('decline gives no role and leaves the list', r.code === 200 && !writes[0].b.public_metadata && (await call({ action: 'list' }, A)).json.requests.length === 0);
reset(); db = [...Array.from({ length: 500 }, (_, i) => mk('s' + i)), ...db];
check('list reads further pages', (await call({ action: 'list' }, A)).json.requests.length === 1);
reset(); down = true; check('Clerk not answering → 502, not "no requests"', (await call({ action: 'list' }, A)).code === 502);
console.log(`teacher requests: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
