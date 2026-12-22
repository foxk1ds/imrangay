// LEVEL UP · small parts shared by the pages of the teacher's cabinet.
import React, { useEffect, useState } from 'react';
import { Avatar, Btn, Empty, Ic, LvChip, Page } from '../app';
import { currentLang } from '../i18n';
import { useSchool } from './ctx';
import { clock, NO_FILTER, type Filter, type SchoolRows, type TaskState, type Work } from './data';

/** Dates in the language of the interface. Deadlines and hand-in times are always Kazakhstan time (UTC+5). */
export function useLang() { const [l, setL] = useState(currentLang()); useEffect(() => { const f = () => setL(currentLang()); window.addEventListener('levelup-lang', f); return () => window.removeEventListener('levelup-lang', f); }, []); return l; }
const LOC = { en: 'en-GB', ru: 'ru-RU', kk: 'en-GB' } as const;
const kz = (iso: string) => new Date(Date.parse(iso) + 5 * 3600e3);
// Many browsers have no Kazakh month names ("M12 23"), so the Kazakh dates are put together here
const KK_M = ['қаң', 'ақп', 'нау', 'сәу', 'мам', 'мау', 'шіл', 'там', 'қыр', 'қаз', 'қар', 'жел'], KK_D = ['жс', 'дс', 'сс', 'ср', 'бс', 'жм', 'сб'];
const kkDate = (t: Date, week: boolean, year: boolean, time: boolean) => `${week ? KK_D[t.getUTCDay()] + ', ' : ''}${t.getUTCDate()} ${KK_M[t.getUTCMonth()]}${year ? ' ' + t.getUTCFullYear() : ''}${time ? ', ' + t.toISOString().slice(11, 16) : ''}`;
export function useDates() {
  const k = useLang(), l = LOC[k];
  const say = (iso: string, week: boolean, year: boolean, time: boolean) => k === 'kk' ? kkDate(kz(iso), week, year, time)
    : kz(iso).toLocaleString(l, { timeZone: 'UTC', day: 'numeric', month: 'short', ...(week ? { weekday: 'short' } : {}), ...(year ? { year: 'numeric' } : {}), ...(time ? { hour: '2-digit', minute: '2-digit' } : {}) });
  return { day: (iso: string) => say(iso, false, true, false), time: (iso: string) => say(iso, false, false, true), due: (iso: string) => say(iso, true, false, true) };
}
/** Initials of a student. Students' photos stay in their own accounts and are not shown to other people. */
export const Face = ({ id, name, size = 34 }: { id: string; name: string; size?: number }) => <Avatar u={{ id, name, role: 'Student' } as any} size={size} />;
export const Name = ({ children }: { children: React.ReactNode }) => <span translate="no">{children}</span>;
export const KindPill = ({ kind }: { kind: 'writing' | 'speaking' }) => <span className="pill"><Ic n={kind === 'speaking' ? 'mic' : 'file'} s={12} /><span>{kind === 'speaking' ? 'Speaking' : 'Writing'}</span></span>;
export const STATE_LABEL: Record<TaskState, string> = { open: 'In progress', overdue: 'Overdue', finished: 'All graded' };
export const StatePill = ({ s }: { s: TaskState }) => <span className={'pill ' + (s === 'overdue' ? 'bad' : s === 'finished' ? 'graded' : 'accent')}>{STATE_LABEL[s]}</span>;
export function WorkPill({ w }: { w: Work }) { return <span className={'pill ' + (w.waiting ? 'pending' : 'graded')}>{w.waiting ? 'Waiting for review' : w.sub.score === null ? 'Graded, no mark' : `Graded: ${w.sub.score}`}</span>; }

export function TabBar({ items, value, onChange, label }: { items: [string, string, number?][]; value: string; onChange: (k: string) => void; label: string }) {
  return <div className="segctl tc-tabs" role="tablist" aria-label={label}>{items.map(([k, l, n]) =>
    <button key={k} type="button" role="tab" aria-selected={value === k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}><span>{l}</span>{n !== undefined && <em className="num">{n}</em>}</button>)}</div>;
}
/** The page while the data is loading, unavailable or without a class. */
export function Gate({ title, subtitle, actions, children }: { title: string; subtitle: string; actions?: React.ReactNode; children: (d: SchoolRows) => React.ReactNode }) {
  const { d, err, reload } = useSchool();
  return <Page title={title} subtitle={subtitle} actions={d ? actions : undefined}>
    {err && <div className="card tc-err" role="alert"><b>{d ? 'The latest changes could not be read.' : 'Your classes could not be loaded.'}</b> <span className="muted">{err}</span> <Btn className="btn-sm" onClick={() => void reload()}>Try again</Btn></div>}
    {!d ? !err && <div className="card muted" role="status">Loading your classes…</div> : children(d)}
  </Page>;
}
export function NoClasses({ go }: { go: (t: string) => void }) {
  return <div className="card"><Empty icon="users" title="Create your first class" text="Homework belongs to a class. Create a class and share its code with your students." action={<Btn kind="p" icon="plus" onClick={() => go('classes')}>Open Classes</Btn>} /></div>;
}

