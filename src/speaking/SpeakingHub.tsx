// LEVEL UP Speaking · the four modes (Conversation, IELTS Speaking, Real-Life Situations, Pronunciation & Fluency), the
// feedback report and Speaking Progress. Loaded on demand from Learn → Speaking. Every result says which engine produced it.
import React, { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useApp, Btn, Ic } from '../app';
import { CLOUD_ON, cloudClient } from '../cloud';
import { CLERK_ON } from '../clerk';
import { CATEGORIES, CEFR, CEFR_STYLE, DRILLS, IELTS_CRITERIA, SCENARIOS, TEST_PHRASE, type Cefr, type Drill, type Scenario } from './data';
import { buildReport, mergePron, type PronResult, type Report, type Turn } from './analysis';
import { audioStats, concat, encodeWav, resample, type AudioStats } from './audio';
import { currentLang, kkDate, localParts } from '../i18n';
import { conversationPartner, ieltsExaminer, situationPartner, type PartnerStep } from './partner';
import { initial, LABEL, step, type Phase } from './turns';
import { assessAudio, availability, browserVoice, BrowserVoice, sayInBrowser, CloudSpeaker, OFFLINE, RealtimeVoice, serverFeedback, serverTurn, why, type Availability, type Utterance, type VoiceEngine, type VoiceRole } from './engines';
import { addEntry, deleteCloud, saveCloud, stats, toEntry, type Entry } from './store';
import './speaking.css';

