// Prepares authored Topic/Mock content for display: multiple-choice options and sentence-building tiles are
// shuffled with a fixed seed (the question id), so the correct option is not always in the same place and
// tiles never start in the correct order. Labelled option sets ("Writer A", "True/False/Not Given") keep their order.
import { seededShuffle, norm } from '../assessment';
import type { TQ, Topic, LevelMock } from './types';

const LABELLED = /^(writer|speaker|text|extract|paragraph|person|reviewer|student|part|advert|notice|message)\s+[a-z0-9]\b/i;
const keepOrder = (o: string[]) => o.every(x => LABELLED.test(x)) || o.every(x => /^(true|false|not given|yes|no|doesn't say)$/i.test(x));

export function prepQ(q: TQ): TQ {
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
export function prepMock(m: LevelMock): LevelMock {
  return { ...m, parts: m.parts.map(p => ({ ...p, questions: p.questions.map(prepQ) })) };
}
