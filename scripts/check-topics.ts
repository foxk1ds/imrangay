// Checks Topic and level Mock Test content: schema, answer keys, sentence-building tiles, error parts, ids, duplicates.
// Run: npx tsx scripts/check-topics.ts            (all levels that exist)
//      npx tsx scripts/check-topics.ts a1          (one level)
import { existsSync } from 'node:fs';
import { norm } from '../src/assessment';
import type { TQ, Topic, LevelMock } from '../src/topics/types';
import { prepTopics, prepMock } from '../src/topics/prepare';
import { MOCK_TRIM } from '../src/levelMocks/trim';
import { AUTHENTIC } from '../src/listening/authentic';

const LV = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
const only = process.argv[2];
const issues: string[] = [];
const ids = new Map<string, string>();
const qtext = new Map<string, string>();
const bad = (w: string, m: string) => issues.push(`${w}: ${m}`);

function checkQ(q: TQ, where: string, needReading: boolean, needListening: boolean) {
  const w = `${where} ${q.id}`;
  if (!q.id) bad(where, 'missing id');
  if (ids.has(q.id)) bad(w, 'duplicate id (also ' + ids.get(q.id) + ')'); else ids.set(q.id, where);
  if (!['vocab', 'grammar', 'reading', 'listening', 'use'].includes(q.skill)) bad(w, 'skill');
  if (![1, 2, 3].includes(q.difficulty)) bad(w, 'difficulty');
  if (!q.explain || q.explain.length < 8) bad(w, 'explain too short');
  if (q.skill === 'reading' && !needReading) bad(w, 'reading question without a reading text');
  if (q.skill === 'listening' && !needListening) bad(w, 'listening question without a script');
  const k = norm(q.q);
  if (q.type !== 'order' && k.length > 25) { if (qtext.has(k)) bad(w, 'duplicate question text (also ' + qtext.get(k) + ')'); else qtext.set(k, w); }
  if (q.type === 'mcq' || q.type === 'error') {
    if (!Array.isArray(q.options) || q.options.length < 3) bad(w, 'needs 3+ options');
    else {
      if (new Set(q.options.map(norm)).size !== q.options.length) bad(w, 'duplicate options');
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) bad(w, 'answer index out of range');
    }
    if (q.type === 'error') for (const p of q.options || []) if (!q.q.includes(p)) bad(w, `error option not verbatim in sentence: "${p}"`);
  } else if (q.type === 'gap') {
    if (!q.q.includes('___')) bad(w, 'gap question needs ___');
    if (!Array.isArray(q.answer) || !q.answer.length) bad(w, 'gap needs accepted answers');
  } else if (q.type === 'order') {
    if (!Array.isArray(q.words) || q.words.length < 3) bad(w, 'order needs 3+ words');
    else if (!Array.isArray(q.answer) || !q.answer.length) bad(w, 'order needs answers');
    else {
      const tiles = q.words.map(x => norm(x)).join(' ').split(' ').sort().join(' ');
      for (const a of q.answer) if (norm(a).split(' ').sort().join(' ') !== tiles) bad(w, `order answer words ≠ tiles: "${a}"`);
    }
  } else bad(w, 'unknown type ' + (q as any).type);
}

