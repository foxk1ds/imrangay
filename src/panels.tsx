// LEVEL UP · screens that work with migration 8: Help requests, privacy requests, class analytics, the administrator's
// lists, the school report and the review of learning materials. Who may see what is decided by the database.
import React, { useCallback, useEffect, useState } from 'react';
import { ConsentDraft } from './consentDraft';
import { useApp, useSessionIfClerk, Page, Section, Btn, Bar, Empty, Ic } from './app';
import { CLOUD_ON, cloudClient, ensureProfile } from './cloud';
import { syncRole } from './school';
import { CLERK_ON } from './clerk';
import { act, rpc, rows, AI_POLICY, PRIVACY_KIND, DOCS_VERSION, fingerprint } from './schoolExtra';
import type { AdminUser, AiReport, Audit, ClassRow, Privacy, Review, SchoolRow, Support, Weak } from './schoolExtra';
import type { Topic } from './topics/types';

// The database learns a new role from the signed session token. Without this step a new administrator who opened this page
// first would see empty lists (the database still treated them as a student), which looks like "nothing to do".
const ready = new Map<string, Promise<unknown>>();
function roleReady(sb: any, me: any, sessionId: string) {
  const k = sessionId + me.role; let x = ready.get(k);
  if (!x) { x = ensureProfile(sb, { id: me.id, clerkId: me.clerkId, name: me.name, level: me.level, placed: me.placed }).then(() => syncRole(sb)); ready.set(k, x); x.catch(() => ready.delete(k)); }
  return x;
}
type Load<T> = { v: T | null | undefined; err: string; reload: () => void };
/** undefined = loading, null = the database does not have this yet. */
function useLoad<T>(f: (sb: any) => Promise<T | null>, deps: unknown[] = []): Load<T> & { sb: any } {
  const { session } = useSessionIfClerk(), { me } = useApp();
  const [v, setV] = useState<T | null | undefined>(undefined), [err, setErr] = useState(''), [n, setN] = useState(0), [sb, setSb] = useState<any>(null);
  useEffect(() => {
    if (!CLOUD_ON || !CLERK_ON) { setV(null); return; } if (!session) return;
    let live = true; setErr('');
    (async () => { const c = await cloudClient(async () => await session.getToken()); if (!live || !c) return; await roleReady(c, me, session.id); if (!live) return; setSb(c); const x = await f(c); if (live) setV(x); })()
      .catch(e => { if (live) setErr(String(e.message || e)); });
    return () => { live = false; };
  }, [session && session.id, n, ...deps]);
  return { v, err, sb, reload: useCallback(() => setN(x => x + 1), []) };
}
const day = (iso: string | null) => iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
function Wait({ l, what }: { l: Load<any>; what: string }) {
  if (l.err) return <div className="card" role="alert"><b>{what} could not load.</b> <span className="muted">{l.err}</span> <button type="button" className="linkbtn" onClick={l.reload}>Try again</button></div>;
  if (l.v === undefined) return <p className="muted small">Loading…</p>;
  if (l.v === null) return <div className="card hintbox"><Ic n="info" s={17} /><div className="small">{what}: this part works after the school database is updated (migration 8).</div></div>;
  return null;
}
/** One action at a time, with a visible result. */
function useAct(reload?: () => void) {
  const [busy, setBusy] = useState(false), [note, setNote] = useState<{ ok: boolean; t: string } | null>(null);
  const run = async (f: () => Promise<any>, ok: string) => { if (busy) return false; setBusy(true); setNote(null); try { await f(); setNote({ ok: true, t: ok }); if (reload) reload(); return true; } catch (e: any) { setNote({ ok: false, t: String(e.message || e) }); return false; } finally { setBusy(false); } };
  return { busy, run, note: note && <p className="small" role={note.ok ? 'status' : 'alert'} style={{ color: note.ok ? 'var(--good)' : 'var(--bad)' }}>{note.t}</p> };
}
const STATUS: Record<string, string> = { open: 'waiting', approved: 'approved, in progress', done: 'done', declined: 'closed', closed: 'answered' };

// ---------------------------------------------------------------- Help: a message that really arrives
/** Tells the school's responsible person by e-mail (api/support-notify.js). Best effort: the request is already saved, and
 *  without the e-mail settings the server answers 503 and the request simply waits in Administration. */
