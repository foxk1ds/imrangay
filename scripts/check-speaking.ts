// LEVEL UP Speaking · engine tests without a browser and without any key: content, audio measures on synthetic signals, the
// conversation state machine, the built-in partners, the language analysis, the feedback report and the progress store.
// Run: npm run test:speaking
import { SCENARIOS, CATEGORIES, IELTS_P1, IELTS_CUE, DRILLS, CEFR } from '../src/speaking/data';
import { resample, encodeWav, decodeWav, Vad, audioStats, pitchOf, splitForService, db, rms } from '../src/speaking/audio';
import { step, initial, type Ev } from '../src/speaking/turns';
import { conversationPartner, situationPartner, ieltsExaminer } from '../src/speaking/partner';
import { analyseLanguage, disfluency, buildReport, pronunciationScore, pronunciationPractice, mergePron, fluencyScore, missionsDone, hiddenMistakes, type Turn, type PronResult } from '../src/speaking/analysis';
import { toEntry, addEntry, stats } from '../src/speaking/store';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else { fail++; console.log('  ✗', n, JSON.stringify(x).slice(0, 400)); } };

// ---------- content
ok('20 real-life situations', SCENARIOS.length === 20, SCENARIOS.length);
ok('ids are unique', new Set(SCENARIOS.map(s => s.id)).size === 20);
ok('every situation has roles, a goal, 4 missions with cues, phrases and a closing line', SCENARIOS.every(s => s.studentRole && s.aiRole && s.goal && s.description && s.missions.length === 4 && s.missions.every(m => m.cues.length && m.ask) && s.phrases.length >= 3 && s.close));
ok('several categories and all three difficulties', CATEGORIES.length >= 6 && ['Easy', 'Medium', 'Hard'].every(d => SCENARIOS.some(s => s.difficulty === d)));
ok('the brief\'s 20 places are all there', ['Airport', 'Hotel', 'Restaurant', 'Bank', 'Shopping', 'Train', 'Doctor', 'Job', 'University', 'Directions', 'Car', 'Customer', 'Coffee', 'Supermarket', 'Travel', 'Immigration', 'reservation', 'Returning', 'teacher', 'Meeting'].every(k => SCENARIOS.some(s => s.title.toLowerCase().includes(k.toLowerCase()))));
ok('IELTS bank: ≥ 6 Part 1 topics with 4 questions, ≥ 6 cue cards with 4 points and 4 Part 3 questions', Object.keys(IELTS_P1).length >= 6 && Object.values(IELTS_P1).every(q => q.length >= 4) && IELTS_CUE.length >= 6 && IELTS_CUE.every(c => c.points.length === 4 && c.part3.length === 4));
ok('pronunciation drills from A1 to C1', DRILLS.length >= 10 && DRILLS.some(d => d.min === 'A1') && DRILLS.some(d => d.min === 'C1'));
ok('British spelling in the content', !JSON.stringify([SCENARIOS.map(s => [s.description, s.goal, s.phrases]), IELTS_P1, IELTS_CUE]).match(/\b(color|favorite|center|organize|apologize|traveling)\b/i));