// what students actually see (after prepare.ts): tiles never pre-solved, correct option spread across positions
function shownChecks(where: string, qs: TQ[]) {
  for (const q of qs) if (q.type === 'order' && (q.answer as string[]).some(a => norm(a) === norm((q.words || []).join(' ')))) bad(where + ' ' + q.id, 'tiles shown already in the correct order');
  const mc = qs.filter(q => q.type === 'mcq' && typeof q.answer === 'number');
  if (mc.length >= 20) { const pos = [0, 0, 0, 0, 0, 0]; mc.forEach(q => pos[q.answer as number]++); const top = Math.max(...pos); if (top / mc.length > 0.45) bad(where, `correct option clustered: ${pos.slice(0, 4).join('/')}`); }
}
(async () => {
  let topics = 0, questions = 0, mocks = 0;
  const lines: string[] = [];
  for (const l of LV) {
    if (only && l !== only) continue;
    const tf = new URL(`../src/topics/${l}.ts`, import.meta.url), mf = new URL(`../src/levelMocks/${l}.ts`, import.meta.url);
    let nt = 0, nq = 0, nm = 0, nmShown = 0, lenNote = '';
    if (existsSync(tf)) {
      const mod = await import(tf.href); const list: Topic[] = mod.TOPICS;
      if (!Array.isArray(list)) bad(l, 'TOPICS export missing');
      else list.forEach((t, i) => {
        const w = `${l} topic ${t.id}`;
        if (t.level.toLowerCase() !== l) bad(w, 'level mismatch');
        if (t.n !== i + 1) bad(w, `n should be ${i + 1}`);
        if (ids.has(t.id)) bad(w, 'duplicate topic id'); else ids.set(t.id, w);
        if (!t.objective || !t.title) bad(w, 'title/objective');
        if (!t.vocab || t.vocab.length < 8) bad(w, 'vocab < 8');
        if (!t.grammar || !t.grammar.ex || t.grammar.ex.length < 2) bad(w, 'grammar examples < 2');
        if (!t.examples || t.examples.length < 3) bad(w, 'examples < 3');
        if (!t.practice || t.practice.length < 5) bad(w, 'practice < 5');
        if (!t.test || t.test.questions.length < 14) bad(w, 'test pool < 14');
        (t.practice || []).forEach(q => checkQ(q, w + ' practice', !!t.test?.reading, !!t.test?.listening));
        (t.test?.questions || []).forEach(q => checkQ(q, w + ' test', !!t.test.reading, !!t.test.listening));
        if (t.test?.listening && !t.test.questions.some(q => q.skill === 'listening')) bad(w, 'listening script but no listening question');
        if (t.test?.reading && !t.test.questions.some(q => q.skill === 'reading')) bad(w, 'reading text but no reading question');
        nt++; nq += (t.practice || []).length + (t.test?.questions || []).length;
      });
      if (Array.isArray(list)) shownChecks(l, prepTopics(list).flatMap(t => [...t.practice, ...t.test.questions]));
    }
    if (existsSync(mf)) {
      const mod = await import(mf.href); const m: LevelMock = mod.MOCK;
      if (!m) bad(l, 'MOCK export missing');
      else {
        if (m.level.toLowerCase() !== l) bad(m.id, 'level mismatch');
        const skills = new Set(m.parts.map(p => p.skill));
        for (const s of ['use', 'reading', 'listening']) if (!skills.has(s as any)) bad(m.id, 'missing part skill ' + s);
        m.parts.forEach(p => { if (p.skill === 'reading' && !p.passage) bad(m.id + ' ' + p.id, 'reading part needs passage'); if (p.skill === 'listening' && !p.script) bad(m.id + ' ' + p.id, 'listening part needs script'); p.questions.forEach(q => { if (q.skill !== p.skill && !(p.skill === 'use' && (q.skill === 'grammar' || q.skill === 'vocab'))) bad(m.id + ' ' + q.id, `question skill ${q.skill} in ${p.skill} part`); checkQ({ ...q, skill: q.skill === 'reading' || q.skill === 'listening' ? q.skill : q.skill }, m.id + ' ' + p.id, p.skill === 'reading', p.skill === 'listening'); }); nm += p.questions.length; });
        if (!m.writing.length) bad(m.id, 'no writing task');
        if (!m.speaking.length) bad(m.id, 'no speaking task');
        mocks++;
        const tr = MOCK_TRIM[m.id], all = new Set(m.parts.flatMap(p => p.questions.map(q => q.id)));
        if (tr) { for (const x of tr.drop) if (!all.has(`${m.id}-${x}`)) bad(m.id, `trim id not found: ${x}`); for (const w of [...(tr.writing || []), ...(tr.speaking || [])]) if (![...m.writing, ...m.speaking].some(t => t.id === w)) bad(m.id, `trim task not found: ${w}`); }
        const shown = prepMock(m); nmShown = shown.parts.reduce((a, p) => a + p.questions.length, 0);
        if (!shown.writing.length || !shown.speaking.length) bad(m.id, 'trimmed form lost its writing or speaking task');
        for (const p of m.parts) if (p.passage && /\(1\)\s*_{2,}/.test(p.passage) && shown.parts.find(x => x.id === p.id)?.questions.length !== p.questions.length) bad(m.id + ' ' + p.id, 'gapped text was trimmed');
        lenNote = ` → shown ${nmShown} + ${shown.writing.length} writing + ${shown.speaking.length} speaking, ${shown.minutes} min`;
        shownChecks(l + ' mock', shown.parts.flatMap(p => p.questions));
      }
    }
    topics += nt; questions += nq;
    lines.push(`${l.toUpperCase()} | topics ${nt} | topic questions ${nq} | mock auto-marked ${nm}${lenNote}`);
  }
  if (!only) for (const a of AUTHENTIC) {
    if (a.kind === 'audio' ? !/^https:\/\/voa-audio\./.test(a.src || '') : !/^[A-Za-z0-9_-]{11}$/.test(a.youtubeId || '')) bad(a.id, 'media source missing or not an approved host');
    if (!a.licence || !a.sourceUrl || !a.transcriptUrl) bad(a.id, 'licence/source/transcript missing');
    if (a.questions.length < 5 || a.questions.length > 8) bad(a.id, 'authentic set should have 5–8 questions');
    a.questions.forEach(q => checkQ(q, a.id, false, true));
  }
  lines.push(`authentic listening: ${AUTHENTIC.length} recordings, ${AUTHENTIC.reduce((n, a) => n + a.questions.length, 0)} questions (${AUTHENTIC.map(a => a.level).join(', ')})`);
  console.log(lines.join('\n'));
  console.log(`total: ${topics} topics, ${questions} topic questions, ${mocks} level mocks`);
  console.log(issues.length ? issues.join('\n') : 'topic issues: none');
  process.exit(issues.length ? 1 : 0);
})();