function notifySchool(id: unknown, session: { getToken: () => Promise<string | null> } | null | undefined) {
  if (typeof id !== 'string' || !session) return;
  session.getToken().then(token => token && fetch('/api/support-notify', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify({ id }) })).catch(() => { /* the request is saved anyway */ });
}
export function SendSupport({ cat, what, onSent }: { cat: string; what: string; onSent: () => void }) {
  const l = useLoad<Support[]>(sb => rows(sb, 'support_requests', 'id, category, message, status, reply, created_at, profile_id', 'created_at', 20)), a = useAct(l.reload);
  const { me } = useApp(), mine = l.v || [], { session } = useSessionIfClerk();
  if (l.v === undefined && !l.err) return null;
  if (l.v === null) return null; // before migration 8 the page offers only "Copy report"
  return (
    <div className="flex flex-col gap-2">
      <div className="row flex-wrap"><Btn kind="p" icon="send" disabled={a.busy || what.trim().length < 5 || !!l.err} onClick={async () => {
        if (await a.run(async () => { const id = await act<string>(l.sb, 'send_support', { p_category: cat, p_message: what.trim(), p_page: location.hash || '#home', p_browser: navigator.userAgent.slice(0, 200) }); notifySchool(id, session); }, 'Sent. The answer will appear on this page.')) onSent();
      }}>{a.busy ? 'Sending…' : 'Send to the administrator'}</Btn></div>
      {a.note}
      {me.role !== 'Admin' && mine.length > 0 && <div className="flex flex-col gap-2"><b className="small">My messages</b>{mine.map(x => (
        <div key={x.id} className="card flex flex-col gap-1"><div className="row flex-wrap justify-between"><b className="small">{x.category}</b><span className="muted tiny">{day(x.created_at)} · {STATUS[x.status]}</span></div>
          <p className="small" style={{ overflowWrap: 'anywhere' }}>{x.message}</p>{x.reply && <p className="small"><b>Answer:</b> {x.reply}</p>}</div>))}</div>}
    </div>
  );
}

// ---------------------------------------------------------------- Help: my data
export function PrivacyPanel() {
  const { me } = useApp();
  const l = useLoad<{ req: Privacy[]; read: string[]; hide: boolean }>(async sb => {
    const me_ = await sb.from('profiles').select('id, hide_on_board').eq('clerk_id', me.clerkId).maybeSingle(); if (me_.error || !me_.data) return null;
    const req = await rows<Privacy>(sb, 'privacy_requests', 'id, kind, note, status, answer, created_at, profile_id', 'created_at', 20, ['profile_id', me_.data.id]); if (!req) return null;
    const c = await rows<{ doc: string; version: string }>(sb, 'consents', 'doc, version, at', 'at', 50, ['profile_id', me_.data.id]);
    return { req, hide: me_.data.hide_on_board, read: (c || []).filter(x => x.version === DOCS_VERSION).map(x => x.doc) };
  }), a = useAct(l.reload);
  const [kind, setKind] = useState<Privacy['kind']>('access'), [note, setNote] = useState('');
  const docs: [string, string, string][] = [['privacy', 'Privacy policy', '/legal/privacy.html'], ['terms', 'Terms of use', '/legal/terms.html'], ['ai', 'How AI is used', '/legal/ai.html']];
  const all = [...docs, ['consent', 'Consent, withdrawal and deletion', '/legal/consent.html']];
  const open = (l.v && l.v.req.filter(x => x.status === 'open' || x.status === 'approved')) || [];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2"><b className="small">Documents (drafts, not yet approved by the school or a lawyer)</b>
        <div className="row flex-wrap">{all.map(([k, t, u]) => <a key={k} className="btn btn-g" href={u} target="_blank" rel="noopener">{t}{l.v && l.v.read.includes(k) ? ' ✓' : ''}</a>)}</div>
        {l.v && docs.some(([k]) => !l.v!.read.includes(k)) && <div className="row flex-wrap"><Btn disabled={a.busy} onClick={() => a.run(async () => { for (const [k] of docs) await act(l.sb, 'record_reading', { p_doc: k, p_version: DOCS_VERSION }); }, 'Saved: you have read these versions.')}>I have read them</Btn><span className="muted tiny">This is not a parent’s consent. The school collects that on paper.</span></div>}
      </div>
      {l.v && me.role === 'Student' && <label className="row small" style={{ alignItems: 'flex-start' }}><input type="checkbox" checked={l.v.hide} disabled={a.busy} onChange={e => { const on = e.target.checked; a.run(async () => { const r = await l.sb.from('profiles').update({ hide_on_board: on }).eq('clerk_id', me.clerkId).select('id'); if (r.error || !r.data.length) throw new Error('The setting was not saved. Try again.'); }, on ? 'Classmates no longer see you on the leaderboard.' : 'Classmates see you on the leaderboard again.'); }} /> <span>Hide me from the class leaderboard. Your teacher still sees your results.</span></label>}
      {l.v && <div className="flex flex-col gap-2">
        <b className="small">Ask about your data</b>
        <div className="row flex-wrap">
          <select className="inp" style={{ maxWidth: 300 }} value={kind} onChange={e => setKind(e.target.value as Privacy['kind'])} aria-label="What would you like?">{Object.entries(PRIVACY_KIND).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
          <Btn disabled={a.busy || open.some(x => x.kind === kind)} onClick={() => { if (kind === 'deletion' && !window.confirm('Ask the administrator to delete your account, results, homework and recordings? They will check the request first. After deletion nothing can be restored.')) return; a.run(() => act(l.sb, 'ask_privacy', { p_kind: kind, p_note: note || null }), 'Your request was sent to the administrator.').then(ok => { if (ok) setNote(''); }); }}>Send request</Btn>
        </div>
        <input className="inp" value={note} onChange={e => setNote(e.target.value)} maxLength={1000} placeholder="Details, if needed" aria-label="Details of the request" />
        {l.v.req.map(x => <div key={x.id} className="row flex-wrap small"><b>{PRIVACY_KIND[x.kind]}</b><span className="muted">{day(x.created_at)} · {STATUS[x.status]}{x.answer ? ` · ${x.answer}` : ''}</span>{(x.status === 'open' || x.status === 'approved') && <Btn className="btn-sm" disabled={a.busy} onClick={() => a.run(() => act(l.sb, 'cancel_privacy', { p_id: x.id }), 'The request was cancelled.')}>Cancel request</Btn>}</div>)}
      </div>}
      {a.note}
      <ConsentDraft />
      {(l.err || l.v === null) && <Wait l={l} what="Requests about your data" />}
    </div>
  );
}

