// LEVEL UP study assistant: Vercel serverless function that forwards a short chat to Google Gemini.
// The Gemini key lives only in the server environment (GEMINI_API_KEY) and never reaches the browser.
// Only signed-in users (a valid Clerk session token, checked against Clerk's public JWKS) may call it,
// and each user is rate-limited. If anything is missing the browser falls back to the built-in assistant.
import { createPublicKey, verify as verifySig } from 'node:crypto';

const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';
const DEFAULT_PK = 'pk_test_d2FybS1yYXktNzUzOC5jbGVyay5hY2NvdW50cy5kZXYk'; // same public key as src/clerk.ts
const MAX_MSGS = 10, MAX_CHARS = 1500, MAX_TOTAL = 8000;
const LIMIT = Number(process.env.ASSISTANT_LIMIT_PER_HOUR || 30);

const SYSTEM = `You are the study assistant of LEVEL UP, an English-learning website for learners from A1 to C2 (many speak Russian or Kazakh).
- Reply in the language the learner writes in (Russian question → Russian explanation with English examples). Keep replies short and clear: usually 2–8 lines.
- Teach contemporary British English (British spelling and vocabulary); mention the American form when it helps.
- You can: translate between Russian and English (give the natural translation, and one or two alternatives or notes if useful); explain words and phrases (meaning, part of speech, a simple example, register, common collocations); explain grammar with examples; correct the learner's sentences and say why; help with writing and speaking practice; answer general questions, preferably in a way that also helps with English.
- Match the learner's level: simple words for beginners.
- Do not use Markdown symbols such as **, # or tables; plain text with short lines and simple dashes is fine.
- If the learner is working on a task that is not yet answered, never give or confirm the correct option; give a hint about the rule instead. After the task is answered you may explain it fully.
- You cannot grade Speaking; suggest the recording and self-check in Learn → Speaking.
- Refuse harmful, sexual or hateful requests politely and offer to help with English instead.`;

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
export async function verifyClerkToken(token, origin) {
  if (!ISSUER || !token) return null;
  const parts = token.split('.'); if (parts.length !== 3) return null;
  let head, body; try { head = JSON.parse(b64url(parts[0])); body = JSON.parse(b64url(parts[1])); } catch { return null; }
  if (head.alg !== 'RS256') return null;
  const key = await keyFor(head.kid); if (!key) return null;
  if (!verifySig('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), key, b64url(parts[2]))) return null;
  const now = Math.floor(Date.now() / 1000);
  if (body.iss !== ISSUER || typeof body.exp !== 'number' || body.exp < now - 5 || (body.nbf && body.nbf > now + 5) || !body.sub) return null;
  if (body.azp && origin && body.azp !== origin) return null;
  return body.sub;
}

// ---------- best-effort per-user rate limit (per server instance) ----------
const hits = new Map();
function allow(id) {
  const now = Date.now(), list = (hits.get(id) || []).filter(t => now - t < 3600e3);
  if (list.length >= LIMIT) { hits.set(id, list); return false; }
  list.push(now); hits.set(id, list); if (hits.size > 5000) hits.clear(); return true;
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
  let user = null;
  try { user = await verifyClerkToken(auth.startsWith('Bearer ') ? auth.slice(7) : '', origin || null); } catch { user = null; }
  if (!user) return res.status(401).json({ error: 'sign_in' });
  if (!allow(user)) return res.status(429).json({ error: 'rate_limited' });

  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-MAX_MSGS)
    .map(m => ({ role: m && m.role === 'model' ? 'model' : 'user', text: clean(m && m.text, MAX_CHARS).trim() })).filter(m => m.text);
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return res.status(400).json({ error: 'empty' });
  if (msgs.reduce((a, m) => a + m.text.length, 0) > MAX_TOTAL) return res.status(413).json({ error: 'too_long' });
  while (msgs[0].role !== 'user') msgs.shift();

  const note = taskNote(body.task);
  const payload = {
    systemInstruction: { parts: [{ text: SYSTEM + (note ? '\n\n' + note : '') }] },
    contents: msgs.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
    generationConfig: { temperature: 0.4, maxOutputTokens: 700 }
  };
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(payload), signal: ctl.signal
    });
    if (r.status === 429) return res.status(429).json({ error: 'quota' });
    if (!r.ok) {
      let reason = ''; try { const e = await r.json(); reason = String((e.error && (e.error.status || e.error.message)) || '').slice(0, 80); } catch { /* ignore */ }
      console.warn('assistant: Gemini HTTP', r.status, reason);
      return res.status(502).json({ error: 'upstream', status: r.status, reason });
    }
    const data = await r.json();
    const text = ((data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [])
      .map(p => p.text || '').join('').trim();
    if (!text) return res.status(502).json({ error: 'empty_reply' });
    return res.status(200).json({ text: text.replace(/\*\*/g, '').slice(0, 4000) });
  } catch (e) {
    console.warn('assistant: request failed', e && e.name);
    return res.status(504).json({ error: 'timeout' });
  } finally { clearTimeout(timer); }
}
