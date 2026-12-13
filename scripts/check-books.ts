// Library checks: files, covers, word counts, levels in the app = levels in migration 9, questions after stories, and the
// removed abbreviation of an unrelated school exam never comes back.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { READER_BOOKS } from '../src/readers';
import { STORIES, STORY_QUIZ } from '../src/stories';
import { BOOKS } from '../src/books';
import { chaptersOf, isScrap, paginate, splitParas } from '../src/reading';
let pass = 0, fail = 0; const ok = (n: string, c: any, x: any = '') => { if (c) pass++; else { fail++; console.log('FAIL', n, x); } };
for (const b of READER_BOOKS) {
  ok(b.id + ' text', existsSync('public' + b.file)); ok(b.id + ' cover', existsSync('public' + b.cover));
  const n = readFileSync('public' + b.file, 'utf8').split(/\s+/).filter(Boolean).length; ok(b.id + ' word count', Math.abs(n - b.words) / b.words < 0.05, `${n} / ${b.words}`);
}
// Reading: chapters, pages and stable paragraph numbers (saved places and bookmarks are paragraph numbers).
const CHAPTERS: Record<string, number> = { 'peter-rabbit': 0, 'happy-prince': 5, alice: 12, 'sherlock-holmes': 12, 'three-men-in-a-boat': 20, 'pride-and-prejudice': 62 };
const PARAS: Record<string, number> = { 'peter-rabbit': 46, 'happy-prince': 418, alice: 816, 'sherlock-holmes': 2546, 'three-men-in-a-boat': 1427, 'pride-and-prejudice': 2281 };
for (const b of READER_BOOKS) {
  const paras = splitParas(readFileSync('public' + b.file, 'utf8')), ch = chaptersOf(b.id, paras);
  ok(b.id + ' chapters', ch.length === (CHAPTERS[b.id] ?? 4), ch.length); ok(b.id + ' chapter titles', ch.every(c => c.title.length > 3 && c.title.length < 90) && new Set(ch.map(c => c.title)).size === ch.length);
  if (PARAS[b.id]) ok(b.id + ' paragraph numbers have not moved', paras.length === PARAS[b.id], paras.length);
  ok(b.id + ' hides only scraps', paras.filter(isScrap).every(p => p.text.length < 110) && paras.filter(isScrap).length < (b.id === 'pride-and-prejudice' ? 170 : 1), paras.filter(isScrap).length);
  for (const size of [15, 17, 19, 22]) {
    const st = paginate(paras, size, ch), pages = st.map((s, i) => paras.slice(s, st[i + 1] ?? paras.length).filter(p => !isScrap(p)).map(p => p.text).join(''));
    ok(`${b.id} size ${size}: no empty page`, pages.every(p => p.replace(/\W/g, '').length > 0)); ok(`${b.id} size ${size}: nothing lost`, st[0] === 0 && st.every((x, i) => !i || x > st[i - 1]) && pages.join('') === paras.filter(p => !isScrap(p)).map(p => p.text).join(''));
  }
}
for (const l of new Set(BOOKS.map(b => b.level))) ok('a book with full text stands next to the plans at ' + l, READER_BOOKS.some(b => b.level === l));
for (const l of ['A1', 'A2']) ok('at least three free texts at ' + l, READER_BOOKS.filter(b => b.level === l).length >= 3);
for (const s of STORIES) { const q = STORY_QUIZ[s.id] || []; ok(s.id + ' has five questions', q.length === 5); ok(s.id + ' options differ', q.every(x => new Set(x.options).size === 3 && x.explain)); }
const db = new PGlite(); await db.exec(`create table public.books (id text primary key, title text, author text, level text, language text, category text, format text, words int, about text, license text)`);
const old: Record<string, string> = { 'peter-rabbit': 'A2', 'happy-prince': 'B1', alice: 'B2', 'sherlock-holmes': 'B2', 'three-men-in-a-boat': 'C1', 'pride-and-prejudice': 'C2' };
for (const [id, l] of Object.entries(old)) await db.query(`insert into public.books (id, title, level) values ($1, $1, $2)`, [id, l]);
const up = readFileSync('supabase/migrations/20261213000009_books.sql', 'utf8'), levels = async () => Object.fromEntries(((await db.query(`select id, level from public.books`)).rows as any[]).map(r => [r.id, r.level]));
await db.exec(up); await db.exec(up); let L = await levels();
ok('after migration 9 the database has the levels of the app', READER_BOOKS.every(b => L[b.id] === b.level), JSON.stringify(L));
await db.exec(readFileSync('supabase/rollback/20261213000009_down.sql', 'utf8')); L = await levels(); ok('rollback restores the earlier levels', Object.entries(old).every(([k, v]) => L[k] === v));
const walk = (d: string): string[] => readdirSync(d).flatMap(f => { const p = d + '/' + f; return statSync(p).isDirectory() ? walk(p) : [p]; });
const bad = [...['src', 'api', 'docs'].flatMap(walk), 'index.html', 'README.md', 'supabase/seed.sql'].filter(f => /\.(tsx?|js|css|md|html|sql)$/.test(f) && /\bKBO\b|КБО/i.test(readFileSync(f, 'utf8'))); ok('no exam abbreviation in the interface, docs or data', bad.length === 0, bad.join(', '));
console.log(`books: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