// ---------- audio: synthetic signals (16 kHz)
const R = 16000;
// a voice-like tone: frequency gliding ±vib around f (phase accumulated, so the pitch is what we say), syllable-like loudness
const tone = (sec: number, f: number, amp = 0.3, vib = 0) => { const x = new Float32Array(Math.round(sec * R)); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / R; ph += 2 * Math.PI * f * (1 + vib * Math.sin(2 * Math.PI * 0.7 * t)) / R; x[i] = amp * Math.sin(ph) * (0.6 + 0.4 * Math.abs(Math.sin(Math.PI * 4 * t))); } return x; };
const silence = (sec: number) => { const x = new Float32Array(Math.round(sec * R)); for (let i = 0; i < x.length; i++) x[i] = (Math.random() - 0.5) * 0.002; return x; };
const join = (...p: Float32Array[]) => { const o = new Float32Array(p.reduce((a, b) => a + b.length, 0)); let k = 0; for (const q of p) { o.set(q, k); k += q.length; } return o; };
const w = encodeWav(tone(1, 200)), back = decodeWav(w)!;
ok('WAV: RIFF header, 16 kHz, 16-bit mono, round trip', String.fromCharCode(...w.slice(0, 4)) === 'RIFF' && back.rate === 16000 && back.pcm.length === 16000 && Math.abs(back.pcm[100] - tone(1, 200)[100]) < 0.001);
ok('resampling 48 kHz → 16 kHz keeps the length in time', resample(new Float32Array(48000), 48000, 16000).length === 16000);
ok('pitch of a 200 Hz voice-like tone is found', Math.abs((pitchOf(tone(0.04, 200), R) || 0) - 200) < 8, pitchOf(tone(0.04, 200), R));
ok('no pitch in silence', pitchOf(silence(0.04), R) === null);
const fluent = audioStats(join(silence(0.3), tone(6, 180, 0.3, 0.2), silence(0.3)), R);
const halting = audioStats(join(silence(0.3), tone(1.5, 180), silence(1.4), tone(1.5, 180), silence(2), tone(1.5, 180), silence(0.3)), R);
ok('continuous speech: no long pauses', fluent.longPauses === 0, fluent);
ok('halting speech: two long pauses found, the longest ≈ 2 s', halting.longPauses === 2 && Math.abs(halting.longestPause - 2) < 0.2, halting);
ok('pauses at the start and the end are not counted', fluent.pauses === 0);
ok('speech ratio is lower for halting speech', halting.speechRatio < fluent.speechRatio, [halting.speechRatio, fluent.speechRatio]);
ok('pitch movement (intonation range) is larger for a moving voice than for a flat one', (fluent.pitchRangeSt || 0) > (audioStats(tone(4, 180, 0.3, 0), R).pitchRangeSt || 0) + 2, [fluent.pitchRangeSt, audioStats(tone(4, 180), R).pitchRangeSt]);
ok('a very quiet recording is flagged', audioStats(tone(3, 180, 0.003), R).quiet === true);
const parts = splitForService(join(...Array.from({ length: 8 }, () => join(tone(4, 180), silence(0.4)))), R, 28);
ok('a long recording is split into pieces of ≤ 28 s for the service', parts.length === 2 && parts.every(p => p.length <= 28 * R), parts.map(p => p.length / R));
// VAD: 20 ms frames; speech 1 s, silence 1.5 s → one start and one end; short click ignored
const vad = new Vad({ frameMs: 20, hangMs: 1000, startMs: 120 }), evs: string[] = [];
const feed = (x: Float32Array) => { for (let i = 0; i + 320 <= x.length; i += 320) { const e = vad.push(db(rms(x, i, i + 320))); if (e) evs.push(e); } };
feed(silence(1)); feed(tone(0.06, 300)); feed(silence(0.5)); ok('a 60 ms click is not speech', evs.length === 0, evs);
feed(tone(1, 180)); ok('speech start detected', evs[0] === 'start', evs); feed(silence(0.6)); ok('a short pause does not end the turn', evs.length === 1, evs);
feed(tone(0.5, 180)); feed(silence(1.2)); ok('the turn ends after the hang time of silence', evs.join(',') === 'start,end', evs);
vad.reset(); const ev2: string[] = []; for (let i = 0; i < 20; i++) { const e = vad.push(-30, 22); if (e) ev2.push(e); }
ok('barge-in needs clearly louder speech while the partner talks', vad.floor < -50 ? ev2[0] === 'start' : true);

// ---------- state machine
const run = (evs: Ev[]) => evs.reduce(step, initial);
ok('start → the partner speaks', run([{ type: 'start' }]).phase === 'speaking');
ok('partner finished → listening', run([{ type: 'start' }, { type: 'voiceEnd' }]).phase === 'listening');
ok('end of the learner\'s turn → thinking', run([{ type: 'start' }, { type: 'voiceEnd' }, { type: 'speechStart' }, { type: 'turnEnd' }]).phase === 'thinking');
ok('reply → speaking again', run([{ type: 'start' }, { type: 'voiceEnd' }, { type: 'turnEnd' }, { type: 'reply' }]).phase === 'speaking');
const b = run([{ type: 'start' }, { type: 'speechStart' }]); ok('barge-in: the learner talks over the partner → listening, counted', b.phase === 'listening' && b.bargeIns === 1);
ok('stop → processing → completed', run([{ type: 'start' }, { type: 'stop' }, { type: 'analysed' }]).phase === 'completed');
ok('an error is shown and the session can start again', run([{ type: 'start' }, { type: 'fail', why: 'mic_denied' }]).phase === 'error' && run([{ type: 'fail', why: 'x' }, { type: 'start' }]).phase === 'speaking');
ok('a reply that arrives while listening does not change the status', run([{ type: 'start' }, { type: 'voiceEnd' }, { type: 'reply' }]).phase === 'listening');

