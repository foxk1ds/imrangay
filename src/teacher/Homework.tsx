// LEVEL UP · Teacher → Homework: create, find, change and follow homework. Lists of works lead to the Review Center.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Bar, Btn, Empty, Ic, putHash, setNavGuard, useApp } from '../app';
import { createAssignment, deleteAssignment, friendly, isoToKzInput, kzInputToIso, updateAssignment, wordCount } from '../school';
import { AI_POLICY, aiPolicies, setAiPolicy, type AiPolicy } from '../schoolExtra';
import { useSchool } from './ctx';
import { cleanDrafts, filterTasks, filterWorks, LEVEL_LIST, MAX_DRAFTS, NO_FILTER, packText, taskRows, unpackText, works, type Filter, type HwDraft, type Kind, type SchoolRows, type TaskRow } from './data';
import { Face, Filters, Gate, KindPill, Name, NoClasses, StatePill, TabBar, TASK_SORT, useDates, WAIT_SORT, WORK_SORT, WorkRow } from './ui';

type View = 'overview' | 'drafts' | 'active' | 'submitted' | 'waiting' | 'graded' | 'archived' | 'new';
const VIEWS: View[] = ['overview', 'drafts', 'active', 'submitted', 'waiting', 'graded', 'archived', 'new'];
const BLANK: HwDraft = { id: '', class_id: '', kind: 'writing', title: '', topic: '', level: '', text: '', min_words: '', due: '', at: 0 };
type Run = (f: () => Promise<unknown>, ok: string) => Promise<boolean>;
/** One action at a time, with a visible result; the shared data is read again afterwards. */
export function useRun() {
  const { reload } = useSchool(), [busy, setBusy] = useState(false), [note, setNote] = useState<{ ok: boolean; t: string } | null>(null);
  const run: Run = async (f, ok) => { if (busy) return false; setBusy(true); setNote(null); try { await f(); await reload(); setNote({ ok: true, t: ok }); return true; } catch (e) { setNote({ ok: false, t: friendly(e) }); return false; } finally { setBusy(false); } };
  return { busy, run, setNote, note: note && <div className={'card tc-note' + (note.ok ? '' : ' tc-err')} role={note.ok ? 'status' : 'alert'}><Ic n={note.ok ? 'check' : 'warn'} s={16} /><span>{note.t}</span></div> };
}

