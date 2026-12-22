// LEVEL UP · teacher's cabinet: pure rules for homework, handed-in work and feedback (tested in scripts/check-teacher.ts).
// Everything here is computed from rows that Row Level Security already gave to this teacher; nothing is invented or stored.
import type { Assignment, Member, SchoolClass, Submission } from '../school';

export type Kind = 'writing' | 'speaking';
export type ClassMember = Member & { class_id: string };
export interface SchoolRows { classes: SchoolClass[]; members: ClassMember[]; tasks: Assignment[]; subs: Submission[] }

// ---------------------------------------------------------------- topic and level of a homework
// The database has no columns for the topic and the level. They are the first line of the instructions, in plain words,
// so the student reads them too and nothing is hidden: "Topic: Travel · Level: B1".
export const LEVEL_LIST = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export interface TaskText { topic: string; level: string; text: string }
const one = (s: string, n: number) => String(s || '').replace(/[\r\n·]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
export function packText(t: TaskText): string {
  const topic = one(t.topic, 60), level = LEVEL_LIST.includes(t.level) ? t.level : '';
  const head = [topic && `Topic: ${topic}`, level && `Level: ${level}`].filter(Boolean).join(' · ');
  return (head ? head + (t.text.trim() ? '\n' : '') : '') + t.text.trim();
}
export function unpackText(s: string): TaskText {
  const [first, ...rest] = String(s || '').split('\n');
  const m = first.match(/^(?:Topic: ([^·]{1,60}?))?(?: · )?(?:Level: ([ABC][12]))?$/);
  if (!first || !m || (!m[1] && !m[2])) return { topic: '', level: '', text: String(s || '') };
  return { topic: m[1] || '', level: m[2] || '', text: rest.join('\n') };
}

// ---------------------------------------------------------------- one homework with its state
/** open: students can still hand in on time · overdue: the deadline is over and someone has not handed in · finished: everybody handed in
 *  and every work has a grade. */
export type TaskState = 'open' | 'overdue' | 'finished';
export interface TaskRow {
  task: Assignment; cls: SchoolClass; info: TaskText; state: TaskState;
  students: ClassMember[]; missing: ClassMember[]; handed: number; waiting: number; graded: number; average: number | null;
}
export interface Work {
  sub: Submission; task: Assignment; cls: SchoolClass; student: string; level: string | null; late: boolean; waiting: boolean; member: boolean;
}
export const FORMER = 'Former student';
const mean = (x: number[]) => (x.length ? Math.round(x.reduce((a, b) => a + b, 0) / x.length) : null);

export function taskRows(d: SchoolRows, now = Date.now()): TaskRow[] {
  const cls = new Map(d.classes.map(c => [c.id, c]));
  const by = new Map<string, Submission[]>(); for (const s of d.subs) by.set(s.assignment_id, [...(by.get(s.assignment_id) || []), s]);
  return d.tasks.filter(t => cls.has(t.class_id)).map(t => {
    const due = t.due_at ? Date.parse(t.due_at) : NaN, subs = by.get(t.id) || [], done = new Set(subs.map(s => s.student_id));
    // homework was never set for a student who joined the class after its deadline (unless they handed it in anyway)
    const students = d.members.filter(m => m.class_id === t.class_id && (!(Date.parse(m.joined_at) > due) || done.has(m.student_id)));
    const missing = students.filter(m => !done.has(m.student_id)), waiting = subs.filter(s => s.status === 'submitted').length;
    const state: TaskState = students.length > 0 && !missing.length && !waiting ? 'finished' : due < now && missing.length ? 'overdue' : 'open';
    return { task: t, cls: cls.get(t.class_id)!, info: unpackText(t.instructions), state, students, missing, handed: students.length - missing.length, waiting, graded: subs.length - waiting,
      average: mean(subs.filter(s => typeof s.score === 'number').map(s => s.score as number)) };
  });
}
export function works(d: SchoolRows): Work[] {
  const cls = new Map(d.classes.map(c => [c.id, c])), task = new Map(d.tasks.map(t => [t.id, t]));
  const who = new Map(d.members.map(m => [m.class_id + '|' + m.student_id, m]));
  return d.subs.filter(s => { const t = task.get(s.assignment_id); return !!t && cls.has(t.class_id); }).map(s => {
    const t = task.get(s.assignment_id)!, m = who.get(t.class_id + '|' + s.student_id);
    return { sub: s, task: t, cls: cls.get(t.class_id)!, student: m ? m.name : FORMER, level: m ? m.level : null, member: !!m,
      late: !!t.due_at && Date.parse(s.submitted_at) > Date.parse(t.due_at), waiting: s.status === 'submitted' };
  });
}
export interface Totals { homework: number; active: number; handed: number; waiting: number; graded: number; overdue: number; average: number | null; students: number; classes: number }
export function totals(d: SchoolRows, now = Date.now()): Totals {
  const rows = taskRows(d, now), w = works(d), waiting = w.filter(x => x.waiting).length;
  return { homework: rows.length, active: rows.filter(r => r.state !== 'finished').length, handed: w.length, waiting, graded: w.length - waiting, overdue: rows.filter(r => r.state === 'overdue').length,
    average: mean(w.filter(x => typeof x.sub.score === 'number').map(x => x.sub.score as number)), students: new Set(d.members.map(m => m.student_id)).size, classes: d.classes.length };
}

// ---------------------------------------------------------------- search, filters, order
export interface Filter { q: string; cls: string; student: string; kind: '' | Kind; state: '' | TaskState | 'waiting'; days: number; sort: string }
export const NO_FILTER: Filter = { q: '', cls: '', student: '', kind: '', state: '', days: 0, sort: '' };
const has = (q: string, ...t: (string | null | undefined)[]) => { const x = q.trim().toLowerCase(); return !x || t.some(v => String(v || '').toLowerCase().includes(x)); };
const fresh = (iso: string, days: number, now: number) => !days || Date.parse(iso) > now - days * 864e5;
const LATE_END = '9999';
export function filterTasks(rows: TaskRow[], f: Filter, now = Date.now()): TaskRow[] {
  const out = rows.filter(r => has(f.q, r.task.title, r.task.instructions, r.cls.name) && (!f.cls || r.cls.id === f.cls) && (!f.kind || r.task.kind === f.kind)
    && (!f.student || r.students.some(m => m.student_id === f.student)) && (!f.state || (f.state === 'waiting' ? r.waiting > 0 : r.state === f.state)) && fresh(r.task.created_at, f.days, now));
  const due = (r: TaskRow) => r.task.due_at || LATE_END;
  return out.sort((a, b) => f.sort === 'due' ? due(a).localeCompare(due(b)) : f.sort === 'old' ? a.task.created_at.localeCompare(b.task.created_at) : f.sort === 'title' ? a.task.title.localeCompare(b.task.title)
    : f.sort === 'waiting' ? b.waiting - a.waiting || b.task.created_at.localeCompare(a.task.created_at) : b.task.created_at.localeCompare(a.task.created_at));
}
export function filterWorks(list: Work[], f: Filter, now = Date.now()): Work[] {
  const out = list.filter(w => has(f.q, w.student, w.task.title, w.cls.name) && (!f.cls || w.cls.id === f.cls) && (!f.kind || w.task.kind === f.kind) && (!f.student || w.sub.student_id === f.student) && fresh(w.sub.submitted_at, f.days, now));
  return out.sort((a, b) => f.sort === 'old' ? a.sub.submitted_at.localeCompare(b.sub.submitted_at) : f.sort === 'student' ? a.student.localeCompare(b.student) || a.sub.submitted_at.localeCompare(b.sub.submitted_at)
    : f.sort === 'due' ? (a.task.due_at || LATE_END).localeCompare(b.task.due_at || LATE_END) : f.sort === 'score' ? (b.sub.score ?? -1) - (a.sub.score ?? -1) : b.sub.submitted_at.localeCompare(a.sub.submitted_at));
}
/** The queue: the work that waits longest comes first. `after` is the work that was just graded or skipped. */
export function nextWork(list: Work[], after?: string): Work | null {
  const q = list.filter(w => w.waiting && w.sub.id !== after).sort((a, b) => a.sub.submitted_at.localeCompare(b.sub.submitted_at));
  if (!after) return q[0] || null;
  const cur = list.find(w => w.sub.id === after);
  return (cur && q.find(w => w.sub.submitted_at > cur.sub.submitted_at)) || q[0] || null;
}

// ---------------------------------------------------------------- feedback
// The database keeps ONE score (0–100) and ONE text for a work. The criteria are the ones LEVEL UP already uses in its mock exams
// (SPEAKING_CRITERIA, the Writing check). They are optional comments inside that text, never separate marks.
export const CRITERIA: Record<Kind, string[]> = {
  speaking: ['Pronunciation', 'Fluency', 'Grammar', 'Vocabulary'],
  writing: ['Task', 'Organisation', 'Grammar', 'Vocabulary']
};
export const FEEDBACK_MAX = 4000;
export interface Feedback { overall: string; parts: Record<string, string> }
const LABELS = Array.from(new Set([...CRITERIA.speaking, ...CRITERIA.writing]));
export function packFeedback(f: Feedback, kind: Kind): string {
  const parts = CRITERIA[kind].filter(k => (f.parts[k] || '').trim()).map(k => `${k}: ${f.parts[k].trim().replace(/\n{2,}/g, '\n')}`);
  return [f.overall.trim(), parts.join('\n')].filter(Boolean).join('\n\n');
}
export function unpackFeedback(s: string | null): Feedback {
  const overall: string[] = [], parts: Record<string, string> = {}; let cur = '';
  for (const line of String(s || '').split('\n')) {
    const m = line.match(/^([A-Z][a-z]+): (.*)$/);
    if (m && LABELS.includes(m[1]) && !(m[1] in parts)) { cur = m[1]; parts[cur] = m[2]; } else if (cur) parts[cur] += '\n' + line; else overall.push(line);
  }
  for (const k of Object.keys(parts)) parts[k] = parts[k].trim();
  return { overall: overall.join('\n').trim(), parts };
}
/** null = the field is empty; a wrong value is an error text. */
export function readScore(v: string): { score: number | null; err: string } {
  const t = v.trim().replace(',', '.'); if (!t) return { score: null, err: '' };
  const n = Number(t); return Number.isInteger(n) && n >= 0 && n <= 100 ? { score: n, err: '' } : { score: null, err: 'The grade is a whole number from 0 to 100.' };
}

// ---------------------------------------------------------------- drafts of homework
// Drafts are kept in the teacher's own saved account (user_state, readable only by its owner), so they follow the teacher to
// another computer. Students cannot see them. They are not rows of the homework table.
export interface HwDraft { id: string; class_id: string; kind: Kind; title: string; topic: string; level: string; text: string; min_words: string; due: string; at: number }
export const MAX_DRAFTS = 20;
const str = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : '');
export function cleanDrafts(v: unknown): HwDraft[] {
  if (!Array.isArray(v)) return [];
  return v.filter(x => x && typeof x === 'object' && typeof x.id === 'string' && x.id).slice(0, MAX_DRAFTS).map(x => ({ id: str(x.id, 40), class_id: str(x.class_id, 40), kind: x.kind === 'speaking' ? 'speaking' : 'writing', title: str(x.title, 120), topic: str(x.topic, 60),
    level: LEVEL_LIST.includes(x.level) ? x.level : '', text: str(x.text, 3900), min_words: str(x.min_words, 4).replace(/\D/g, ''), due: /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(x.due) ? x.due : '', at: Number(x.at) || 0 }));
}
/** Teacher's own choices, kept with the account. */
export interface TeacherPrefs { notify: boolean; autoNext: boolean }
export const teacherPrefs = (v: any): TeacherPrefs => ({ notify: !v || v.notify !== false, autoNext: !v || v.autoNext !== false });

