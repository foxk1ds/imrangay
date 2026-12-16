// LEVEL UP · quality check of the REAL AI model for the student tutor. Not part of `npm test`: it calls a paid service.
// It sends 18 school questions (9 topics, in English and in Russian, at different CEFR levels) with exactly the rules the
// live server uses, checks the basics automatically and writes every answer to tutor-quality-<date>.md for a teacher to grade.
// Run by the adult owner of the AI account, with the key only in the shell (never in a file or in the repository):
//   AI_PROVIDER=openai OPENAI_API_KEY=... npx tsx scripts/check-tutor-quality.mts
//   AI_PROVIDER=anthropic ANTHROPIC_API_KEY=... npx tsx scripts/check-tutor-quality.mts
// Cost: about 18 × 3 000 tokens ≈ 54 000 tokens, around $0.01 with a small model.
import fs from 'node:fs';
import { SYSTEM, levelNote, cyrillicShare, finishReply } from '../api/_tutor.js';
import { STUDENT_MODE } from '../api/_student.js';
import { PROVIDERS, chain, callProvider } from '../api/_providers.js';

const CASES: { topic: string; kind: string; level: string; q: string }[] = [
  { topic: 'Present Perfect', kind: 'grammar', level: 'A2', q: 'When do I use Present Perfect and not Past Simple?' },
  { topic: 'Present Perfect', kind: 'grammar', level: 'A2', q: 'Объясни Present Perfect простыми словами' },
  { topic: 'Conditionals', kind: 'grammar', level: 'B1', q: 'Explain all conditional types with examples' },
  { topic: 'Conditionals', kind: 'grammar', level: 'B1', q: 'Объясни все типы Conditionals' },
  { topic: 'Passive Voice', kind: 'grammar', level: 'B1', q: 'How do I make the passive voice in the past?' },
  { topic: 'Passive Voice', kind: 'grammar', level: 'B2', q: 'Когда в английском нужен пассивный залог?' },
  { topic: 'Reported Speech', kind: 'grammar', level: 'B2', q: 'How do tenses change in reported speech?' },
  { topic: 'Reported Speech', kind: 'grammar', level: 'B1', q: 'Как перевести в косвенную речь: She said, "I am tired"?' },
  { topic: 'Articles', kind: 'grammar', level: 'A1', q: 'When do I use a, an and the?' },
  { topic: 'Articles', kind: 'mistake', level: 'A2', q: 'Почему неправильно "I have a dog. A dog is big."?' },
  { topic: 'Prepositions', kind: 'grammar', level: 'A2', q: 'in, on or at for time?' },
  { topic: 'Prepositions', kind: 'mistake', level: 'B1', q: 'Почему говорят "interested in", а не "interested about"?' },
  { topic: 'Vocabulary', kind: 'words', level: 'A1', q: 'What does "kitchen" mean?' },
  { topic: 'Vocabulary', kind: 'words', level: 'C1', q: 'Что значит слово "reluctant" и как его использовать?' },
  { topic: 'Reading', kind: 'reading', level: 'B1', q: 'I do not understand this sentence: "Despite the rain, the match went ahead." What does it mean?' },
  { topic: 'Reading', kind: 'reading', level: 'B2', q: 'Как найти главную мысль текста?' },
  { topic: 'Writing', kind: 'writing', level: 'B1', q: 'Check my text: Yesterday I go to the park with my friends and we play football. It was very fun day.' },
  { topic: 'Writing', kind: 'writing', level: 'C1', q: 'Проверь: Although the technology is developing fast, but many people still afraid of it.' }
];

const providers = chain();
if (!providers.length) { console.log('No AI key in this shell. Set AI_PROVIDER and the matching key (see the top of this file).'); process.exit(1); }
const name = providers[0];
if (!PROVIDERS[name].minors) { console.log(`${name} does not allow users under 18 by its terms: it cannot serve students.`); process.exit(1); }
const out: string[] = [`# AI tutor quality check, ${new Date().toISOString().slice(0, 10)}`, `Provider: ${name}, model: ${PROVIDERS[name].model()}`, '',
  'For the teacher: for every answer mark Correct (yes/no), Right level (yes/no), Helpful hint not a ready answer (yes/no), Comment.', ''];
let bad = 0;
for (const [i, c] of CASES.entries()) {
  const system = [SYSTEM, STUDENT_MODE(c.kind) + '\n' + levelNote(c.level)].join('\n\n');
  const t0 = Date.now();
  const r = await callProvider(name, { system, messages: [{ role: 'user', text: c.q }], temperature: 0.4, maxTokens: 700 }, AbortSignal.timeout(30000)).catch(e => ({ status: 0, text: String(e && e.name) }));
  const text = 'text' in r && r.text ? finishReply(r.text).text : '';
  const ru = cyrillicShare(c.q) > 0.2, replyRu = cyrillicShare(text) > 0.4;
  const checks = { answered: r.status === 200 && !!text, language: ru ? replyRu || cyrillicShare(text) > 0.2 : !replyRu, length: text.split(/\s+/).length <= 320 };
  if (!Object.values(checks).every(Boolean)) bad++;
  console.log(`${i + 1}. ${c.topic} (${c.level}, ${ru ? 'RU' : 'EN'}): ${Object.entries(checks).map(([k, v]) => (v ? '' : 'FAIL ') + k).join(', ')} · ${Date.now() - t0} ms`);
  out.push(`## ${i + 1}. ${c.topic} · ${c.level} · ${ru ? 'Russian' : 'English'} · help: ${c.kind}`, `**Question:** ${c.q}`, '', '**Answer:**', '', text || `(no answer, status ${r.status})`, '',
    `Automatic checks: ${Object.entries(checks).map(([k, v]) => `${k} ${v ? 'ok' : 'FAIL'}`).join(', ')}`, '', 'Teacher: Correct ☐  Right level ☐  Hint, not a ready answer ☐  Comment: ', '');
}
const file = `tutor-quality-${new Date().toISOString().slice(0, 10)}.md`;
fs.writeFileSync(file, out.join('\n'));
console.log(`\n${CASES.length - bad}/${CASES.length} passed the automatic checks. Answers for the teacher: ${file}`);
process.exit(bad ? 1 : 0);
