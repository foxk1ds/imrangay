// Placement stopping rule (LU-001): the adaptive test must never end before RULES.minItems scored answers
// while questions remain, whatever the answers are, and a short test can never report more than low confidence.

import { BANK, RULES, pickNextId, isDone, computePlacement, type PAns } from '../src/assessment';

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const byId = Object.fromEntries(BANK.map(i => [i.id, i]));
let seed = 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
function run(correct: (levelIndex: number, k: number) => boolean, hasAudio = true) {
  const answers: PAns[] = [];
  while (!isDone(answers, hasAudio)) {
    const id = pickNextId(answers, hasAudio); if (!id) break;
    answers.push({ qid: id, value: null, correct: correct(CEFR.indexOf(byId[id].level), answers.length) });
  }
  return { n: answers.length, r: computePlacement(answers, null) };
}
const issues: string[] = [];
const cases: [string, (l: number, k: number) => boolean, boolean][] = [
  ['all wrong', () => false, true],
  ['all wrong, no audio', () => false, false],
  ['4 wrong, then guessing', (_l, k) => (k < 4 ? false : rnd() < 0.3), true],
  ['all right', () => true, true],
];
for (const [name, fn, audio] of cases) {
  const { n, r } = run(fn, audio);
  if (n < RULES.minItems) issues.push(`${name}: ended after ${n} answers (minimum ${RULES.minItems})`);
  if (n > RULES.maxItemsHigh) issues.push(`${name}: ${n} answers is over the maximum ${RULES.maxItemsHigh}`);
  console.log(`  ${name}: ${n} answers → ${r.cefr} (${r.confidence})`);
}
// simulated learners at every level: never below the minimum, never above the maximum
for (let T = 0; T < 6; T++) {
  const ns: number[] = [];
  for (let k = 0; k < 60; k++) ns.push(run(l => rnd() < (l <= T ? 0.85 : l === T + 1 ? 0.4 : 0.15)).n);
  const lo = Math.min(...ns), hi = Math.max(...ns);
  if (lo < RULES.minItems) issues.push(`simulated ${CEFR[T]} learner ended after ${lo} answers`);
  if (hi > RULES.maxItemsHigh) issues.push(`simulated ${CEFR[T]} learner used ${hi} answers`);
  console.log(`  simulated ${CEFR[T]}: ${lo}–${hi} answers`);
}
// a test that ends early (e.g. the learner's answers ran out) is reported with low confidence
const short = computePlacement(BANK.filter(i => i.level === 'A2').slice(0, 4).map(i => ({ qid: i.id, value: null, correct: false })), null);
if (short.confidence !== 'low') issues.push(`a 4-answer result reports "${short.confidence}" confidence instead of "low"`);
console.log(issues.length ? 'placement issues:\n' + issues.join('\n') : 'placement issues: none');
if (issues.length) process.exit(1);
