// LEVEL UP · Teacher → Overview. Every number is counted from the rows of this teacher's classes and opens the page it talks about.
import React from 'react';
import { Btn, Empty, Ic, timeAgo, useApp } from '../app';
import { useSchool } from './ctx';
import { activity, nextWork, type SchoolRows } from './data';
import { Gate, Name, useDates, WorkRow } from './ui';

const DAY = 864e5;
export default function Home() {
  const { me, go } = useApp(), { list } = useSchool(), first = String(me.name || '').split(' ')[0], next = nextWork(list);
  return (
    <Gate title="Overview" subtitle="What is happening in your classes today." actions={<>
      {next && <Btn kind="p" icon="test" onClick={() => go('reviews', { kind: next.task.kind, work: next.sub.id })}>Start reviewing</Btn>}
      <Btn icon="plus" onClick={() => go('homework', { view: 'new' })}>Create homework</Btn></>}>
      {d => d.classes.length ? <Body d={d} /> : <Start name={first} />}
    </Gate>
  );
}

function Start({ name }: { name: string }) {
  const { go } = useApp(), step = (n: number, a: string, b: string) => <li><span className="tc-num" translate="no">{n}</span><span><b className="small">{a}</b><span className="small muted tc-block">{b}</span></span></li>;
  return (
    <div className="card tc-start"><h2 className="h2">{`Welcome, ${name}!`}</h2>
      <ol className="tc-steps">{step(1, 'Create a class', 'Give it a name and a level, for example 7A English, A2.')}{step(2, 'Share the class code', 'Students type it in Classes and appear in your list.')}{step(3, 'Set homework', 'Writing or Speaking, with a deadline. Their works come to the Review Center.')}</ol>
      <div><Btn kind="p" icon="plus" onClick={() => go('classes')}>Create a class</Btn></div></div>
  );
}

function Body({ d }: { d: SchoolRows }) {
  const { go } = useApp(), { rows, list, sum } = useSchool(), f = useDates(), s = sum!, now = Date.now();
  const tile = (label: string, v: number, hint: string, icon: string, on: () => void, hot = false) => (
    <button type="button" className={'card kpi tc-tile' + (hot ? ' hot' : '')} onClick={on}><span className="kpi-label"><Ic n={icon} s={14} /><span>{label}</span></span><span className="kpi-value num" translate="no">{v}</span><span className="tiny muted">{hint}</span></button>);
  const recent = list.slice().sort((a, b) => b.sub.submitted_at.localeCompare(a.sub.submitted_at)).slice(0, 5);
  const late = rows.filter(r => r.state === 'overdue').sort((a, b) => (b.task.due_at || '').localeCompare(a.task.due_at || ''));
  const soon = rows.filter(r => r.task.due_at && r.missing.length && Date.parse(r.task.due_at) > now && Date.parse(r.task.due_at) < now + 2 * DAY).sort((a, b) => a.task.due_at!.localeCompare(b.task.due_at!));
  const names = (x: { name: string }[]) => x.slice(0, 3).map(m => m.name).join(', ') + (x.length > 3 ? ` +${x.length - 3}` : '');
  const acts = activity(d), said = { joined: 'joined the class', set: 'homework set for', graded: 'got feedback for' } as const;
  return <>
    <div className="tc-tiles four">
      {tile('My classes', s.classes, 'Open Classes', 'users', () => go('classes'))}
      {tile('Students', s.students, 'Levels and results', 'user', () => go('database'))}
      {tile('Active homework', s.active, s.overdue ? `Overdue: ${s.overdue}` : 'Nothing is overdue', 'file', () => go('homework', { view: 'active' }))}
      {tile('Waiting for review', s.waiting, s.waiting ? 'Open the queue' : 'Nothing to review', 'test', () => go('reviews'), s.waiting > 0)}
    </div>
    <div className="tc-cols"><div className="tc-col">
      <section className="card"><div className="card-head"><h2 className="h2">Recently submitted</h2><button type="button" className="link small" onClick={() => go('homework', { view: 'submitted' })}>All works</button></div>
        {recent.length ? <div className="tc-list">{recent.map(w => <WorkRow key={w.sub.id} w={w} onOpen={() => go('reviews', { kind: w.task.kind, work: w.sub.id })} />)}</div> : <Empty icon="file" title="No works yet" text="Handed-in homework from your classes appears here." />}
      </section>
      <section className="card"><div className="card-head"><h2 className="h2">My classes</h2><button type="button" className="link small" onClick={() => go('classes')}>Open Classes</button></div>
        <div className="tc-list">{d.classes.map(c => { const mine = rows.filter(r => r.cls.id === c.id), wait = mine.reduce((a, r) => a + r.waiting, 0); return (
          <button key={c.id} type="button" className="tc-work" onClick={() => go('classes', { cls: c.id })}><span className="empty-ico tc-ico"><Ic n="users" s={15} /></span>
            <span className="tc-work-main"><b className="small"><Name>{c.name}{c.level ? ` · ${c.level}` : ''}</Name></b><span className="tiny muted">{`Students: ${d.members.filter(m => m.class_id === c.id).length} · homework: ${mine.length}`}</span></span>
            {wait > 0 && <span className="pill pending">{`to review: ${wait}`}</span>}</button>); })}</div>
      </section>
      </div><div className="tc-col">
      <section className="card"><div className="card-head"><h2 className="h2">Needs attention</h2><button type="button" className="link small" onClick={() => go('homework', { view: 'active' })}>Active homework</button></div>
        {late.length || soon.length ? <ul className="tc-lines">
          {late.slice(0, 4).map(r => <li key={r.task.id} className="tc-line"><span className="min-w-0"><b className="small"><Name>{r.task.title}</Name></b><span className="tiny muted tc-block"><Name>{r.cls.name}</Name> · <span>{`not handed in: ${r.missing.length}`}</span></span></span><span className="tiny tc-right" translate="no">{names(r.missing)}</span></li>)}
          {soon.slice(0, 3).map(r => <li key={r.task.id} className="tc-line"><span className="min-w-0"><b className="small"><Name>{r.task.title}</Name></b><span className="tiny muted tc-block"><Name>{r.cls.name}</Name> · <span>{`deadline: ${f.due(r.task.due_at!)}`}</span></span></span><span className="tiny muted tc-right">{`${r.handed} of ${r.students.length} handed in`}</span></li>)}
        </ul> : <Empty icon="check" title="All on time" text="No overdue homework and no deadline in the next two days." />}
      </section>
      <section className="card"><div className="card-head"><h2 className="h2">Recent activity</h2></div>
        <ul className="tc-lines">{acts.map(a => <li key={a.id}><button type="button" className="tc-act" onClick={() => go(a.go.tab, a.go.param)}>
          <span className="empty-ico tc-ico"><Ic n={a.what === 'joined' ? 'user' : a.what === 'set' ? 'send' : 'check'} s={14} /></span>
          <span className="min-w-0 grow small"><b><Name>{a.a}</Name></b> <span className="muted">{said[a.what]}</span> <Name>{a.b}</Name></span><span className="tiny muted tc-ago">{timeAgo(Date.parse(a.at))}</span></button></li>)}</ul>
      </section>
    </div></div>
    <p className="small muted"><span>Lessons and tests of the course are reviewed separately.</span> <button type="button" className="link" onClick={() => go('materials')}>Material review</button></p>
  </>;
}
