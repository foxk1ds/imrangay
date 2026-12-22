// LEVEL UP Speaking · one serverless function for the four Speaking modes. Keys stay on the server; every paid call is behind a
// server flag (off by default), the signed-in check, per-minute and per-hour limits, and, for students, the school's AI rules
// and the database limits. Ops:
//   status     → which engines are available to this person (nothing is sent to any provider)
//   turn       → the partner's next line from the text model (SPEAKING_AI=on)
//   feedback   → one JSON feedback call at the end of a session (SPEAKING_AI=on)
//   pronounce  → Azure pronunciation assessment of ≤30 s of the ORIGINAL audio (SPEAKING_PRONUNCIATION=azure + key)
//   voice      → the partner's line as speech, streamed (SPEAKING_VOICE=elevenlabs + key); one fixed voice for each role (examiner, partner, pronunciation)
//   realtime   → a short-lived client secret for an OpenAI Realtime voice session (SPEAKING_REALTIME=openai + key)
// If something is not available the browser uses the built-in partner and the local analysis, and says so.
import { verifyClerkClaims, AI_ROLES, db } from './assistant.js';
import { chain, callProvider, PROVIDERS } from './_providers.js';
import { scrub, needsPerson, HELP_TEXT, unsuitable } from './_student.js';
import { leaksRules } from './_tutor.js';
import { flags, mode, locale, cleanTurns, cleanContext, partnerPrompt, FEEDBACK_PROMPT, parseFeedback, finishTurn, wavInfo, azureRequest, normaliseAzure, realtimeSession, speechText, voiceSeconds, ttsRequest } from './_speaking.js';

const hits = new Map();
function allow(key, limit, windowMs) {
  const now = Date.now(), list = (hits.get(key) || []).filter(t => now - t < windowMs);
  if (list.length >= limit) { hits.set(key, list); return false; }
  list.push(now); hits.set(key, list); if (hits.size > 20000) hits.clear(); return true;
}
const chars = new Map();
/** Characters of speech per person per hour (one server instance; the database limits count for all instances). */
function allowChars(user, n, limit) {
  const now = Date.now(), list = (chars.get(user) || []).filter(x => now - x[0] < 3600e3), used = list.reduce((a, x) => a + x[1], 0);
  if (used + n > limit) { chars.set(user, list); return false; }
  list.push([now, n]); chars.set(user, list); if (chars.size > 20000) chars.clear(); return true;
}
const studentsOn = list => (process.env.AI_STUDENTS ? process.env.AI_STUDENTS === 'on' : process.env.VERCEL_ENV === 'preview') && list.length > 0 && list.every(n => PROVIDERS[n].minors);
const body = req => (typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body) || {};