// ---------------------------------------------------------------- what happened lately
export interface Activity { id: string; at: string; what: 'joined' | 'set' | 'graded'; a: string; b: string; go: { tab: string; param: any } }
export function activity(d: SchoolRows, n = 6): Activity[] {
  const cname = new Map(d.classes.map(c => [c.id, c.name])), out: Activity[] = [];
  for (const m of d.members) out.push({ id: 'j' + m.class_id + m.student_id, at: m.joined_at, what: 'joined', a: m.name, b: cname.get(m.class_id) || '', go: { tab: 'classes', param: null } });
  for (const t of d.tasks) if (cname.has(t.class_id)) out.push({ id: 's' + t.id, at: t.created_at, what: 'set', a: t.title, b: cname.get(t.class_id) || '', go: { tab: 'homework', param: { view: 'active' } } });
  for (const w of works(d)) if (w.sub.graded_at && !w.waiting) out.push({ id: 'g' + w.sub.id, at: w.sub.graded_at, what: 'graded', a: w.student, b: w.task.title, go: { tab: 'reviews', param: { kind: w.task.kind, work: w.sub.id } } });
  return out.sort((x, y) => y.at.localeCompare(x.at)).slice(0, n);
}
/** Works that were not there (or are a new version) since the last read. */
export function newWorks(seen: Map<string, string>, list: Work[]): Work[] { return list.filter(w => w.waiting && seen.get(w.sub.id) !== w.sub.submitted_at); }
export const clock = (sec: number) => { const s = Math.max(0, Math.round(sec || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

// ---------------------------------------------------------------- students
export interface StudentRow { key: string; member: ClassMember; cls: SchoolClass; tasks: number; works: Work[]; missing: Assignment[]; average: number | null; last: string }
/** One row for a student in a class. Homework that was due before the student joined does not count as missing. */
export function students(d: SchoolRows): StudentRow[] {
  const rows = taskRows(d), all = works(d), cls = new Map(d.classes.map(c => [c.id, c]));
  return d.members.filter(m => cls.has(m.class_id)).map(m => {
    const mine = rows.filter(r => r.task.class_id === m.class_id && r.students.some(x => x.student_id === m.student_id));
    const w = all.filter(x => x.sub.student_id === m.student_id && x.task.class_id === m.class_id).sort((a, b) => b.sub.submitted_at.localeCompare(a.sub.submitted_at));
    return { key: m.class_id + '|' + m.student_id, member: m, cls: cls.get(m.class_id)!, tasks: mine.length, works: w, missing: mine.filter(r => r.missing.some(x => x.student_id === m.student_id)).map(r => r.task),
      average: mean(w.filter(x => typeof x.sub.score === 'number').map(x => x.sub.score as number)), last: w.length ? w[0].sub.submitted_at : '' };
  });
}