// ---------------------------------------------------------------- class analytics for the teacher
export function ClassAnalytics({ sb, classId }: { sb: any; classId: string }) {
  const [open, setOpen] = useState(false);
  return <div className="card flex flex-col gap-3"><div className="row flex-wrap justify-between"><h2 className="h2">Class report</h2><Btn className="btn-sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide report' : 'Show report'}</Btn></div>
    <p className="muted small">Who is active, what is handed in, and the topics where the class makes most mistakes.</p>{open && <ClassAnalyticsBody key={classId} sb={sb} classId={classId} />}</div>;
}
function ClassAnalyticsBody({ sb, classId }: { sb: any; classId: string }) {
  const l = useLoad<{ r: ClassRow[]; w: Weak[]; ai: Record<string, string> | null }>(async c => { const r = await rpc<ClassRow[]>(c, 'class_report', { p_class: classId }), w = await rpc<Weak[]>(c, 'class_weak_topics', { p_class: classId }), ai = await rpc<{ student_id: string; decision: string }[]>(c, 'class_ai_consents', { p_class: classId }); return r && w ? { r, w, ai: ai && Object.fromEntries(ai.map(x => [x.student_id, x.decision])) } : null; }, [classId]), a = useAct(l.reload);
  if (!l.v) return <Wait l={l} what="Class report" />;
  const quiet = l.v.r.filter(x => !x.last_active || Date.now() - Date.parse(x.last_active) > 7 * 864e5);
  return <>
    {!l.v.r.length ? <p className="muted">No students have joined yet.</p> : <div className="scroll-x" tabIndex={0} role="region" aria-label="Table"><table className="tbl tbl-stack"><thead><tr><th>Student</th><th>Level</th><th>Tasks this week</th><th>Last active</th><th>Handed in</th><th>Late</th><th>Average</th><th>Parent’s consent form</th>{l.v.ai && <th>Permission for the AI tutor</th>}</tr></thead><tbody>
      {l.v.r.map(x => <tr key={x.student_id}><td data-label="Student"><b>{x.name}</b></td><td data-label="Level">{x.level || '—'}</td><td data-label="Tasks this week" className="num">{x.tasks_week}</td><td data-label="Last active">{day(x.last_active)}</td><td data-label="Handed in" className="num">{x.handed_in} / {x.homework}</td><td data-label="Late" className="num">{x.late}</td><td data-label="Average" className="num">{x.average ?? '—'}</td>
        <td data-label="Parent’s consent form"><select className="inp" aria-label={'Parent’s consent form: ' + x.name} value={x.consent || ''} disabled={a.busy} onChange={e => { const v = e.target.value; if (v && window.confirm(v === 'given' ? `Confirm that the school holds a signed paper form for ${x.name}.` : `Record that consent for ${x.name} was withdrawn?`)) a.run(() => act(sb, 'record_parent_consent', { p_student: x.student_id, p_version: DOCS_VERSION, p_decision: v }), 'Saved.'); }}><option value="" disabled>not recorded</option><option value="given">on paper at school</option><option value="withdrawn">withdrawn</option></select></td>
        {l.v!.ai && <td data-label="Permission for the AI tutor"><select className="inp" aria-label={'Permission for the AI tutor: ' + x.name} value={l.v!.ai[x.student_id] || ''} disabled={a.busy} onChange={e => { const v = e.target.value; if (v && window.confirm(v === 'given' ? `Confirm that the school holds a signed paper permission for the AI tutor for ${x.name}.` : `Record that the permission for the AI tutor for ${x.name} was withdrawn?`)) a.run(() => act(sb, 'record_ai_consent', { p_student: x.student_id, p_version: DOCS_VERSION, p_decision: v }), 'Saved.'); }}><option value="" disabled>not recorded</option><option value="given">on paper at school</option><option value="withdrawn">withdrawn</option></select></td>}</tr>)}</tbody></table></div>}
    {a.note}
    {quiet.length > 0 && <p className="small"><b>Not active for a week:</b> {quiet.map(x => x.name).join(', ')}</p>}
    <h3 className="h3">Topics to repeat</h3>
    {!l.v.w.length ? <p className="muted small">Not enough answers yet. A topic appears after five answers in the class.</p> : <ul className="flex flex-col gap-2">{l.v.w.map(x => <li key={x.level + x.topic} className="flex flex-col gap-1"><div className="row justify-between small"><span><b>{x.topic}</b> <span className="pill">{x.level}</span></span><span className="num">{x.right_share}% right · {x.answers} answers · {x.students} students</span></div><div className="bar" style={{ height: 6 }}><i style={{ width: x.right_share + '%', background: x.right_share < 60 ? 'var(--bad)' : 'var(--good)' }} /></div></li>)}</ul>}
    <p className="muted tiny">Only the first try of each question is counted.</p>
  </>;
}