let noRules = false; // the database has no AI rules for homework yet: do not ask for them again and again
export default function Homework() {
  const { me, d: send, go, param } = useApp(), school = useSchool(), act = useRun(), { sb, pid, old, rows, list, sum } = school;
  const [view, setView0] = useState<View>(() => (param && VIEWS.includes(param.view) ? param.view : 'overview'));
  const [f, setF] = useState<Filter>(() => (param && param.cls && param.view !== 'new' ? { ...NO_FILTER, cls: param.cls } : NO_FILTER)), [form, setForm] = useState<HwDraft | null>(() => (param && param.cls && param.view === 'new' ? { ...BLANK, class_id: param.cls } : null)), [ai, setAi] = useState<Record<string, AiPolicy> | null>(null);
  const drafts = cleanDrafts(me.hwDrafts);
  const setView = (v: View, state: Filter['state'] = '') => { setView0(v); setF(state ? { ...NO_FILTER, state } : NO_FILTER); act.setNote(null); if (v !== 'new') setForm(null); putHash('#homework' + (v === 'overview' ? '' : '/' + v)); };
  const came = useRef(param); // Back/Forward: show the tab from the address
  useEffect(() => { if (param === came.current) return; came.current = param; setView0(param && VIEWS.includes(param.view) ? param.view : 'overview'); setForm(null); }, [param]);
  const saveDrafts = (x: HwDraft[]) => send({ type: 'setDrafts', drafts: x });
  const classIds = school.d ? school.d.classes.map(c => c.id).join(',') : '';
  useEffect(() => { if (sb && classIds && !noRules) aiPolicies(sb, classIds.split(',')).then(x => { if (!x) noRules = true; setAi(x); }).catch(() => setAi(null)); }, [sb, classIds, rows.length]);
  const past = useMemo(() => (old ? taskRows(old) : []), [old]);
  const edit = (x: Partial<HwDraft>) => { setForm({ ...BLANK, ...x }); setView0('new'); putHash('#homework/new'); act.setNote(null); window.scrollTo({ top: 0 }); };
  const again = (r: TaskRow) => edit({ class_id: r.cls.archived ? '' : r.cls.id, kind: r.task.kind, title: r.task.title, ...unpackText(r.task.instructions), min_words: r.task.min_words ? String(r.task.min_words) : '' });
  const openWork = (kind: Kind, id: string) => go('reviews', { kind, work: id });

  return (
    <Gate title="Homework" subtitle="Set homework, see who has handed it in and what waits for your review."
      actions={view !== 'new' && !!school.d && school.d.classes.length > 0 && <Btn kind="p" icon="plus" onClick={() => edit({})}>Create homework</Btn>}>
      {d => <>
        {view !== 'new' && <TabBar label="Homework sections" value={view} onChange={v => setView(v as View)} items={[
          ['overview', 'Overview'], ['active', 'Active', sum!.active], ['waiting', 'Waiting for review', sum!.waiting], ['submitted', 'Submitted', sum!.handed], ['graded', 'Graded', sum!.graded], ['drafts', 'Drafts', drafts.length],
          ['archived', 'Archived', past.length + rows.filter(r => r.state === 'finished').length]]} />}
        {act.note}
        {view === 'new' ? (d.classes.length ? <Form key={form ? form.id + form.at + form.title : 'new'} start={form} d={d} ai={!!ai} drafts={drafts.length} busy={act.busy} onCancel={() => setView('overview')}
          onDraft={x => { const id = x.id || 'hd' + Date.now().toString(36); saveDrafts([{ ...x, id, at: Date.now() }, ...drafts.filter(y => y.id !== id)]); setView('drafts'); act.setNote({ ok: true, t: 'Draft saved in your account. Students do not see it.' }); }}
          onSend={async (x, rule) => {
            const ok = await act.run(async () => {
              const id = await createAssignment(sb, { class_id: x.class_id, created_by: pid, kind: x.kind, title: x.title, instructions: packText(x), min_words: x.kind === 'writing' && x.min_words ? Math.min(2000, Number(x.min_words)) : null, due_at: kzInputToIso(x.due) });
              if (ai && rule !== 'none') await setAiPolicy(sb, id, rule);
            }, 'Homework set. Students in this class can see it now.');
            if (ok) { if (x.id) saveDrafts(drafts.filter(y => y.id !== x.id)); setView0('active'); putHash('#homework/active'); setForm(null); }
          }} /> : <NoClasses go={go} />)
        : view === 'drafts' ? <Drafts d={d} drafts={drafts} onEdit={edit} onDelete={id => saveDrafts(drafts.filter(x => x.id !== id))} />
        : !d.classes.length && view !== 'archived' ? <NoClasses go={go} />
        : view === 'overview' ? <Overview d={d} rows={rows} onView={setView} />
        : view === 'submitted' || view === 'waiting' || view === 'graded' ? <Works key={view} d={d} view={view} f={f} setF={setF} onOpen={openWork} />
        : view === 'archived' ? <>
          <Tasks title="Finished homework" sub="Everybody handed in and every work has a grade." none="Homework comes here by itself when everybody has handed in and you have graded every work." rows={rows.filter(r => r.state === 'finished')} act={act} onAgain={again} onOpen={openWork} ai={ai} />
          <Tasks title="Homework of archived classes" sub="Archive a class in Classes: its homework and grades stay here." none="You have no archived classes with homework." rows={past} act={act} onAgain={again} onOpen={null} ai={null} />
        </> : <>
          <Filters d={d} f={f} set={setF} sort={TASK_SORT} states />
          <Tasks rows={filterTasks(rows.filter(r => r.state !== 'finished'), f)} none={f === NO_FILTER ? 'Press “Create homework” to set the first task.' : 'Change or clear the filters.'} act={act} onAgain={again} onOpen={openWork} ai={ai} />
        </>}
      </>}
    </Gate>
  );
}

