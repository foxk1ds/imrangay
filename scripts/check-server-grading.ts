// Server grading (VITE_SERVER_GRADING=on): Placement and Mock Test questions reach the browser without answers, and the
// database marks every one of them correctly. Local database (PGlite) and invented accounts only.
// Run: npm run test:grading            (add: <server-graded dist> <normal dist> to also compare the built files)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tsImport } from 'tsx/esm/api';
import { STRIPPED_MODULES, strippedModule, stripAnswers } from './strip-answers';
import { freshDb, handle } from '../supabase/tests/local-api.mts';
import { choiceText } from '../src/points';
import { gradeOnServer, serverRight } from '../src/grading';

let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else fail++; console.log(c ? '  ✓' : '  ✗', n, c ? '' : JSON.stringify(x).slice(0, 300)); };
type Q = { id: string; q: string; type?: string; options?: string[]; words?: string[]; answer: number | string[]; explain?: string };
const questions = (v: unknown, out: Q[] = []): Q[] => {
  if (Array.isArray(v)) v.forEach(x => questions(x, out));
  else if (v && typeof v === 'object') { const o = v as any; if (typeof o.q === 'string' && 'answer' in o) out.push(o); else Object.values(o).forEach(x => questions(x, out)); }
  return out;
};

// 1. the stripped modules keep every question but no answer or explanation
const all: { mod: string; q: Q; key: string }[] = [];
for (const m of STRIPPED_MODULES) {
  const real = await tsImport(pathToFileURL(join(process.cwd(), m)).href, import.meta.url) as Record<string, unknown>;
  const text = strippedModule(real);
  const qs = questions(Object.values(real));
  const stripped = questions(stripAnswers(Object.values(real)));
  ok(`${m}: ${qs.length} questions, none keeps an answer`, qs.length > 0 && stripped.length === 0 && !/"answer":|"explain":/.test(text), { qs: qs.length, left: stripped.length });
  const exam = m.endsWith('mockExamsData.ts') ? (real.MOCK_EXAMS as any[]) : null;
  if (exam) exam.forEach(e => (e.sections || []).forEach((s: any) => s.questions.forEach((q: Q) => all.push({ mod: m, q, key: `exam:${e.id}:${q.id}` }))));
  else qs.forEach(q => all.push({ mod: m, q, key: q.id }));
}
const seen = new Set<string>(); const dupe = all.filter(x => seen.has(x.key) || !seen.add(x.key));
ok('no question is counted twice', dupe.length === 0, dupe.map(x => x.key).slice(0, 5));

// 2. the database marks the right answer right and a wrong answer wrong for every question
const db = await freshDb();
let n = 0; const sub = () => `sg_student_${Math.floor(n++ / 250)}`; // stays under 600 answers an hour per account
const clientFor = (s: string) => ({ rpc: async (fn: string, body: unknown) => {
  await handle(db, 'POST', new URL('http://x/rest/v1/profiles?select=id'), { clerk_id: s, display_name: 'Test Student' }, { sub: s }, 'return=representation');
  const r = await handle(db, 'POST', new URL('http://x/rest/v1/rpc/' + fn), body, { sub: s }, 'return=representation') as any;
  return r.status >= 400 ? { data: null, error: { message: JSON.stringify(r.body) } } : { data: r.body, error: null };
} }) as any;
const rightText = (q: Q) => q.type === 'order' ? (q.answer as string[])[0] : choiceText(q, typeof q.answer === 'number' ? q.answer : (q.answer as string[])[0]);
const wrongText = (q: Q) => typeof q.answer === 'number' ? choiceText(q, (q.answer + 1) % (q.options || ['', '']).length) : 'zzqx not this';
const bad: string[] = [];
for (let i = 0; i < all.length; i += 50) {
  const part = all.slice(i, i + 50);
  const s1 = sub(); for (let k = 1; k < part.length * 2; k++) sub();
  const good = await gradeOnServer(async () => null, part.map(x => ({ id: x.key, text: rightText(x.q) })), clientFor(s1));
  part.forEach(x => { if (!good || !serverRight(x.key)) bad.push('right→wrong ' + x.key); });
  const wrong = await gradeOnServer(async () => null, part.map(x => ({ id: x.key, text: wrongText(x.q) })), clientFor(s1 + 'w'));
  part.forEach(x => { if (!wrong || serverRight(x.key)) bad.push('wrong→right ' + x.key); });
}
ok(`all ${all.length} Placement and Mock questions are graded correctly by the database`, bad.length === 0, bad.slice(0, 8));
ok('an empty answer is wrong without asking the database', await gradeOnServer(async () => null, [{ id: all[0].key, text: '' }], null) && !serverRight(all[0].key));
ok('no database (signed out) means "not checked", never a score', !(await gradeOnServer(async () => null, [{ id: all[1].key, text: 'x' }], null)));

// 3. optional: compare a normal build with a server-graded build. Every explanation (it gives the answer away) must
// appear fewer times in the server-graded one; some sentences also appear in reading passages or lessons, so a plain
// "is it there" check would be wrong.
const [dist, plain] = process.argv.slice(2);
const bundle = (d: string) => readdirSync(join(d, 'assets')).filter(f => f.endsWith('.js')).map(f => readFileSync(join(d, 'assets', f), 'utf8')).join('\n');
const count = (hay: string, needle: string) => hay.split(needle).length - 1;
if (dist && plain && existsSync(dist) && existsSync(plain)) {
  const js = bundle(dist), base = bundle(plain);
  // text the student sees anyway (passages, scripts, questions): an explanation that only quotes it gives nothing away
  const shown = JSON.stringify(STRIPPED_MODULES.length ? all.map(x => stripAnswers(x.q)) : []) + JSON.stringify(await Promise.all(STRIPPED_MODULES.map(m => tsImport(pathToFileURL(join(process.cwd(), m)).href, import.meta.url).then(r => stripAnswers(Object.values(r))))));
  const leaks = all.filter(x => { const e = JSON.stringify(x.q.explain || '').slice(1, -1); return e.length > 10 && !shown.includes(e) && count(base, e) > 0 && count(js, e) >= count(base, e); });
  const present = all.filter(x => js.includes(JSON.stringify(x.q.q).slice(1, -1).slice(0, 40)));
  ok(`built site: none of ${all.length} explanations is in the JavaScript`, leaks.length === 0, leaks.map(x => x.key).slice(0, 5));
  ok('built site: the questions themselves are still there', present.length > all.length * 0.9, present.length);
}
console.log(`server grading: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
