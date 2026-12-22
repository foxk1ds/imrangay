// LEVEL UP · Teacher → Students: everyone who joined this teacher's classes, with a card for each student.
import React, { useState } from 'react';
import { Bar, Btn, Empty, Ic, LvChip, Modal, useApp } from '../app';
import { useSchool } from './ctx';
import { students, type SchoolRows, type StudentRow } from './data';
import { Face, Gate, Name, NoClasses, useDates, WorkRow } from './ui';

/** A cell that begins with = + - @ is read by Excel as a formula: a name must never become one. */
export const csvCell = (v: unknown) => { const s = String(v ?? ''); return '"' + (/^[=+\-@\t\r]/.test(s) ? "'" + s : s).replace(/"/g, '""') + '"'; };
export default function Students() {
  const { d } = useSchool(), rows = d ? students(d) : [];
  const save = () => {
    const lines = [['Student', 'Class', 'Level', 'Handed in', 'Homework set', 'Average grade', 'Last hand-in'].map(csvCell).join(',')].concat(rows.map(r => [r.member.name, r.cls.name, r.member.level || '', r.works.length, r.tasks, r.average ?? '', r.last ? new Date(Date.parse(r.last) + 5 * 3600e3).toISOString().slice(0, 10) : ''].map(csvCell).join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = 'levelup-students.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  return <Gate title="Students" subtitle="Level, homework and grades of every student in your classes." actions={rows.length > 0 && <Btn icon="download" onClick={save}>Export CSV</Btn>}>{x => <Body d={x} rows={rows} />}</Gate>;
}
function Body({ d, rows }: { d: SchoolRows; rows: StudentRow[] }) {
  const { go } = useApp(), f = useDates(), [q, setQ] = useState(''), [cls, setCls] = useState(''), [sort, setSort] = useState(''), [open, setOpen] = useState('');
  if (!d.classes.length) return <NoClasses go={go} />;
  const shown = rows.filter(r => (!cls || r.cls.id === cls) && (!q.trim() || r.member.name.toLowerCase().includes(q.trim().toLowerCase())))
    .sort((a, b) => (sort === 'missing' ? b.missing.length - a.missing.length : sort === 'low' ? (a.average ?? 101) - (b.average ?? 101) : sort === 'high' ? (b.average ?? -1) - (a.average ?? -1) : 0) || a.member.name.localeCompare(b.member.name));
  const cur = rows.find(r => r.key === open);
  return <>
    <div className="card tc-filters"><div className="tc-search tc-students">
      <input className="inp" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name" aria-label="Search students" maxLength={60} />
      {d.classes.length > 1 && <select className="inp" aria-label="Class" value={cls} onChange={e => setCls(e.target.value)}><option value="">All classes</option>{d.classes.map(c => <option key={c.id} value={c.id} translate="no">{c.name}</option>)}</select>}
      <select className="inp" aria-label="Order" value={sort} onChange={e => setSort(e.target.value)}><option value="">By name</option><option value="missing">Most homework missing</option><option value="low">Lowest average first</option><option value="high">Highest average first</option></select></div></div>
    {!rows.length ? <div className="card"><Empty icon="users" title="No students yet" text="Share the class code from Classes; students appear here when they join." action={<Btn kind="p" onClick={() => go('classes')}>Open Classes</Btn>} /></div>
      : !shown.length ? <div className="card"><Empty icon="search" title="Nothing found" text="Change or clear the filters." /></div>
      : <div className="card tc-table"><table className="tbl tbl-stack">
        <thead><tr><th>Student</th><th>Class</th><th>Level</th><th>Handed in</th><th>Average grade</th><th>Last hand-in</th></tr></thead>
        <tbody>{shown.map(r => <tr key={r.key}>
          <td data-label="Student"><button type="button" className="tc-person" onClick={() => setOpen(r.key)}><Face id={r.member.student_id} name={r.member.name} size={28} /><b className="link"><Name>{r.member.name}</Name></b></button></td>
          <td data-label="Class"><Name>{r.cls.name}</Name></td><td data-label="Level">{r.member.level ? <LvChip l={r.member.level as any} /> : <span className="muted">not tested</span>}</td>
          <td data-label="Handed in"><span className="num" translate="no">{r.works.length} / {r.tasks}</span>{r.missing.length > 0 && <span className="pill bad tc-gap">{`missing: ${r.missing.length}`}</span>}</td>
          <td data-label="Average grade" className="num">{r.average === null ? '—' : r.average}</td><td data-label="Last hand-in" className="muted small"><Name>{r.last ? f.day(r.last) : '—'}</Name></td></tr>)}</tbody></table></div>}
    <p className="muted tiny">Levels come from each student's own placement test or progress. Grades are the ones you gave.</p>
    {cur && <Card r={cur} onClose={() => setOpen('')} />}
  </>;
}
function Card({ r, onClose }: { r: StudentRow; onClose: () => void }) {
  const { go } = useApp(), f = useDates(), wait = r.works.filter(w => w.waiting).length;
  return (
    <Modal label="Student" onClose={onClose} wide>
      <div className="modal-head"><div className="row"><Face id={r.member.student_id} name={r.member.name} size={44} /><div><h2 className="h2"><Name>{r.member.name}</Name></h2><p className="small muted"><Name>{r.cls.name}</Name> · <span>{`joined: ${f.day(r.member.joined_at)}`}</span></p></div>{r.member.level ? <LvChip l={r.member.level as any} /> : <span className="pill">not tested</span>}</div>
        <button type="button" className="icon-b" aria-label="Close" onClick={onClose}><Ic n="x" /></button></div>
      <div className="tc-tiles three">
        <div className="tc-stat"><span className="tiny muted">Handed in</span><b className="num" translate="no">{r.works.length} / {r.tasks}</b><Bar v={r.works.length} max={r.tasks || 1} h={6} /></div>
        <div className="tc-stat"><span className="tiny muted">Average grade</span><b className="num" translate="no">{r.average === null ? '—' : `${r.average} / 100`}</b></div>
        <div className="tc-stat"><span className="tiny muted">Waiting for review</span><b className="num" translate="no">{wait}</b></div>
      </div>
      {r.missing.length > 0 && <section><h3 className="h3">Not handed in</h3><ul className="tc-lines">{r.missing.map(t => <li key={t.id} className="tc-line"><b className="small"><Name>{t.title}</Name></b><span className="tiny muted">{t.due_at ? <Name>{f.due(t.due_at)}</Name> : 'No deadline'}</span></li>)}</ul></section>}
      <section><h3 className="h3">Works</h3>{r.works.length ? <div className="tc-list">{r.works.map(w => <WorkRow key={w.sub.id} w={w} onOpen={() => { onClose(); go('reviews', { kind: w.task.kind, work: w.sub.id }); }} />)}</div> : <p className="small muted">This student has not handed in anything yet.</p>}</section>
    </Modal>
  );
}