// ---------------------------------------------------------------- administrator
/** The whole school in numbers, from the database: what one browser has seen says nothing about 700 students. */
export function AdminNumbers() {
  const l = useLoad<{ users: number; levels: Record<string, number>; students: number; tested: number; classes: SchoolRow[] }>(async sb => {
    const all = await rpc<AdminUser[]>(sb, 'admin_users', { p_search: '', p_role: '', p_limit: 1, p_offset: 0 }), classes = await rpc<SchoolRow[]>(sb, 'school_report'); if (!all || !classes) return null;
    const list: AdminUser[] = []; for (let at = 0; at < 5000; at += 100) { const part = await rpc<AdminUser[]>(sb, 'admin_users', { p_search: '', p_role: 'Student', p_limit: 100, p_offset: at }); list.push(...(part || [])); if (!part || part.length < 100) break; }
    const tested = list.filter(u => u.placed), levels: Record<string, number> = {}; for (const u of tested) levels[u.level] = (levels[u.level] || 0) + 1;
    return { users: all.length ? Number(all[0].total) : 0, students: list.length, tested: tested.length, levels, classes };
  });
  if (!l.v) return <Wait l={l} what="School in numbers" />; const v = l.v;
  return <>
    <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">{([['All users', v.users], ['Students', v.students], ['Classes', v.classes.length], ['Active this week', v.classes.reduce((n, c) => n + c.active_week, 0)]] as const).map(([t, n]) => <div key={t} className="card kpi"><span className="kpi-label">{t}</span><span className="kpi-value">{n}</span></div>)}</div>
    <div className="card flex flex-col gap-2"><div className="card-head"><h3 className="h3">CEFR distribution</h3><span className="pill">{v.tested} / {v.students}</span></div>
      <p className="muted small">Students who have finished the placement test.</p>
      {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((x, i) => <div key={x} className="flex items-center gap-2"><b className="small num" style={{ minWidth: 28 }}>{x}</b><div className="grow"><Bar v={v.levels[x] || 0} max={Math.max(1, v.tested)} tone={`var(--l${i + 1})`} h={10} /></div><span className="num small" style={{ minWidth: 28, textAlign: 'right' }}>{v.levels[x] || 0}</span></div>)}</div>
  </>;
}
export function AdminPanels() {
  return <><AdminUsers /><SupportInbox /><PrivacyInbox /><AiLimits /><AuditLog /></>;
}
function AdminUsers() {
  const [q, setQ] = useState(''), [find, setFind] = useState(''), [role, setRole] = useState(''), [at, setAt] = useState(0); const size = 25;
  useEffect(() => { const t = setTimeout(() => { setFind(q); setAt(0); }, 350); return () => clearTimeout(t); }, [q]);
  const l = useLoad<AdminUser[]>(sb => rpc(sb, 'admin_users', { p_search: find, p_role: role, p_limit: size, p_offset: at }), [find, role, at]); const total = (l.v && l.v[0] && Number(l.v[0].total)) || 0;
  return <Section title="All users" sub="Everyone who has opened LEVEL UP with an account. Roles are changed only in the Clerk dashboard.">
    <div className="row flex-wrap"><input className="inp" style={{ maxWidth: 280 }} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name" aria-label="Search users" maxLength={60} />
      <select className="inp" style={{ maxWidth: 180 }} value={role} onChange={e => { setRole(e.target.value); setAt(0); }} aria-label="Role"><option value="">All roles</option>{['Student', 'Teacher', 'Moderator', 'Director', 'Admin'].map(r => <option key={r} value={r}>{r}</option>)}</select></div>
    {!l.v ? <Wait l={l} what="All users" /> : !l.v.length ? <Empty icon="users" title="Nobody found" text="Try another name or role." /> : <div className="card flush"><div className="scroll-x" tabIndex={0} role="region" aria-label="Table"><table className="tbl tbl-stack"><thead><tr><th>Name</th><th>Role</th><th>Level</th><th>Classes</th><th>Last active</th><th>Joined</th></tr></thead><tbody>
      {l.v.map(u => <tr key={u.profile_id}><td data-label="Name"><b className="tbl-stack-name">{u.name}</b></td><td data-label="Role">{u.role}</td><td data-label="Level">{u.role !== 'Student' ? '—' : u.placed ? u.level : 'not tested'}</td><td data-label="Classes">{u.classes || '—'}</td><td data-label="Last active">{day(u.last_active)}</td><td data-label="Joined">{day(u.created_at)}</td></tr>)}</tbody></table></div></div>}
    {total > size && <div className="row"><Btn disabled={!at} onClick={() => setAt(Math.max(0, at - size))}>Previous</Btn><span className="muted small num">{at + 1}–{Math.min(total, at + size)} of {total}</span><Btn disabled={at + size >= total} onClick={() => setAt(at + size)}>Next</Btn></div>}
  </Section>;
}
function SupportInbox() {
  const l = useLoad<Support[]>(sb => rows(sb, 'support_requests', 'id, category, message, page, browser, status, reply, created_at, profile_id', 'created_at', 50, ['status', 'open'])), a = useAct(l.reload);
  const [reply, setReply] = useState<Record<string, string>>({});
  return <Section title={`Messages from Help${l.v ? ` (${l.v.length})` : ''}`} sub="Problems reported by students and teachers. The answer appears on their Help page.">
    {a.note}{!l.v ? <Wait l={l} what="Messages from Help" /> : !l.v.length ? <Empty icon="check" title="No open messages" /> : l.v.map(x => <div key={x.id} className="card flex flex-col gap-2"><div className="row flex-wrap justify-between"><b>{x.category}</b><span className="muted tiny">{day(x.created_at)} · {x.page}</span></div><p className="small" style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{x.message}</p><span className="muted tiny" style={{ overflowWrap: 'anywhere' }}>{x.browser}</span>
      <div className="row flex-wrap"><input className="inp grow" value={reply[x.id] || ''} maxLength={1500} onChange={e => setReply({ ...reply, [x.id]: e.target.value })} placeholder="Answer" aria-label={'Answer to: ' + x.category} /><Btn kind="p" disabled={a.busy || !(reply[x.id] || '').trim()} onClick={() => a.run(() => act(l.sb, 'close_support', { p_id: x.id, p_reply: reply[x.id] }), 'Answer saved, message closed.')}>Answer and close</Btn></div></div>)}
  </Section>;
}
function PrivacyInbox() {
  const l = useLoad<Privacy[]>(async sb => { const r = await rows<Privacy>(sb, 'privacy_requests', 'id, kind, note, status, answer, created_at, profile_id', 'created_at', 100); return r && r.filter(x => x.status === 'open' || x.status === 'approved'); }), a = useAct(l.reload);
  const [names, setNames] = useState<Record<string, string>>({}), [left, setLeft] = useState<{ recordings: string[]; clerk_user: string } | null>(null);
  const ids = (l.v || []).map(x => x.profile_id).filter(Boolean) as string[];
  useEffect(() => { if (!l.sb || !ids.length) return; l.sb.from('profiles').select('id, display_name').in('id', ids).then((r: any) => setNames(Object.fromEntries(((r.data || []) as any[]).map(p => [p.id, p.display_name])))); }, [ids.join()]);
  const answer = (x: Privacy, s: string, t: string) => { const note = s === 'approved' ? '' : window.prompt('Short answer for the person (they will see it):', ''); if (note === null) return; a.run(() => act(l.sb, 'answer_privacy', { p_id: x.id, p_status: s, p_answer: note || null }), t); };
  return <Section title={`Requests about personal data${l.v ? ` (${l.v.length})` : ''}`} sub="Check who is asking before you act: for a child, contact the parent or the class teacher first.">
    {a.note}
    {left && <div className="card hintbox" role="alert"><Ic n="warn" s={17} /><div className="small"><b>Two steps are left, outside this page.</b><br />1. Supabase → Storage → recordings: delete {left.recordings.length ? <span style={{ overflowWrap: 'anywhere' }}>{left.recordings.join(', ')}</span> : 'nothing (there are no recordings)'}.<br />2. Clerk → Users: delete the account <code>{left.clerk_user}</code>.<br />Write these down now: they are not shown again.</div></div>}
    {!l.v ? <Wait l={l} what="Requests about personal data" /> : !l.v.length ? <Empty icon="check" title="No open requests" /> : l.v.map(x => <div key={x.id} className="card flex flex-col gap-2"><div className="row flex-wrap justify-between"><b>{PRIVACY_KIND[x.kind]}</b><span className="muted tiny">{day(x.created_at)} · {STATUS[x.status]}</span></div><span className="small">{names[x.profile_id || ''] || 'Account'}{x.note ? ` · ${x.note}` : ''}</span>
      <div className="row flex-wrap">{x.status === 'open' && <Btn disabled={a.busy} onClick={() => answer(x, 'approved', 'Request approved.')}>Approve</Btn>}
        {x.kind === 'deletion' ? x.status === 'approved' && <Btn icon="trash" disabled={a.busy} onClick={() => { const c = window.prompt(`This deletes the account of ${names[x.profile_id || ''] || 'this person'} with all results and homework. It cannot be undone. Type ERASE to continue.`, ''); if (c === null) return; a.run(async () => setLeft(await act(l.sb, 'erase_account', { p_request: x.id, p_confirm: c })), 'The data was deleted from the database.'); }}>Delete the data</Btn> : <Btn disabled={a.busy} onClick={() => answer(x, 'done', 'Request closed as done.')}>Done</Btn>}
        <Btn disabled={a.busy} onClick={() => answer(x, 'declined', 'Request declined.')}>Decline</Btn></div></div>)}
  </Section>;
}
function AiLimits() {
  const l = useLoad<AiReport>(sb => rpc(sb, 'ai_report')), a = useAct(l.reload), [f, setF] = useState<AiReport | null>(null);
  useEffect(() => { if (l.v) setF(l.v); }, [l.v]);
  const num = (k: 'user_day' | 'all_day' | 'month_tokens', t: string) => f && <label className="fld">{t}<input className="inp num" type="number" min={0} value={f[k]} onChange={e => setF({ ...f, [k]: Math.max(0, Math.round(Number(e.target.value) || 0)) })} /></label>;
  return <Section title="AI limits" sub="The server stops all AI requests when a limit is reached.">{!l.v || !f ? <Wait l={l} what="AI limits" /> : <div className="card flex flex-col gap-3">
    {l.v.month_used >= l.v.month_tokens * 0.8 && <div className="hintbox card" role="alert"><Ic n="warn" s={17} /><b className="small">{l.v.month_used >= l.v.month_tokens ? 'The monthly limit is reached: AI is stopped.' : 'More than 80% of the monthly limit is used.'}</b></div>}
    <p className="small">Today: <b className="num">{l.v.today}</b> of {l.v.all_day} requests · This month: <b className="num">{Number(l.v.month_used).toLocaleString('en-GB')}</b> of {Number(l.v.month_tokens).toLocaleString('en-GB')} tokens (upper estimate)</p>
    <label className="row small"><input type="checkbox" checked={f.enabled} onChange={e => setF({ ...f, enabled: e.target.checked })} /> AI assistant is on</label>
    {f.student_consent !== undefined && <>
      <label className="row small"><input type="checkbox" checked={!!f.students} onChange={e => setF({ ...f, students: e.target.checked })} /> Students may use the AI tutor</label>
      <label className="row small"><input type="checkbox" checked={f.student_consent} onChange={e => setF({ ...f, student_consent: e.target.checked })} /> Only with a parent’s permission recorded by the school</label>
      {!f.student_consent && <p className="small" style={{ color: 'var(--bad)' }}>Switch this off only if a lawyer has confirmed that no permission is needed.</p>}</>}
    <div className="grid gap-3 sm:grid-cols-3">{num('user_day', 'Requests per person per day')}{num('all_day', 'Requests per day for everyone')}{num('month_tokens', 'Tokens per month')}</div>
    <div className="row"><Btn kind="p" disabled={a.busy} onClick={() => a.run(async () => { await act(l.sb, 'set_ai_limits', { p_enabled: f.enabled, p_user_day: f.user_day, p_all_day: f.all_day, p_month_tokens: f.month_tokens }); if (f.student_consent !== undefined) await act(l.sb, 'set_student_ai', { p_students: !!f.students, p_consent: f.student_consent }); }, 'Limits saved.')}>Save limits</Btn></div>{a.note}</div>}</Section>;
}
const ACTION: Record<string, string> = { 'role.change': 'Role changed', 'class.create': 'Class created', 'class.delete': 'Class deleted', 'class.archive': 'Class archived', 'class.reopen': 'Class reopened', 'class.join': 'Student joined a class', 'class.leave': 'Student left a class', 'homework.delete': 'Homework deleted', 'grade.change': 'Grade changed', 'support.close': 'Help message answered', 'privacy.ask': 'Data request sent', 'privacy.approved': 'Data request approved', 'privacy.done': 'Data request done', 'privacy.declined': 'Data request declined', 'privacy.erased': 'Account data deleted', 'consent.given': 'Consent form recorded', 'consent.withdrawn': 'Consent withdrawn', 'ai.limits': 'AI limits changed', 'ai.students': 'Student AI settings changed', 'consent.ai.given': 'Permission for the AI tutor recorded', 'consent.ai.withdrawn': 'Permission for the AI tutor withdrawn' };
function AuditLog() {
  const l = useLoad<{ a: Audit[]; n: Record<string, string> }>(async sb => { const a = await rows<Audit>(sb, 'audit_log', 'id, at, actor, action, target, detail', 'id', 60); if (!a) return null; const ids = [...new Set(a.map(x => x.actor).filter(Boolean))]; const p = ids.length ? await sb.from('profiles').select('id, display_name').in('id', ids) : { data: [] }; return { a, n: Object.fromEntries(((p.data || []) as any[]).map(x => [x.id, x.display_name])) }; });
  return <Section title="Action history" sub="The last 60 important actions. The history cannot be edited or deleted from the site.">{!l.v ? <Wait l={l} what="Action history" /> : !l.v.a.length ? <p className="muted small">Nothing yet.</p> : <div className="card flush"><div className="scroll-x" style={{ maxHeight: 420, overflowY: 'auto' }} tabIndex={0} role="region" aria-label="Action history"><table className="tbl tbl-stack"><thead><tr><th>Time</th><th>Who</th><th>Action</th><th>Details</th></tr></thead><tbody>
    {l.v.a.map(x => <tr key={x.id}><td data-label="Time" className="num">{new Date(x.at).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td><td data-label="Who">{x.actor ? l.v!.n[x.actor] || 'Deleted account' : 'System'}</td><td data-label="Action">{ACTION[x.action] || x.action}</td><td data-label="Details" className="muted tiny">{x.detail && 'from' in x.detail ? `${x.detail.from ?? '—'} → ${x.detail.to ?? '—'}` : ''}</td></tr>)}</tbody></table></div></div>}</Section>;
}

// ---------------------------------------------------------------- school administration: totals without student names
export function SchoolReport() {
  const l = useLoad<SchoolRow[]>(sb => rpc(sb, 'school_report')), v = l.v || [], sum = (k: 'students' | 'active_week' | 'homework') => v.reduce((n, x) => n + x[k], 0);
  return <Page title="School report" subtitle="All active classes in numbers. Students’ names, texts and recordings are never shown here.">
    {!l.v ? <Wait l={l} what="School report" /> : !v.length ? <Empty icon="users" title="No classes yet" text="Classes appear here when teachers create them." /> : <>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">{([['Classes', v.length], ['Students in classes', sum('students')], ['Active this week', sum('active_week')], ['Homework set', sum('homework')]] as const).map(([t, n]) => <div key={t} className="card kpi"><span className="kpi-label">{t}</span><span className="kpi-value num">{n}</span></div>)}</div>
      <div className="card flush"><div className="scroll-x" tabIndex={0} role="region" aria-label="Table"><table className="tbl tbl-stack"><thead><tr><th>Class</th><th>Level</th><th>Teacher</th><th>Students</th><th>Active this week</th><th>Homework</th><th>Handed in</th><th>Average grade</th></tr></thead><tbody>
        {v.map((x, i) => <tr key={i}><td data-label="Class"><b>{x.class_name}</b></td><td data-label="Level">{x.level || 'Mixed'}</td><td data-label="Teacher">{x.teacher}</td><td data-label="Students" className="num">{x.students}</td><td data-label="Active this week" className="num">{x.active_week}</td><td data-label="Homework" className="num">{x.homework}</td><td data-label="Handed in" className="num">{x.handed_in_share === null ? '—' : x.handed_in_share + '%'}</td><td data-label="Average grade" className="num">{x.average ?? '—'}</td></tr>)}</tbody></table></div></div>
      <p className="muted tiny">A student in two classes is counted in both. The average grade is shown only from five grades.</p></>}
  </Page>;
}

// ---------------------------------------------------------------- review of learning materials by teachers
interface Material { id: string; level: string; kind: string; title: string; hash: string; version: string }
const MODS = import.meta.glob<{ TOPICS: Topic[] }>('./topics/[abc][12].ts');
async function materials(): Promise<Material[]> {
  const { RETOLD, STORIES, STORY_QUIZ } = await import('./stories'), { MOCK_EXAMS } = await import('./mockExams'), out: Material[] = [];
  for (const m of Object.values(MODS)) for (const t of (await m()).TOPICS) out.push({ id: 'topic:' + t.id, level: t.level, kind: 'Topic', title: t.title, hash: `#learn/topic/${t.level}/${t.id}`, version: fingerprint(t) });
  for (const s of [...STORIES, ...RETOLD]) { const r = await fetch(s.file), text = r.ok ? await r.text() : ''; out.push({ id: 'story:' + s.id, level: s.level, kind: 'Story', title: s.title, hash: '#library/read/' + s.id, version: fingerprint([text, STORY_QUIZ[s.id]]) }); }
  for (const e of MOCK_EXAMS) out.push({ id: 'exam:' + e.id, level: e.target[1], kind: 'Mock exam', title: e.title, hash: '#test/mock', version: fingerprint(e) });
  return out.sort((a, b) => a.level.localeCompare(b.level) || a.kind.localeCompare(b.kind));
}
const CHECK = ['The English is correct and natural.', 'The level is right for the label (A1–C2).', 'Every task has one clearly correct answer, and the explanation is right.', 'The topic suits the age and the school.'];
export function Materials() {
  const l = useLoad<{ m: Material[]; r: Review[] }>(async sb => { const r = await rows<Review>(sb, 'content_reviews', 'id, item_id, status, comment, content_version, at', 'at', 1000); return r ? { m: await materials(), r } : null; }), a = useAct(l.reload);
  const [lv, setLv] = useState('A1'), [show, setShow] = useState('waiting'), [pick, setPick] = useState(''), [ok, setOk] = useState<boolean[]>([]), [text, setText] = useState('');
  const last = (m: Material) => (l.v ? l.v.r : []).find(x => x.item_id === m.id);
  const state = (m: Material) => { const x = last(m); return !x ? 'new' : x.content_version !== m.version ? 'changed' : x.status; };
  const LABEL: Record<string, string> = { new: 'not checked', changed: 'changed after the check', approved: 'approved', needs_changes: 'needs changes' };
  const all = (l.v && l.v.m) || [], done = all.filter(m => state(m) === 'approved').length, list = all.filter(m => m.level === lv && (show === 'all' || (show === 'waiting' ? state(m) !== 'approved' : state(m) === show)));
  const save = (m: Material, status: string) => a.run(async () => { const r = await l.sb.from('content_reviews').insert({ item_id: m.id, status, comment: text.trim() || null, content_version: m.version }); if (r.error) throw new Error('The review was not saved: ' + r.error.message); }, 'Review saved.').then(y => { if (y) { setPick(''); setOk([]); setText(''); } });
  return <Page title="Material review" subtitle="English teachers check topics, stories and mock exams here. A material counts as approved only for the text that was checked.">
    {!l.v ? <Wait l={l} what="Material review" /> : <>
      <div className="card flex flex-col gap-2"><b>{done} of {all.length} approved</b><div className="bar" style={{ height: 8 }}><i style={{ width: 100 * done / Math.max(1, all.length) + '%', background: 'var(--good)' }} /></div></div>
      <div className="row flex-wrap"><div className="row" role="group" aria-label="Level">{['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(x => <button key={x} className={'chip' + (lv === x ? ' on' : '')} aria-pressed={lv === x} onClick={() => setLv(x)}>{x}</button>)}</div>
        <select className="inp" style={{ maxWidth: 220 }} value={show} onChange={e => setShow(e.target.value)} aria-label="Show"><option value="waiting">To check</option><option value="needs_changes">Needs changes</option><option value="approved">Approved</option><option value="all">All</option></select></div>
      {a.note}
      {!list.length ? <Empty icon="check" title="Nothing here" text="Choose another level or list." /> : list.map(m => <div key={m.id} className="card flex flex-col gap-2">
        <div className="row flex-wrap justify-between"><div className="min-w-0"><b>{m.title}</b> <span className="pill">{m.kind}</span> <span className={'pill ' + (state(m) === 'approved' ? 'graded' : state(m) === 'needs_changes' ? 'bad' : 'pending')}>{LABEL[state(m)]}</span></div>
          <div className="row"><a className="btn btn-g btn-sm" href={m.hash} target="_blank" rel="noopener">Open</a><Btn className="btn-sm" aria-expanded={pick === m.id} onClick={() => { setPick(pick === m.id ? '' : m.id); setOk([]); setText(''); }}>Check</Btn></div></div>
        {last(m)?.comment && <p className="small muted">{day(last(m)!.at)}: {last(m)!.comment}</p>}
        {pick === m.id && <div className="flex flex-col gap-2">{CHECK.map((c, i) => <label key={c} className="row small"><input type="checkbox" checked={!!ok[i]} onChange={e => { const n = [...ok]; n[i] = e.target.checked; setOk(n); }} /> {c}</label>)}
          <textarea className="inp" rows={3} maxLength={2000} value={text} onChange={e => setText(e.target.value)} placeholder="What should be changed? Name the task or the sentence." aria-label="Comment" />
          <div className="row flex-wrap"><Btn kind="p" disabled={a.busy || CHECK.some((_, i) => !ok[i])} onClick={() => save(m, 'approved')}>Approve</Btn><Btn disabled={a.busy || text.trim().length < 5} onClick={() => save(m, 'needs_changes')}>Needs changes</Btn></div></div>}
      </div>)}</>}
  </Page>;
}
export { AI_POLICY };
