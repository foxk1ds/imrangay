// Teacher's cabinet: numbers, filters, the review queue, feedback, drafts and what a cell of the export may contain.
// Run: npm run test:teacher
import { activity, cleanDrafts, clock, CRITERIA, filterTasks, filterWorks, FORMER, newWorks, nextWork, NO_FILTER, packFeedback, packText, readScore, students, taskRows, teacherPrefs, totals, unpackFeedback, unpackText, works, type SchoolRows } from '../src/teacher/data';
import { readFileSync } from 'node:fs';
import { SPEAKING_CRITERIA } from '../src/mockExams';
import { canOpen, type AccessRole } from '../src/access';
let pass = 0, fail = 0;
const ok = (n: string, c: unknown, x?: unknown) => { if (c) pass++; else { fail++; console.log('  ✗ ' + n, x === undefined ? '' : JSON.stringify(x)); } };
const NOW = Date.parse('2026-12-20T12:00:00Z'), D = (n: number) => new Date(NOW + n * 864e5).toISOString();
const cls = (id: string, name: string) => ({ id, name, level: 'B1', code: 'X', teacher_id: 't', archived: false, created_at: D(-30) });
const mem = (class_id: string, id: string, name: string, joined = -20) => ({ class_id, student_id: id, name, level: 'B1', joined_at: D(joined) });
const task = (id: string, class_id: string, kind: 'writing' | 'speaking', due: number | null, made = -10, title = id) => ({ id, class_id, kind, title, instructions: 'Write about ' + title, min_words: null, due_at: due === null ? null : D(due), created_at: D(made) });
const sub = (id: string, assignment_id: string, student_id: string, at: number, score: number | null = null, graded = score !== null) => ({ id, assignment_id, student_id, body: null, words: 50, recording_bucket: null, recording_path: null, duration_seconds: 14, status: graded ? 'graded' : 'submitted', score, feedback: null, graded_at: graded ? D(at + 1) : null, submitted_at: D(at) });
const d = {
  classes: [cls('A', '8B English'), cls('B', '9C English')],
  members: [mem('A', 's1', 'Arman'), mem('A', 's2', 'Dana'), mem('A', 's3', 'Timur', -1), mem('B', 's1', 'Arman')],
  tasks: [task('late', 'A', 'writing', -2), task('open', 'A', 'speaking', 3, -5), task('done', 'B', 'writing', -3, -8), task('free', 'A', 'writing', null, -1), task('foreign', 'Z', 'writing', 1)],
  subs: [sub('w1', 'late', 's1', -3, 80), sub('w2', 'open', 's2', -1), sub('w3', 'done', 's1', -4, 90), sub('w4', 'open', 'gone', -2), sub('w5', 'foreign', 's1', -1), sub('w6', 'free', 's1', -0.5, null, true)]
} as unknown as SchoolRows;

const rows = taskRows(d, NOW), row = (id: string) => rows.find(r => r.task.id === id)!;
ok('homework of a class that is not in the list is never counted', !row('foreign') && works(d).every(w => w.sub.id !== 'w5'));
ok('overdue: the deadline is over and someone is missing', row('late').state === 'overdue' && row('late').missing.map(m => m.name).join() === 'Dana', row('late').missing);
ok('a student who joined after the deadline is not blamed for old homework', !row('late').students.some(m => m.student_id === 's3') && row('open').students.some(m => m.student_id === 's3'));
ok('finished: everybody handed in and every work is graded', row('done').state === 'finished' && row('done').average === 90);
ok('open with a work that waits', row('open').state === 'open' && row('open').waiting === 2 && row('open').handed === 1);
ok('homework without a deadline is never overdue', row('free').state === 'open');
const t = totals(d, NOW);
ok('totals are counted from the rows', t.homework === 4 && t.active === 3 && t.handed === 5 && t.waiting === 2 && t.graded === 3 && t.overdue === 1 && t.average === 85 && t.students === 3 && t.classes === 2, t);
ok('waiting + graded = handed in', t.waiting + t.graded === t.handed);
ok('the active tab, its number and the archive never overlap', rows.filter(r => r.state !== 'finished').length + rows.filter(r => r.state === 'finished').length === t.homework);
const none = totals({ classes: [], members: [], tasks: [], subs: [] }, NOW); ok('an empty school gives zeros, not NaN', none.average === null && none.homework === 0 && none.students === 0);