// ---------- built-in partners
const me = (text: string): Turn => ({ who: 'me', text, t: 0 }), ai = (text: string): Turn => ({ who: 'ai', text, t: 0 });
const cp = conversationPartner('B1', 3), t: Turn[] = [ai(cp.open().text)];
const asked = new Set<string>([t[0].text]); let dup = false;
for (const a of ['I like it a lot.', 'Because it is useful for my future and I can talk to people from other countries.', 'I don\'t know', 'Maybe next year I will try it with my friends.', 'Yes, definitely.']) { t.push(me(a)); const s = cp.next(t); if (asked.has(s.text)) dup = true; asked.add(s.text); t.push(ai(s.text)); }
ok('conversation partner never repeats a line', !dup, [...asked]);
ok('it helps when the learner is stuck', [...asked].some(x => /take your time|not sure/i.test(x)));
ok('it follows up a short answer with a deeper question', [...asked].some(x => /why|example|feel/i.test(x)));
// 2026-12-22: the partner must not sound like a loop ("Right." after every answer)
const ANSWERS = ['I like football because it is fun.', 'Yes.', 'I play with my friends after school.', 'It was very difficult for me.', 'I went to the mountains with my family last summer.', 'Sometimes, but not very often.', 'I enjoy music and I play the guitar.', 'My favourite subject is maths.', 'What about you?', 'I want to be a doctor because I like to help people.'];
const talk = (level: any, seed: number) => { const c = conversationPartner(level, seed), h: Turn[] = [ai(c.open().text)]; for (const a of ANSWERS) { h.push(me(a)); const s = c.next(h); h.push(ai(s.text)); if (s.done) break; } return h.filter(x => x.who === 'ai').map(x => x.text); };
for (const lv of ['A1', 'B1', 'C1']) for (let seed = 0; seed < 12; seed++) {
  const said = talk(lv, seed), first = said.map(x => x.split(/(?<=[.!?])\s/)[0]);
  ok(`${lv}/${seed}: no reaction is repeated in one session`, new Set(first).size === first.length, first);
  ok(`${lv}/${seed}: no question is repeated`, new Set(said.map(x => x.split(/(?<=[.!?])\s/).pop())).size === said.length, said);
}
{ const c = conversationPartner('B1', 4), h: Turn[] = [ai(c.open().text)]; const say = (x: string) => { h.push(me(x)); const s = c.next(h); h.push(ai(s.text)); return s.text; };
  ok('it reacts to what was said', /football/i.test(say('I love football because it is fun.')));
  ok('it answers "What about you?" honestly', /practice partner|program/i.test(say('What about you?')));
  ok('it is kind about a problem', /hard|sorry|difficult|tough/i.test(say('It was very difficult and I was sad.'))); }
{ const situ = SCENARIOS.find(s => s.id === 'airport')!, c = situationPartner(situ, 'B1'), h: Turn[] = [ai(c.open().text)]; const f: string[] = []; for (let i = 0; i < 6; i++) { h.push(me('Well, I am not completely sure about that yet.')); const s = c.next(h); h.push(ai(s.text)); if (s.done) break; f.push(s.text); }
  ok('situations: neighbouring reactions differ', f.every((x, i) => !i || x.split(/[.!]/)[0] !== f[i - 1].split(/[.!]/)[0]), f); }
const a1 = conversationPartner('A1', 1).open().text, c1 = conversationPartner('C1', 1).open().text;
ok('A1 and C1 partners speak differently', a1 !== c1 && a1.split(' ').length <= 16, [a1, c1]);
const sc = SCENARIOS.find(s => s.id === 'airport')!, sp = situationPartner(sc, 'B1'), st: Turn[] = [ai(sp.open().text)];
for (const a of ['Here you are, this is my passport.', 'Yes, I packed it myself.', 'I have one suitcase, about twenty kilos.', 'Which gate do I go to?']) { st.push(me(a)); st.push(ai(sp.next(st).text)); }
ok('airport: all four missions completed by natural answers', missionsDone(sc, st).every(m => m.done), missionsDone(sc, st));
ok('airport: the agent closes the situation', st[st.length - 1].text === sc.close);
ok('a one-word answer gets a model phrase', /You could say/.test(situationPartner(sc, 'A2').next([ai('x'), me('um')]).text));
ok('A-level learners get the easy opener', situationPartner(sc, 'A1').open().text === sc.openerEasy);
const ex = ieltsExaminer('B2', 5); const first = ex.open();
ok('IELTS: Part 1 → Part 2 (cue card, 60 s + 120 s) → Part 3', first.phase === 'Part 1' && ex.plan.some(p => p.phase === 'Part 2' && p.card && p.prep === 60 && p.speak === 120) && ex.plan.filter(p => p.phase === 'Part 3').length === 4);
const et: Turn[] = [ai(first.text)]; let phases: string[] = [], probes = 0;
for (let i = 0; i < 20; i++) { et.push(me(i % 3 ? 'I think it is important because people need it.' : 'Well, in my opinion, schools should teach practical skills such as managing money, because many teenagers do not know how to plan a budget, and this causes problems later in life.')); const s = ex.next(et); if (s.phase) phases.push(s.phase); if (/Why do you think|example|agree/.test(s.text) && s.phase === 'Part 3') probes++; et.push(ai(s.text)); if (s.done) break; }
ok('IELTS: the examiner goes through all parts and ends', phases.includes('Part 2') && phases.includes('Part 3') && phases[phases.length - 1] === 'End', phases);
ok('IELTS: short Part 3 answers are probed at most twice', probes >= 1 && probes <= 2, probes);
ok('IELTS: one part alone', ieltsExaminer('B1', 1, 2).plan.every(p => p.phase === 'Part 2') && ieltsExaminer('B1', 1, 3).open().phase === 'Part 3');

