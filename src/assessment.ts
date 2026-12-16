// =============================================================================
// LEVEL UP · Assessment module
// Original question bank (A1–C2), adaptive placement engine and scoring.
//
// Methodology (summarised from the brief and public descriptions; nothing copied):
// - CEFR (Council of Europe) is the framework for levels A1–C2.
// - Cambridge Linguaskill: Reading/Listening adapt item difficulty to answers and
//   report a CEFR level. We follow the principle, not its calibrated model.
// - IELTS public criteria are used for Writing (Task Response, Coherence and
//   Cohesion, Lexical Resource, Grammatical Range and Accuracy) and Speaking
//   (Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy,
//   Pronunciation).
//
// IMPORTANT: item difficulties are expert-assigned, not statistically calibrated.
// Results are estimates and are labelled as such. This is not IRT/Rasch scoring.
// =============================================================================
import { VOCAB_BY_LEVEL, TOPIC_KEYS } from './vocabLevels';
import { SENSE_WORDS, SENSE_SET } from './vocabSenses';

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export const CEFR: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const CI = (l: Cefr) => CEFR.indexOf(l);
export const CEFR_TITLE: Record<Cefr, string> = {
  A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper Intermediate', C1: 'Advanced', C2: 'Proficient'
};
// One-line paraphrases of what a learner can do at each level (our own wording).
export const CEFR_CAN_DO: Record<Cefr, string> = {
  A1: 'Understands and uses familiar everyday phrases and very simple sentences.',
  A2: 'Handles routine everyday exchanges and understands short, simple texts.',
  B1: 'Deals with most everyday situations and understands the main points of clear texts.',
  B2: 'Understands complex texts on concrete and abstract topics and argues a point of view.',
  C1: 'Understands demanding, longer texts, recognises implicit meaning and writes well-structured texts.',
  C2: 'Understands virtually everything heard or read and expresses fine shades of meaning precisely.'
};

export type ASkill = 'grammar' | 'vocab' | 'reading' | 'listening';
export const ASKILL_LABEL: Record<ASkill, string> = { grammar: 'Grammar', vocab: 'Vocabulary', reading: 'Reading', listening: 'Listening' };

// LEVEL UP teaches British English: every listening line is voiced in British English (see docs/BRITISH_ENGLISH_STANDARD.md).
export interface Line { speaker: string; accent: 'en-GB'; text: string }
export interface AItem {
  id: string; level: Cefr; skill: ASkill; sub: string;
  difficulty: 1 | 2 | 3;                       // within the level: 1 lower, 3 upper boundary
  type: 'mcq' | 'gap' | 'tfng';
  q: string; options?: string[]; answer: number | string[];
  explain: string; time: number;               // expected seconds
  criteria: string;                            // what a correct answer shows
  source: string;                              // content provenance
  passage?: string; script?: Line[]; group?: string;
}
export { BANK } from './assessmentBank';
export { seededShuffle } from './shuffle';
import { BANK } from './assessmentBank';
export const BANK_BY_ID: Record<string, AItem> = Object.fromEntries(BANK.map(b => [b.id, b]));

// ------------------------------------------------------------------ answers
export function norm(s: string) {
  return s.toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:"()]/g, ' ').replace(/\s+/g, ' ').trim();
}
// British spelling is the standard taught, but a valid American spelling of the right word is never marked wrong
// in a typed answer (colour/color, organise/organize, centre/center, travelled/traveled ...).
const US_OR = /\b(col|fav|hon|hum|lab|neighb|behavi|flav|rum|harb|vap|od|arm|endeav|vig|rig|savi|sav|glam|clam|splend|tum|val|parl|ard|cand|rance)or(s|ed|ing|ite|ites|able|ful|hood|ly)?\b/g;
const US_ER = /\b(cent|theat|met|lit|fib|somb|spect|calib|lust|sab|manoeuv|manoeu|meag|reconnoit)er(s|ed)?\b/g;
const US_LL = /\b(trave|cance|labe|mode|fue|signa|tota|quarre|marve|dia|channe|counse|equa|jewe|leve|pane|pedd|shove|tunne|grove|duel|libe|rive)l(ed|ing|er|ers)\b/g;
const US_WORDS: Record<string, string> = { gray: 'grey', defense: 'defence', offense: 'offence', mom: 'mum', aluminum: 'aluminium', pajamas: 'pyjamas', plow: 'plough', mustache: 'moustache', skeptical: 'sceptical', catalog: 'catalogue', dialog: 'dialogue', enroll: 'enrol', fulfill: 'fulfil', skillful: 'skilful', judgment: 'judgement', analog: 'analogue' };
export function ukSpelling(s: string) {
  return s.replace(US_OR, (_m, a, b) => a + 'our' + (b || ''))
    .replace(US_ER, (_m, a, b) => a + 're' + (b ? (b === 'ed' ? 'd' : b) : ''))
    .replace(US_LL, (_m, a, b) => a + 'll' + b)
    .replace(/\b(\w{3,}?)(iz|yz)(e|es|ed|ing|ation|ations|er|ers)\b/g, (m, a, z, e) => /^(s|pr|se|cap|bapt)$/.test(a) || /(^|[^a-z])(size|prize|seize|capsize|baptize)/.test(m) ? m : a + (z === 'iz' ? 'is' : 'ys') + e)
    .replace(/\b[a-z]+\b/g, w => US_WORDS[w] || w);
}
export function isCorrect(item: { type: string; answer: number | string[] }, value: number | string | null): boolean {
  if (value === null || value === undefined || value === '') return false;
  if (typeof item.answer === 'number') return value === item.answer;
  const v = norm(String(value)), vUk = ukSpelling(v);
  return item.answer.some(a => { const n = norm(a); return n === v || ukSpelling(n) === vUk; });
}

