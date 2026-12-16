// Help e-mail notice (api/support-notify.js): fake Clerk keys, fake database and fake e-mail service. Nothing leaves the computer.
// Run: npm run test:support
import { createSign, generateKeyPairSync } from 'node:crypto';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : JSON.stringify(x).slice(0, 300)); };
const ISSUER = 'https://warm-ray-7538.clerk.accounts.dev', SITE = 'https://lvlup.test';
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 }), jwk = { ...(publicKey.export({ format: 'jwk' }) as any), kid: 'k', use: 'sig' };
const OWN = '11111111-2222-4333-8444-555555555555', OLD = '66666666-2222-4333-8444-555555555555';
let mails: any[] = [], dbAuth: string[] = [], mailDown = false;
(globalThis as any).fetch = async (url: string, init: any) => {
  const u = String(url), J = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s });
  if (u.endsWith('/jwks.json')) return J({ keys: [jwk] });
  if (u.includes('/rest/v1/support_requests')) { dbAuth.push(init.headers.authorization);
    if (u.includes(OWN)) return J([{ id: OWN, category: 'Sign-in <script>', created_at: new Date().toISOString() }]);
    const fresh = u.match(/id=eq\.(f[0-9a-f-]+)/); if (fresh) return J([{ id: fresh[1], category: 'Other', created_at: new Date().toISOString() }]);
    if (u.includes(OLD)) return J([{ id: OLD, category: 'Other', created_at: new Date(Date.now() - 3600e3).toISOString() }]);
    return J([]); } // another person's request: hidden by the database rules
  if (u === 'https://api.resend.com/emails') { if (mailDown) return J({}, 500); mails.push({ auth: init.headers.authorization, ...JSON.parse(init.body) }); return J({ id: 'm1' }); }
  throw new Error('unexpected ' + u);
};
const h = (await import('../api/support-notify.js')).default;
const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url'), now = () => Math.floor(Date.now() / 1000);
let n = 0; const token = (sub = 'user_student' + String(n++).padStart(4, '0')) => { const m = b64({ alg: 'RS256', kid: 'k' }) + '.' + b64({ iss: ISSUER, sub, azp: SITE, exp: now() + 600 }); return m + '.' + createSign('RSA-SHA256').update(m).sign(privateKey).toString('base64url'); };
async function call(body: unknown, t: string | null = token(), headers: object = {}, method = 'POST') {
  const out: any = { code: 200, body: null, setHeader() {}, status(c: number) { out.code = c; return out; }, json(b: unknown) { out.body = b; return out; } };
  await h({ method, headers: { origin: SITE, host: 'lvlup.test', ...(t ? { authorization: 'Bearer ' + t } : {}), ...headers }, body }, out); return out as { code: number; body: any };
}
ok('GET is refused', (await call({ id: OWN }, token(), {}, 'GET')).code === 405);
ok('no sign-in → 401', (await call({ id: OWN }, null)).code === 401);
ok('foreign page → 403', (await call({ id: OWN }, token(), { origin: 'https://evil.test' })).code === 403);
let r = await call({ id: OWN });
ok('without the e-mail settings → 503 not_configured, nothing sent', r.code === 503 && r.body.error === 'not_configured' && mails.length === 0, r);
Object.assign(process.env, { RESEND_API_KEY: 're_test_only', SUPPORT_NOTIFY_EMAIL: 'help@school.test', SUPPORT_FROM_EMAIL: 'levelup@mail.school.test' });
ok('a bad number → 400', (await call({ id: '1; drop table' })).code === 400);
r = await call({ id: OWN });
ok('own fresh request → one e-mail to the school address', r.code === 200 && mails.length === 1 && mails[0].to[0] === 'help@school.test', r);
ok('the database is asked with the student\'s own session (its rules decide)', dbAuth.every(a => /^Bearer .+\..+\..+/.test(a)));
ok('the e-mail has no message text and no HTML from the category', !/<script>/.test(mails[0].text) && /Category: Sign-in script/.test(mails[0].text) && /Number: 11111111/.test(mails[0].text), mails[0].text);
r = await call({ id: '99999999-2222-4333-8444-555555555555' }); ok('someone else\'s request → 404, no e-mail', r.code === 404 && mails.length === 1, r);
r = await call({ id: OLD }); ok('an old request is not announced again', r.code === 409 && mails.length === 1, r);
r = await call({ id: OWN }); ok('the same request is announced only once', r.code === 409 && r.body.error === 'already' && mails.length === 1, r);
const same = token('user_spammer0001'); let codes: number[] = []; for (let i = 0; i < 7; i++) codes.push((await call({ id: `f000000${i}-2222-4333-8444-555555555555` }, same)).code);
ok('at most 5 notices an hour per person', codes.slice(0, 5).every(c => c === 200) && codes.slice(5).every(c => c === 429), codes);
mailDown = true; const F = 'f0000099-2222-4333-8444-555555555555'; r = await call({ id: F }); ok('e-mail service down → 502, the request stays saved', r.code === 502 && r.body.error === 'mail', r);
mailDown = false; r = await call({ id: F }); ok('after a failed e-mail the notice can be sent again', r.code === 200, r);
console.log(`support notify: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
