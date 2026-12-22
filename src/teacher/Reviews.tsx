// LEVEL UP · Teacher → Review Center: the queue of handed-in Writing and Speaking work, one work at a time.
// The teacher gives every grade; nothing is graded or changed automatically, and a work is never deleted here.
import React, { useEffect, useRef, useState } from 'react';
import { Btn, Empty, Ic, LvChip, putHash, setNavGuard, useApp } from '../app';
import { friendly, getWork, gradeSubmission, recordingFile, wordCount } from '../school';
import type { Submission } from '../school';
import { aiStatements } from '../schoolExtra';
import { AudioPlayer } from './AudioPlayer';
import { useSchool } from './ctx';
import { clock, CRITERIA, FEEDBACK_MAX, filterWorks, nextWork, NO_FILTER, packFeedback, readScore, teacherPrefs, unpackFeedback, unpackText, type Filter, type Kind, type Work } from './data';
import { Face, Filters, Gate, KindPill, Name, NoClasses, TabBar, useDates, WAIT_SORT, WORK_SORT, WorkPill, WorkRow } from './ui';

type Show = 'waiting' | 'graded' | 'all';
const LOSE = 'Your grade or comment is not saved. Leave it?';
const HINT: Record<string, string> = {
  Pronunciation: 'Clear sounds, stress and intonation', Fluency: 'Pace, pauses, linking ideas', Grammar: 'Tenses, word order, mistakes to repeat', Vocabulary: 'Words for the topic, better choices',
  Task: 'Is the task answered in full?', Organisation: 'Paragraphs and linking words'
};

export default function Reviews({ kind: startKind }: { kind?: Kind }) {
  const { me, d: send, go, param } = useApp(), { d, list } = useSchool(), prefs = teacherPrefs(me.tprefs);
  const n = (k: Kind) => list.filter(w => w.waiting && w.task.kind === k).length;
  const [kind, setKind0] = useState<Kind | null>((param && (param.kind === 'writing' || param.kind === 'speaking') && param.kind) || startKind || null);
  const [open, setOpen0] = useState<string>((param && param.work) || ''), [show, setShow] = useState<Show>('waiting'), [f, setF] = useState<Filter>(NO_FILTER);
  const [note, setNote] = useState(''), dirty = useRef(false), top = useRef<HTMLDivElement>(null);
  const k: Kind = kind || (n('writing') || !n('speaking') ? 'writing' : 'speaking'); // start where something waits
  const leave = () => !dirty.current || window.confirm(LOSE);
  const mark = (x: boolean) => { dirty.current = x; setNavGuard(x ? LOSE : null); };
  useEffect(() => () => setNavGuard(null), []);
  // Back/Forward and links inside LEVEL UP change the address: show the work it names
  useEffect(() => { if (!param) return; mark(false); if (param.kind) setKind0(param.kind); setOpen0(param.work || ''); }, [param]); // eslint-disable-line react-hooks/exhaustive-deps
  const setOpen = (id: string) => { if (id === open || !leave()) return false; mark(false); setOpen0(id); setNote(''); putHash(`#reviews/${k}${id ? '/' + id : ''}`, !!id && !open && window.innerWidth < 1000); if (id && top.current) top.current.scrollIntoView({ block: 'start' }); return true; };
  const setKind = (x: Kind) => { if (x === k || !leave()) return; mark(false); setKind0(x); setOpen0(''); setNote(''); setF(NO_FILTER); putHash('#reviews/' + x); };
  const mine = list.filter(w => w.task.kind === k), waiting = mine.filter(w => w.waiting).length, other: Kind = k === 'writing' ? 'speaking' : 'writing';
  const shown = filterWorks(mine.filter(w => show === 'all' || (show === 'waiting') === w.waiting || w.sub.id === open), show === 'waiting' && !f.sort ? { ...f, sort: 'old' } : f);
  const cur = list.find(w => w.sub.id === open) || null, [max, setMax] = useState(30);
  const saved = (id: string) => { mark(false); const nx = nextWork(mine, id); if (prefs.autoNext && nx) { setOpen0(nx.sub.id); putHash(`#reviews/${k}/${nx.sub.id}`); setNote('Feedback saved. The next work is open.'); if (top.current) top.current.scrollIntoView({ block: 'start' }); } else setNote(nx ? 'Feedback saved. The student can see it now.' : 'Feedback saved. Nothing else waits here.'); };

  return (
    <Gate title="Review Center" subtitle="Read or listen, give a grade and write feedback. The student sees it at once in Classes."
      actions={waiting > 0 && <Btn kind="p" icon="arrowR" onClick={() => { const nx = nextWork(mine, open || undefined); if (nx) setOpen(nx.sub.id); }}>Open next submission</Btn>}>
      {d => !d.classes.length ? <NoClasses go={go} /> : <>
        <TabBar label="Type of work" value={k} onChange={x => setKind(x as Kind)} items={[['writing', 'Writing', n('writing')], ['speaking', 'Speaking', n('speaking')]]} />
        <div ref={top} className="tc-anchor" />
        {note && <div className="card tc-note" role="status"><Ic n="check" s={16} /><span>{note}</span>{!waiting && n(other) > 0 && <Btn className="btn-sm" onClick={() => setKind(other)}>{other === 'speaking' ? `Speaking to review: ${n(other)}` : `Writing to review: ${n(other)}`}</Btn>}</div>}
        <div className={'tc-review' + (cur ? ' has-open' : '')}>
          <div className="tc-queue">
            <div className="segctl tc-tabs" role="group" aria-label="Status">{([['waiting', 'Waiting', waiting], ['graded', 'Graded', mine.length - waiting], ['all', 'All', mine.length]] as [Show, string, number][]).map(([x, t, c]) => <button key={x} type="button" className={show === x ? 'on' : ''} aria-pressed={show === x} onClick={() => { setShow(x); setF({ ...f, sort: '' }); }}><span>{t}</span><em className="num">{c}</em></button>)}</div>
            <Filters d={d} f={f} set={setF} sort={show === 'waiting' ? WAIT_SORT : WORK_SORT} kind={false} />
            {shown.length ? <div className="card tc-list">{shown.slice(0, max).map(w => <WorkRow key={w.sub.id} w={w} compact on={w.sub.id === open} onOpen={() => setOpen(w.sub.id)} />)}{shown.length > max && <Btn className="btn-sm" onClick={() => setMax(max + 30)}>Show more</Btn>}</div>
              : <div className="card"><Empty icon="check" title={mine.length && show !== 'waiting' ? 'Nothing found' : 'Nothing to review'} text={show === 'waiting' && !f.q ? 'New work from your classes appears here by itself.' : 'Change or clear the filters.'} /></div>}
          </div>
          <div className="tc-desk">{cur ? <Panel key={cur.sub.id} w={cur} autoNext={prefs.autoNext} onAuto={v => send({ type: 'setTeacherPrefs', prefs: { autoNext: v } })} onDirty={mark} onSaved={() => saved(cur.sub.id)} onClose={() => setOpen('')}
            onSkip={waiting > (cur.waiting ? 1 : 0) ? () => { const nx = nextWork(mine, cur.sub.id); if (nx) setOpen(nx.sub.id); } : null} />
            : <div className="card tc-idle"><Empty icon={k === 'speaking' ? 'mic' : 'file'} title={open ? 'This work is no longer here' : waiting ? 'Choose a work' : 'All done'} text={open ? 'The student may have withdrawn it, or the homework was deleted.' : waiting ? 'Pick a work on the left, or start with the one that waits longest.' : 'There is no work of this type waiting for you.'}
              action={waiting > 0 ? <Btn kind="p" onClick={() => { const nx = nextWork(mine); if (nx) setOpen(nx.sub.id); }}>Open next submission</Btn> : undefined} /></div>}</div>
        </div>
      </>}
    </Gate>
  );
}