/** Who is asking and what the school allows. → { user, staff, token, mode } or an error answer. */
async function who(req) {
  const origin = req.headers.origin || '', host = req.headers['x-forwarded-host'] || req.headers.host || '';
  if (!origin || origin.replace(/^https?:\/\//, '') !== host) return { error: [403, 'origin'] };
  const auth = String(req.headers.authorization || ''), token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  let claims = null; try { claims = await verifyClerkClaims(token, origin); } catch { claims = null; }
  if (!claims) return { error: [401, 'sign_in'] };
  const role = String(claims.levelup_role || 'Student'), staff = AI_ROLES.includes(role);
  if (!staff && role !== 'Student') return { error: [403, 'not_allowed'] };
  return { user: claims.sub, staff, token };
}
/** For a student: the school's AI switch and the parent's permission (migration 13). The browser cannot decide this. */
async function schoolAllows(w) {
  if (w.staff) return 'allowed';
  const m = await db('ai_mode', { p_assignment: null }, w.token);
  if (m === undefined) return 'not_configured';
  return m === 'allowed' || m === 'limited' ? 'allowed' : m; // 'off' | 'no_consent' | 'none'
}
const WHY = { off: 'students_off', no_consent: 'no_consent', none: 'no_ai_for_this_task', not_configured: 'not_configured' };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  const f = flags();
  if (f.paused) return res.status(503).json({ error: 'paused' });
  const w = await who(req); if (w.error) return res.status(w.error[0]).json({ error: w.error[1] });
  const b = body(req), op = String(b.op || '');
  if (!allow('m:' + w.user, f.perMinute, 60e3)) return res.status(429).json({ error: 'too_fast' });
  const providers = chain(), textOk = f.dialogue && providers.length > 0 && (w.staff || studentsOn(providers));

  if (op === 'status') {
    let school = 'allowed';
    if (!w.staff && (textOk || f.pronunciation !== 'off' || f.realtime !== 'off' || f.voice !== 'off')) { try { school = await schoolAllows(w); } catch { school = 'limits'; } }
    const yes = school === 'allowed';
    return res.status(200).json({ dialogue: textOk && yes, pronunciation: yes ? f.pronunciation : 'off', realtime: yes && (w.staff || process.env.AI_STUDENTS === 'on') ? f.realtime : 'off',
      voice: yes ? f.voice : 'off', voiceNames: yes && f.voice !== 'off' ? Object.fromEntries(Object.entries(f.voices).map(([k, v]) => [k, v.name])) : null,
      maxSessionSec: f.maxSessionSec, maxTurns: f.maxTurns, reason: yes ? null : (WHY[school] || school) });
  }

  if (op === 'turn' || op === 'feedback') {
    if (!textOk) return res.status(503).json({ error: 'not_configured' });
    if (!allow('t:' + w.user, f.turnsPerHour, 3600e3)) return res.status(429).json({ error: 'rate_limited' });
    const turns = cleanTurns(b.turns), m = mode(b.mode), ctx = cleanContext(b.context), level = b.level;
    if (op === 'turn' && turns.filter(t => t.who === 'me').length > f.maxTurns) return res.status(200).json({ text: 'Thank you, that is the end of our session.', done: true });
    const last = [...turns].reverse().find(t => t.who === 'me');
    if (!w.staff && last && needsPerson(last.text)) return res.status(200).json({ text: HELP_TEXT, care: true, done: true });
    if (!w.staff && last && unsuitable(last.text)) return res.status(200).json({ text: 'Let\'s keep to the practice. Shall we carry on?', redirected: true });
    const own = Array.isArray(b.names) ? b.names.slice(0, 2).map(x => String(x || '').slice(0, 80)) : [];
    for (const t of turns) t.text = scrub(t.text, own); // personal details never leave for the provider
    const maxTokens = op === 'turn' ? 160 : 900;
    try {
      const school = await schoolAllows(w); if (school !== 'allowed') return res.status(403).json({ error: WHY[school] || school });
      const took = await db('ai_take', { p_tokens: Math.ceil(turns.reduce((a, t) => a + t.text.length, 0) / 3) + 600 + maxTokens }, w.token);
      if (took === undefined) { if (!w.staff) return res.status(503).json({ error: 'not_configured' }); }
      else if (took !== 'ok') return res.status(took === 'off' ? 503 : 429).json({ error: took === 'off' ? 'paused' : took === 'user_limit' ? 'user_day' : 'budget' });
    } catch (e) { console.warn('speaking: limits could not be checked', e && e.name); return res.status(502).json({ error: 'limits' }); }
    const system = op === 'turn' ? partnerPrompt(m, level, ctx) : FEEDBACK_PROMPT + `\nMode: ${m}. Level of the learner: ${String(level || 'B1').slice(0, 2)}.${ctx.title ? ` Task: ${ctx.title}.` : ''}`;
    const messages = op === 'turn'
      ? (turns.length ? turns : [{ who: 'me', text: '(The learner is ready. Start.)' }]).map(t => ({ role: t.who === 'ai' ? 'model' : 'user', text: t.text }))
      : [{ role: 'user', text: turns.map(t => `${t.who === 'ai' ? 'PARTNER' : 'LEARNER'}: ${t.text}`).join('\n').slice(0, 9000) }];
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (!messages.length) messages.push({ role: 'user', text: '(The learner is ready. Start.)' });
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), op === 'turn' ? 12000 : 25000);
    try {
      let out = { status: 502 };
      for (const name of providers) {
        try { out = await callProvider(name, { system, messages, temperature: op === 'turn' ? 0.7 : 0.2, maxTokens }, ctl.signal); } catch (e) { if (ctl.signal.aborted) throw e; continue; }
        if (out.status === 200 && out.text) break;
      }
      if (out.status === 429) return res.status(429).json({ error: 'quota' });
      if (out.status !== 200 || !out.text) return res.status(502).json({ error: 'upstream' });
      if (op === 'feedback') { const fb = parseFeedback(out.text); return fb ? res.status(200).json({ feedback: fb }) : res.status(502).json({ error: 'bad_feedback' }); }
      const text = finishTurn(out.text);
      if (!text || leaksRules(text) || (!w.staff && unsuitable(text))) return res.status(200).json({ text: 'Sorry, could you say that again in another way?' });
      return res.status(200).json({ text });
    } catch (e) { return res.status(504).json({ error: 'timeout' }); } finally { clearTimeout(timer); }
  }

  if (op === 'pronounce') {
    if (f.pronunciation === 'off') return res.status(503).json({ error: 'not_configured' });
    if (b.consent !== true) return res.status(400).json({ error: 'consent' }); // the learner agreed on the screen to send this recording
    if (!allow('p:' + w.user, f.pronPerHour, 3600e3)) return res.status(429).json({ error: 'rate_limited' });
    const raw = typeof b.audio === 'string' && b.audio.length < 1400000 ? Buffer.from(b.audio, 'base64') : null;
    const info = wavInfo(raw); if (!info.ok) return res.status(400).json({ error: info.why });
    const reference = typeof b.reference === 'string' ? b.reference.slice(0, 400) : '';
    try {
      const school = await schoolAllows(w); if (school !== 'allowed') return res.status(403).json({ error: WHY[school] || school });
      const took = await db('speaking_take', { p_kind: 'pronunciation', p_seconds: Math.ceil(info.seconds) }, w.token);
      if (took === undefined) return res.status(503).json({ error: 'not_configured' }); // migration 18 is needed: never call a paid service uncounted
      if (took !== 'ok') return res.status(took === 'off' ? 503 : 429).json({ error: took === 'off' ? 'paused' : took });
    } catch (e) { console.warn('speaking: limits could not be checked', e && e.name); return res.status(502).json({ error: 'limits' }); }
    const loc = locale(b.locale), rq = azureRequest(process.env, { locale: loc, reference, seconds: info.seconds });
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(rq.url, { method: 'POST', headers: rq.headers, body: raw, redirect: 'error', signal: ctl.signal });
      if (r.status === 429) return res.status(429).json({ error: 'quota' });
      if (!r.ok) { console.warn('speaking: pronunciation HTTP', r.status); return res.status(502).json({ error: 'upstream' }); }
      const n = normaliseAzure(await r.json(), { locale: loc, scripted: !!reference, seconds: info.seconds });
      return n.ok ? res.status(200).json({ result: n.result }) : res.status(422).json({ error: n.why });
    } catch (e) { return res.status(504).json({ error: 'timeout' }); } finally { clearTimeout(timer); } // the audio is not kept on the server
  }

  if (op === 'voice') {
    if (f.voice === 'off') return res.status(503).json({ error: 'not_configured' });
    const text = speechText(b.text); if (!text) return res.status(400).json({ error: 'empty' });
    // characters per hour per person (in this server instance) and the shared database limits, before anything is paid
    if (!allow('v:' + w.user, 40, 60e3) || !allowChars(w.user, text.length, f.voiceCharsPerHour)) return res.status(429).json({ error: 'rate_limited' });
    try {
      const school = await schoolAllows(w); if (school !== 'allowed') return res.status(403).json({ error: WHY[school] || school });
      const took = await db('speaking_take', { p_kind: 'voice', p_seconds: voiceSeconds(text) }, w.token);
      if (took === undefined) return res.status(503).json({ error: 'not_configured' }); // migration 18 is needed: never call a paid service uncounted
      if (took !== 'ok') return res.status(took === 'off' ? 503 : 429).json({ error: took === 'off' ? 'paused' : took });
    } catch (e) { console.warn('speaking: limits could not be checked', e && e.name); return res.status(502).json({ error: 'limits' }); }
    const rq = ttsRequest(process.env, f, text, b.rate, b.role), ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
    req.on && req.on('close', () => ctl.abort()); // the learner interrupted: stop paying for the rest of the line
    try {
      const r = await fetch(rq.url, { method: 'POST', headers: rq.headers, body: rq.body, redirect: 'error', signal: ctl.signal });
      if (r.status === 429) return res.status(429).json({ error: 'quota' });
      if (r.status === 401 || r.status === 403) { console.warn('speaking: voice service refused the key', r.status); return res.status(502).json({ error: 'voice_key' }); }
      // the voice was removed, the plan does not include it, or the settings are wrong: only the owner can repair this
      if ([400, 402, 404, 422].includes(r.status)) { console.warn('speaking: voice settings refused', r.status); return res.status(502).json({ error: 'voice_setup' }); }
      if (!r.ok || !r.body) { console.warn('speaking: voice HTTP', r.status); return res.status(502).json({ error: 'upstream' }); }
      res.status(200); res.setHeader('Content-Type', 'audio/mpeg'); res.setHeader('X-Voice', 'elevenlabs');
      const reader = r.body.getReader();
      for (;;) { const { done, value } = await reader.read(); if (done) break; res.write(Buffer.from(value)); }
      return res.end();
    } catch (e) { if (!res.headersSent) return res.status(504).json({ error: 'timeout' }); return res.end(); } finally { clearTimeout(timer); }
  }

  if (op === 'realtime') {
    if (f.realtime === 'off' || (!w.staff && process.env.AI_STUDENTS !== 'on')) return res.status(503).json({ error: 'not_configured' });
    const secs = Math.min(f.maxSessionSec, 600);
    try {
      const school = await schoolAllows(w); if (school !== 'allowed') return res.status(403).json({ error: WHY[school] || school });
      const took = await db('speaking_take', { p_kind: 'realtime', p_seconds: secs }, w.token);
      if (took === undefined) return res.status(503).json({ error: 'not_configured' });
      if (took !== 'ok') return res.status(took === 'off' ? 503 : 429).json({ error: took === 'off' ? 'paused' : took });
    } catch (e) { return res.status(502).json({ error: 'limits' }); }
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 10000);
    try {
      const r = await fetch('https://api.openai.com/v1/realtime/client_secrets', { method: 'POST', redirect: 'error', signal: ctl.signal,
        headers: { authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'content-type': 'application/json' }, body: JSON.stringify(realtimeSession(f, b.level, b.mode, cleanContext(b.context))) });
      if (!r.ok) { console.warn('speaking: realtime HTTP', r.status); return res.status(502).json({ error: 'upstream' }); }
      const j = await r.json();
      return res.status(200).json({ secret: j.value, expiresAt: j.expires_at, model: f.realtimeModel, maxSeconds: secs });
    } catch (e) { return res.status(504).json({ error: 'timeout' }); } finally { clearTimeout(timer); }
  }
  return res.status(400).json({ error: 'op' });
}