const all = works(d);
ok('a student who left keeps the work, without a wrong name', all.find(w => w.sub.id === 'w4')!.student === FORMER && all.find(w => w.sub.id === 'w4')!.member === false);
ok('graded without a mark is graded, not waiting', all.find(w => w.sub.id === 'w6')!.waiting === false);
ok('the queue starts with the longest wait', nextWork(all)!.sub.id === 'w4');
ok('after a work comes the next one, and then the queue starts again', nextWork(all, 'w4')!.sub.id === 'w2' && nextWork(all, 'w2')!.sub.id === 'w4');
ok('an empty queue gives nothing', nextWork(all.filter(w => !w.waiting)) === null && nextWork(all.filter(w => w.sub.id === 'w2'), 'w2') === null);

const F = (x: object) => ({ ...NO_FILTER, ...x }), ids = (x: { task: { id: string } }[]) => x.map(r => r.task.id).join();
ok('filter by class, type, status, student', ids(filterTasks(rows, F({ cls: 'B' }), NOW)) === 'done' && ids(filterTasks(rows, F({ kind: 'speaking' }), NOW)) === 'open' && ids(filterTasks(rows, F({ state: 'overdue' }), NOW)) === 'late' && ids(filterTasks(rows, F({ state: 'waiting' }), NOW)) === 'open' && ids(filterTasks(rows, F({ student: 's3' }), NOW)) === 'free,open');
ok('search in the title, the text and the class, any letter case', ids(filterTasks(rows, F({ q: 'LATE' }), NOW)) === 'late' && ids(filterTasks(rows, F({ q: '9c' }), NOW)) === 'done' && !filterTasks(rows, F({ q: 'zzz' }), NOW).length);
ok('date filter', ids(filterTasks(rows, F({ days: 7 }), NOW)) === 'free,open');
ok('order: newest, oldest, deadline (no deadline last), most to review', ids(filterTasks(rows, F({}), NOW)) === 'free,open,done,late' && ids(filterTasks(rows, F({ sort: 'old' }), NOW)) === 'late,done,open,free' && ids(filterTasks(rows, F({ sort: 'due' }), NOW)) === 'done,late,open,free' && filterTasks(rows, F({ sort: 'waiting' }), NOW)[0].task.id === 'open');
ok('works: filters and order', filterWorks(all, F({ student: 's1' }), NOW).length === 3 && filterWorks(all, F({ sort: 'old' }), NOW)[0].sub.id === 'w3' && filterWorks(all, F({ sort: 'score' }), NOW)[0].sub.id === 'w3' && filterWorks(all, F({ q: 'dana' }), NOW).length === 1);

for (const x of [{ topic: 'Travel', level: 'B1', text: 'Write 80 words.\nUse past simple.' }, { topic: '', level: 'A2', text: 'Hi' }, { topic: 'Food', level: '', text: '' }, { topic: '', level: '', text: 'Only text' }, { topic: '', level: '', text: '' }]) ok('topic and level survive a save and a read', JSON.stringify(unpackText(packText(x))) === JSON.stringify(x), [packText(x), unpackText(packText(x))]);
ok('students read the topic and level in plain words', packText({ topic: 'Travel', level: 'B1', text: 'Go' }) === 'Topic: Travel · Level: B1\nGo');
ok('old homework without the line stays as it was', unpackText('Topic of the week\nWrite').text === 'Topic of the week\nWrite' && unpackText('\nLevel: B1').text === '\nLevel: B1');
ok('a topic cannot break the line', unpackText(packText({ topic: 'A · Level: C2\nx', level: 'B1', text: 'T' })).level === 'B1');