// ------------------------------------------------------------------ adaptive engine
// Each level is decided with a sequential probability ratio test (SPRT): every answer
// adds evidence for "this level is mastered" (about 75% of non-guessed items right)
// versus "not mastered" (about 25%). Guessing is built in: a correct multiple-choice
// answer is weaker evidence than a correct typed answer. A level passes when the
// evidence crosses +A and fails at -A. Passing also needs non-negative evidence from
// vocabulary, reading or listening, so grammar alone cannot lift the level.
export interface PAns { qid: string; value: number | string | null; correct: boolean; skipped?: boolean; ms?: number }
export interface LevelEvidence { n: number; c: number; llr: number; llrOther: number; nOther: number; skills: Record<string, number>; correctSkills: Record<string, number> }
export type LevelStatus = 'pass' | 'fail' | 'open';
export const RULES = {
  start: 1,          // begin with A2 questions
  minItems: 18,      // keep collecting boundary evidence until at least this many answers
  maxItems: 35,      // hard stop for most learners (simulated: ~23 answers on average)
  maxItemsHigh: 40,  // once B2 is confirmed, up to 40: separating C1 from C2 needs more evidence
  mastered: 0.75,    // P(correct, not guessed) for a learner who has mastered the level
  notMastered: 0.25, // P(correct, not guessed) for a learner who has not
  threshold: 2.0,    // SPRT decision threshold (about 12% nominal error each way)
  margin: 0.8,       // extra evidence beyond the threshold for "high" confidence
  minPerLevel: 4     // no pass/fail on fewer answers at a level: two unlucky misses must not sink a strong learner
};
function guessRate(it: AItem) { return it.type === 'gap' ? 0 : 1 / ((it.options || []).length || 4); }
export function itemLlr(it: AItem, correct: boolean) {
  const g = guessRate(it);
  const p1 = g + (1 - g) * RULES.mastered, p0 = g + (1 - g) * RULES.notMastered;
  return correct ? Math.log(p1 / p0) : Math.log((1 - p1) / (1 - p0));
}
export function evidence(answers: PAns[]) {
  const ev: Record<Cefr, LevelEvidence> = {} as any;
  CEFR.forEach(l => ev[l] = { n: 0, c: 0, llr: 0, llrOther: 0, nOther: 0, skills: {}, correctSkills: {} });
  answers.forEach(a => {
    if (a.skipped) return;
    const it = BANK_BY_ID[a.qid]; if (!it) return;
    const e = ev[it.level], w = itemLlr(it, a.correct);
    e.n++; e.llr += w; e.skills[it.skill] = (e.skills[it.skill] || 0) + 1;
    if (it.skill !== 'grammar') { e.llrOther += w; e.nOther++; }
    if (a.correct) { e.c++; e.correctSkills[it.skill] = (e.correctSkills[it.skill] || 0) + 1; }
  });
  return ev;
}
export function levelStatus(e: LevelEvidence): LevelStatus {
  if (e.n < RULES.minPerLevel) return 'open';
  if (e.llr <= -RULES.threshold) return 'fail';
  if (e.llr >= RULES.threshold) {
    // grammar-only success is not enough: other skills must agree
    // at least three answers from reading, listening or vocabulary must agree
    if (e.nOther >= 3 && e.llrOther > 0) return 'pass';
    // other skills disagree: not a fail on its own (a few unlucky reading/listening misses), keep collecting
    return 'open';
  }
  return 'open';
}
export function bounds(answers: PAns[]) {
  const ev = evidence(answers);
  const st = CEFR.map(l => levelStatus(ev[l]));
  let floor = -1; st.forEach((s, i) => { if (s === 'pass') floor = Math.max(floor, i); });
  let ceil = 6; for (let i = 5; i > floor; i--) if (st[i] === 'fail') ceil = i;
  const contradictions = st.filter((s, i) => s === 'fail' && i < floor).length;
  return { ev, st, floor, ceil, contradictions };
}
export function maxItemsFor(answers: PAns[]) { return bounds(answers).floor >= 3 ? RULES.maxItemsHigh : RULES.maxItems; }
function scored(answers: PAns[]) { return answers.filter(a => !a.skipped).length; }
function available(level: number, used: Set<string>, hasAudio: boolean) {
  return BANK.some(i => i.level === CEFR[level] && !used.has(i.id) && (hasAudio || i.skill !== 'listening'));
}
// Level to probe next: one above the highest confirmed level; downwards when the
// starting level fails; at a found boundary, the side with weaker evidence.
export function targetLevel(answers: PAns[], hasAudio = true): number | null {
  const used = new Set(answers.map(a => a.qid));
  const { ev, st, floor, ceil } = bounds(answers);
  let t: number;
  if (floor === -1) {
    if (st[RULES.start] !== 'fail') t = RULES.start;
    else { t = -1; for (let i = RULES.start - 1; i >= 0; i--) if (st[i] !== 'fail') { t = i; break; } if (t === -1) return null; }
  } else if (floor === 5) {
    if (ev.C2.llr >= RULES.threshold + RULES.margin || !available(5, used, hasAudio)) return null;
    t = 5;
  } else if (floor + 1 < ceil) {
    t = floor + 1;
  } else {
    const lowM = ev[CEFR[floor]].llr - RULES.threshold, highM = -ev[CEFR[ceil]].llr - RULES.threshold;
    t = lowM <= highM ? floor : ceil;
    if (Math.min(lowM, highM) >= RULES.margin) return null;
  }
  if (available(t, used, hasAudio)) return t;
  // the level ran out of questions: try the neighbours that still matter
  for (const alt of [t + 1, t - 1]) if (alt >= 0 && alt <= 5 && alt > floor - 1 && alt < ceil + 1 && available(alt, used, hasAudio)) return alt;
  return null;
}
// Levels nearest the current boundary, closest first: where extra answers add the most evidence.
function boundaryLevels(answers: PAns[]): number[] {
  const { floor, ceil } = bounds(answers);
  const out: number[] = [];
  for (const l of [floor, ceil, ceil + 1, floor - 1, ceil + 2, floor - 2, ceil + 3, floor - 3, ceil + 4, floor - 4, ceil + 5]) if (l >= 0 && l <= 5 && !out.includes(l)) out.push(l);
  return out;
}
export function pickNextId(answers: PAns[], hasAudio = true): string | null {
  const used = new Set(answers.map(a => a.qid));
  let t = targetLevel(answers, hasAudio);
  // A decision reached on very few answers is not enough evidence (e.g. 2 misses at A2 + 2 at A1):
  // until RULES.minItems answers are in, keep asking questions at the boundary levels.
  // New answers update the evidence, so the adaptive search resumes if the picture changes.
  if (t === null && scored(answers) < RULES.minItems) {
    const alt = boundaryLevels(answers).find(l => available(l, used, hasAudio));
    t = alt === undefined ? null : alt;
  }
  if (t === null) return null;
  const last = answers.length ? BANK_BY_ID[answers[answers.length - 1].qid] : null;
  let pool = BANK.filter(i => i.level === CEFR[t] && !used.has(i.id) && (hasAudio || i.skill !== 'listening'));
  if (!pool.length) return null;
  // keep questions on the same passage or recording together
  if (last && last.group) { const same = pool.filter(i => i.group === last.group); if (same.length) return same[0].id; }
  const atLevel: Record<string, number> = {};
  answers.forEach(a => { const it = BANK_BY_ID[a.qid]; if (it && it.level === CEFR[t]) atLevel[it.skill] = (atLevel[it.skill] || 0) + 1; });
  // vary skills inside a level (grammar never twice in a row), middle difficulty first
  pool = pool.slice().sort((a, b) =>
    ((atLevel[a.skill] || 0) - (atLevel[b.skill] || 0)) * 10 +
    ((last && a.skill === last.skill ? 1 : 0) - (last && b.skill === last.skill ? 1 : 0)) * 6 +
    (Math.abs(a.difficulty - 2) - Math.abs(b.difficulty - 2)));
  return pool[0].id;
}
export function isDone(answers: PAns[], hasAudio = true): boolean {
  const n = scored(answers);
  const max = maxItemsFor(answers);
  if (n >= max || answers.length >= max + 8) return true;
  const next = pickNextId(answers, hasAudio);
  if (next === null) return true;
  if (n < RULES.minItems) return false;
  const { floor, ceil } = bounds(answers);
  const decided = floor === 5 || (floor === -1 && ceil === 0) || ceil === floor + 1;
  return decided && n >= RULES.minItems && targetLevel(answers, hasAudio) === null;
}