function Overview({ d, rows, onView }: { d: SchoolRows; rows: TaskRow[]; onView: (v: View, state?: Filter['state']) => void }) {
  const { sum } = useSchool(), f = useDates(), s = sum!;
  const tile = (label: string, v: number, icon: string, to: View, tone = '', state: Filter['state'] = '') => <button type="button" className={'card kpi tc-tile ' + tone} onClick={() => onView(to, state)}><span className="kpi-label"><Ic n={icon} s={14} /><span>{label}</span></span><span className="kpi-value num" translate="no">{v}</span></button>;
  const late = rows.filter(r => r.state === 'overdue').sort((a, b) => b.missing.length - a.missing.length), next = rows.filter(r => r.state === 'open' && r.task.due_at && Date.parse(r.task.due_at) > Date.now()).sort((a, b) => a.task.due_at!.localeCompare(b.task.due_at!));
  const line = (r: TaskRow, text: string) => <li key={r.task.id} className="tc-line"><span className="min-w-0"><b className="small"><Name>{r.task.title}</Name></b><span className="tiny muted tc-block"><Name>{r.cls.name}</Name> · <span>{f.due(r.task.due_at!)}</span></span></span><span className="tiny muted tc-right" translate={r.state === 'overdue' ? 'no' : undefined}>{text}</span></li>;
  return <>
    <div className="tc-tiles">
      <div className="card kpi"><span className="kpi-label"><Ic n="file" s={14} /><span>All homework</span></span><span className="kpi-value num" translate="no">{s.homework}</span></div>{tile('Active', s.active, 'clock', 'active')}{tile('Handed in', s.handed, 'send', 'submitted')}
      {tile('Waiting for review', s.waiting, 'test', 'waiting', s.waiting ? 'hot' : '')}{tile('Graded', s.graded, 'check', 'graded')}{tile('Overdue', s.overdue, 'warn', 'active', s.overdue ? 'bad' : '', 'overdue')}
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      <div className="card"><h2 className="h2 mb-2">Not handed in on time</h2>
        {late.length ? <ul className="tc-lines">{late.slice(0, 5).map(r => line(r, r.missing.slice(0, 3).map(m => m.name).join(', ') + (r.missing.length > 3 ? ` +${r.missing.length - 3}` : '')))}</ul> : <p className="muted small">Everyone handed in the homework that is due.</p>}</div>
      <div className="card"><h2 className="h2 mb-2">Next deadlines</h2>
        {next.length ? <ul className="tc-lines">{next.slice(0, 5).map(r => line(r, `${r.handed} of ${r.students.length} handed in`))}</ul> : <p className="muted small">No homework has a deadline ahead.</p>}</div>
    </div>
    {!d.tasks.length && <div className="card"><Empty icon="file" title="No homework yet" text="Press “Create homework” to set the first task." /></div>}
  </>;
}

function Works({ d, view, f, setF, onOpen }: { d: SchoolRows; view: 'submitted' | 'waiting' | 'graded'; f: Filter; setF: (f: Filter) => void; onOpen: (k: Kind, id: string) => void }) {
  const [max, setMax] = useState(40), all = useMemo(() => works(d).filter(w => view === 'submitted' || (view === 'waiting') === w.waiting), [d, view]);
  const shown = filterWorks(all, view === 'waiting' && !f.sort ? { ...f, sort: 'old' } : f); // the longest wait first
  return <>
    <Filters d={d} f={f} set={setF} sort={view === 'waiting' ? WAIT_SORT : WORK_SORT} />
    {shown.length ? <div className="card tc-list">{shown.slice(0, max).map(w => <WorkRow key={w.sub.id} w={w} onOpen={() => onOpen(w.task.kind, w.sub.id)} />)}
      {shown.length > max && <Btn className="btn-sm" onClick={() => setMax(max + 40)}>Show more</Btn>}</div>
      : <div className="card"><Empty icon="check" title={all.length ? 'Nothing found' : view === 'waiting' ? 'Nothing to review' : 'No works here yet'} text={all.length ? 'Change or clear the filters.' : 'Handed-in homework from your classes appears here.'} /></div>}
  </>;
}

