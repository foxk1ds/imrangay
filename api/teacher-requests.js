// Teacher access requests: Vercel serverless function for LEVEL UP administrators.
// A person who chooses "Teacher" at sign-up gets a student account; the choice is kept on their Clerk account
// (unsafeMetadata.role). This function shows those requests to an administrator and lets them approve or decline.
//   Who may call it:  only an account whose Clerk publicMetadata.role is "Admin". This is read from the signed session
//                     token AND checked again in Clerk, so a removed administrator loses access at once.
//   What it can do:   set the role "Teacher" on an account that asked for it. It can never create another administrator,
//                     change an account that already has a role, or touch the caller's own account.
//   Configuration:    CLERK_SECRET_KEY in the server environment (never VITE_…). Without it the function answers 503
//                     and roles are set in the Clerk dashboard as before.
import { verifyClerkClaims } from './assistant.js';

const API = 'https://api.clerk.com/v1';
const PAGE = 500, MAX_PAGES = 10;
const USER_ID = /^user_[A-Za-z0-9]{10,60}$/;

async function clerk(path, init = {}) {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 10000);
  try {
    const r = await fetch(API + path, { ...init, headers: { authorization: 'Bearer ' + process.env.CLERK_SECRET_KEY, 'content-type': 'application/json' }, signal: ctl.signal });
    if (r.status === 404) return null;
    if (!r.ok) { console.warn('teacher-requests: Clerk HTTP', r.status); throw new Error('upstream'); }
    return await r.json();
  } finally { clearTimeout(timer); }
}
const primaryEmail = u => (u.email_addresses || []).find(e => e.id === u.primary_email_address_id) || null;
const roleOf = u => String((u.public_metadata || {}).role || '');
/** An open request: asked for "Teacher", confirmed e-mail, no role yet, not blocked and not declined earlier. */
export function isOpenRequest(u) {
  const mail = primaryEmail(u);
  return !!u && (u.unsafe_metadata || {}).role === 'Teacher' && (!roleOf(u) || roleOf(u) === 'Student') && !u.banned && !u.locked
    && !!mail && !!mail.verification && mail.verification.status === 'verified' && !((u.private_metadata || {}).teacher_review);
}
const view = u => ({ id: u.id, name: [u.first_name, u.last_name].filter(Boolean).join(' ').slice(0, 120) || u.username || 'No name', email: primaryEmail(u).email_address, at: u.created_at });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  const origin = req.headers.origin || '', host = req.headers['x-forwarded-host'] || req.headers.host || '';
  if (!origin || origin.replace(/^https?:\/\//, '') !== host) return res.status(403).json({ error: 'origin' });
  const auth = String(req.headers.authorization || '');
  let claims = null;
  try { claims = await verifyClerkClaims(auth.startsWith('Bearer ') ? auth.slice(7) : '', origin); } catch { claims = null; }
  if (!claims) return res.status(401).json({ error: 'sign_in' });
  if (claims.levelup_role !== 'Admin') return res.status(403).json({ error: 'admins_only' });
  if (!process.env.CLERK_SECRET_KEY) return res.status(503).json({ error: 'not_configured' });

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body) || {}; } catch { body = {}; } }
  try {
    const admin = USER_ID.test(claims.sub) ? await clerk('/users/' + claims.sub) : null;
    if (!admin || roleOf(admin) !== 'Admin' || admin.banned || admin.locked) return res.status(403).json({ error: 'admins_only' });

    if (body.action === 'list') {
      const open = []; let complete = false;
      for (let p = 0; p < MAX_PAGES && !complete; p++) {
        const users = (await clerk(`/users?limit=${PAGE}&offset=${p * PAGE}&order_by=-created_at`)) || [];
        open.push(...users.filter(isOpenRequest).map(view)); complete = users.length < PAGE;
      }
      return res.status(200).json({ requests: open, complete });
    }
    if (body.action === 'approve' || body.action === 'decline') {
      const id = String(body.userId || '');
      if (!USER_ID.test(id) || id === claims.sub) return res.status(400).json({ error: 'user' });
      const u = await clerk('/users/' + id);
      if (!u) return res.status(404).json({ error: 'user' });
      if (!isOpenRequest(u)) return res.status(409).json({ error: 'not_open' });
      const approved = body.action === 'approve';
      // Clerk merges metadata, so nothing else on the account is changed. private_metadata is visible only to the server.
      await clerk(`/users/${id}/metadata`, { method: 'PATCH', body: JSON.stringify({
        ...(approved ? { public_metadata: { role: 'Teacher' } } : {}),
        private_metadata: { teacher_review: { decision: approved ? 'approved' : 'declined', by: claims.sub, at: new Date().toISOString() } }
      }) });
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ error: 'action' });
  } catch (e) { console.warn('teacher-requests: failed', e && e.name); return res.status(502).json({ error: 'upstream' }); }
}