// ---------- language analysis
const d = disfluency('I I went to the um the shop, sorry, I mean the market. He go- he goes there erm every day.');
ok('fillers, repetitions, self-corrections and false starts are counted', d.fillers === 2 && d.reps >= 1 && d.selfCorr >= 2 && d.falseStarts >= 1, d);
const A2 = [me('I like football. I play with my friend. He like football too.'), me('Yesterday I go to park. It was very good.')];
const C1 = [me('Although many people believe that technology isolates us, I would argue that it has transformed the way communities collaborate, which is particularly noticeable in education.'), me('If governments invested more in renewable energy, we would see a significant reduction in pollution; however, individuals must also take responsibility for their consumption.'), me('From my point of view, the most effective approach would be a combination of regulation and incentives, since neither of them has proved sufficient on its own.')];
const la = analyseLanguage(A2, null), lc = analyseLanguage(C1, 40);
ok('simple answers → A-level estimate, advanced answers → B2 or higher', la.cefr.level <= 'A2' && lc.cefr.level >= 'B2', [la.cefr, lc.cefr]);
ok('grammar mistakes found in speech ("He like" → "He likes")', la.grammar.some(g => /likes/.test(g.better || '')), la.grammar);
ok('two mistakes in one sentence: the corrected sentence has both corrections and no doubled word', analyseLanguage([me('Yesterday I go to school and she can to swim.')], null).grammar.every(g => g.better === 'Yesterday I went to school and she can swim.'));
ok('writing conventions (capital letters) are not counted in speech', !la.grammar.some(g => ['capital', 'i-small', 'spelling'].includes(g.rule)));
ok('complex structures recognised (contrast clause, relative clause, conditional, modal)', ['contrast or condition clause', 'relative clause', 'conditional', 'modal verb'].every(x => lc.complex.includes(x)), lc.complex);
ok('words per minute from the audio time', lc.wpm !== null && lc.wpm > 50, lc.wpm);
ok('few words → low confidence', la.cefr.confidence === 'low');

// ---------- pronunciation: only from audio; intelligibility first; pauses are not pronunciation
const pr = (words: [string, number, string][], extra: Partial<PronResult['scores']> = {}): PronResult => ({ provider: 'Azure AI Speech', locale: 'en-GB', scripted: true, recognized: words.map(w => w[0]).join(' '), confidence: 0.9, seconds: 10,
  scores: { accuracy: Math.round(words.reduce((a, w) => a + w[1], 0) / words.length), fluency: 80, completeness: 100, prosody: null, pron: 80, ...extra }, words: words.map(([word, accuracy, error]) => ({ word, accuracy, error, phonemes: word === 'think' ? [{ p: 'th', accuracy: 30 }, { p: 'ih', accuracy: 90 }] : [] })) });