function Tasks({ title, sub, none, rows, act, onAgain, onOpen, ai }: { title?: string; sub?: string; none: string; rows: TaskRow[]; act: ReturnType<typeof useRun>; onAgain: (r: TaskRow) => void; onOpen: ((k: Kind, id: string) => void) | null; ai: Record<string, AiPolicy> | null }) {
  return <section className="flex flex-col gap-3">
    {title && <div><h2 className="h2">{title}</h2><p className="muted small">{sub}</p></div>}
    {rows.length ? rows.map(r => <TaskCard key={r.task.id} r={r} act={act} onAgain={() => onAgain(r)} onOpen={onOpen} ai={ai ? ai[r.task.id] : undefined} />) : <div className="card"><Empty icon="file" title="No homework here" text={none} /></div>}
  </section>;
}

function TaskCard({ r, act, onAgain, onOpen, ai }: { r: TaskRow; act: ReturnType<typeof useRun>; onAgain: () => void; onOpen: ((k: Kind, id: string) => void) | null; ai?: AiPolicy }) {
  const { sb, d } = useSchool(), f = useDates(), [open, setOpen] = useState(false), [edit, setEdit] = useState(false), t = r.task, archived = !onOpen;
  const subs = d ? d.subs.filter(s => s.assignment_id === t.id) : [], first = subs.filter(s => s.status === 'submitted').sort((a, b) => a.submitted_at.localeCompare(b.submitted_at))[0];
  const del = () => { if (window.confirm(`Delete "${t.title}" and all work handed in for it? This cannot be undone.`)) void act.run(() => deleteAssignment(sb, t.id), 'Homework deleted.'); };
  if (edit) return <Edit r={r} busy={act.busy} onCancel={() => setEdit(false)} onSave={async a => { if (await act.run(() => updateAssignment(sb, t.id, a), 'Homework changed. Students see the new text and date.')) setEdit(false); }} />;
  return (
    <article className="card tc-task">
      <div className="tc-task-head">
        <h3 className="h3"><Name>{t.title}</Name></h3>
        <div className="row tc-pills"><KindPill kind={t.kind} />{!archived && <StatePill s={r.state} />}{r.waiting > 0 && <span className="pill pending">{`to review: ${r.waiting}`}</span>}</div>
      </div>
      {r.info.text && <p className={'small muted tc-text' + (open ? ' open' : '')} translate="no">{r.info.text}</p>}
      <dl className="tc-facts">
        <div><dt>Class</dt><dd><Name>{r.cls.name}</Name></dd></div>
        {r.info.topic && <div><dt>Topic</dt><dd><Name>{r.info.topic}</Name></dd></div>}
        {(r.info.level || r.cls.level) && <div><dt>Level</dt><dd translate="no">{r.info.level || r.cls.level}</dd></div>}
        <div><dt>Set on</dt><dd translate="no">{f.day(t.created_at)}</dd></div>
        <div><dt>Deadline</dt><dd>{t.due_at ? <Name>{f.due(t.due_at)}</Name> : 'No deadline'}</dd></div>
        {t.min_words ? <div><dt>Minimum words</dt><dd translate="no">{t.min_words}</dd></div> : null}
        {r.average !== null && <div><dt>Average grade</dt><dd translate="no">{r.average} / 100</dd></div>}
      </dl>
      <div className="tc-progress"><Bar v={r.handed} max={r.students.length || 1} h={7} /><span className="tiny muted">{`${r.handed} of ${r.students.length} handed in`}</span></div>
      <div className="row flex-wrap">
        {first && onOpen && <Btn kind="p" className="btn-sm" icon="test" onClick={() => onOpen(t.kind, first.id)}>Review works</Btn>}
        <Btn className="btn-sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide students' : 'Students'}</Btn>
        {!archived && <Btn className="btn-sm" onClick={() => setEdit(true)}>Edit</Btn>}
        <Btn className="btn-sm" onClick={onAgain} title="Opens a copy in the form; nothing is sent until you press the button.">Use again</Btn>
        {ai && <label className="row tiny muted">AI tools <select className="inp tc-mini" value={ai} onChange={e => { const v = e.target.value as AiPolicy; void act.run(() => setAiPolicy(sb, t.id, v), 'AI rule changed. Students see it in the homework.'); }}>{Object.entries(AI_POLICY).map(([k, x]) => <option key={k} value={k}>{x.label}</option>)}</select></label>}
        <span className="grow" />{!archived && <button type="button" className="icon-b" onClick={del} disabled={act.busy} aria-label={`Delete homework ${t.title}`} title="Delete"><Ic n="trash" s={16} /></button>}
      </div>
      {open && <ul className="tc-people">{r.students.length ? r.students.map(m => {
        const s = subs.find(x => x.student_id === m.student_id), late = !!s && !!t.due_at && Date.parse(s.submitted_at) > Date.parse(t.due_at);
        return <li key={m.student_id}><Face id={m.student_id} name={m.name} size={26} /><span className="small grow"><Name>{m.name}</Name></span>
          {s ? <>{late && <span className="tiny tc-late">late</span>}<span className="tiny muted" translate="no">{f.time(s.submitted_at)}</span><span className={'pill ' + (s.status === 'graded' ? 'graded' : 'pending')}>{s.status === 'graded' ? (s.score === null ? 'Graded, no mark' : `Graded: ${s.score}`) : 'Waiting for review'}</span>{onOpen && <button type="button" className="link small" onClick={() => onOpen(t.kind, s.id)}>Open</button>}</>
            : <span className={'pill' + (r.state === 'overdue' ? ' bad' : '')}>Not handed in</span>}</li>; }) : <li className="muted small">No students have joined yet.</li>}</ul>}
    </article>
  );
}