const fb = { overall: 'Good work.\nKeep going.', parts: { Pronunciation: 'Watch /θ/.', Grammar: 'Say: I went.\nNot: I goed.' } };
ok('feedback by criteria survives a save and a read', JSON.stringify(unpackFeedback(packFeedback(fb, 'speaking'))) === JSON.stringify(fb), unpackFeedback(packFeedback(fb, 'speaking')));
ok('old one-line feedback is shown as the comment', unpackFeedback('Great work, Dana!').overall === 'Great work, Dana!' && !Object.keys(unpackFeedback('Note: be careful').parts).length && unpackFeedback(null).overall === '');
ok('empty criteria are not saved', packFeedback({ overall: ' Hi ', parts: { Fluency: '  ' } }, 'speaking') === 'Hi' && packFeedback({ overall: '', parts: {} }, 'writing') === '');
ok('the speaking criteria are the ones the project already uses', CRITERIA.speaking.length === 4 && SPEAKING_CRITERIA.length === 4 && ['Pronunciation', 'Fluency', 'Grammatical', 'Lexical'].every(k => SPEAKING_CRITERIA.some((c: any) => JSON.stringify(c).includes(k))));
ok('grade: 0–100 whole numbers; empty is allowed; nothing is rounded silently', readScore('88').score === 88 && readScore('0').score === 0 && readScore(' ').score === null && !readScore('').err && [' 101', '-1', '8.5', 'abc', '1e9'].every(v => readScore(v).err && readScore(v).score === null));

ok('drafts from the saved account are cleaned', cleanDrafts('x').length === 0 && cleanDrafts([null, 5, {}, { id: 'a', kind: 'exam', level: 'Z9', due: 'soon', title: { a: 1 }, min_words: '40; drop' }]).length === 1 && JSON.stringify(cleanDrafts([{ id: 'a', kind: 'exam', level: 'Z9', due: 'soon', min_words: '40;' }])[0]) === JSON.stringify({ id: 'a', class_id: '', kind: 'writing', title: '', topic: '', level: '', text: '', min_words: '40', due: '', at: 0 }));
ok('at most 20 drafts', cleanDrafts(Array.from({ length: 50 }, (_, i) => ({ id: 'd' + i }))).length === 20);
ok('messages and "open the next work" are on until the teacher turns them off', teacherPrefs(undefined).notify && teacherPrefs({}).autoNext && !teacherPrefs({ notify: false }).notify && teacherPrefs({ notify: false }).autoNext);
const seen = new Map(all.map(w => [w.sub.id, w.sub.submitted_at])); ok('a message only for new works or new versions that wait', newWorks(seen, all).length === 0 && newWorks(new Map(), all).length === 2 && newWorks(new Map(seen).set('w2', 'older'), all)[0].sub.id === 'w2');
const act = activity(d); ok('recent activity: newest first, real times only', act.length === 6 && act.every((a, i) => !i || act[i - 1].at >= a.at) && act.every(a => !!Date.parse(a.at)));
const st = students(d), dana = st.find(x => x.member.student_id === 's2')!; ok('student card: works, missing homework, average', st.length === 4 && dana.missing.map(x => x.id).join() === 'late,free' && dana.average === null && st.find(x => x.key === 'B|s1')!.average === 90 && st.find(x => x.key === 'A|s1')!.average === 80, dana.missing);
ok('time of a recording', clock(14.4) === '0:14' && clock(75) === '1:15' && clock(NaN) === '0:00');
for (const page of ['homework', 'reviews', 'settings', 'database']) ok(`only staff open ${page}`, canOpen('Teacher', page) && !canOpen('Student', page) && (['Moderator', 'Director'] as AccessRole[]).every(r => !canOpen(r, page)));

// A teacher is a "Student" for a moment after every reload. If anything around CloudSync changed its type then, React would close it, and
// closing it means a sign-out: this browser is cleared and a name, photo or setting saved a moment ago is lost (it happened on 23.12.2026).
const root = readFileSync('src/app.tsx', 'utf8'), from = root.indexOf('<AppCtx.Provider value={val}>'), tree = root.slice(from, root.indexOf('</AppCtx.Provider>', from)), wrap = tree.indexOf('<SchoolProvider');
ok('CloudSync, the sign-in bridge and the idle guard stay outside the wrapper of the teacher pages', from > 0 && wrap > 0 && ['{bridge}', '<CloudSync', '<IdleGuard'].every(x => tree.indexOf(x) > 0 && tree.indexOf(x) < wrap));
const ctx = readFileSync('src/teacher/ctx.tsx', 'utf8'), body = ctx.slice(ctx.indexOf('export function SchoolProvider')); ok('the wrapper is one component for every role', (body.match(/<Ctx\.Provider/g) || []).length === 1 && !/return on \?/.test(body));
ok('an unread class list is never shown as "no students"', /useState<Member\[\] \| null>\(null\)/.test(root) && /!members \? <p className="muted" role="status">/.test(root));
ok('the name in the sign-in account wins over the saved copy', /name: a\.named \? me\.name/.test(root));

console.log(`teacher: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