type SortOption = [string, string];
export const TASK_SORT: SortOption[] = [['', 'Newest first'], ['old', 'Oldest first'], ['due', 'By deadline'], ['waiting', 'Most to review'], ['title', 'By title']];
/** For works that wait: the longest wait comes first unless the teacher chooses another order. */
export const WAIT_SORT: SortOption[] = [['', 'Waiting longest first'], ['new', 'Newest first'], ['student', 'By student'], ['due', 'By deadline']];
export const WORK_SORT: SortOption[] = [['', 'Newest first'], ['old', 'Oldest first'], ['student', 'By student'], ['due', 'By deadline'], ['score', 'Highest grade']];
/** Search, filters and order. `states` is only for lists of homework. */
export function Filters({ d, f, set, sort, states, kind = true }: { d: SchoolRows; f: Filter; set: (f: Filter) => void; sort: SortOption[]; states?: boolean; kind?: boolean }) {
  const [open, setOpen] = useState(false);
  const used = [f.cls, f.student, kind ? f.kind : '', states ? f.state : '', f.days, f.sort].filter(Boolean).length;
  const pupils = Array.from(new Map(d.members.filter(m => !f.cls || m.class_id === f.cls).map(m => [m.student_id, m.name])).entries()).sort((a, b) => a[1].localeCompare(b[1]));
  const sel = (label: string, v: string, on: (v: string) => void, opts: [string, string][], own = false) => (
    <select className="inp" aria-label={label} title={label} value={v} onChange={e => on(e.target.value)}>{opts.map(([k, t]) => <option key={k} value={k} translate={own && k ? 'no' : undefined}>{t}</option>)}</select>);
  return (
    <div className="card tc-filters">
      <div className="tc-search">
        <input className="inp" type="search" value={f.q} onChange={e => set({ ...f, q: e.target.value })} placeholder={states ? 'Search by title or text' : 'Search by student or title'} aria-label="Search" maxLength={60} />
        <Btn className="tc-more" aria-expanded={open} onClick={() => setOpen(!open)}>{used ? `Filters: ${used}` : 'Filters'}</Btn>
      </div>
      <div className={'tc-selects' + (open ? ' open' : '')}>
        {d.classes.length > 1 && sel('Class', f.cls, v => set({ ...f, cls: v, student: '' }), [['', 'All classes'], ...d.classes.map(c => [c.id, c.name] as [string, string])], true)}
        {sel('Student', f.student, v => set({ ...f, student: v }), [['', 'All students'], ...pupils], true)}
        {kind && sel('Type', f.kind, v => set({ ...f, kind: v as Filter['kind'] }), [['', 'All types'], ['writing', 'Writing'], ['speaking', 'Speaking']])}
        {states && sel('Status', f.state, v => set({ ...f, state: v as Filter['state'] }), [['', 'Any status'], ['open', 'In progress'], ['overdue', 'Overdue'], ['waiting', 'With work to review']])}
        {sel('Date', String(f.days || ''), v => set({ ...f, days: Number(v) || 0 }), [['', 'Any date'], ['7', 'Last 7 days'], ['30', 'Last 30 days'], ['90', 'Last 90 days']])}
        {sel('Order', f.sort, v => set({ ...f, sort: v }), sort)}
        {(used > 0 || f.q) && <Btn kind="ghost" className="btn-sm" onClick={() => set(NO_FILTER)}>Clear</Btn>}
      </div>
    </div>
  );
}

/** One handed-in work in a list; a click opens it in the Review Center. */
export function WorkRow({ w, onOpen, on, compact }: { w: Work; onOpen: () => void; on?: boolean; compact?: boolean }) {
  const f = useDates(), { d } = useSchool(), short = compact && !!d && d.classes.length < 2, secs = w.task.kind === 'speaking' && w.sub.duration_seconds ? w.sub.duration_seconds : 0;
  return (
    <button type="button" className={'tc-work' + (on ? ' on' : '') + (compact ? ' compact' : '')} onClick={onOpen} aria-current={on ? 'true' : undefined}>
      <Face id={w.sub.student_id} name={w.student} size={32} />
      <span className="tc-work-main"><span className="tc-work-who"><b className="small">{w.member ? <Name>{w.student}</Name> : w.student}</b>{w.level && <LvChip l={w.level as any} />}</span>
        <span className="tiny muted tc-cut"><Name>{w.task.title}</Name></span>
        <span className="tiny muted tc-when">{!short && <><Name>{w.cls.name}</Name> · </>}<Name>{f.time(w.sub.submitted_at)}</Name></span></span>
      <span className="tc-work-side"><WorkPill w={w} />
        <span className="tiny muted">{!compact && <span>{w.task.kind === 'speaking' ? 'Speaking' : 'Writing'}</span>}{secs > 0 && <span className="num-only" translate="no"> {clock(secs)}</span>}{w.late && <span className="tc-late"> late</span>}</span></span>
    </button>
  );
}