const LOSE_FORM = 'Close the form? What you typed will be lost.';
/** Enter in a one-line field must not send homework to a whole class by accident. */
const noEnter = (e: React.KeyboardEvent) => { if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') e.preventDefault(); };
function Form({ start, d, ai, drafts, busy, onDraft, onSend, onCancel }: { start: HwDraft | null; d: SchoolRows; ai: boolean; drafts: number; busy: boolean; onDraft: (x: HwDraft) => void; onSend: (x: HwDraft, rule: AiPolicy) => void; onCancel: () => void }) {
  const live = (id: string) => d.classes.some(c => c.id === id);
  const [x, setX] = useState<HwDraft>(() => { const s = start || BLANK; return { ...s, class_id: live(s.class_id) ? s.class_id : d.classes.length === 1 ? d.classes[0].id : '' }; });
  const [rule, setRule] = useState<AiPolicy>('none'), set = (p: Partial<HwDraft>) => setX({ ...x, ...p });
  const cls = d.classes.find(c => c.id === x.class_id), n = d.members.filter(m => m.class_id === x.class_id).length, past = !!x.due && Date.parse(kzInputToIso(x.due)!) < Date.now(), long = packText(x).length > 4000;
  const why = !x.class_id ? 'Choose a class.' : !x.title.trim() ? 'Write a title.' : past ? 'The deadline is in the past.' : long ? 'The instructions are too long.' : '';
  const full = !x.id && drafts >= MAX_DRAFTS, empty = !x.title.trim() && !x.text.trim() && !x.topic.trim();
  const from = useRef(JSON.stringify(x)), typed = !empty && JSON.stringify(x) !== from.current;
  useEffect(() => { setNavGuard(typed ? LOSE_FORM : null); return () => setNavGuard(null); }, [typed]);
  return (
    <form className="card tc-form" onKeyDown={noEnter} onSubmit={e => { e.preventDefault(); if (!why && !busy) onSend(x, rule); }}>
      <h2 className="h2">{start && start.id ? 'Homework from a draft' : 'New homework'}</h2>
      <div className="tc-two">
        <label className="fld">Class<select className="inp" value={x.class_id} onChange={e => set({ class_id: e.target.value })}><option value="">Choose a class</option>{d.classes.map(c => <option key={c.id} value={c.id} translate="no">{c.name}{c.level ? ` · ${c.level}` : ''}</option>)}</select>
          {cls && <span className="fld-hint">{`Students in this class: ${n}`}</span>}</label>
        <label className="fld">Type<select className="inp" value={x.kind} onChange={e => set({ kind: e.target.value as Kind })}><option value="writing">Writing</option><option value="speaking">Speaking</option></select>
          <span className="fld-hint">{x.kind === 'writing' ? 'Students write a text on the page.' : 'Students record their voice or choose an audio file.'}</span></label>
      </div>
      <label className="fld">Title<input className="inp" value={x.title} maxLength={120} onChange={e => set({ title: e.target.value })} placeholder="e.g. Describe your weekend" /></label>
      <div className="tc-two">
        <label className="fld">Topic (optional)<input className="inp" value={x.topic} maxLength={60} onChange={e => set({ topic: e.target.value.replace(/·/g, '') })} placeholder="e.g. Free time" /></label>
        <label className="fld">Level (optional)<select className="inp" value={x.level} onChange={e => set({ level: e.target.value })}><option value="">{cls && cls.level ? `Class level: ${cls.level}` : 'Not set'}</option>{LEVEL_LIST.map(l => <option key={l} value={l} translate="no">{l}</option>)}</select></label>
      </div>
      <label className="fld">Instructions<textarea className="inp" rows={5} value={x.text} maxLength={3900} onChange={e => set({ text: e.target.value })} placeholder="What should students write or say? You can add a link to a material." />
        <span className="fld-hint">The topic and the level are shown to students above the instructions.</span></label>
      <div className="tc-two">
        <label className="fld">Deadline (Kazakhstan time)<input className="inp" type="datetime-local" value={x.due} onChange={e => set({ due: e.target.value })} /><span className="fld-hint">Leave it empty for no deadline.</span></label>
        {x.kind === 'writing' && <label className="fld">Minimum words (optional)<input className="inp" type="number" min={0} max={2000} value={x.min_words} onChange={e => set({ min_words: e.target.value.replace(/\D/g, '').slice(0, 4) })} /></label>}
        {ai && <label className="fld">AI tools<select className="inp" value={rule} onChange={e => setRule(e.target.value as AiPolicy)}>{Object.entries(AI_POLICY).map(([k, p]) => <option key={k} value={k}>{p.label}</option>)}</select></label>}
      </div>
      <div className="row flex-wrap">
        <Btn kind="p" icon="send" type="submit" disabled={!!why || busy}>{busy ? 'Sending…' : 'Give to the class'}</Btn>
        <Btn type="button" disabled={busy || empty || full} onClick={() => onDraft(x)}>Save as draft</Btn>
        <Btn type="button" kind="ghost" onClick={() => { if (!typed || window.confirm(LOSE_FORM)) onCancel(); }}>Cancel</Btn>
        {(why || full) && <span className="tiny muted" role="status">{why || 'You have 20 drafts. Delete one to save a new one.'}</span>}
      </div>
    </form>
  );
}
function Edit({ r, busy, onSave, onCancel }: { r: TaskRow; busy: boolean; onSave: (a: { title: string; instructions: string; min_words: number | null; due_at: string | null }) => void; onCancel: () => void }) {
  const was = isoToKzInput(r.task.due_at), [x, setX] = useState({ title: r.task.title, ...r.info, min: r.task.min_words ? String(r.task.min_words) : '', due: was });
  const past = x.due !== was && !!x.due && Date.parse(kzInputToIso(x.due)!) < Date.now(), bad = !x.title.trim() ? 'Write a title.' : past ? 'The deadline is in the past.' : packText(x).length > 4000 ? 'The instructions are too long.' : '';
  return (
    <form className="card tc-form" onSubmit={e => { e.preventDefault(); if (!bad && !busy) onSave({ title: x.title, instructions: packText(x), min_words: x.min ? Math.min(2000, Number(x.min)) : null, due_at: x.due === was ? r.task.due_at : kzInputToIso(x.due) }); }}>
      <h3 className="h3">Edit homework</h3>
      <p className="tiny muted">The class and the type cannot be changed. Handed-in work and grades stay.</p>
      <label className="fld">Title<input className="inp" value={x.title} maxLength={120} onChange={e => setX({ ...x, title: e.target.value })} /></label>
      <div className="tc-two"><label className="fld">Topic (optional)<input className="inp" value={x.topic} maxLength={60} onChange={e => setX({ ...x, topic: e.target.value.replace(/·/g, '') })} /></label>
        <label className="fld">Level (optional)<select className="inp" value={x.level} onChange={e => setX({ ...x, level: e.target.value })}><option value="">Not set</option>{LEVEL_LIST.map(l => <option key={l} value={l} translate="no">{l}</option>)}</select></label></div>
      <label className="fld">Instructions<textarea className="inp" rows={4} value={x.text} maxLength={3900} onChange={e => setX({ ...x, text: e.target.value })} /></label>
      <div className="tc-two"><label className="fld">Deadline (Kazakhstan time)<input className="inp" type="datetime-local" value={x.due} onChange={e => setX({ ...x, due: e.target.value })} /><span className="fld-hint">Leave it empty for no deadline.</span></label>
        {r.task.kind === 'writing' && <label className="fld">Minimum words (optional)<input className="inp" type="number" min={0} max={2000} value={x.min} onChange={e => setX({ ...x, min: e.target.value.replace(/\D/g, '').slice(0, 4) })} /></label>}</div>
      <div className="row flex-wrap"><Btn kind="p" type="submit" icon="check" disabled={!!bad || busy}>Save changes</Btn><Btn type="button" onClick={onCancel}>Cancel</Btn>{bad && <span className="tiny muted" role="status">{bad}</span>}</div>
    </form>
  );
}
function Drafts({ d, drafts, onEdit, onDelete }: { d: SchoolRows; drafts: HwDraft[]; onEdit: (x: HwDraft) => void; onDelete: (id: string) => void }) {
  const f = useDates();
  if (!drafts.length) return <div className="card"><Empty icon="file" title="No drafts" text="Fill in the form and press “Save as draft”. A draft is saved in your account; students do not see it." /></div>;
  return <>{drafts.map(x => { const c = d.classes.find(y => y.id === x.class_id); return (
    <article key={x.id} className="card tc-task">
      <div className="tc-task-head"><h3 className="h3">{x.title ? <Name>{x.title}</Name> : 'Without a title'}</h3><div className="row tc-pills"><KindPill kind={x.kind} /><span className="pill">Draft</span></div></div>
      {x.text && <p className="small muted tc-text" translate="no">{x.text}</p>}
      <dl className="tc-facts"><div><dt>Class</dt><dd>{c ? <Name>{c.name}</Name> : 'Not chosen'}</dd></div>{x.level && <div><dt>Level</dt><dd translate="no">{x.level}</dd></div>}{x.due && <div><dt>Deadline</dt><dd translate="no">{f.due(kzInputToIso(x.due)!)}</dd></div>}<div><dt>Saved</dt><dd translate="no">{f.time(new Date(x.at).toISOString())}</dd></div>{x.text && <div><dt>Words</dt><dd translate="no">{wordCount(x.text)}</dd></div>}</dl>
      <div className="row"><Btn kind="p" className="btn-sm" onClick={() => onEdit(x)}>Open and send</Btn><span className="grow" /><button type="button" className="icon-b" aria-label="Delete draft" title="Delete draft" onClick={() => { if (window.confirm('Delete this draft?')) onDelete(x.id); }}><Ic n="trash" s={16} /></button></div>
    </article>); })}</>;
}
