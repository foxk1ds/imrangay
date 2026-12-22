// LEVEL UP Speaking · Language Evaluation Engine (from the words) and Feedback Engine (one report from all engines).
// Pure functions, tested in scripts/check-speaking.ts. Two strict rules:
//  1. Pronunciation comes only from the original audio: a pronunciation service (phonemes, words, prosody) or, without one,
//     nothing at all. A transcript can be auto-corrected by speech recognition, so it is never evidence of good pronunciation.
//  2. Pauses, repetitions and self-corrections are fluency, never pronunciation errors. An accent is not an error: the
//     pronunciation score is led by intelligibility, and the reference accent (en-GB or en-US) is only a learning model.
import { findErrors } from '../grammar';
import { VOCAB_BY_LEVEL } from '../vocabLevels';
import { CEFR, DRILLS, type Cefr, type Scenario } from './data';
import type { AudioStats } from './audio';

export type Source = 'service' | 'audio' | 'words' | 'ai' | 'none';
export interface Score { value: number | null; source: Source; note: string }
export interface Turn { who: 'ai' | 'me'; text: string; t: number; ms?: number; typed?: boolean; confidence?: number | null }

/** Shape of a pronunciation-service result after api/_speaking.js normalised it (Azure today; another adapter must give the same). */
export interface PronWord { word: string; accuracy: number | null; error: string; phonemes: { p: string; accuracy: number | null }[] }
export interface PronResult {
  provider: string; locale: string; scripted: boolean; recognized: string; confidence: number | null;
  scores: { accuracy: number | null; fluency: number | null; completeness: number | null; prosody: number | null; pron: number | null };
  words: PronWord[]; seconds: number;
}

