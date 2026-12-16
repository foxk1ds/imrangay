// Help requests: tells the school's responsible person that a new request is waiting. Vercel serverless function.
// The request itself is saved by the database (migration 8, send_support, at most 5 a day per person). This function only
// sends a short e-mail: category and request number. The student's name and message are NOT in the e-mail; the staff member
// reads them in LEVEL UP (Administration → Requests), behind sign-in.
//   Configuration (server environment only, set by the adult owner):
//     RESEND_API_KEY        key of the e-mail service (Resend)
//     SUPPORT_NOTIFY_EMAIL  the school's address chosen by the school (never invented here)
//     SUPPORT_FROM_EMAIL    sender on a domain verified in Resend
//   Without them the function answers 503 not_configured and the request still waits in Administration.
import { verifyClerkClaims } from './assistant.js';

const DB_URL = (process.env.VITE_SUPABASE_URL || 'https://psoqccybdsclqxgfexle.supabase.co').replace(/\/$/, '');
const DB_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_h8A1j4dX2luf3Vq352NxBg_1l6cy8SD'; // public key
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LIMIT = 5, hits = new Map(), sent = new Set(); // sent: request numbers already announced by this instance
const clean = s => String(s || '').replace(/[^\p{L}\p{N} .,:()-]/gu, '').slice(0, 60);
function allow(id) {
  const now = Date.now(), list = (hits.get(id) || []).filter(t => now - t < 3600e3);
  if (list.length >= LIMIT) return false; list.push(now); hits.set(id, list); if (hits.size > 5000) hits.clear(); return true;
}
export const configured = () => !!(process.env.RESEND_API_KEY && process.env.SUPPORT_NOTIFY_EMAIL && process.env.SUPPORT_FROM_EMAIL);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  const origin = String(req.headers.origin || ''), host = String(req.headers.host || '');
  if (!origin || origin.replace(/^https?:\/\//, '') !== host) return res.status(403).json({ error: 'origin' });
  const auth = String(req.headers.authorization || ''), token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const claims = token ? await verifyClerkClaims(token, origin).catch(() => null) : null;
  if (!claims) return res.status(401).json({ error: 'sign_in' });
  if (!configured()) return res.status(503).json({ error: 'not_configured' });
  let body = req.body; if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const id = String((body && body.id) || '');
  if (!UUID.test(id)) return res.status(400).json({ error: 'id' });
  if (!allow(claims.sub)) return res.status(429).json({ error: 'rate_limited' });
  // The database shows a request only to its author (and to administrators), so a stranger's number finds nothing.
  let row;
  try {
    const r = await fetch(`${DB_URL}/rest/v1/support_requests?select=id,category,created_at&id=eq.${id}`, { headers: { apikey: DB_KEY, authorization: 'Bearer ' + token } });
    if (!r.ok) return res.status(502).json({ error: 'database' });
    row = (await r.json())[0];
  } catch { return res.status(502).json({ error: 'database' }); }
  if (!row) return res.status(404).json({ error: 'not_found' });
  if (Date.now() - Date.parse(row.created_at) > 10 * 60e3) return res.status(409).json({ error: 'too_old' }); // only fresh requests are announced
  if (sent.has(row.id)) return res.status(409).json({ error: 'already' });
  sent.add(row.id); if (sent.size > 5000) sent.clear();
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ from: process.env.SUPPORT_FROM_EMAIL, to: [process.env.SUPPORT_NOTIFY_EMAIL], subject: 'LEVEL UP: new help request',
        text: `A new help request is waiting in LEVEL UP.\nCategory: ${clean(row.category) || 'other'}\nNumber: ${row.id.slice(0, 8)}\n\nOpen LEVEL UP → Administration → Requests to read and answer it.\nThe student's name and message are not in this e-mail on purpose.` })
    });
    if (!r.ok) { sent.delete(row.id); console.warn('support-notify: mail HTTP', r.status); return res.status(502).json({ error: 'mail' }); }
  } catch (e) { sent.delete(row.id); console.warn('support-notify: mail failed', e && e.name); return res.status(502).json({ error: 'mail' }); }
  return res.status(200).json({ notified: true });
}
