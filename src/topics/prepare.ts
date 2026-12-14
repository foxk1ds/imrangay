// Prepares authored Topic/Mock content for display: multiple-choice options and sentence-building tiles are
// shuffled with a fixed seed (the question id), so the correct option is not always in the same place and
// tiles never start in the correct order. Labelled option sets ("Writer A", "True/False/Not Given") keep their order.
import { seededShuffle, norm } from '../assessment';
import type { TQ, Topic, LevelMock } from './types';
import { MOCK_TRIM } from '../levelMocks/trim';
import { ALSO_RIGHT } from './alsoRight';

const LABELLED = /^(writer|speaker|text|extract|paragraph|person|reviewer|student|part|advert|notice|message)\s+[a-z0-9]\b/i;
const keepOrder = (o: string[]) => o.every(x => LABELLED.test(x)) || o.every(x => /^(true|false|not given|yes|no|doesn't say)$/i.test(x));

export function prepQ(q0: TQ): TQ {
  const more = ALSO_RIGHT[q0.id], q: TQ = more && Array.isArray(q0.answer) ? { ...q0, answer: [...q0.answer, ...more.filter(x => !(q0.answer as string[]).includes(x))] } : q0;
  if (q.type === 'mcq' && q.options && typeof q.answer === 'number' && !keepOrder(q.options)) {
    const { items, order } = seededShuffle(q.options, q.id);
    return { ...q, options: items, answer: order.indexOf(q.answer) };
  }
  if (q.type === 'order' && q.words && Array.isArray(q.answer)) {
    const solved = (w: string[]) => (q.answer as string[]).some(a => norm(a) === norm(w.join(' ')));
    for (let k = 0; k < 8; k++) {
      const w = seededShuffle(q.words, `${q.id}:${k}`).items;
      if (!solved(w)) return { ...q, words: w };
    }
    return { ...q, words: [...q.words].reverse() };
  }
  return q;
}
export function prepTopics(list: Topic[]): Topic[] {
  return list.map(t => ({ ...t, practice: t.practice.map(prepQ), test: { ...t.test, questions: t.test.questions.map(prepQ) } }));
}
export function trimMock(m: LevelMock): LevelMock {
  const t = MOCK_TRIM[m.id]; if (!t) return m;
  const drop = new Set(t.drop.map(x => `${m.id}-${x}`));
  return { ...m, minutes: t.minutes,
    parts: m.parts.map(p => ({ ...p, questions: p.questions.filter(q => !drop.has(q.id)) })).filter(p => p.questions.length),
    writing: m.writing.filter(w => !(t.writing || []).includes(w.id)), speaking: m.speaking.filter(x => !(t.speaking || []).includes(x.id)) };
}
export function prepMock(m: LevelMock): LevelMock {
  const s = trimMock(m);
  return { ...s, parts: s.parts.map(p => ({ ...p, questions: p.questions.map(prepQ) })) };
}