type Mode = 'conversation' | 'ielts' | 'situation' | 'pronunciation';
interface Prefs { stt: boolean; pron: boolean; keep: boolean; accent: 'en-GB' | 'en-US'; typeOnly: boolean }
const PREFS_KEY = 'levelup-speaking-prefs-v1';
const loadPrefs = (): Prefs | null => { try { const j = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null'); return j && typeof j === 'object' ? j : null; } catch { return null; } };
const uid = () => 'sp' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const levelOf = (me: any): Cefr => (CEFR.includes(me && me.level) ? me.level : 'A2');

// ONE speaker for the whole Speaking studio, so two lines never sound together. Each role keeps its own constant ElevenLabs voice (set on the server).
const speaker = new CloudSpeaker();
let voiceOn = false;
const roleOf = (m: Mode): VoiceRole => (m === 'ielts' ? 'examiner' : m === 'pronunciation' ? 'pronunciation' : 'partner');
/** "Listen" buttons: the studio voice when it is on. Without it the button itself says "browser voice" before it is pressed. */
function speakLine(t: string, lang: string, rate = 0.85) {
  if (voiceOn) { speaker.play(t, rate, 'pronunciation').then(r => { if (r !== 'ok' && r !== 'interrupted') window.alert(why(r)); }); return; }
  try { const s = window.speechSynthesis; s.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = lang; u.voice = browserVoice(lang); u.rate = rate; s.speak(u); } catch { /* no voice */ }
}
/** The partner's lines while the studio voice is not connected: text only. The browser's ordinary voice can sound robotic, so it never
 *  starts by itself: only when the learner presses the button that names it. */
const VOICE_KEY = 'levelup-speaking-browser-voice';
function useBrowserVoice(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(() => { try { return localStorage.getItem(VOICE_KEY) === '1'; } catch { return false; } });
  return [on, v => { try { localStorage.setItem(VOICE_KEY, v ? '1' : '0'); } catch { /* storage blocked */ } if (!v) window.speechSynthesis?.cancel(); setOn(v); }];
}
const quiet = () => { speaker.stop(); try { window.speechSynthesis.cancel(); } catch { /* no voice */ } };
function useCloud() {
  const { me } = useApp();
  return async () => {
    if (!CLOUD_ON || !CLERK_ON || !me || !me.clerkId) return null;
    const clerk = (window as any).Clerk; if (!clerk || !clerk.session) return null;
    return cloudClient(async () => await clerk.session.getToken());
  };
}

/** A note made of several short facts: each fact is its own piece of text, so the Russian and Kazakh interface can translate it. */
function Note({ text }: { text: string }) {
  return <>{text.split(/(; |\. |\.$| · )/).map((x, i) => (i % 2 ? x : <span key={i}>{x}</span>))}</>;
}
// ---------------------------------------------------------------- the hub
export default function SpeakingHub() {
  const { me } = useApp();
  const [view, setView] = useState<'home' | Mode | 'progress'>('home');
  const [avail, setAvail] = useState<Availability & { error?: string }>(OFFLINE);
  const [checked, setChecked] = useState(false);
  const [prefs, setPrefs] = useState<Prefs | null>(loadPrefs);
  const [report, setReport] = useState<{ r: Report; audioUrl: string | null; again: () => void } | null>(null);
  const [level, setLevel] = useState<Cefr>(levelOf(me));
  useEffect(() => { let live = true; availability().then(a => { voiceOn = a.voice === 'elevenlabs'; if (live) { setAvail(a); setChecked(true); } }); return () => { live = false; }; }, []);
  useEffect(() => () => { if (report && report.audioUrl) URL.revokeObjectURL(report.audioUrl); }, [report]);
  useEffect(() => quiet, [view, report]); // leaving a page silences the voice at once
  const savePrefs = (p: Prefs) => { setPrefs(p); try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch { /* storage blocked: asked again next time */ } };
  const home = () => { setReport(null); setView('home'); };
  if (report) return <ReportView r={report.r} audioUrl={report.audioUrl} onAgain={() => { const a = report.again; if (report.audioUrl) URL.revokeObjectURL(report.audioUrl); setReport(null); a(); }} onHome={home} onDeleteAudio={() => { if (report.audioUrl) URL.revokeObjectURL(report.audioUrl); setReport({ ...report, audioUrl: null }); }} />;
  const needsSetup = view !== 'home' && view !== 'progress' && !prefs;
  const done = (r: Report, audioUrl: string | null, again: () => void) => setReport({ r, audioUrl, again });
  const common = { level, avail, prefs: prefs as Prefs, onDone: done, onExit: home, onSetup: () => { try { localStorage.removeItem(PREFS_KEY); } catch { /* ignore */ } setPrefs(null); } };
  return (
    <div className="sp flex flex-col gap-4 min-w-0">
      {view === 'home' ? <>
        <div className="sp-head">
          <div className="min-w-0">
            <div className="kicker">Speaking studio</div>
            <h2 className="h2">Speak, get feedback, improve</h2>
            <p className="muted small">Four ways to practise at your level. Choose a level if you want an easier or harder session.</p>
          </div>
          <label className="sp-level small">Level <select value={level} onChange={e => setLevel(e.target.value as Cefr)}>{CEFR.map(l => <option key={l}>{l}</option>)}</select></label>
        </div>
        <EngineStrip avail={avail} checked={checked} prefs={prefs} />
        <div className="sp-modes">
          {([
            ['conversation', 'Conversation', 'A guided talk on a topic at your level. The partner asks questions and reacts to your answers.', 'mic'],
            ['ielts', 'IELTS Speaking', 'Parts 1, 2 and 3 with a cue card and timers, and an unofficial band estimate.', 'test'],
            ['situation', 'Real-Life Situations', 'Spin the wheel: airport, doctor, job interview… Play a role and complete missions.', 'spark'],
            ['pronunciation', 'Pronunciation & Fluency', 'Read aloud or speak freely. The report shows your pace, pauses and melody.', 'book']
          ] as [Mode, string, string, string][]).map(([id, t, d, ic]) => (
            <button key={id} className="card sp-mode" onClick={() => setView(id)}>
              <span className="sp-mode-ic"><Ic n={ic} s={20} /></span>
              <b className="h3">{t}</b><span className="muted small">{d}</span>
              <span className="sp-go small">Start <Ic n="arrowR" s={14} /></span>
            </button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          <Btn icon="chart" onClick={() => setView('progress')}>Speaking progress</Btn>
          {prefs && <Btn kind="ghost" className="btn-sm" onClick={() => { try { localStorage.removeItem(PREFS_KEY); } catch { /* ignore */ } setPrefs(null); }}>Microphone and privacy</Btn>}
        </div>
      </> : view === 'progress' ? <Progress onBack={home} />
        : needsSetup ? <Setup avail={avail} onDone={p => savePrefs(p)} onBack={home} />
        : view === 'pronunciation' ? <PronunciationMode {...common} />
        : view === 'situation' ? <Situations {...common} />
        : view === 'ielts' ? <Ielts {...common} />
        : <Conversation {...common} />}
    </div>
  );
}

function EngineStrip({ avail, checked, prefs }: { avail: Availability & { error?: string }; checked: boolean; prefs: Prefs | null }) {
  const sr = typeof window !== 'undefined' && !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  const items: [string, string, boolean][] = [
    ['Your answers', sr ? (prefs && prefs.typeOnly ? 'You type. You can turn on the microphone.' : 'Microphone or typing') : 'This browser cannot turn speech into text: type your answers', sr],
    ['Partner', avail.dialogue ? 'AI partner' : 'Guided partner with prepared questions (not AI)', true],
    ['Partner’s voice', avail.voice === 'elevenlabs' && avail.voiceNames ? `Partner: ${avail.voiceNames.partner} · examiner: ${avail.voiceNames.examiner} · pronunciation: ${avail.voiceNames.pronunciation}` : 'The studio voice is not connected yet: you read the partner’s lines', avail.voice === 'elevenlabs'],
    ['Feedback', avail.dialogue ? 'Automatic check and AI feedback at the end' : 'Automatic check of common mistakes (not AI)', true]
  ];
  return (
    <div className="sp-engines" aria-label="What is working now">
      {items.map(([k, v, okay]) => <div key={k} className="sp-engine"><span className={'sp-dot ' + (okay ? 'on' : 'off')} aria-hidden="true" /><b className="tiny">{k}</b><span className="tiny muted">{checked ? v : 'checking…'}</span></div>)}
    </div>
  );
}

// ---------------------------------------------------------------- consent and privacy (once per device; can be changed)
function Setup({ avail, onDone, onBack }: { avail: Availability; onDone: (p: Prefs) => void; onBack: () => void }) {
  const sr = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  const [pron, setPron] = useState(false), [keep, setKeep] = useState(false), [accent, setAccent] = useState<'en-GB' | 'en-US'>('en-GB');
  const safari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  return (
    <div className="card flex flex-col gap-3 sp-setup">
      <div className="flex items-center gap-2"><Btn icon="back" className="btn-sm" onClick={onBack}>Back</Btn><b>How do you want to answer?</b></div>
      <p className="small">{sr ? 'With the microphone, your words appear on the screen as you speak. The browser will ask for permission when you press Start speaking. You can also type at any moment.' : 'This browser cannot turn speech into text, so you type your answers. To speak, open LEVEL UP in Chrome, Edge or Safari.'}</p>
      {sr && <p className="small sp-privacy"><b>Privacy:</b> {safari ? 'To recognise the words, Safari sends the sound to Apple.' : 'To recognise the words, Chrome and Edge send the sound to Google or Microsoft.'} LEVEL UP does not receive or keep it.</p>}
      {avail.pronunciation === 'azure' && <label className="check small"><input type="checkbox" checked={pron} onChange={e => setPron(e.target.checked)} />
        <span><b>Send my recordings for pronunciation assessment.</b> Short pieces (up to 30 seconds) go through the LEVEL UP server to Microsoft Azure AI Speech, which scores sounds and words. LEVEL UP does not store the audio.</span></label>}
      {sr && <label className="check small"><input type="checkbox" checked={keep} onChange={e => setKeep(e.target.checked)} />
        <span><b>Let me listen to my recording in the report.</b> It stays in this tab only and is deleted when you leave the report.</span></label>}
      <div className="small"><b>English accent</b>
        <div className="row mt-1">{(['en-GB', 'en-US'] as const).map(a => <button key={a} type="button" className={'chip' + (accent === a ? ' on' : '')} aria-pressed={accent === a} onClick={() => setAccent(a)}>{a === 'en-GB' ? 'British' : 'American'}</button>)}</div>
        <p className="tiny muted mt-1">It helps to recognise your words. Your own accent is welcome.</p></div>
      <p className="tiny muted">Do not say your full name, address, school or phone number. If you are under 18, use the microphone only if your parents and school agree.</p>
      <div className="flex gap-2 flex-wrap">
        {sr && <Btn kind="p" icon="mic" onClick={() => onDone({ stt: true, pron, keep, accent, typeOnly: false })}>Use the microphone</Btn>}
        <Btn kind={sr ? undefined : 'p'} onClick={() => onDone({ stt: false, pron: false, keep: false, accent, typeOnly: true })}>Type my answers</Btn>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- the voice session (shared by Conversation, Situations, IELTS)
interface Brain { label: string; ai: boolean; open(): Promise<PartnerStep>; next(turns: Turn[]): Promise<PartnerStep>; note?: string }
interface SessionProps { level: Cefr; avail: Availability; prefs: Prefs; title: string; mode: Mode; brain: () => Brain; context: object; extra?: { scenario?: Scenario; part?: string };
  onDone: (r: Report, audioUrl: string | null, again: () => void) => void; onExit: () => void; onSetup: () => void; header?: React.ReactNode; monologue?: boolean; premium?: boolean }

function Session(p: SessionProps) {
  const { me, d } = useApp(); const cloud = useCloud();
  const [m, send] = useReducer(step, initial);
  const [turns, setTurns] = useState<Turn[]>([]), [interim, setInterim] = useState(''), [level, setLevelDb] = useState(-80);
  const [err, setErr] = useState(''), [note, setNote] = useState(''), [typed, setTyped] = useState(''), [left, setLeft] = useState(p.avail.maxSessionSec);
  const [card, setCard] = useState<PartnerStep['card'] | null>(null), [prep, setPrep] = useState(0), [mono, setMono] = useState(0);
  const eng = useRef<VoiceEngine | null>(null), brain = useRef<Brain | null>(null), turnsRef = useRef<Turn[]>([]), utts = useRef<Utterance[]>([]);
  const pronJobs = useRef<Promise<PronResult[]>[]>([]), pronErr = useRef(''), startedAt = useRef(0), busy = useRef(false), again = useRef(false), heardOnly = useRef<Utterance[]>([]), ended = useRef(false), monoRef = useRef(false);
  const style = CEFR_STYLE[p.level];
  const [typing, setTyping] = useState(p.prefs.typeOnly), typingRef = useRef(p.prefs.typeOnly), [asking, setAsking] = useState(false);
  const [bv, setBv] = useBrowserVoice(), bvRef = useRef(bv); bvRef.current = bv;
  const add = (t: Turn) => { turnsRef.current = [...turnsRef.current, t]; setTurns(turnsRef.current); };

  async function partnerSays(s: PartnerStep) {
    add({ who: 'ai', text: s.text, t: Date.now() });
    if (s.card) { setCard(s.card); setPrep(s.prep || 60); setMono(s.speak || 120); }
    send({ type: 'reply' });
    if (eng.current && !(eng.current instanceof RealtimeVoice)) await eng.current.say(s.text, style.rate);
    else if (!eng.current && voiceOn && !ended.current) { const r = await speaker.play(s.text, style.rate, roleOf(p.mode)); if (r !== 'ok' && r !== 'interrupted') setNote(why(r)); send({ type: 'voiceEnd' }); }
    else if (!eng.current) { if (bvRef.current && !ended.current) await sayInBrowser(s.text, p.prefs.accent, style.rate); send({ type: 'voiceEnd' }); }
    if (s.done) finish();
  }
  async function onAnswer(u: Utterance) {
    if (ended.current || !brain.current) return;
    u.at = u.at || Date.now(); const text = u.text.trim();
    if (!text && !u.typed) { // no words came back from the speech service: keep the AUDIO for timing and pronunciation, but add nothing to the dialogue
      if (u.pcm.length) heardOnly.current.push(u);
      setNote(typingRef.current ? '' : 'I heard you, but no words were recognised. Try again a little louder, or type your answer.'); send({ type: 'turnEnd' }); send({ type: 'reply' }); send({ type: 'voiceEnd' }); return; }
    utts.current.push(u); add({ who: 'me', text: text || '(no words recognised)', t: Date.now(), ms: u.ms, typed: u.typed, confidence: u.confidence });
    setInterim(''); send({ type: 'turnEnd' });
    // Pronunciation runs beside the dialogue: the partner answers at once, the assessment arrives later.
    if (!u.typed && p.prefs.pron && p.avail.pronunciation === 'azure' && u.pcm.length > u.rate * 0.8)
      pronJobs.current.push(assessAudio(u.pcm, u.rate, { locale: p.prefs.accent, consent: true }).then(r => { if (r.error) pronErr.current = r.error; return r.results; }).catch(() => []));
    if (monoRef.current) return; // Part 2: the long turn continues until the timer ends or the learner presses Finished
    // One answer at a time: an answer that comes while the partner is thinking is answered right after (it is already in the transcript).
    if (busy.current) { again.current = true; return; }
    busy.current = true;
    try { do { again.current = false; const s = await brain.current.next(turnsRef.current); if (ended.current) return; await partnerSays(s); } while (again.current && !ended.current); } finally { busy.current = false; }
  }
  async function begin(byTyping = p.prefs.typeOnly) {
    typingRef.current = byTyping; setTyping(byTyping);
    if (voiceOn) speaker.unlock(); // inside the click: lets Safari play the partner's lines later
    setErr(''); setNote(''); ended.current = false; turnsRef.current = []; setTurns([]); utts.current = []; heardOnly.current = []; again.current = false; pronJobs.current = []; pronErr.current = '';
    brain.current = p.brain(); startedAt.current = Date.now(); setLeft(p.avail.maxSessionSec);
    const events = {
      onSpeechStart: () => send({ type: 'speechStart' }), onUtterance: (u: Utterance) => { onAnswer(u); }, onInterim: setInterim,
      onLevel: (x: number) => setLevelDb(x), onVoiceEnd: () => send({ type: 'voiceEnd' }),
      onNote: (code: string) => setNote(why(code)),
      onError: (code: string) => { if (code === 'stt_off') setNote('Speech recognition is blocked in this browser: type your answers in the box.'); else if (code === 'stt_network') setNote(why(code)); else { setErr(why(code)); send({ type: 'fail', why: code }); } },
      onPartnerText: (t: string) => { if (t) { add({ who: 'ai', text: t, t: Date.now() }); send({ type: 'reply' }); } }
    };
    if (!byTyping) {
      setAsking(true); // the browser shows its own question about the microphone now
      const premium = p.premium && p.avail.realtime === 'openai';
      const e: VoiceEngine = premium ? new RealtimeVoice(events, { level: p.level, mode: p.mode, context: p.context, maxSec: p.avail.maxSessionSec })
        : new BrowserVoice(events, { lang: p.prefs.accent, hangMs: p.monologue ? 4000 : style.wait, maxSec: p.avail.maxSessionSec, speaker: voiceOn ? speaker : null, role: roleOf(p.mode), silent: () => !bvRef.current });
      try { await e.start(); eng.current = e; } catch { eng.current = null; if (premium) { setNote('The live voice could not start. The session continues with text.'); } else { setAsking(false); return; } }
      setAsking(false);
      if (premium && !eng.current) {
        const b = new BrowserVoice(events, { lang: p.prefs.accent, hangMs: style.wait, maxSec: p.avail.maxSessionSec, speaker: voiceOn ? speaker : null, role: roleOf(p.mode), silent: () => !bvRef.current });
        try { await b.start(); eng.current = b; } catch { return; }
      }
      if (eng.current instanceof RealtimeVoice) { send({ type: 'start' }); return; }
    }
    send({ type: 'start' });
    await partnerSays(await brain.current.open());
  }
  useEffect(() => { if (m.phase === 'ready' || m.phase === 'completed' || m.phase === 'error' || m.phase === 'processing') return; const h = setInterval(() => setLeft(x => { if (x <= 1) { finish(); return 0; } return x - 1; }), 1000); return () => clearInterval(h); }, [m.phase === 'ready' || m.phase === 'completed' || m.phase === 'error' || m.phase === 'processing']);
  useEffect(() => { if (prep <= 0) return; const h = setTimeout(() => { setPrep(x => x - 1); if (prep === 1) { monoRef.current = true; setNote('Speak now. Press "Finished" when you are done.'); } }, 1000); return () => clearTimeout(h); }, [prep]);
  useEffect(() => { if (!monoRef.current || prep > 0 || mono <= 0) return; const h = setTimeout(() => { setMono(x => x - 1); if (mono === 1) endMonologue(); }, 1000); return () => clearTimeout(h); }, [mono, prep]);
  useEffect(() => () => { ended.current = true; if (eng.current) eng.current.stop(); quiet(); }, []);
  async function endMonologue() {
    monoRef.current = false; setCard(null); setMono(0); setNote('');
    await new Promise(r => setTimeout(r, 900)); // the last words reach the transcript
    if (brain.current && !ended.current) await partnerSays(await brain.current.next(turnsRef.current));
  }
  async function finish() {
    if (ended.current) return; ended.current = true; send({ type: 'stop' });
    const e = eng.current; eng.current = null; if (e) e.stop(); quiet();
    const all = [...utts.current, ...heardOnly.current].filter(u => !u.typed && u.pcm.length).sort((a, b) => (a.at || 0) - (b.at || 0));
    const rate = all[0] ? all[0].rate : 48000, hang = Math.floor(rate * (p.monologue ? 0.5 : Math.min(1, style.wait / 1000)));
    const speech = concat(all.map(u => u.pcm.subarray(0, Math.max(0, u.pcm.length - hang)))); // the silence that ended each turn is turn-taking, not a pause
    const a: AudioStats | null = speech.length > rate * 2 ? audioStats(resample(speech, rate, 16000), 16000) : null;
    const timeout = new Promise<PronResult[][]>(r => setTimeout(() => r([]), 25000));
    const pr = mergePron((await Promise.race([Promise.all(pronJobs.current), timeout])).flat());
    let ai = null;
    if (brain.current && brain.current.ai && turnsRef.current.some(t => t.who === 'me')) ai = await serverFeedback({ mode: p.mode, level: p.level, turns: turnsRef.current.map(t => ({ who: t.who, text: t.text })), context: p.context, names: [me.name] });
    const r = buildReport({ id: uid(), mode: p.mode, title: p.title, level: p.level, turns: turnsRef.current, seconds: (Date.now() - startedAt.current) / 1000, audio: a, pron: pr, scenario: p.extra && p.extra.scenario, ai });
    if (pronErr.current) r.limits.unshift(`Pronunciation assessment stopped: ${why(pronErr.current)}`);
    if (brain.current && brain.current.note) r.limits.unshift(brain.current.note);
    send({ type: 'analysed' });
    const url = p.prefs.keep && speech.length ? URL.createObjectURL(new Blob([encodeWav(resample(speech, rate, 16000)) as any], { type: 'audio/wav' })) : null;
    if (turnsRef.current.some(t => t.who === 'me')) {
      const entry = toEntry(r, { scenario: p.extra && p.extra.scenario ? p.extra.scenario.id : undefined, part: p.extra && p.extra.part });
      d({ type: 'speakingSaved', entry });
      cloud().then(sb => saveCloud(sb, me.clerkId, entry)).catch(() => undefined);
    }
    p.onDone(r, url, () => undefined);
  }
  function sendTyped() {
    const t = typed.trim().slice(0, 600); if (!t || m.phase === 'ready' || ended.current) return; setTyped('');
    if (eng.current) eng.current.interrupt(); else quiet();
    send({ type: 'speechStart' }); onAnswer({ text: t, pcm: new Float32Array(0), rate: 16000, ms: 0, confidence: null, typed: true });
  }
  const phase: Phase = m.phase, live = phase !== 'ready' && phase !== 'completed' && phase !== 'error';
  const meter = Math.max(0, Math.min(1, (level + 60) / 50));
  return (
    <div className="card flex flex-col gap-3 sp-session">
      <div className="flex items-center gap-2 flex-wrap">
        <Btn icon="back" className="btn-sm" onClick={() => { if (live && !window.confirm('Stop this session? Your answers so far will be analysed.')) return; if (live) finish(); else p.onExit(); }}>{live ? 'End' : 'Back'}</Btn>
        <b className="grow min-w-0 truncate">{p.title}</b>
        <span className="lv" data-l={p.level}>{p.level}</span>
        {live && <span className="pill num" aria-label="Time left">{fmt(left)}</span>}
      </div>
      {p.header}
      <div className="sp-status" role="status" aria-live="polite">
        <span className={'sp-state sp-' + phase}><span className="sp-pulse" aria-hidden="true" />{LABEL[phase]}</span>
        {live && !typing && <span className="sp-meter" aria-hidden="true"><i style={{ transform: `scaleX(${meter})` }} /></span>}
        <span className="tiny muted">{brain.current ? brain.current.label : p.avail.dialogue ? 'AI partner' : GUIDED}</span>
        {phase !== 'ready' && <span className="tiny muted">{typing ? 'You are typing' : 'Microphone is on'}</span>}
        {voiceOn ? <span className="tiny muted">Voice: <span translate="no">{p.avail.voiceNames ? p.avail.voiceNames[roleOf(p.mode)] : 'ElevenLabs'}</span></span>
          : <button type="button" className={'chip' + (bv ? ' on' : '')} aria-pressed={bv} title="The studio voice is not connected yet. This is the ordinary voice of your browser and it can sound robotic." onClick={() => setBv(!bv)}>{bv ? 'Browser voice: on' : 'Browser voice: off'}</button>}
      </div>
      {err && <div className="sp-alert" role="alert"><b>Problem:</b> <span>{err}</span></div>}
      {asking && <p className="small sp-note" role="status"><b>Your browser is asking to use the microphone.</b> Press Allow, and the conversation will start.</p>}
      {note && <p className="small sp-note">{note}</p>}
      {card && (
        <div className="sp-cue">
          <div className="kicker">Part 2 · cue card</div>
          <b>{card.topic}</b>
          <ul className="theory-ex">{card.points.map(x => <li key={x}>{x}</li>)}</ul>
          {prep > 0 ? <p className="small"><b>{`Preparation: ${fmt(prep)}`}</b> <span>Make notes if you like.</span> <Btn className="btn-sm" onClick={() => setPrep(1)}>Start speaking now</Btn></p>
            : <p className="small"><b>{`Speaking: ${fmt(mono)}`}</b> <Btn kind="p" className="btn-sm" onClick={endMonologue}>Finished</Btn></p>}
        </div>
      )}
      <div className="sp-transcript" aria-label="Transcript">
        {!turns.length && phase === 'ready' && <p className="muted small">{typing ? 'Press Start. The partner asks the first question, and you type your answers.' : 'Press Start speaking and allow the microphone. The partner asks the first question; then just talk.'}</p>}
        {turns.map((t, i) => <div key={i} className={'sp-line ' + t.who}><span className="tiny muted">{t.who === 'ai' ? 'Partner' : t.typed ? 'You (typed)' : 'You'}</span><p lang="en">{t.text}</p></div>)}
        {interim && phase === 'listening' && <div className="sp-line me interim"><span className="tiny muted">You…</span><p lang="en">{interim}</p></div>}
      </div>
      <div className="flex gap-2 flex-wrap items-center">
        {phase === 'ready' && <Btn kind="p" className="btn-lg" icon={typing ? 'play' : 'mic'} disabled={asking} onClick={() => begin()}>{typing ? 'Start' : 'Start speaking'}</Btn>}
        {phase === 'ready' && typing && <Btn icon="mic" onClick={p.onSetup}>Use the microphone</Btn>}
        {phase === 'error' && <><Btn kind="p" icon="mic" onClick={() => { send({ type: 'reset' }); begin(false); }}>Try the microphone again</Btn><Btn onClick={() => { send({ type: 'reset' }); begin(true); }}>Continue by typing</Btn></>}
        {live && phase === 'speaking' && (voiceOn || bv) && <Btn onClick={() => { if (eng.current) eng.current.interrupt(); else quiet(); send({ type: 'voiceEnd' }); }}>Skip the partner's line</Btn>}
        {live && <Btn kind="d" onClick={finish}>Stop and get results</Btn>}
        {phase === 'processing' && <span className="small muted">Analysing your answers…</span>}
      </div>
      {live && <form className="sp-type" onSubmit={e => { e.preventDefault(); sendTyped(); }}>
        <label className="sr-only" htmlFor="sp-typed">Type your answer</label>
        <input id="sp-typed" value={typed} onChange={e => setTyped(e.target.value)} placeholder={typing ? 'Type your answer…' : 'Or type your answer…'} maxLength={600} autoComplete="off" />
        <Btn type="submit" className="btn-sm" disabled={!typed.trim()}>Send</Btn>
      </form>}
    </div>
  );
}

const GUIDED = 'Guided partner (not AI)';
/** The AI model when the server has it, otherwise (or after an error) the built-in partner. */
function makeBrain(avail: Availability, mode: Mode, level: Cefr, context: object, local: { open(): PartnerStep; next(t: Turn[]): PartnerStep }, names: string[]): Brain {
  if (!avail.dialogue) return { label: GUIDED, ai: false, open: async () => local.open(), next: async t => local.next(t) };
  const b: Brain = { label: 'AI partner', ai: true,
    open: async () => { const r = await serverTurn({ mode, level, context, turns: [], names }); if (r.error) return fallback(r.error, () => local.open()); return { text: r.text }; },
    next: async t => {
      local.next(t); // keeps the built-in partner in step, so it can take over at any moment
      const r = await serverTurn({ mode, level, context, turns: t.map(x => ({ who: x.who, text: x.text })), names });
      if (r.error) return fallback(r.error, () => local.next(t));
      return { text: r.text, done: !!r.done || t.filter(x => x.who === 'me').length >= avail.maxTurns };
    } };
  function fallback(code: string, f: () => PartnerStep) { b.ai = false; b.label = GUIDED; b.note = `The AI partner stopped (${why(code)}); the guided partner continued.`; b.open = async () => local.open(); b.next = async t => local.next(t); return f(); }
  return b;
}

// ---------------------------------------------------------------- mode 1: Conversation
function Conversation(p: { level: Cefr; avail: Availability; prefs: Prefs; onDone: SessionProps['onDone']; onExit: () => void; onSetup: () => void }) {
  const { me } = useApp(); const [k, setK] = useState(0);
  const partner = useMemo(() => conversationPartner(p.level, Date.now() + k), [k, p.level]);
  const ctx = { topic: partner.topic };
  return <Session key={k} {...p} mode="conversation" title={`Conversation · ${partner.topic}`} context={ctx} premium
    brain={() => makeBrain(p.avail, 'conversation', p.level, ctx, partner, [me.name])}
    onDone={(r, u) => p.onDone(r, u, () => setK(k + 1))}
    header={<p className="muted small">Topic: <b>{partner.topic}</b>. {p.level.startsWith('A') ? 'The partner uses simple words.' : p.level.startsWith('B') ? 'The partner uses everyday English.' : 'The partner uses advanced English.'} <span>Mistakes are explained in the report, not during the talk.</span></p>} />;
}

// ---------------------------------------------------------------- mode 2: IELTS Speaking
function Ielts(p: { level: Cefr; avail: Availability; prefs: Prefs; onDone: SessionProps['onDone']; onExit: () => void; onSetup: () => void }) {
  const { me } = useApp(); const [part, setPart] = useState<0 | 1 | 2 | 3 | null>(null), [k, setK] = useState(0);
  if (part === null) return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center gap-2"><Btn icon="back" className="btn-sm" onClick={p.onExit}>Back</Btn><b>IELTS Speaking</b></div>
      <p className="small">Practice in the IELTS format with original LEVEL UP questions. The band is an <b>unofficial estimate</b> from your answers, with examples; it is not an IELTS result.</p>
      <div className="sp-parts">
        {([[0, 'Full test', 'Parts 1, 2 and 3, about 12–14 minutes'], [1, 'Part 1 · Interview', 'Questions about you and everyday topics'], [2, 'Part 2 · Long turn', 'Cue card, 1 minute to prepare, up to 2 minutes to talk'], [3, 'Part 3 · Discussion', 'Abstract questions, reasons and comparisons']] as [0 | 1 | 2 | 3, string, string][]).map(([n, t, d]) => (
          <button key={n} className="card sp-mode" onClick={() => setPart(n)}><b className="h3">{t}</b><span className="muted small">{d}</span></button>))}
      </div>
      <div className="sp-crit">{IELTS_CRITERIA.map(c => <div key={c.key} className="small"><b>{c.name}</b><span className="muted tiny"> {`— ${c.what}`}</span></div>)}</div>
    </div>
  );
  const only = part === 0 ? undefined : part;
  const ctx = { part: only ? `Part ${only}` : 'Part 1' };
  return <Session key={k} {...p} mode="ielts" title={`IELTS Speaking · ${only ? `Part ${only}` : 'full test'}`} context={ctx} monologue={part === 2} extra={{ part: only ? `Part ${only}` : 'Full' }}
    brain={() => { const ex = ieltsExaminer(p.level, Date.now() + k, only); return { label: 'Examiner (prepared questions, not AI)', ai: p.avail.dialogue, open: async () => ex.open(), next: async t => ex.next(t) }; }}
    onDone={(r, u) => p.onDone(r, u, () => setK(k + 1))} onExit={() => setPart(null)}
    header={<p className="muted small">The examiner asks one question at a time. In Part 2 the long turn continues until the timer ends or you press Finished.</p>} />;
}

// ---------------------------------------------------------------- mode 3: Real-Life Situations with a wheel
function Situations(p: { level: Cefr; avail: Availability; prefs: Prefs; onDone: SessionProps['onDone']; onExit: () => void; onSetup: () => void }) {
  const { me } = useApp();
  const [cat, setCat] = useState('All'), [diff, setDiff] = useState('Any'), [sc, setSc] = useState<Scenario | null>(null), [go, setGo] = useState(false), [spin, setSpin] = useState(0), [turning, setTurning] = useState(false), [k, setK] = useState(0);
  const pool = SCENARIOS.filter(s => (cat === 'All' || s.category === cat) && (diff === 'Any' || s.difficulty === diff));
  const slice = 360 / SCENARIOS.length;
  function spinIt() {
    if (!pool.length || turning) return;
    const pick = pool[Math.floor(Math.random() * pool.length)], i = SCENARIOS.indexOf(pick);
    const target = 360 * 5 + (360 - (i * slice + slice / 2)); // the chosen slice stops under the pointer at the top
    setTurning(true); setSpin(s => s - (s % 360) + target);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => { setSc(pick); setTurning(false); }, reduce ? 50 : 2600);
  }
  if (sc && go) {
    const ctx = { title: sc.title, aiRole: sc.aiRole, studentRole: sc.studentRole, goal: sc.goal, missions: sc.missions.map(m => m.text) };
    return <Session key={k} {...p} mode="situation" title={`Situation · ${sc.title}`} context={ctx} extra={{ scenario: sc }}
      brain={() => makeBrain(p.avail, 'situation', p.level, ctx, situationPartner(sc, p.level), [me.name])}
      onDone={(r, u) => p.onDone(r, u, () => setK(k + 1))} onExit={() => setGo(false)}
      header={<MissionCard sc={sc} />} />;
  }
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center gap-2"><Btn icon="back" className="btn-sm" onClick={p.onExit}>Back</Btn><b>Real-Life Situations</b></div>
      <div className="flex gap-3 flex-wrap items-end">
        <label className="small">Category <select value={cat} onChange={e => setCat(e.target.value)}><option value="All">All</option>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select></label>
        <label className="small">Difficulty <select value={diff} onChange={e => setDiff(e.target.value)}>{['Any', 'Easy', 'Medium', 'Hard'].map(c => <option key={c} value={c}>{c}</option>)}</select></label>
        <span className="tiny muted">{`Situations: ${pool.length} of ${SCENARIOS.length}`}</span>
      </div>
      <div className="sp-wheel-wrap">
        <div className="sp-pointer" aria-hidden="true" />
        <svg className="sp-wheel" viewBox="-110 -110 220 220" style={{ transform: `rotate(${spin}deg)` }} role="img" aria-label="Wheel of situations">
          {SCENARIOS.map((s, i) => {
            const a0 = (i * slice - 90) * Math.PI / 180, a1 = ((i + 1) * slice - 90) * Math.PI / 180, mid = ((i + 0.5) * slice - 90);
            const inPool = pool.includes(s);
            return <g key={s.id}>
              <path d={`M0 0 L${100 * Math.cos(a0)} ${100 * Math.sin(a0)} A100 100 0 0 1 ${100 * Math.cos(a1)} ${100 * Math.sin(a1)} Z`} className={'sp-slice' + (i % 2 ? ' alt' : '') + (inPool ? '' : ' out')} />
              <text transform={`rotate(${mid}) translate(95 0)`} className={'sp-slice-t' + (inPool ? '' : ' out')} textAnchor="end" dominantBaseline="middle">{s.title}</text>
            </g>;
          })}
          <circle r="16" className="sp-hub" />
        </svg>
      </div>
      <div className="flex gap-2 flex-wrap items-center"><Btn kind="p" className="btn-lg" onClick={spinIt} disabled={!pool.length || turning}>{turning ? 'Spinning…' : 'Spin'}</Btn>
        <label className="small">or choose <select value={sc ? sc.id : ''} onChange={e => setSc(SCENARIOS.find(s => s.id === e.target.value) || null)}><option value="">—</option>{pool.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}</select></label></div>
      {sc && !turning && (
        <div className="flex flex-col gap-2" aria-live="polite">
          <MissionCard sc={sc} full />
          {CEFR.indexOf(p.level) < CEFR.indexOf(sc.min) && <p className="tiny muted">{`This situation is written for ${sc.min} and above; the partner will keep the language simple for ${p.level}.`}</p>}
          <div><Btn kind="p" icon="mic" onClick={() => setGo(true)}>Play this situation</Btn></div>
        </div>
      )}
    </div>
  );
}
function MissionCard({ sc, full }: { sc: Scenario; full?: boolean }) {
  return (
    <div className="sp-mission">
      <div className="flex items-center gap-2 flex-wrap"><b>{sc.title}</b><span className="pill">{sc.category}</span><span className="pill">{sc.difficulty}</span><span className="tiny muted">{`from ${sc.min}`}</span></div>
      {full && <p className="small">{sc.description}</p>}
      <p className="small"><b>You:</b> {sc.studentRole} · <b>Partner:</b> {sc.aiRole} · <b>Goal:</b> {sc.goal}</p>
      <ol className="small sp-missions">{sc.missions.map(m => <li key={m.id}>{m.text}</li>)}</ol>
      {full && <p className="tiny muted">Scoring: each mission counts when you say it in your own words; the report also shows fluency, grammar and vocabulary.</p>}
    </div>
  );
}

// ---------------------------------------------------------------- mode 4: Pronunciation & Fluency
function PronunciationMode(p: { level: Cefr; avail: Availability; prefs: Prefs; onDone: SessionProps['onDone']; onExit: () => void; onSetup: () => void }) {
  const { me, d } = useApp(); const cloud = useCloud();
  const [drill, setDrill] = useState<Drill | 'free' | 'test' | null>(null), [rec, setRec] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState(''), [secs, setSecs] = useState(0);
  const eng = useRef<BrowserVoice | null>(null), utts = useRef<Utterance[]>([]), t0 = useRef(0);
  const list = DRILLS.filter(x => CEFR.indexOf(x.min) <= CEFR.indexOf(p.level) + 1);
  const text = drill === 'free' ? '' : drill === 'test' ? TEST_PHRASE : drill ? drill.text : '';
  useEffect(() => { if (!rec) return; const h = setInterval(() => setSecs(s => { if (s >= 29) { stop(); return 30; } return s + 1; }), 1000); return () => clearInterval(h); }, [rec]);
  useEffect(() => () => { if (eng.current) eng.current.stop(); }, []);
  const listen = (t: string) => speakLine(t, p.prefs.accent);
  async function start() {
    setErr(''); utts.current = []; setSecs(0); t0.current = Date.now();
    const e = new BrowserVoice({ onSpeechStart: () => undefined, onUtterance: u => { utts.current.push(u); }, onInterim: () => undefined, onLevel: () => undefined, onVoiceEnd: () => undefined, onError: c => { if (c !== 'stt_off') setErr(why(c)); } },
      { lang: p.prefs.accent, role: 'pronunciation', hangMs: 2500, maxSec: 40 });
    try { await e.start(); eng.current = e; setRec(true); } catch { /* message shown */ }
  }
  async function stop() {
    if (!eng.current) return; setRec(false); setBusy(true);
    await new Promise(r => setTimeout(r, 800));
    const e = eng.current; eng.current = null; const whole = e.stop(), rate = e.rate();
    const said = utts.current.map(u => u.text).join(' ').trim();
    const a = whole.length > rate ? audioStats(resample(whole, rate, 16000), 16000) : null;
    let pron: PronResult | null = null, note = '';
    if (p.prefs.pron && p.avail.pronunciation === 'azure' && whole.length > rate) {
      const r = await assessAudio(whole, rate, { locale: p.prefs.accent, reference: text, consent: true });
      pron = mergePron(r.results); if (r.error) note = `Pronunciation assessment: ${why(r.error)}`;
    }
    const title = drill === 'free' ? 'Free speech (30 s)' : drill === 'test' ? 'Pronunciation test phrase' : drill ? `Sounds · ${drill.sound}` : 'Pronunciation';
    const r = buildReport({ id: uid(), mode: 'pronunciation', title, level: p.level, turns: [...(text ? [{ who: 'ai' as const, text: `Read: ${text}`, t: t0.current }] : []), { who: 'me', text: said || '(no words recognised)', t: Date.now() }], seconds: (Date.now() - t0.current) / 1000, audio: a, pron });
    if (note) r.limits.unshift(note);
    if (text && said && !pron) r.limits.unshift('The recognised text is shown for information only. Speech recognition guesses words from context, so a correct-looking text does not prove correct pronunciation.');
    const url = p.prefs.keep && whole.length ? URL.createObjectURL(new Blob([encodeWav(resample(whole, rate, 16000)) as any], { type: 'audio/wav' })) : null;
    const entry = toEntry(r, { part: drill && typeof drill === 'object' ? drill.id : String(drill) }); d({ type: 'speakingSaved', entry }); cloud().then(sb => saveCloud(sb, me.clerkId, entry)).catch(() => undefined);
    setBusy(false); p.onDone(r, url, () => setDrill(drill));
  }
  if (!drill) return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center gap-2"><Btn icon="back" className="btn-sm" onClick={p.onExit}>Back</Btn><b>Pronunciation &amp; Fluency</b></div>
      <p className="small">{p.avail.pronunciation === 'azure' && p.prefs.pron ? 'Your recording is assessed by the pronunciation service: sounds, words, fluency' + (p.prefs.accent === 'en-US' ? ' and intonation.' : '. (Intonation needs the American model.)') : 'The report shows what can be measured from your recording: pace, pauses and melody. Single sounds are not scored yet.'}</p>
      <div className="sp-parts">
        <button className="card sp-mode" onClick={() => setDrill('free')}><b className="h3">Free speech, 30 seconds</b><span className="muted small">Talk about your day. Fluency and intelligibility.</span></button>
        <button className="card sp-mode" onClick={() => setDrill('test')}><b className="h3">Test phrase</b><span className="muted small">“{TEST_PHRASE}”</span></button>
        {list.map(x => <button key={x.id} className="card sp-mode" onClick={() => setDrill(x)}><b className="h3">{x.sound}</b><span className="muted small">{x.tip}</span><span className="lv" data-l={x.min}>{x.min}</span></button>)}
      </div>
    </div>
  );
  const dr = typeof drill === 'object' ? drill : null;
  return (
    <div className="card flex flex-col gap-3 sp-session">
      <div className="flex items-center gap-2"><Btn icon="back" className="btn-sm" onClick={() => { if (eng.current) eng.current.stop(); eng.current = null; setRec(false); setDrill(null); }}>Back</Btn><b>{dr ? dr.sound : drill === 'free' ? 'Free speech' : 'Test phrase'}</b></div>
      {dr && <p className="small">{dr.tip}</p>}
      {text ? <blockquote className="sp-read"><span lang="en">{text}</span> <Btn className="btn-sm" icon="play" onClick={() => listen(text)}>{voiceOn ? 'Listen to the model' : 'Listen (browser voice)'}</Btn></blockquote> : <p className="small">Speak for up to 30 seconds: what did you do yesterday, and what are you planning for the weekend?</p>}
      {dr && dr.pairs && <div className="row">{dr.pairs.map(([a, b]) => <button key={a} className="chip" onClick={() => listen(`${a}. ${b}.`)}>{a} / {b}</button>)}<span className="tiny muted">Tap to hear a minimal pair.</span></div>}
      {err && <div className="sp-alert" role="alert">{err}</div>}
      <div className="sp-status" role="status" aria-live="polite"><span className={'sp-state sp-' + (busy ? 'processing' : rec ? 'listening' : 'ready')}><span className="sp-pulse" aria-hidden="true" />{busy ? 'Processing' : rec ? `Recording · ${fmt(secs)} / 0:30` : 'Ready'}</span></div>
      <div className="flex gap-2 flex-wrap">
        {!rec && !busy && <Btn kind="p" icon="mic" className="btn-lg" onClick={start} disabled={p.prefs.typeOnly}>Record</Btn>}
        {rec && <Btn kind="p" onClick={stop}>Stop and analyse</Btn>}
      </div>
      {p.prefs.typeOnly && <div className="flex gap-2 items-center flex-wrap"><p className="small">You chose typing. This exercise needs the microphone.</p><Btn icon="mic" onClick={p.onSetup}>Use the microphone</Btn></div>}
    </div>
  );
}

// ---------------------------------------------------------------- the report
const SCORE_NAMES: Record<keyof Report['scores'], string> = { pronunciation: 'Pronunciation', fluency: 'Fluency', grammar: 'Grammar', vocabulary: 'Vocabulary', coherence: 'Coherence', task: 'Task completion' };
const SOURCE: Record<string, string> = { service: 'from your audio', audio: 'from your audio', words: 'from your words', ai: 'AI estimate', none: 'not measured' };
function ReportView({ r, audioUrl, onAgain, onHome, onDeleteAudio }: { r: Report; audioUrl: string | null; onAgain: () => void; onHome: () => void; onDeleteAudio: () => void }) {
  const say = (t: string) => speakLine(t, 'en-GB');
  return (
    <div className="flex flex-col gap-4 sp-report">
      <div className="card sp-summary">
        <div className="min-w-0"><div className="kicker">Session report · {r.title}</div>
          <h2 className="h1">{r.overall === null ? 'Results' : `${r.overall} / 100`}</h2>
          <p className="small">Estimated CEFR level: <b>{r.cefr.level}</b> <span className="muted">(<span>{`${r.cefr.confidence} confidence`}</span>: <Note text={r.cefr.why.join('; ')} />)</span></p>
          <p className="tiny muted"><span>{`Practice time: ${fmt(r.seconds)}.`}</span> Scores are learning estimates, not an exam grade.</p></div>
        <div className="flex gap-2 flex-wrap"><Btn kind="p" icon="play" onClick={onAgain}>Practice again</Btn><Btn onClick={onHome}>Speaking home</Btn></div>
      </div>
      <div className="sp-scores">
        {(Object.keys(SCORE_NAMES) as (keyof Report['scores'])[]).map(k => { const s = r.scores[k]; return (
          <div key={k} className="card sp-score"><div className="flex justify-between gap-2"><b className="small">{SCORE_NAMES[k]}</b><b className="num">{s.value === null ? '—' : s.value}</b></div>
            <div className="sp-bar" aria-hidden="true"><i style={{ width: `${s.value || 0}%` }} /></div>
            <span className="tiny muted">{SOURCE[s.source]}. <Note text={s.note} /></span></div>); })}
      </div>
      {r.ielts && (
        <div className="card flex flex-col gap-2">
          <h3 className="h3">{`IELTS-style bands (unofficial) · overall ${r.ielts.overall ?? '—'}`}</h3>
          <table className="sp-table"><thead><tr><th>Criterion</th><th>Band</th><th>Why</th></tr></thead><tbody>
            {r.ielts.bands.map(b => { const c = IELTS_CRITERIA.find(x => x.key === b.key)!; return <tr key={b.key}><td>{c.name}</td><td className="num"><b>{b.band ?? '—'}</b></td><td className="small"><Note text={b.why} />{b.examples.length ? <><br /><span className="muted"><span>Examples:</span> {b.examples.map(e => `“${e}”`).join(' · ')}</span></> : null}</td></tr>; })}
          </tbody></table>
          <p className="tiny muted">{r.ielts.note}</p>
        </div>
      )}
      {r.missions && <div className="card"><h3 className="h3">Missions</h3><ul className="sp-checks">{r.missions.map(m => <li key={m.id} className={m.done ? 'ok' : ''}><Ic n={m.done ? 'check' : 'clock'} s={14} /> {m.text}{m.done ? '' : <span> — not yet</span>}</li>)}</ul></div>}
      <div className="sp-cols">
        <Block title="What you did well" items={r.didWell} />
        <div className="card"><h3 className="h3">Mistakes to improve</h3>{r.mistakes.length ? <ul className="sp-list">{r.mistakes.map((m, i) => <li key={i}><span className="sp-said">“{m.said}”</span>{m.better && <> → <b>“{m.better}”</b></>}<br /><span className="tiny muted">{m.why}</span></li>)}</ul> : <p className="small muted">No common mistakes were found. The check is automatic; a teacher can find more.</p>}</div>
        <div className="card"><h3 className="h3">Pronunciation practice</h3>{r.practice.length ? <ul className="sp-list">{r.practice.map(x => <li key={x.word}><b>{x.word}</b> <span className="tiny muted">— {x.issue}</span><br /><span className="small">{x.tip}</span><br /><Btn className="btn-sm" icon="play" onClick={() => say(x.example)}>{voiceOn ? `Listen: ${x.example}` : `Listen (browser voice): ${x.example}`}</Btn></li>)}</ul>
          : <p className="small muted">{r.scores.pronunciation.source === 'none' ? 'Sounds are not scored yet. Common sounds for Russian and Kazakh speakers to check: /θ/ and /ð/, /w/ and /v/, /ɪ/ and /iː/ — practise them in Pronunciation & Fluency.' : 'No word fell below the practice threshold. Well done!'}</p>}</div>
        <div className="card"><h3 className="h3">Better way to say it</h3>{r.betterWays.length ? <ul className="sp-list">{r.betterWays.map((b, i) => <li key={i}><span className="sp-said">“{b.said}”</span> → <b>“{b.better}”</b></li>)}</ul> : <p className="small muted">Nothing to rephrase this time.</p>}</div>
        <Block title="New vocabulary" items={r.vocabulary} />
        <Block title="Next steps" items={r.next} />
      </div>
      {r.audio && <div className="card small"><h3 className="h3">From your recording</h3><p><Note text={`${Math.round(r.audio.speechSeconds)} s of speech · pauses: ${r.audio.pauses}, longer than 1 s: ${r.audio.longPauses} · ${r.audio.syllablesPerSec ? `about ${r.audio.syllablesPerSec.toFixed(1)} syllables per second` : 'pace not measured'} · ${r.audio.pitchRangeSt !== null ? `pitch range ${r.audio.pitchRangeSt} semitones (${r.audio.pitchRangeSt < 4 ? 'quite flat: try more rise and fall' : 'lively'})` : 'pitch not measured'}${r.audio.quiet ? ' · the recording was very quiet' : ''}`} /></p><p className="tiny muted">These are signal measures (time and melody). They are not used as pronunciation errors.</p></div>}
      {audioUrl && <div className="card flex flex-col gap-2"><h3 className="h3">Your recording</h3><audio controls src={audioUrl} className="w-full" /><div><Btn kind="d" className="btn-sm" onClick={onDeleteAudio}>Delete my recording now</Btn></div><p className="tiny muted">Only in this tab. It is deleted when you leave this report.</p></div>}
      <div className="card"><h3 className="h3">How these results were made</h3><ul className="sp-list tiny">{r.limits.map((l, i) => <li key={i}>{l}</li>)}</ul></div>
    </div>
  );
}
function Block({ title, items }: { title: string; items: string[] }) {
  return <div className="card"><h3 className="h3">{title}</h3>{items.length ? <ul className="sp-list">{items.map((x, i) => <li key={i}>{x}</li>)}</ul> : <p className="small muted">—</p>}</div>;
}

const day = (t: number) => currentLang() === 'kk' ? kkDate(localParts(t), false, false, false) : new Date(t).toLocaleDateString(currentLang() === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'short' });
// ---------------------------------------------------------------- Speaking Progress
function Progress({ onBack }: { onBack: () => void }) {
  const { me, d } = useApp(); const cloud = useCloud();
  const list: Entry[] = (me && me.speakingLog) || [], st = stats(list);
  const del = async (id: string | null) => {
    if (!window.confirm(id ? 'Delete this result?' : 'Delete ALL your Speaking results? This cannot be undone.')) return;
    d({ type: 'speakingDelete', id }); const sb = await cloud(); if (sb) await deleteCloud(sb, id);
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2"><Btn icon="back" className="btn-sm" onClick={onBack}>Back</Btn><h2 className="h2">Speaking progress</h2></div>
      <div className="sp-tiles">
        {([['Sessions', st.sessions], ['Minutes of practice', st.minutes], ['Average score', st.avg ?? '—'], ['Situations practised', `${st.situations.length} / ${SCENARIOS.length}`], ['IELTS tests', st.ielts]] as [string, any][]).map(([k, v]) => <div key={k} className="card sp-tile"><span className="tiny muted">{k}</span><b className="h2 num">{v}</b></div>)}
      </div>
      {st.sessions ? <>
        <div className="sp-charts">
          <Chart title="Pronunciation" pts={st.series.pronunciation} empty="Not measured yet" />
          <Chart title="Fluency" pts={st.series.fluency} />
          <Chart title="Grammar" pts={st.series.grammar} />
          <Chart title="Overall" pts={st.series.overall} />
        </div>
        {st.situations.length > 0 && <div className="card small"><b>Situations practised:</b> {st.situations.map(id => SCENARIOS.find(s => s.id === id)?.title || id).join(', ')}</div>}
        <div className="card">
          <div className="flex justify-between items-center gap-2 flex-wrap"><h3 className="h3">Latest results</h3><Btn kind="d" className="btn-sm" onClick={() => del(null)}>Delete all</Btn></div>
          <table className="sp-table"><thead><tr><th>Date</th><th>Session</th><th>Level</th><th>Score</th><th>Pron.</th><th>Fluency</th><th>Grammar</th><th /></tr></thead><tbody>
            {st.last.map(e => <tr key={e.id}><td className="tiny">{day(e.at)}</td><td className="small">{e.title}{e.band !== null ? ` · band ${e.band}` : ''}</td><td>{e.cefr}</td><td className="num">{e.overall ?? '—'}</td><td className="num">{e.s.pronunciation ?? '—'}</td><td className="num">{e.s.fluency ?? '—'}</td><td className="num">{e.s.grammar ?? '—'}</td>
              <td><button className="btn btn-ghost btn-sm" aria-label={`Delete the result: ${e.title}`} onClick={() => del(e.id)}>Delete</button></td></tr>)}
          </tbody></table>
        </div>
      </> : <div className="card small muted">No Speaking sessions yet. Finish a session and your results appear here.</div>}
    </div>
  );
}
/** One measure over time (0–100). Single series: no legend; hover on a point shows its value and date; the table above has all values. */
function Chart({ title, pts, empty }: { title: string; pts: { at: number; v: number }[]; empty?: string }) {
  const W = 300, H = 120, L = 28, B = 18, n = pts.length;
  const x = (i: number) => L + (n <= 1 ? (W - L) / 2 : i * (W - L - 10) / (n - 1)), y = (v: number) => 6 + (100 - v) * (H - B - 6) / 100;
  const [hov, setHov] = useState<number | null>(null);
  return (
    <div className="card sp-chart">
      <div className="flex justify-between"><b className="small">{title}</b>{n > 0 && <span className="tiny muted num">{`latest ${pts[n - 1].v}`}</span>}</div>
      {n ? <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: ${pts.map(p => p.v).join(', ')}`} onMouseLeave={() => setHov(null)}>
        {[0, 50, 100].map(g => <g key={g}><line x1={L} x2={W} y1={y(g)} y2={y(g)} className="sp-grid" /><text x={L - 6} y={y(g)} className="sp-axis" textAnchor="end" dominantBaseline="middle">{g}</text></g>)}
        {n > 1 && <polyline points={pts.map((p, i) => `${x(i)},${y(p.v)}`).join(' ')} className="sp-line-mark" />}
        {pts.map((p, i) => <g key={i} onMouseEnter={() => setHov(i)} onFocus={() => setHov(i)} tabIndex={0}><circle cx={x(i)} cy={y(p.v)} r={12} fill="transparent" /><circle cx={x(i)} cy={y(p.v)} r={4} className="sp-dot-mark" /></g>)}
        {hov !== null && <g><line x1={x(hov)} x2={x(hov)} y1={4} y2={H - B} className="sp-cross" /><text x={Math.min(W - 60, Math.max(L + 4, x(hov) - 30))} y={H - 4} className="sp-axis">{pts[hov].v} · {day(pts[hov].at)}</text></g>}
      </svg> : <p className="tiny muted">{empty || 'No data yet.'}</p>}
    </div>
  );
}
