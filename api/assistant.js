// LEVEL UP study assistant: Vercel serverless function that forwards a short chat to Google Gemini.
// The Gemini key lives only in the server environment (GEMINI_API_KEY) and never reaches the browser.
// Only signed-in users (a valid Clerk session token, checked against Clerk's public JWKS) may call it,
// and each user is rate-limited. If anything is missing the browser falls back to the built-in assistant.
// The assistant is an English tutor only: see ./_tutor.js.
import { createPublicKey, verify as verifySig } from 'node:crypto';
import { SYSTEM, PROJECT_RULES, REDIRECT, classify, isProject, cleanLevel, levelNote, cyrillicShare, finishReply, splitHtml, TEACHER_MODE } from './_tutor.js';

const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';
const DEFAULT_PK = 'pk_test_d2FybS1yYXktNzUzOC5jbGVyay5hY2NvdW50cy5kZXYk'; // same public key as src/clerk.ts
const MAX_MSGS = 10, MAX_CHARS = 1500, MAX_TOTAL = 8000;
const LIMIT = Number(process.env.ASSISTANT_LIMIT_PER_HOUR || 30);

// The tutor rules (English only, English-learning topics only, CEFR level) live in ./_tutor.js and are enforced here:
// clearly unrelated requests are redirected without calling the model, the model's own off-topic marker becomes the same
// redirect, and a reply that is not in English is regenerated once.
const PROJECT_LIMIT = Number(process.env.ASSISTANT_PROJECT_LIMIT_PER_HOUR || 6);