let noAi = false; // the database has no table for the students' statements about AI: do not ask for it again
function Panel({ w, autoNext, onAuto, onDirty, onSaved, onSkip, onClose }: { w: Work; autoNext: boolean; onAuto: (v: boolean) => void; onDirty: (x: boolean) => void; onSaved: () => void; onSkip: (() => void) | null; onClose: () => void }) {
  const { sb, reload } = useSchool(), f = useDates(), { sub, task } = w, info = unpackText(task.instructions);
  const [full, setFull] = useState<Submission | null>(null), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [said, setSaid] = useState<{ used: boolean | null; tool: string | null } | null>(null), [n, setN] = useState(0);
  const [score, setScore] = useState(sub.score === null ? '' : String(sub.score)), [fb, setFb] = useState(() => unpackFeedback(sub.feedback)), first = useRef(sub.submitted_at), text = packFeedback(fb, task.kind);
  const was = useRef({ score, text }), changed = score !== was.current.score || text !== was.current.text, s = readScore(score), long = text.length > FEEDBACK_MAX;
  useEffect(() => { onDirty(changed); }, [changed]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { let live = true; if (task.kind === 'writing') { setErr(''); getWork(sb, sub.id).then(x => { if (live) setFull(x); }).catch(e => { if (live) setErr(friendly(e)); }); }
    if (!noAi) aiStatements(sb, [task.id]).then(x => { if (!x) noAi = true; else if (live) setSaid(x[sub.id] || null); }).catch(() => undefined); return () => { live = false; }; }, [sub.id, sub.submitted_at, n]); // eslint-disable-line react-hooks/exhaustive-deps
  async function save() {
    if (busy || s.err || long || (s.score === null && !text)) return; setBusy(true); setErr('');
    try { await gradeSubmission(sb, sub.id, s.score, text); was.current = { score, text }; onDirty(false); await reload(); onSaved(); } catch (e) { setErr(friendly(e)); } finally { setBusy(false); }
  }
  return (
    <section className="card tc-panel" aria-label="Student's work">
      <header className="tc-panel-head">
        <button type="button" className="icon-b tc-back" onClick={onClose} aria-label="Back to the list" title="Back to the list"><Ic n="back" s={18} /></button>
        <Face id={sub.student_id} name={w.student} size={44} />
        <div className="min-w-0 grow"><div className="row"><h2 className="h2">{w.member ? <Name>{w.student}</Name> : w.student}</h2>{w.level ? <LvChip l={w.level as any} /> : <span className="pill">not tested</span>}</div>
          <p className="small muted"><Name>{task.title}</Name> · <Name>{w.cls.name}</Name></p></div>
        <div className="row tc-pills"><KindPill kind={task.kind} /><WorkPill w={w} />{w.late && <span className="pill bad">late</span>}</div>
      </header>
      <dl className="tc-facts">
        <div><dt>Handed in</dt><dd translate="no">{f.time(sub.submitted_at)}</dd></div>
        {task.due_at && <div><dt>Deadline</dt><dd translate="no">{f.time(task.due_at)}</dd></div>}
        {task.kind === 'speaking' && sub.duration_seconds ? <div><dt>Recording</dt><dd translate="no">{clock(sub.duration_seconds)}</dd></div> : null}
        {task.kind === 'writing' && <div><dt>Words</dt><dd translate="no">{(sub.words ?? (full && full.body ? wordCount(full.body) : 0)) + (task.min_words ? ` / ${task.min_words}` : '')}</dd></div>}
        {(info.level || w.cls.level) && <div><dt>Task level</dt><dd translate="no">{info.level || w.cls.level}</dd></div>}
        {sub.graded_at && !w.waiting && <div><dt>Graded on</dt><dd translate="no">{f.time(sub.graded_at)}</dd></div>}
      </dl>
      {first.current !== sub.submitted_at && <p className="small tc-warn" role="status"><b>The student has just handed in a new version.</b> <span>You see the new one now.</span></p>}
      {task.instructions && <details className="tc-details"><summary>The task</summary><p className="small" translate="no">{task.instructions}</p></details>}
      {task.kind === 'speaking'
        ? sub.recording_path ? <AudioPlayer id={sub.recording_path} load={() => recordingFile(sb, sub.recording_path!)} seconds={sub.duration_seconds} label="Student recording" /> : <p className="small muted">There is no recording in this work.</p>
        : full ? <div className="tc-body" lang="en" translate="no">{full.body || '—'}</div> : !err && <p className="small muted" role="status">Loading the text…</p>}
      {said && said.used !== null && <p className="small muted">{said.used ? <><b>Student: AI was used</b>{said.tool && <> · <Name>{said.tool}</Name></>}</> : <b>Student: no AI was used</b>}</p>}
      <form className="tc-grade" onSubmit={e => { e.preventDefault(); void save(); }}>
        <div className="tc-score"><label className="fld">Grade (0–100)<input className="inp num" inputMode="numeric" value={score} maxLength={3} onChange={e => setScore(e.target.value)} aria-invalid={!!s.err} placeholder="—" /></label>
          <p className="tiny muted">You give the grade yourself. The programme does not suggest or change it.</p></div>
        {s.err && <p className="small tc-bad" role="alert">{s.err}</p>}
        <label className="fld">Comment for the student<textarea className="inp" rows={3} value={fb.overall} onChange={e => setFb({ ...fb, overall: e.target.value })} placeholder="What went well and what to work on" /></label>
        <details className="tc-details" open={Object.values(fb.parts).some(Boolean) || undefined}><summary>Comments by criteria (optional)</summary>
          <div className="tc-two">{CRITERIA[task.kind].map(c => <label key={c} className="fld">{c}<textarea className="inp" rows={2} value={fb.parts[c] || ''} onChange={e => setFb({ ...fb, parts: { ...fb.parts, [c]: e.target.value } })} placeholder={HINT[c]} /></label>)}</div>
          <p className="tiny muted">These are words, not separate marks: the student sees them under your comment.</p></details>
        {long && <p className="small tc-bad" role="alert">{`The feedback is too long: ${text.length} of ${FEEDBACK_MAX} characters.`}</p>}
        {err && <p className="small tc-bad" role="alert"><span>{err}</span> {task.kind === 'writing' && !full && <Btn type="button" className="btn-sm" onClick={() => setN(n + 1)}>Try again</Btn>}</p>}
        <div className="row flex-wrap">
          <Btn kind="p" type="submit" icon="check" disabled={busy || !changed || !!s.err || long || (s.score === null && !text)}>{busy ? 'Saving…' : w.waiting ? 'Save feedback' : 'Save changes'}</Btn>
          {onSkip && <Btn type="button" onClick={onSkip}>Next submission</Btn>}
          <label className="row small tc-check"><input type="checkbox" checked={autoNext} onChange={e => onAuto(e.target.checked)} /><span>After saving, open the next work</span></label>
        </div>
      </form>
    </section>
  );
}
export type { Kind };