// ---------------------------------------------------------------- words
const WORD_LEVEL = (() => {
  const m = new Map<string, Cefr>();
  for (const l of CEFR) for (const list of Object.values(VOCAB_BY_LEVEL[l] || {})) for (const w of list) { const k = w.toLowerCase(); if (!m.has(k)) m.set(k, l); }
  return m;
})();
export const words = (t: string) => (t.toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/g) || []);
const FILLERS = /\b(um+|uh+|er+m?|erm|hmm+|ah+)\b/gi;
const SOFT_FILLERS = /\b(you know|i mean|kind of|sort of)\b/gi;
/** Repetitions ("I I went", "the the"), self-corrections ("I go- I went", "he have, sorry, he has") and false starts ("I wa- I was"). */
export function disfluency(text: string) {
  const t = ` ${text.toLowerCase()} `;
  const fillers = (t.match(FILLERS) || []).length, soft = (t.match(SOFT_FILLERS) || []).length;
  const reps = [...t.matchAll(/\b([a-z']+)(?:\s*,?\s+\1\b)+/g)].filter(m => !/^(very|so|really|no|ha|bye|that|had)$/.test(m[1])).length;
  const selfCorr = (t.match(/\b(sorry|i mean|no wait|rather|i meant)\b[, ]/g) || []).length + (t.match(/\b[a-z]+-\s+[a-z]+/g) || []).length;
  const falseStarts = (t.match(/\b[a-z]{1,4}-(?=\s)/g) || []).length;
  return { fillers, soft, reps, selfCorr, falseStarts };
}
const LINKERS = /\b(because|so|but|although|though|however|first|then|finally|also|for example|for instance|on the other hand|in addition|moreover|whereas|while|as a result|therefore|that'?s why|in my opinion|i think|i believe|personally|to sum up|overall|which means)\b/gi;
const COMPLEX = [
  { re: /\b(although|though|whereas|while|unless|even if|as long as)\b/i, name: 'contrast or condition clause' },
  { re: /\b(which|who|whose|where|that)\s+[a-z]+/i, name: 'relative clause' },
  { re: /\bif\b.{1,90}?\b(would|will|could|might)\b/i, name: 'conditional' },
  { re: /\b(have|has|had)\s+(been|[a-z]+ed|gone|done|seen|made|taken|written|known|got|given|met|become)\b/i, name: 'perfect tense' },
  { re: /\b(is|are|was|were|been|be)\s+([a-z]+ed|made|done|seen|built|written|known|given|taken)\b/i, name: 'passive' },
  { re: /\b(should|could|might|must|would)\s+(have\s+)?[a-z]+/i, name: 'modal verb' },
  { re: /\b(used to|be used to|get used to)\b/i, name: 'used to' },
  { re: /\b(not only|the more|no sooner|hardly|rarely)\b/i, name: 'advanced structure' }
];
const IDIOMS = /\b(piece of cake|on the other hand|at the end of the day|in the long run|it goes without saying|to be honest|a big deal|make up my mind|keep in touch|look forward to|get on (well )?with|take part in|come up with|turn out|it depends on|from my point of view|as far as i know)\b/gi;
/** Moving-average type–token ratio over windows of 25 words (stable for short answers, unlike a plain type–token ratio). */
export function mattr(ws: string[], win = 25): number | null {
  if (ws.length < 10) return null;
  if (ws.length <= win) return new Set(ws).size / ws.length;
  let s = 0, n = 0; for (let i = 0; i + win <= ws.length; i++) { s += new Set(ws.slice(i, i + win)).size / win; n++; }
  return s / n;
}
export function lexicalProfile(ws: string[]) {
  const counts: Record<Cefr, number> = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0, C2: 0 }; const advanced: string[] = [];
  for (const w of ws) { const l = WORD_LEVEL.get(w); if (l) { counts[l]++; if (l >= 'B2' && !advanced.includes(w)) advanced.push(w); } }
  const known = Object.values(counts).reduce((a, b) => a + b, 0);
  return { counts, known, advanced, highShare: known ? (counts.B2 + counts.C1 + counts.C2) / known : 0 };
}
const SPOKEN_SKIP = new Set(['capital', 'i-small', 'proper', 'spelling', 'twice']); // writing conventions, and "twice" is a repetition
export function grammarIn(turns: Turn[]) {
  const out: { said: string; better?: string; why: string; rule: string }[] = [];
  for (const t of turns) {
    const all = findErrors(t.text).filter(f => !SPOKEN_SKIP.has(f.rule)).map(f => ({ f, said: sentenceAround(t.text, f.at) }));
    // the corrected sentence has EVERY correction in it, so it never shows a second mistake as an example of good English
    for (const { f, said } of all) { const better = all.filter(x => x.said === said && x.f.fix).reduce((s, x) => replaceAt(s, x.f.found, x.f.fix as string), said); out.push({ said, better: better !== said ? better : undefined, why: f.why, rule: f.rule }); }
  }
  return out.filter((x, i, a) => a.findIndex(y => y.said === x.said && y.rule === x.rule) === i);
}
function sentenceAround(text: string, at: number) {
  const s = text.lastIndexOf('.', at - 1) + 1, e0 = text.slice(at).search(/[.!?]/), e = e0 < 0 ? text.length : at + e0 + 1;
  return text.slice(s, e).trim().slice(0, 160);
}
const replaceAt = (s: string, found: string, fix: string) => s.replace(found, fix);
const clamp = (x: number, a = 0, b = 100) => Math.max(a, Math.min(b, x));
const half = (x: number) => Math.round(x * 2) / 2;

export interface LanguageResult {
  words: number; turns: number; meanTurn: number; wpm: number | null; diversity: number | null; lex: ReturnType<typeof lexicalProfile>;
  grammar: ReturnType<typeof grammarIn>; errorFreeShare: number; complex: string[]; linkers: string[]; idioms: string[]; dis: ReturnType<typeof disfluency>;
  cefr: { level: Cefr; confidence: 'low' | 'medium' | 'high'; why: string[] };
}
/** Language analysis of the learner's own turns. `speechSeconds` comes from the audio when available (more honest than turn time). */
export function analyseLanguage(turns: Turn[], speechSeconds: number | null): LanguageResult {
  const mine = turns.filter(t => t.who === 'me' && t.text.trim());
  const all = mine.map(t => t.text).join(' '), ws = words(all);
  const sentences = mine.flatMap(t => t.text.split(/[.!?]+/).map(x => x.trim()).filter(x => x.split(/\s+/).length >= 3));
  const g = grammarIn(mine), bad = new Set(g.map(x => x.said));
  const errorFreeShare = sentences.length ? sentences.filter(s => ![...bad].some(b => b.includes(s.slice(0, 30)))).length / sentences.length : 0;
  const complex = COMPLEX.filter(c => mine.some(t => c.re.test(t.text))).map(c => c.name);
  const linkers = Array.from(new Set((all.match(LINKERS) || []).map(x => x.toLowerCase())));
  const idioms = Array.from(new Set((all.match(IDIOMS) || []).map(x => x.toLowerCase())));
  const lex = lexicalProfile(ws), diversity = mattr(ws), dis = disfluency(all);
  const meanTurn = mine.length ? ws.length / mine.length : 0;
  const wpm = speechSeconds && speechSeconds >= 2 ? Math.round(ws.length / (speechSeconds / 60)) : null;
  // CEFR estimate: points from length of turns, range of structures, vocabulary level, accuracy and linking. Not a test result.
  let p = 0; const why: string[] = [];
  p += meanTurn >= 40 ? 3 : meanTurn >= 22 ? 2.2 : meanTurn >= 12 ? 1.4 : meanTurn >= 6 ? 0.7 : 0;
  p += Math.min(2.2, complex.length * 0.45);
  p += lex.highShare >= 0.25 ? 1.6 : lex.highShare >= 0.12 ? 1 : lex.highShare >= 0.05 ? 0.5 : 0;
  p += (diversity || 0) >= 0.8 ? 0.8 : (diversity || 0) >= 0.7 ? 0.5 : 0.2;
  p += errorFreeShare >= 0.85 ? 1.2 : errorFreeShare >= 0.65 ? 0.7 : errorFreeShare >= 0.4 ? 0.3 : 0;
  p += Math.min(1, linkers.length * 0.2) + Math.min(0.6, idioms.length * 0.3);
  const level = CEFR[Math.max(0, Math.min(5, Math.floor(p / 1.6)))];
  why.push(`about ${Math.round(meanTurn)} words per answer`, complex.length ? `structures: ${complex.join(', ')}` : 'mostly simple sentences', `${Math.round(errorFreeShare * 100)}% of longer sentences without a detected mistake`);
  if (lex.advanced.length) why.push(`B2+ words: ${lex.advanced.slice(0, 5).join(', ')}`);
  const confidence = ws.length < 60 ? 'low' : ws.length < 180 ? 'medium' : 'high';
  return { words: ws.length, turns: mine.length, meanTurn, wpm, diversity, lex, grammar: g, errorFreeShare, complex, linkers, idioms, dis, cefr: { level, confidence, why } };
}

// ---------------------------------------------------------------- pronunciation (only from the audio)
const PH_TIPS: [RegExp, string][] = [[/^(th|dh|θ|ð)$/i, 'th'], [/^(w|v)$/i, 'w-v'], [/^(ih|iy|ɪ|i)$/i, 'i-ii'], [/^(ae|eh|æ|e)$/i, 'ae-e'], [/^(hh|h)$/i, 'h'], [/^(ng|ŋ)$/i, 'ng'], [/^(ax|ə)$/i, 'schwa']];
/** Merges the per-utterance service results; null when no service result exists. */
export function mergePron(list: PronResult[]): PronResult | null {
  const ok = list.filter(Boolean); if (!ok.length) return null;
  const avg = (k: keyof PronResult['scores']) => { const v = ok.map(r => [r.scores[k], r.seconds] as const).filter(x => x[0] !== null) as [number, number][]; const w = v.reduce((a, x) => a + (x[1] || 1), 0); return v.length ? Math.round(v.reduce((a, x) => a + x[0] * (x[1] || 1), 0) / w) : null; };
  const conf = ok.map(r => r.confidence).filter((x): x is number => x !== null);
  return { provider: ok[0].provider, locale: ok[0].locale, scripted: ok.every(r => r.scripted), recognized: ok.map(r => r.recognized).join(' '), confidence: conf.length ? conf.reduce((a, b) => a + b, 0) / conf.length : null,
    scores: { accuracy: avg('accuracy'), fluency: avg('fluency'), completeness: avg('completeness'), prosody: avg('prosody'), pron: avg('pron') }, words: ok.flatMap(r => r.words), seconds: ok.reduce((a, r) => a + r.seconds, 0) };
}
/** Intelligibility first: how many words a listener can recognise. Fine phoneme accuracy counts less, so an accent alone does not lower the score. */
export function pronunciationScore(p: PronResult | null): Score {
  if (!p) return { value: null, source: 'none', note: 'Not measured yet. Pronunciation is never judged from the text.' };
  const scored = p.words.filter(w => w.accuracy !== null);
  const clear = scored.length ? scored.filter(w => (w.accuracy as number) >= 50 && w.error !== 'Omission').length / scored.length : null;
  const intel = clear === null ? null : clear * 100;
  const parts: [number | null, number][] = [[intel, 0.5], [p.scores.accuracy, 0.3], [p.scores.prosody, 0.2]];
  const use = parts.filter(x => x[0] !== null) as [number, number][];
  const value = use.length ? Math.round(use.reduce((a, x) => a + x[0] * x[1], 0) / use.reduce((a, x) => a + x[1], 0)) : null;
  const low = (p.confidence !== null && p.confidence < 0.6) || p.seconds < 8;
  return { value, source: 'service', note: `${p.provider} (${p.locale}, ${p.scripted ? 'reading a given text' : 'free speech'}): ${intel === null ? '' : `${Math.round(intel)}% of words clearly understandable; `}sound accuracy ${p.scores.accuracy ?? '—'}${p.scores.prosody !== null ? `, intonation ${p.scores.prosody}` : ' (intonation is measured only with en-US)'}.${low ? ' Approximate: short or unclear recording.' : ''}` };
}
export function pronunciationPractice(p: PronResult | null) {
  if (!p) return [] as { word: string; issue: string; tip: string; example: string; drill?: string }[];
  const weak = p.words.filter(w => w.accuracy !== null && (w.accuracy as number) < 60 && w.error !== 'Omission' && w.word.length > 1);
  const seen = new Set<string>(), out: { word: string; issue: string; tip: string; example: string; drill?: string }[] = [];
  for (const w of weak.sort((a, b) => (a.accuracy as number) - (b.accuracy as number))) {
    if (seen.has(w.word.toLowerCase())) continue; seen.add(w.word.toLowerCase());
    const ph = w.phonemes.filter(x => x.accuracy !== null).sort((a, b) => (a.accuracy as number) - (b.accuracy as number))[0];
    const drillId = ph ? PH_TIPS.find(([re]) => re.test(ph.p))?.[1] : undefined, drill = DRILLS.find(d => d.id === drillId);
    out.push({ word: w.word, issue: ph && (ph.accuracy as number) < 60 ? `the sound “${ph.p}” scored ${ph.accuracy}/100 (word ${w.accuracy}/100)` : `word accuracy ${w.accuracy}/100`,
      tip: drill ? drill.tip : 'Listen to the model and repeat the word slowly, then at normal speed.', example: drill ? drill.text : w.word, drill: drill?.id });
    if (out.length >= 6) break;
  }
  return out;
}
/** Words that the service heard differently from the reference text, while the transcript looked fine: proof that text alone is not enough. */
export function hiddenMistakes(p: PronResult | null) {
  return p ? p.words.filter(w => w.error === 'Mispronunciation' && (w.accuracy ?? 100) < 60).map(w => w.word) : [];
}

// ---------------------------------------------------------------- fluency (audio timing + disfluency from the words)
export function fluencyScore(a: AudioStats | null, lang: LanguageResult, p: PronResult | null): Score {
  const perMin = a && a.speechSeconds >= 2 ? 60 / a.speechSeconds : null;
  const parts: string[] = []; let s = 70;
  if (a && a.speechSeconds >= 2) {
    const longPm = a.longPauses * (perMin as number), wpm = lang.wpm || 0;
    s += wpm >= 150 ? 6 : wpm >= 110 ? 12 : wpm >= 80 ? 4 : wpm ? -10 : 0;
    s -= Math.min(25, longPm * 6);
    s += a.speechRatio >= 0.75 ? 6 : a.speechRatio >= 0.6 ? 0 : -8;
    parts.push(`${wpm ? `${wpm} words per minute; ` : ''}pauses over 1 s: ${a.longPauses} (longest ${a.longestPause.toFixed(1)} s)`);
  } else parts.push('no audio timing (typed answers or the recording was too short)');
  const d = lang.dis, per100 = lang.words ? 100 / lang.words : 0;
  s -= Math.min(12, (d.fillers + d.reps) * per100 * 2);
  if (d.fillers || d.reps || d.selfCorr) parts.push(`fillers: ${d.fillers}, repetitions: ${d.reps}, self-corrections: ${d.selfCorr} (speech recognition may drop some of them)`);
  if (p && p.scores.fluency !== null) { s = s * 0.5 + p.scores.fluency * 0.5; parts.push(`service fluency ${p.scores.fluency}`); }
  s += Math.min(6, lang.linkers.length * 1.5);
  return { value: a || p ? Math.round(clamp(s)) : (lang.words >= 30 ? Math.round(clamp(s - 10)) : null), source: p ? 'service' : a ? 'audio' : 'words', note: parts.join('; ') + '. Pauses and repetitions are fluency, not pronunciation.' };
}

// ---------------------------------------------------------------- IELTS-style bands (unofficial)
export interface Band { key: string; band: number | null; why: string; examples: string[] }
export function ieltsBands(lang: LanguageResult, flu: Score, pron: Score, turns: Turn[]): { bands: Band[]; overall: number | null; note: string } {
  const mine = turns.filter(t => t.who === 'me').map(t => t.text);
  const quote = (re: RegExp) => mine.map(t => t.match(new RegExp(`[^.!?]*${re.source}[^.!?]*[.!?]?`, 'i'))?.[0]?.trim()).filter(Boolean).slice(0, 2) as string[];
  const toBand = (v: number | null) => v === null ? null : half(clamp(2 + v / 100 * 7, 1, 9));
  const fcBand = flu.value === null ? null : half(clamp(toBand(flu.value)! + (lang.meanTurn >= 35 ? 0.5 : lang.meanTurn < 10 ? -1 : 0), 1, 9));
  const lexV = clamp(35 + (lang.diversity || 0.5) * 40 + lang.lex.highShare * 120 + lang.idioms.length * 4);
  const lrBand = lang.words >= 30 ? toBand(lexV) : null;
  const graV = clamp(25 + lang.errorFreeShare * 45 + lang.complex.length * 6);
  const graBand = lang.words >= 30 ? toBand(graV) : null;
  const pBand = toBand(pron.value);
  const bands: Band[] = [
    { key: 'fc', band: fcBand, why: flu.note, examples: quote(LINKERS).length ? quote(LINKERS) : [] },
    { key: 'lr', band: lrBand, why: `variety: ${lang.diversity ? Math.round(lang.diversity * 100) + '%' : '—'}; ${Math.round(lang.lex.highShare * 100)}% of level-listed words are B2 or higher${lang.idioms.length ? `; idiomatic: ${lang.idioms.join(', ')}` : ''}.`, examples: lang.lex.advanced.slice(0, 4) },
    { key: 'gra', band: graBand, why: `${Math.round(lang.errorFreeShare * 100)}% of longer sentences without a detected mistake; structures: ${lang.complex.join(', ') || 'mostly simple sentences'}.`, examples: lang.grammar.slice(0, 2).map(g => `“${g.said}” → ${g.better ? `“${g.better}”` : g.why}`) },
    { key: 'p', band: pBand, why: pron.note, examples: [] }
  ];
  const have = bands.filter(b => b.band !== null) as (Band & { band: number })[];
  const overall = have.length === 4 ? Math.round(have.reduce((a, b) => a + b.band, 0) / 4 * 2) / 2 : null;
  return { bands, overall, note: overall === null ? 'Overall band not given: at least one criterion could not be measured (usually Pronunciation, which is not switched on yet).' : 'Unofficial practice estimate in the IELTS format. It is not an IELTS result and is not endorsed by IELTS.' };
}

// ---------------------------------------------------------------- missions
export function missionsDone(sc: Scenario, turns: Turn[]) {
  const mine = turns.filter(t => t.who === 'me' && words(t.text).length >= 2).map(t => t.text);
  return sc.missions.map(m => ({ id: m.id, text: m.text, done: mine.some(t => m.cues.some(re => re.test(t))) }));
}

// ---------------------------------------------------------------- Feedback Engine
export interface Report {
  v: 1; id: string; mode: 'conversation' | 'ielts' | 'situation' | 'pronunciation'; title: string; level: Cefr; at: number; seconds: number;
  overall: number | null; cefr: LanguageResult['cefr']; scores: Record<'pronunciation' | 'fluency' | 'grammar' | 'vocabulary' | 'coherence' | 'task', Score>;
  ielts?: ReturnType<typeof ieltsBands>; missions?: { id: string; text: string; done: boolean }[];
  didWell: string[]; mistakes: { said: string; better?: string; why: string }[]; practice: ReturnType<typeof pronunciationPractice>;
  betterWays: { said: string; better: string }[]; vocabulary: string[]; next: string[]; limits: string[]; audio: AudioStats | null; ai?: boolean;
}
const UPGRADES: [RegExp, string, Cefr][] = [
  [/\bvery good\b/i, 'excellent / really impressive', 'B1'], [/\bvery bad\b/i, 'terrible / really disappointing', 'B1'], [/\bvery big\b/i, 'huge / enormous', 'A2'],
  [/\ba lot of\b/i, 'plenty of / a great deal of', 'B2'], [/\bi think\b.*\bi think\b/i, 'In my view… / I\'d say…', 'B1'], [/\bgood\b/i, 'useful / helpful / enjoyable (be more precise)', 'B2'],
  [/\bbecause\b.*\bbecause\b.*\bbecause\b/i, 'since / as / that\'s why', 'B1'], [/\bthing(s)?\b/i, 'a more exact noun: issue, idea, item, problem', 'B2'], [/\bget\b/i, 'receive / become / obtain (depending on meaning)', 'C1']
];
export function buildReport(x: { id: string; mode: Report['mode']; title: string; level: Cefr; turns: Turn[]; seconds: number; audio: AudioStats | null; pron: PronResult | null; scenario?: Scenario; ai?: { didWell?: string[]; mistakes?: { said: string; better?: string; why: string }[]; betterWays?: { said: string; better: string }[]; vocabulary?: string[]; next?: string[]; coherence?: number; task?: number } | null }): Report {
  const lang = analyseLanguage(x.turns, x.audio ? x.audio.speechSeconds : null);
  const pron = pronunciationScore(x.pron), flu = fluencyScore(x.audio, lang, x.pron);
  const enough = lang.words >= 25;
  const grammar: Score = enough ? { value: Math.round(clamp(30 + lang.errorFreeShare * 55 + lang.complex.length * 4)), source: 'words', note: `mistakes found by the automatic check: ${lang.grammar.length}; structures: ${lang.complex.join(', ') || 'simple sentences'}.` } : { value: null, source: 'none', note: 'Too few words to judge.' };
  const vocabulary: Score = enough ? { value: Math.round(clamp(30 + (lang.diversity || 0.5) * 40 + lang.lex.highShare * 100 + lang.idioms.length * 4)), source: 'words', note: `words: ${lang.words}; variety: ${lang.diversity ? Math.round(lang.diversity * 100) + '%' : '—'}.` } : { value: null, source: 'none', note: 'Too few words to judge.' };
  const coherence: Score = x.ai && typeof x.ai.coherence === 'number' ? { value: Math.round(clamp(x.ai.coherence)), source: 'ai', note: 'AI estimate of how well your ideas were connected.' }
    : enough ? { value: Math.round(clamp(45 + lang.linkers.length * 7 + Math.min(20, lang.meanTurn))), source: 'words', note: `Linking words used: ${lang.linkers.slice(0, 6).join(', ') || 'none'}.` } : { value: null, source: 'none', note: 'Too few words to judge.' };
  const missions = x.scenario ? missionsDone(x.scenario, x.turns) : undefined;
  const task: Score = missions ? { value: Math.round(missions.filter(m => m.done).length / missions.length * 100), source: 'words', note: `${missions.filter(m => m.done).length} of ${missions.length} missions completed.` }
    : x.ai && typeof x.ai.task === 'number' ? { value: Math.round(clamp(x.ai.task)), source: 'ai', note: 'AI estimate of how fully you answered.' }
    : lang.turns ? { value: Math.round(clamp(40 + Math.min(40, lang.meanTurn * 1.5) + Math.min(20, lang.turns * 3))), source: 'words', note: `${lang.turns} answers, about ${Math.round(lang.meanTurn)} words each.` } : { value: null, source: 'none', note: 'No answers.' };
  const scores = { pronunciation: pron, fluency: flu, grammar, vocabulary, coherence, task };
  const vals = Object.values(scores).map(s => s.value).filter((v): v is number => v !== null);
  const overall = vals.length >= 3 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  const didWell: string[] = [];
  if (lang.complex.length >= 2) didWell.push(`You used a range of structures: ${lang.complex.slice(0, 3).join(', ')}.`);
  if (lang.linkers.length >= 3) didWell.push(`You linked your ideas with ${lang.linkers.slice(0, 4).map(l => `“${l}”`).join(', ')}.`);
  if (lang.lex.advanced.length) didWell.push(`Good words for your level: ${lang.lex.advanced.slice(0, 5).join(', ')}.`);
  if (x.audio && x.audio.longPauses === 0 && x.audio.speechSeconds > 10) didWell.push('You spoke without long pauses.');
  if (missions && missions.every(m => m.done)) didWell.push('You completed every mission of the situation.');
  if (lang.meanTurn >= 15) didWell.push('Your answers were developed, not just one or two words.');
  if (!didWell.length && lang.turns) didWell.push('You kept the conversation going in English. That is the first step.');
  const betterWays: { said: string; better: string }[] = [];
  for (const g of lang.grammar) if (g.better && betterWays.length < 4 && !betterWays.some(b => b.said === g.said)) betterWays.push({ said: g.said, better: g.better });
  const mine = x.turns.filter(t => t.who === 'me').map(t => t.text).join(' ');
  const vocabulary2: string[] = [];
  for (const [re, alt, min] of UPGRADES) if (re.test(mine) && CEFR.indexOf(x.level) >= CEFR.indexOf(min) && vocabulary2.length < 4) vocabulary2.push(`Instead of “${(mine.match(re) || [''])[0].slice(0, 40)}”: ${alt}`);
  if (x.scenario) for (const ph of x.scenario.phrases) if (!mine.toLowerCase().includes(ph.toLowerCase().slice(0, 12)) && vocabulary2.length < 7) vocabulary2.push(ph);
  const next: string[] = [];
  if (lang.grammar.length) next.push(`Grammar: ${lang.grammar[0].why}`);
  if (x.audio && x.audio.longPauses >= 2) next.push('Fluency: prepare two or three starter phrases (“That’s a good question…”, “Let me think…”) to fill a pause in English.');
  if (lang.meanTurn < 12 && lang.turns) next.push('Develop each answer: give a reason and an example (“because…, for example…”).');
  if (missions) for (const m of missions.filter(m => !m.done).slice(0, 2)) next.push(`Mission to repeat: ${m.text}.`);
  const practice = pronunciationPractice(x.pron);
  if (practice.length) next.push(`Pronunciation: practise ${practice.slice(0, 3).map(p => `“${p.word}”`).join(', ')} in Pronunciation & Fluency.`);
  if (!next.length) next.push(`Try a harder task at ${CEFR[Math.min(5, CEFR.indexOf(x.level) + 1)]}.`);
  const limits: string[] = [];
  if (!x.pron) limits.push('Pronunciation was not measured: this feature is not switched on yet. Pace and pauses come from your recording; sounds and stress are not scored.');
  if (x.pron && !x.pron.scores.prosody) limits.push('Intonation (prosody) is measured by the service only with the American (en-US) model.');
  if (lang.cefr.confidence === 'low') limits.push('The CEFR estimate is uncertain: speak for longer for a more reliable estimate.');
  if (x.turns.some(t => t.typed)) limits.push('Some answers were typed: they count for language, not for fluency or pronunciation.');
  limits.push('Speech recognition can correct or miss words, so the transcript may differ from what you said. Grammar is checked by rules that find common mistakes only.');
  const ai = x.ai || null;
  return { v: 1, id: x.id, mode: x.mode, title: x.title, level: x.level, at: Date.now(), seconds: Math.round(x.seconds), overall, cefr: lang.cefr, scores,
    ielts: x.mode === 'ielts' ? ieltsBands(lang, flu, pron, x.turns) : undefined, missions,
    didWell: [...(ai?.didWell || []), ...didWell].slice(0, 5), mistakes: [...(ai?.mistakes || []), ...lang.grammar.map(g => ({ said: g.said, better: g.better, why: g.why }))].slice(0, 6), practice,
    betterWays: [...(ai?.betterWays || []), ...betterWays].slice(0, 5), vocabulary: [...(ai?.vocabulary || []), ...vocabulary2].slice(0, 8), next: [...(ai?.next || []), ...next].slice(0, 5), limits, audio: x.audio, ai: !!ai };
}