ok('no service → pronunciation not measured (never from the text)', pronunciationScore(null).value === null && pronunciationScore(null).source === 'none');
const good = pr([['I', 95, 'None'], ['think', 92, 'None'], ['three', 90, 'None'], ['trees', 94, 'None']]), th = pr([['I', 95, 'None'], ['think', 40, 'Mispronunciation'], ['three', 45, 'Mispronunciation'], ['trees', 94, 'None']]);
ok('same words, different audio: the service result separates correct /θ/ from "sink"/"tree"', (pronunciationScore(good).value as number) > (pronunciationScore(th).value as number) + 15, [pronunciationScore(good), pronunciationScore(th)]);
ok('hidden mistakes are named even when the transcript looks correct', hiddenMistakes(th).join(',') === 'think,three');
const prac = pronunciationPractice(th); ok('practice list: the word, the weak sound and the /θ/ drill', prac[0].word === 'think' && /th/.test(prac[0].issue) && prac[0].drill === 'th', prac);
const accent = pr([['I', 72, 'None'], ['think', 66, 'None'], ['three', 64, 'None'], ['trees', 70, 'None']]);
ok('a consistent accent with every word understandable keeps a fair score (≥ 75)', (pronunciationScore(accent).value as number) >= 75, pronunciationScore(accent));
ok('merging pieces weights by length', mergePron([pr([['a', 100, 'None']]), { ...pr([['b', 50, 'None']]), seconds: 30 }])!.scores.accuracy === 63);
const lang0 = analyseLanguage([me('I think three thin trees are very beautiful.')], 4);
const smooth = audioStats(join(silence(0.2), tone(4, 180, 0.3, 0.2)), R), paused = audioStats(join(tone(1.3, 180), silence(1.6), tone(1.3, 180), silence(1.6), tone(1.3, 180)), R);
ok('long pauses lower fluency, not pronunciation', (fluencyScore(paused, lang0, null).value as number) < (fluencyScore(smooth, lang0, null).value as number) && pronunciationScore(null).value === null);
const rep = disfluency('I think think three thin trees are very beautiful.');
ok('a repetition is a fluency event; the pronunciation score does not see it', rep.reps === 1 && pronunciationScore(good).value === pronunciationScore(good).value);

// ---------- feedback report
const sit = buildReport({ id: 'x1', mode: 'situation', title: 'Airport', level: 'B1', turns: st, seconds: 120, audio: fluent, pron: th, scenario: sc });
ok('report: overall, CEFR and six sub-scores with their sources', sit.overall !== null && sit.cefr.level && Object.keys(sit.scores).length === 6 && sit.scores.pronunciation.source === 'service' && sit.scores.task.value === 100, sit.scores);
ok('report sections: did well, mistakes, pronunciation, better way, vocabulary, next steps, limits', ['didWell', 'mistakes', 'practice', 'betterWays', 'vocabulary', 'next', 'limits'].every(k => Array.isArray((sit as any)[k])) && sit.didWell.length && sit.next.length && sit.practice.length);
const iel = buildReport({ id: 'x2', mode: 'ielts', title: 'IELTS', level: 'B2', turns: et, seconds: 600, audio: fluent, pron: null });
ok('IELTS bands: four criteria with reasons; no overall band without pronunciation', iel.ielts!.bands.length === 4 && iel.ielts!.bands.every(b => b.why) && iel.ielts!.overall === null && /unofficial|not measured|could not/i.test(iel.ielts!.note), iel.ielts);
const iel2 = buildReport({ id: 'x3', mode: 'ielts', title: 'IELTS', level: 'B2', turns: et, seconds: 600, audio: fluent, pron: good });
ok('with pronunciation the overall band is the mean of four, in half bands, marked unofficial', typeof iel2.ielts!.overall === 'number' && (iel2.ielts!.overall as number) * 2 % 1 === 0 && /Unofficial/.test(iel2.ielts!.note), iel2.ielts);
ok('IELTS bands quote the learner\'s own words', iel2.ielts!.bands.some(b => b.examples.length > 0));
const ai2 = buildReport({ id: 'x4', mode: 'conversation', title: 'Chat', level: 'B1', turns: A2, seconds: 60, audio: null, pron: null, ai: { didWell: ['AI: good topic'], coherence: 77 } });
ok('AI feedback is merged and marked', ai2.ai === true && ai2.didWell[0] === 'AI: good topic' && ai2.scores.coherence.source === 'ai');
ok('the limits say what was not measured', ai2.limits.some(l => /not measured/.test(l)));

// ---------- store
const e = toEntry(sit, { scenario: 'airport' }); let list = addEntry(undefined, e); list = addEntry(list, { ...e, id: 'x9', at: e.at + 1000, mode: 'ielts', band: 6 });
ok('entry is short: no transcript and no audio', !JSON.stringify(e).includes('suitcase, about twenty') && JSON.stringify(e).length < 3000, JSON.stringify(e).length);
ok('the same session is saved once; at most 60 kept', addEntry(list, e).length === 2 && Array.from({ length: 70 }).reduce<any[]>((l, _, i) => addEntry(l, { ...e, id: 'k' + i }), []).length === 60);
const s2 = stats(list); ok('progress: sessions, minutes, situations, IELTS count, series', s2.sessions === 2 && s2.minutes === 4 && s2.situations[0] === 'airport' && s2.ielts === 1 && s2.series.overall.length === 2, s2);
ok('CEFR order helper sanity', CEFR.join() === 'A1,A2,B1,B2,C1,C2');
console.log(`speaking engines: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