// ------------------------------------------------------------------ writing analysis (automatic estimate)
import { findErrors, findStyle, type Finding } from './grammar';
export interface WritingTask { id: string; band: [Cefr, Cefr]; title: string; prompt: string; minWords: number; maxWords: number; keywords: string[]; genre: 'message' | 'opinion' | 'essay' | 'letter' | 'report'; minutes: number }
export const PLACEMENT_WRITING: WritingTask[] = [
  { id: 'pw-low', band: ['A1', 'A2'], title: 'A short message', genre: 'message', minutes: 8, minWords: 30, maxWords: 60, keywords: ['party', 'birthday', 'saturday', 'sunday', 'time', 'come', 'at', 'house', 'flat', 'café', 'food', 'music'],
    prompt: 'Write a message (30–60 words) to a friend. Invite them to your birthday party. Say when and where it is, and what you will do there.' },
  { id: 'pw-mid', band: ['B1', 'B2'], title: 'An opinion paragraph', genre: 'opinion', minutes: 15, minWords: 100, maxWords: 160, keywords: ['online', 'classroom', 'teacher', 'students', 'prefer', 'because', 'learn', 'time', 'questions', 'home'],
    prompt: 'Some people prefer to study online, others in a classroom. Which do you prefer, and why? Give reasons and an example. Write 100–160 words.' },
  { id: 'pw-high', band: ['C1', 'C2'], title: 'A short argumentative essay', genre: 'essay', minutes: 25, minWords: 180, maxWords: 260, keywords: ['cars', 'city', 'centre', 'ban', 'traffic', 'pollution', 'business', 'transport', 'residents', 'access'],
    prompt: '"Cities should ban private cars from their centres." Discuss the advantages and disadvantages of this idea and give your own reasoned opinion. Write 180–260 words.' }
];
export function writingTaskFor(level: Cefr) {
  const i = CI(level);
  return PLACEMENT_WRITING[i <= 1 ? 0 : i <= 3 ? 1 : 2];
}
const LINKERS = ['however', 'therefore', 'although', 'though', 'moreover', 'furthermore', 'in addition', 'on the other hand', 'whereas', 'despite', 'nevertheless', 'consequently', 'as a result', 'for example', 'for instance', 'firstly', 'secondly', 'finally', 'in conclusion', 'because', 'since', 'so that', 'while', 'unless', 'even though', 'in contrast', 'similarly', 'overall', 'to sum up', 'besides', 'then', 'also', 'but', 'and', 'so'];
const ADVANCED_LINKERS = ['however', 'therefore', 'moreover', 'furthermore', 'whereas', 'nevertheless', 'consequently', 'in contrast', 'on the other hand', 'even though', 'despite', 'notwithstanding', 'admittedly', 'conversely'];
const COMPLEX = [/\b(which|who|whom|whose)\b/g, /\b(if|unless|provided that|as long as)\b/g, /\b(would|could|might|should) have\b/g, /\b(is|are|was|were|been|being|be) \w+(ed|en)\b/g, /\b(not only|rarely|seldom|hardly|no sooner)\b/g, /\b(although|even though|whereas|while)\b/g];
export interface Criterion { key: string; label: string; level: 'Limited' | 'Developing' | 'Adequate' | 'Strong'; note: string }
export interface WritingEval {
  taskId: string; words: number; sentences: number; paragraphs: number;
  criteria: Criterion[]; estimate: Cefr | null; range: string; confidence: 'low'; notes: string[];
  /** found by the rules in grammar.ts; results saved before December 2026 do not have them */
  errors: Finding[]; style: Finding[];
}
export function analyseWriting(text: string, task: WritingTask): WritingEval {
  const clean = text.trim();
  const words = (clean.match(/[A-Za-z’']+/g) || []).map(w => w.toLowerCase());
  const n = words.length;
  const sentences = Math.max(1, (clean.match(/[.!?]+(\s|$)/g) || []).length || (n ? 1 : 0));
  const paragraphs = clean ? clean.split(/\n\s*\n|\n/).filter(p => p.trim().length > 0).length : 0;
  const lower = ' ' + clean.toLowerCase().replace(/\s+/g, ' ') + ' ';
  const sample = words.slice(0, 150), uniq = new Set(sample).size;
  const ttr = sample.length ? uniq / sample.length : 0;
  const longRatio = n ? words.filter(w => w.length >= 8).length / n : 0;
  const linkers = LINKERS.filter(l => lower.includes(' ' + l + ' ') || lower.includes(' ' + l + ','));
  const adv = ADVANCED_LINKERS.filter(l => lower.includes(' ' + l));
  const complex = COMPLEX.reduce((k, re) => k + ((clean.toLowerCase().match(re) || []).length), 0);
  const avgLen = n / sentences;
  const kw = task.keywords.filter(k => lower.includes(k)).length;
  const errors = findErrors(clean), style = findStyle(clean, task.genre === 'essay' || task.genre === 'report');
  const errRate = n ? errors.length / n : 0;
  const notes: string[] = [];
  // Repeated sentences add no evidence: count only the words of distinct sentences for length rules.
  const sentList = clean.split(/(?<=[.!?])\s+|\n+/).map(s => s.toLowerCase().replace(/[^a-z0-9’' ]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(s => s.split(' ').length >= 3);
  const distinct = [...new Set(sentList)];
  const repeated = sentList.length - distinct.length;
  const nUnique = repeated > 0 ? distinct.reduce((k, s) => k + s.split(' ').length, 0) : n;
  if (repeated > 0) notes.push(`${repeated} sentence${repeated === 1 ? ' is' : 's are'} repeated. Repeated text is counted only once.`);
  const lvl = (x: number): Criterion['level'] => x >= 3 ? 'Strong' : x >= 2 ? 'Adequate' : x >= 1 ? 'Developing' : 'Limited';
  // Task response
  let tr = 0; if (nUnique >= task.minWords * 0.6) tr++; if (nUnique >= task.minWords) tr++; if (kw >= 3) tr++;
  if (task.genre !== 'message' && /\b(i think|i believe|in my (view|opinion)|i prefer|personally)\b/.test(lower)) tr = Math.min(3, tr + (tr >= 2 ? 0 : 1));
  if (n > task.maxWords * 1.4) { tr = Math.max(0, tr - 1); notes.push('The answer is much longer than required.'); }
  if (nUnique < task.minWords) notes.push(`Below the required length (${nUnique} of at least ${task.minWords} words). Short answers cannot show the full range of a level.`);
  // Coherence and cohesion
  let cc = 0; if (linkers.length >= 2) cc++; if (linkers.length >= 4 || adv.length >= 1) cc++; if ((task.genre === 'message' && sentences >= 3) || paragraphs >= 3 || (adv.length >= 2 && paragraphs >= 2)) cc++;
  // Lexical resource
  let lr = 0; if (ttr >= 0.45) lr++; if (ttr >= 0.55 && longRatio >= 0.08) lr++; if (ttr >= 0.6 && longRatio >= 0.14) lr++;
  // Grammatical range and accuracy
  let ga = 0; if (avgLen >= 7) ga++; if (complex >= 2 && avgLen >= 10) ga++; if (complex >= 5 && errRate < 0.02) ga++;
  if (errRate >= 0.04) { ga = Math.max(0, ga - 1); notes.push('Several basic mistakes were found. Correct them and check the text again.'); }
  const criteria: Criterion[] = [
    { key: 'task', label: 'Task Response', level: lvl(tr), note: nUnique >= task.minWords ? `${n} words; ${kw} of the key ideas from the task are mentioned.` : `Only ${nUnique} words${repeated ? ' once repeated sentences are counted once' : ''}; the task asks for at least ${task.minWords}.` },
    { key: 'coherence', label: 'Coherence and Cohesion', level: lvl(cc), note: `${linkers.length} linking words${adv.length ? ` (including ${adv.slice(0, 3).join(', ')})` : ''}; ${paragraphs} paragraph${paragraphs === 1 ? '' : 's'}.` },
    { key: 'lexis', label: 'Lexical Resource', level: lvl(lr), note: `Word variety ${Math.round(ttr * 100)}%; ${Math.round(longRatio * 100)}% longer words.` },
    { key: 'grammar', label: 'Grammatical Range and Accuracy', level: lvl(ga), note: `Average ${avgLen.toFixed(1)} words per sentence; ${complex} complex structures; ${errors.length ? `${errors.length} possible mistake${errors.length === 1 ? '' : 's'} found by the rules` : 'the rules found no common mistakes'}.` }
  ];
  // Map to a CEFR estimate inside the task's band. The task itself caps the estimate:
  // a 40-word message cannot demonstrate C1, and a weak essay can fall below the band.
  const total = tr + cc + lr + ga; // 0..12
  const lo = CI(task.band[0]), hi = CI(task.band[1]);
  // short everyday messages cannot show many complex features, so they need fewer points
  const hiNeed = task.genre === 'message' ? 6 : 9, loNeed = task.genre === 'message' ? 3 : 5;
  let est = nUnique < 15 ? -1 : total >= hiNeed ? hi : total >= loNeed ? lo : Math.max(0, lo - 1);
  if (est >= 0 && nUnique < task.minWords) est = Math.min(est, nUnique < task.minWords * 0.6 ? Math.max(0, lo - 1) : lo);
  // Far too short, or almost no measurable features, at B1 and above: give no level rather than a generous guess.
  if (est >= 0 && lo >= CI('B1') && (nUnique < task.minWords * 0.6 || total <= 2)) { est = -1; notes.push('Not enough evidence for a level yet. Write a complete answer of the required length; your teacher gives the final grade.'); }
  // counting features cannot separate C1 from C2: the automatic estimate stops at C1
  if (est > CI('C1')) { est = CI('C1'); notes.push('Automatic analysis cannot confirm C2; a teacher review is needed for the highest level.'); }
  const estimate = est >= 0 ? CEFR[est] : null;
  notes.push('Automatic estimate from countable features (length, linking words, word variety, sentence structure). The mistakes are found by fixed rules for common cases: this is not AI and not a complete grammar check, so a text without marks can still contain mistakes. A teacher judges meaning, accuracy and style.');
  return { taskId: task.id, words: n, sentences, paragraphs, criteria, estimate, range: estimate ? `around ${estimate}` : 'not enough evidence', confidence: 'low', notes, errors: errors.slice(0, 30), style: style.slice(0, 6) };
}

// ------------------------------------------------------------------ result
export interface SkillResult { level: Cefr | null; n: number; c: number; note: string }
export interface PlacementResult {
  v: 2; cefr: Cefr; belowA1: boolean;
  confidence: 'high' | 'medium' | 'low'; confidenceNote: string;
  nearNext: boolean;
  skills: Record<ASkill, SkillResult>;
  writing: WritingEval | null;
  byLevel: Record<Cefr, [number, number]>;
  strengths: string[]; weaknesses: string[];
  recommendations: string[]; limitations: string[];
  items: number; skippedListening: number;
}
export function skillLevel(answers: PAns[], skill: ASkill): SkillResult {
  const rel = answers.filter(a => !a.skipped && BANK_BY_ID[a.qid] && BANK_BY_ID[a.qid].skill === skill);
  const n = rel.length, c = rel.filter(a => a.correct).length;
  const name = ASKILL_LABEL[skill].toLowerCase();
  if (n < 3) return { level: null, n, c, note: n ? `Only ${n} ${name} question${n === 1 ? '' : 's'}: not enough evidence for a separate level.` : 'Not assessed in this attempt.' };
  // highest level where this skill was answered correctly at least once, with no
  // wrong answers at or below that level outweighing the correct ones
  let best = -1;
  for (let i = 0; i < 6; i++) {
    const at = rel.filter(a => CI(BANK_BY_ID[a.qid].level) === i);
    if (!at.length) continue;
    const okAt = at.filter(a => a.correct).length;
    const upTo = rel.filter(a => CI(BANK_BY_ID[a.qid].level) <= i), okUpTo = upTo.filter(a => a.correct).length;
    if (okAt / at.length >= 0.5 && okUpTo / upTo.length >= 0.6) best = i;
  }
  const level = best >= 0 ? CEFR[best] : 'A1';
  return { level, n, c, note: `${c} of ${n} correct${n < 5 ? '; limited evidence' : ''}.` };
}
export function computePlacement(answers: PAns[], writing: WritingEval | null): PlacementResult {
  const b = bounds(answers);
  const { ev, ceil, contradictions } = b;
  const n = scored(answers);
  // The test can stop (question limit or bank) while the next level is still open but clearly going well.
  // Then the next level is the better estimate, reported with low confidence.
  const up = b.floor + 1 <= 5 ? ev[CEFR[b.floor + 1]] : null;
  const leaning = !!up && b.floor + 1 < ceil && up.n >= 6 && up.llr > 0 && up.c / up.n >= 0.7;
  const floor = leaning ? b.floor + 1 : b.floor;
  const belowA1 = floor === -1;
  const cefr = CEFR[Math.max(0, floor)];
  const byLevel = Object.fromEntries(CEFR.map(l => [l, [ev[l].c, ev[l].n]])) as Record<Cefr, [number, number]>;
  const boundary = ceil === floor + 1 || floor === 5 || (floor === -1 && ceil === 0);
  const lowM = floor >= 0 ? ev[CEFR[floor]].llr - RULES.threshold : RULES.margin;
  const highM = ceil <= 5 ? -ev[CEFR[ceil]].llr - RULES.threshold : RULES.margin;
  let confidence: PlacementResult['confidence'] = 'low';
  let confidenceNote = '';
  if (boundary && !contradictions && Math.min(lowM, highM) >= RULES.margin) { confidence = 'high'; confidenceNote = ceil <= 5 ? `Your answers clearly separate ${floor >= 0 ? CEFR[floor] : 'pre-A1'} from ${CEFR[ceil]}.` : `Your answers clearly place you at ${CEFR[floor]}, the highest level this test measures.`; }
  else if (boundary && !contradictions) { confidence = 'medium'; confidenceNote = `The boundary between ${floor >= 0 ? CEFR[floor] : 'pre-A1'} and ${ceil <= 5 ? CEFR[ceil] : 'C2'} was found, but the evidence on one side is thin.`; }
  else { confidenceNote = contradictions ? 'Some answers contradict each other (a higher level passed, a lower level failed). A retake or a teacher check is advised.' : 'The test ended before the boundary between two levels was confirmed.'; }
  if (leaning) { confidence = 'low'; confidenceNote = `Most of your ${cefr} answers were correct, but the test ended before ${cefr} was fully confirmed.`; }
  if (belowA1) confidenceNote = `${confidence === 'low' ? '' : 'The test is fairly sure that '}A1 is not yet secure, so A1 is your starting point rather than a confirmed level.`.replace(/^A1/, 'A1');
  // Too few answers (the question bank ran out) can never give more than a rough estimate.
  const shortTest = n < RULES.minItems;
  if (shortTest) { confidence = 'low'; confidenceNote = `The test ended after only ${n} answers (at least ${RULES.minItems} are needed for a reliable estimate), so treat this level as a rough starting point and retake the test later.`; }
  const nextE = floor + 1 <= 5 ? ev[CEFR[floor + 1]] : null;
  const nearNext = !!nextE && nextE.n > 0 && nextE.c / nextE.n >= 0.5 && levelStatus(nextE) !== 'pass';
  const skills = Object.fromEntries((['grammar', 'vocab', 'reading', 'listening'] as ASkill[]).map(k => [k, skillLevel(answers, k)])) as Record<ASkill, SkillResult>;
  const skippedListening = answers.filter(a => a.skipped).length;
  if (skippedListening && skills.listening.n < 3) skills.listening = { ...skills.listening, note: 'Audio was not available or was skipped, so Listening was not assessed.' };
  // strengths and weaknesses by sub-skill, relative to the estimated level
  const subs: Record<string, [number, number, number]> = {};   // correct, total, highest level index
  answers.forEach(a => { if (a.skipped) return; const it = BANK_BY_ID[a.qid]; if (!it) return; const k = `${ASKILL_LABEL[it.skill]}: ${it.sub} (${it.level})`; subs[k] = subs[k] || [0, 0, 0]; subs[k][1]++; subs[k][2] = Math.max(subs[k][2], CI(it.level)); if (a.correct) subs[k][0]++; });
  // strengths: the hardest things answered correctly; weaknesses: misses at or below the estimated level first
  const strengths = Object.entries(subs).filter(([, [c, t]]) => c === t).sort((x, y) => y[1][2] - x[1][2]).map(([k]) => k).slice(0, 4);
  const lvl = Math.max(0, floor);
  const weaknesses = Object.entries(subs).filter(([, [c, t]]) => c / t < 0.5).sort((x, y) => (x[1][2] <= lvl + 1 ? 0 : 1) - (y[1][2] <= lvl + 1 ? 0 : 1) || x[1][2] - y[1][2]).map(([k]) => k).slice(0, 4);
  const rec: string[] = [];
  const order = (['reading', 'listening', 'grammar', 'vocab'] as ASkill[]).filter(k => skills[k].level && CI(skills[k].level as Cefr) < CI(cefr));
  if (order.includes('reading')) rec.push('Reading is below your overall level: practise Words in context in Learn → Reading.');
  if (order.includes('grammar')) rec.push('Grammar is below your overall level: work through the Writing (grammar) lessons in Learn.');
  if (order.includes('vocab')) rec.push('Vocabulary is holding you back: use Review daily to revisit the words you missed.');
  if (order.includes('listening')) rec.push('Listening is below your overall level: listen to short recordings daily and try the Listening mock exam.');
  if (writing && writing.estimate && CI(writing.estimate) < CI(cefr)) rec.push(`Your writing sample looks closer to ${writing.estimate}: practise the writing mock tasks and ask a teacher for feedback.`);
  rec.push(`Start with the ${cefr === 'C2' ? 'C1' : cefr} lessons in Learn, then take a mock exam to practise exam-style tasks.`);
  rec.push('Send a Speaking task to a teacher: speaking is not scored automatically.');
  const limitations = [
    'This is an estimate. LEVEL UP questions have expert-assigned difficulty but have not been statistically calibrated with real candidates.',
    'The overall level is based on grammar, vocabulary, reading and listening questions. Writing and Speaking are reported separately.',
    'Speaking is not assessed automatically. Only a teacher can give a Speaking score.'
  ];
  if (belowA1) limitations.unshift('Fewer than the required A1 answers were correct, so A1 is shown as a starting point rather than a confirmed level.');
  if (shortTest) limitations.unshift(`Only ${n} questions were answered; the estimate needs at least ${RULES.minItems}.`);
  return { v: 2, cefr, belowA1, confidence, confidenceNote, nearNext, skills, writing, byLevel, strengths, weaknesses, recommendations: rec, limitations, items: n, skippedListening };
}

// ------------------------------------------------------------------ vocabulary profile
// Which LEVEL UP topic words the learner used, grouped by the level where each word is first taught.
// It describes the words in this text only; it is not a measure of the learner's overall level.
export interface VocabProfile { found: Record<Cefr, string[]>; estimate: Cefr | null; suggest: string[]; unclear: string[] }
const IRREG: Record<string, string[]> = {
  go: ['went', 'gone', 'goes'], do: ['did', 'done', 'does'], have: ['had', 'has'], get: ['got', 'gotten'], take: ['took', 'taken'],
  make: ['made'], give: ['gave', 'given'], come: ['came'], bring: ['brought'], catch: ['caught'], fall: ['fell', 'fallen'],
  keep: ['kept'], feed: ['fed'], lose: ['lost'], win: ['won'], hold: ['held'], lend: ['lent'], draw: ['drew', 'drawn'],
  overcome: ['overcame'], run: ['ran'], set: ['set'], put: ['put'], cut: ['cut'], read: ['read'], spell: ['spelt'], drive: ['drove', 'driven'],
  ride: ['rode', 'ridden'], swim: ['swam', 'swum'], pay: ['paid'], buy: ['bought'], find: ['found'], begin: ['began', 'begun'],
  stick: ['stuck'], sleep: ['slept'], leave: ['left'], fly: ['flew', 'flown'], choose: ['chose', 'chosen'], speak: ['spoke', 'spoken'],
  undermine: ['undermined'], underpin: ['underpinned'], outweigh: ['outweighed'], split: ['split'], lay: ['laid'], sell: ['sold']
};
const VOWEL = /[aeiou]/;
// British spelling is taught; the common American spelling is also recognised.
function spellings(w: string): string[] {
  const out = new Set([w]);
  if (/our/.test(w) && !/^(our|four|hour|pour|tour|your|sour)/.test(w)) out.add(w.replace(/our/g, 'or'));
  if (/is(e|ed|es|ing|ation|ations)$/.test(w) && w.length > 5) out.add(w.replace(/is(e|ed|es|ing|ation|ations)$/, 'iz$1'));
  if (/yse$/.test(w)) out.add(w.replace(/yse$/, 'yze'));
  if (/[^aeiou]tre$/.test(w)) out.add(w.replace(/tre$/, 'ter'));
  if (w === 'practise') out.add('practice');
  if (w === 'grey') out.add('gray');
  if (w.includes('ageing')) out.add(w.replace('ageing', 'aging'));
  return [...out];
}
// Regular and common irregular forms of one word: plural, -s, -ed, -ing, comparative-free.
function forms(w: string): string[] {
  const out = new Set<string>();
  for (const b of spellings(w)) {
    out.add(b); out.add(b + 's'); (IRREG[b] || []).forEach(x => out.add(x));
    if (/(s|x|z|ch|sh|o)$/.test(b)) out.add(b + 'es');
    if (/[^aeiou]y$/.test(b)) { const st = b.slice(0, -1); out.add(st + 'ies'); out.add(st + 'ied'); out.add(b + 'ing'); }
    else if (/e$/.test(b)) { out.add(b + 'd'); out.add(b.slice(0, -1) + 'ing'); }
    else {
      out.add(b + 'ed'); out.add(b + 'ing');
      // travel → travelled / travelling (British) and traveled / traveling (American); stop → stopped
      if (/[^aeiou][aeiou][bdgklmnprt]$/.test(b) && VOWEL.test(b)) { const d = b + b.slice(-1); out.add(d + 'ed'); out.add(d + 'ing'); }
    }
  }
  return [...out];
}
const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// A phrase counts with any form of its first word (the verb in "give up") or its last word (the noun in "bus stop").
function phraseRe(p: string): RegExp {
  const t = p.split(' ');
  const alt = t.length === 1 ? forms(t[0]).map(esc)
    : [...forms(t[0]).map(f => [f, ...t.slice(1)].map(esc).join('\\s+')), [...t.slice(0, -1), ''].map(esc).join('\\s+') + '(?:' + forms(t[t.length - 1]).map(esc).join('|') + ')'];
  return new RegExp("(?:^|[^a-z'-])(?:" + alt.join('|') + ")(?![a-z'-])", 'i');
}
const VOCAB_RE: [Cefr, string, string, RegExp][] = CEFR.flatMap(l => Object.entries(VOCAB_BY_LEVEL[l]).flatMap(([topic, ws]) =>
  ws.map(w => [l, topic, w, phraseRe(w)] as [Cefr, string, string, RegExp])));
const SENSE_RE = SENSE_WORDS.map(sw => ({ ...sw, re: phraseRe(sw.word) }));
export function vocabProfile(text: string, level: Cefr, context = ''): VocabProfile {
  const t = ' ' + text.toLowerCase().replace(/[’]/g, "'") + ' ';
  const found = Object.fromEntries(CEFR.map(l => [l, [] as string[]])) as Record<Cefr, string[]>;
  const all = new Set<string>();
  // words with several meanings are handled below, sentence by sentence
  for (const [l, , w, re] of VOCAB_RE) if (!SENSE_SET.has(w) && re.test(t)) { found[l].push(w); all.add(w); }
  const unclear: string[] = [];
  const sentences = text.replace(/[’]/g, "'").split(/[.!?;:]+\s+|\n+/).filter(x => x.trim());
  for (const sw of SENSE_RE) {
    for (const sent of sentences) {
      if (!sw.re.test(' ' + sent + ' ')) continue;
      all.add(sw.word);
      const hits = sw.senses.filter(se => se.cues.some(c => c.test(sent)));
      if (hits.length === 1) { const label = `${sw.word} (${hits[0].meaning})`; if (!found[hits[0].level].includes(label)) found[hits[0].level].push(label); }
      else if (!unclear.includes(sw.word)) unclear.push(sw.word);
    }
  }
  // a word whose meaning was clear in one sentence is not also listed as unclear
  const clear = new Set(CEFR.flatMap(l => found[l]).map(x => x.split(' (')[0]));
  for (let i = unclear.length - 1; i >= 0; i--) if (clear.has(unclear[i])) unclear.splice(i, 1);
  // Only a level with at least two different words counts: one advanced word can be luck or copied from the task.
  let est = -1;
  for (let i = CEFR.length - 1; i >= 0 && est < 0; i--) if (found[CEFR[i]].length >= 2) est = i;
  // Suggestions: words of the learner's own level from the topic closest to this task and text.
  const STOP = new Set(['about', 'your', 'with', 'that', 'this', 'have', 'from', 'what', 'they', 'there', 'their', 'would', 'write', 'words', 'which', 'some', 'more', 'will', 'when', 'were', 'been', 'also', 'into', 'like',
    'friend', 'friends', 'time', 'make', 'think', 'online', 'people', 'good', 'other', 'english', 'level', 'example', 'give', 'reasons', 'should']);
  const cut = (w: string) => w.slice(0, 5);
  const ctxText = ' ' + (context + ' ' + text).toLowerCase() + ' ';
  const ctxWords = new Set(((context + ' ' + text).toLowerCase().match(/[a-z']{4,}/g) || []).filter(w => !STOP.has(w)).map(cut));
  const topics = Object.entries(VOCAB_BY_LEVEL[level]);
  const score = (id: string) => {
    const [title, words] = (TOPIC_KEYS[id] || '|').split('|');
    const set = (x: string) => new Set(x.split(' ').filter(w => w.length >= 4 && !STOP.has(w)).map(cut));
    const ti = set(title), wo = set(words); let n = 0;
    ctxWords.forEach(w => { n += ti.has(w) ? 3 : wo.has(w) ? 1 : 0; });
    // whole phrases from the topic that appear in the task ("get up", "have breakfast") are strong evidence
    for (const w of (VOCAB_BY_LEVEL[level][id] || [])) if (w.includes(' ') && ctxText.includes(w)) n += 2;
    return n;
  };
  // Opinion and argument topics are useful for any writing task: use them when no topic clearly matches.
  const general = (id: string) => /opinion|argument|debate|critical|discussion|essay/.test(id) ? 1 : 0;
  const ranked = topics.map(([id, ws]) => ({ id, ws, sc: score(id) })).sort((a, b) => b.sc - a.sc || general(b.id) - general(a.id) || a.id.localeCompare(b.id));
  if (ranked.length && ranked[0].sc < 2) ranked.sort((a, b) => general(b.id) - general(a.id) || b.sc - a.sc);
  const usable = (w: string) => !all.has(w) && w.split(' ').length <= 3;
  const suggest: string[] = [];
  const pick = (ws: string[], max = 6) => { for (const w of ws) if (suggest.length < max && usable(w) && !suggest.includes(w)) suggest.push(w); };
  // up to three words from each of the two closest topics, so one wrong guess does not fill the list
  if (ranked.length) pick(ranked[0].ws, 3);
  if (ranked.length > 1 && ranked[1].sc > 0) pick(ranked[1].ws, 6);
  if (ranked.length) pick(ranked[0].ws, 6);
  if (suggest.length < 6) { const flat = topics.flatMap(([, ws]) => ws); const k = text.length % Math.max(1, flat.length); pick([...flat.slice(k), ...flat.slice(0, k)]); }
  return { found, estimate: est >= 0 ? CEFR[est] : null, suggest: suggest.slice(0, 6), unclear };
}