// ---------- Clerk session check (public JWKS, no secret key) ----------
const b64url = s => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
function issuerFromPk(pk) {
  const m = /^pk_(test|live)_(.+)$/.exec(pk || ''); if (!m) return null;
  const host = Buffer.from(m[2], 'base64').toString('utf8').replace(/\$$/, '');
  return /^[a-z0-9.-]+$/i.test(host) ? 'https://' + host : null;
}
const ISSUER = issuerFromPk(process.env.CLERK_PUBLISHABLE_KEY || process.env.VITE_CLERK_PUBLISHABLE_KEY || DEFAULT_PK);
let jwks = null, jwksAt = 0;
async function keyFor(kid) {
  if (!jwks || Date.now() - jwksAt > 3600e3 || !jwks.find(k => k.kid === kid)) {
    const r = await fetch(ISSUER + '/.well-known/jwks.json'); if (!r.ok) throw new Error('jwks ' + r.status);
    jwks = (await r.json()).keys || []; jwksAt = Date.now();
  }
  const jwk = jwks.find(k => k.kid === kid); return jwk ? createPublicKey({ key: jwk, format: 'jwk' }) : null;
}
/** Verified Clerk session claims, or null. */
export async function verifyClerkClaims(token, origin) {
  if (!ISSUER || !token) return null;
  const parts = token.split('.'); if (parts.length !== 3) return null;
  let head, body; try { head = JSON.parse(b64url(parts[0])); body = JSON.parse(b64url(parts[1])); } catch { return null; }
  if (head.alg !== 'RS256') return null;
  const key = await keyFor(head.kid); if (!key) return null;
  if (!verifySig('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), key, b64url(parts[2]))) return null;
  const now = Math.floor(Date.now() / 1000);
  if (body.iss !== ISSUER || typeof body.exp !== 'number' || body.exp < now - 5 || (body.nbf && body.nbf > now + 5) || !body.sub) return null;
  if (body.azp && origin && body.azp !== origin) return null;
  return body;
}
export async function verifyClerkToken(token, origin) { const c = await verifyClerkClaims(token, origin); return c ? c.sub : null; }
// Only staff may use the AI assistant for now: the Gemini API terms do not cover users under 18, and student-facing AI
// stays off until a provider and its terms are approved for school use. The role comes from the signed Clerk session
// claim levelup_role (public metadata, which only the server-side Clerk API can change), never from the request body.
export const AI_ROLES = ['Teacher', 'Admin'];

// ---------- best-effort per-user rate limit (per server instance) ----------
const hits = new Map(), projectHits = new Map();
function allow(id, map = hits, limit = LIMIT) {
  const now = Date.now(), list = (map.get(id) || []).filter(t => now - t < 3600e3);
  if (list.length >= limit) { map.set(id, list); return false; }
  list.push(now); map.set(id, list); if (map.size > 5000) map.clear(); return true;
}

function clean(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').slice(0, n); }
function taskNote(task) {
  if (!task || typeof task !== 'object') return '';
  const lines = [`The learner is looking at this ${clean(task.level, 3)} ${clean(task.skill, 20)} task: "${clean(task.q, 400)}"`];
  if (Array.isArray(task.options)) lines.push('Options: ' + task.options.slice(0, 6).map(o => clean(o, 120)).join(' | '));
  lines.push(task.answered ? `The learner has already answered. Explanation: ${clean(task.explain, 500)}` : 'The task is NOT answered yet: do not reveal or confirm the correct option.');
  return lines.join('\n');
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: 'not_configured' });
  const origin = req.headers.origin || '';
  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  if (origin && origin.replace(/^https?:\/\//, '') !== host) return res.status(403).json({ error: 'origin' });

  const auth = String(req.headers.authorization || '');
  let claims = null;
  try { claims = await verifyClerkClaims(auth.startsWith('Bearer ') ? auth.slice(7) : '', origin || null); } catch { claims = null; }
  if (!claims) return res.status(401).json({ error: 'sign_in' });
  if (AI_ROLES.indexOf(String(claims.levelup_role || '')) < 0) return res.status(403).json({ error: 'teachers_only' });
  const user = claims.sub;
  if (!allow(user)) return res.status(429).json({ error: 'rate_limited' });

  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-MAX_MSGS)
    .map(m => ({ role: m && m.role === 'model' ? 'model' : 'user', text: clean(m && m.text, MAX_CHARS).trim() })).filter(m => m.text);
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return res.status(400).json({ error: 'empty' });
  if (msgs.reduce((a, m) => a + m.text.length, 0) > MAX_TOTAL) return res.status(413).json({ error: 'too_long' });
  while (msgs[0].role !== 'user') msgs.shift();

  const last = msgs[msgs.length - 1].text;
  // Server-side topic rule: clearly unrelated requests never reach the model.
  if (classify(last) === 'blocked') return res.status(200).json({ text: REDIRECT, redirected: true });
  const project = isProject(last);
  if (project && !allow(user, projectHits, PROJECT_LIMIT)) return res.status(429).json({ error: 'project_limit' });

  const note = taskNote(body.task);
  const system = [SYSTEM, TEACHER_MODE, project ? PROJECT_RULES : '', note].filter(Boolean).join('\n\n');
  const payload = sys => ({
    systemInstruction: { parts: [{ text: sys }] },
    contents: msgs.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
    generationConfig: { temperature: project ? 0.5 : 0.4, maxOutputTokens: project ? 12000 : 900 }
  });
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), project ? 55000 : 20000);
  async function ask(sys) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(payload(sys)), signal: ctl.signal
    });
    if (r.status === 429) return { status: 429 };
    if (!r.ok) {
      let reason = ''; try { const e = await r.json(); reason = String((e.error && (e.error.status || e.error.message)) || '').slice(0, 80); } catch { /* ignore */ }
      console.warn('assistant: Gemini HTTP', r.status, reason);
      return { status: 502, upstream: r.status, reason };
    }
    const data = await r.json();
    const text = ((data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [])
      .map(p => p.text || '').join('').trim();
    return { status: 200, text };
  }
  try {
    let out = await ask(system);
    // English-only rule: if the reply is mostly Russian/Kazakh, ask once more with a stricter instruction.
    if (out.status === 200 && out.text && cyrillicShare(out.text) > 0.4)
      out = await ask(system + '\n\nIMPORTANT: Your previous reply was not in English. Write the whole reply in English only.');
    if (out.status === 429) return res.status(429).json({ error: 'quota' });
    if (out.status !== 200) return res.status(502).json({ error: 'upstream', status: out.upstream, reason: out.reason });
    if (!out.text) return res.status(502).json({ error: 'empty_reply' });
    const done = finishReply(out.text);
    if (done.redirected) return res.status(200).json({ text: REDIRECT, redirected: true });
    if (project) {
      const parts = splitHtml(done.text);
      return res.status(200).json({ text: parts.text.replace(/\*\*/g, '').slice(0, 2000) || 'Here is your English learning page.', html: parts.html ? parts.html.slice(0, 200000) : null });
    }
    return res.status(200).json({ text: done.text.replace(/\*\*/g, '').slice(0, 4000) });
  } catch (e) {
    console.warn('assistant: request failed', e && e.name);
    return res.status(504).json({ error: 'timeout' });
  } finally { clearTimeout(timer); }
}
