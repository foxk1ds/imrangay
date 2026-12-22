// LEVEL UP Speaking · provider adapters in the browser. Each engine has one small interface, so a provider can be swapped without
// touching the screens:
//   Voice engine      BrowserVoice (free: Web Audio + own VAD + SpeechRecognition + speechSynthesis) | RealtimeVoice (OpenAI, server flag)
//   Dialogue brain    serverBrain (text model through /api/speaking) | built-in partner (src/speaking/partner.ts)
//   Pronunciation     assessAudio → /api/speaking op=pronounce (Azure, server flag) ; without it only local audio measures
//   Language          local analysis (src/speaking/analysis.ts) + optional serverFeedback at the end
// Nothing here holds a secret. Audio stays in memory of this tab unless the learner agrees to send a recording for assessment.
import { Vad, db, rms, resample, encodeWav, splitForService, concat } from './audio';
import type { PronResult } from './analysis';

// ---------------------------------------------------------------- server
export type ApiAnswer<T> = Partial<T> & { error?: string };
export async function api<T = any>(op: string, payload: object, ms = 15000): Promise<ApiAnswer<T>> {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), ms);
  try {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return { error: 'offline' } as ApiAnswer<T>;
    const clerk = (window as any).Clerk, token = clerk && clerk.session ? await clerk.session.getToken() : null;
    if (!token) return { error: 'sign_in' } as ApiAnswer<T>;
    const r = await fetch('/api/speaking', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify({ op, ...payload }), signal: ctl.signal });
    const j = await r.json().catch(() => null);
    return r.ok && j && !j.error ? j : { error: (j && j.error) || (r.status === 404 ? 'no_server' : 'http_' + r.status) };
  } catch (e: any) { return { error: e && e.name === 'AbortError' ? 'timeout' : 'network' } as ApiAnswer<T>; } finally { clearTimeout(timer); }
}
/** Who is speaking. The server keeps one constant voice for each role. */
export type VoiceRole = 'examiner' | 'partner' | 'pronunciation';
export interface Availability { dialogue: boolean; pronunciation: 'azure' | 'off'; realtime: 'openai' | 'off'; voice: 'elevenlabs' | 'off'; voiceNames: Record<VoiceRole, string> | null; maxSessionSec: number; maxTurns: number; reason: string | null }
export const OFFLINE: Availability = { dialogue: false, pronunciation: 'off', realtime: 'off', voice: 'off', voiceNames: null, maxSessionSec: 600, maxTurns: 24, reason: null };
export async function availability(): Promise<Availability & { error?: string }> {
  const r = await api<Availability>('status', {}, 8000);
  return r.error ? { ...OFFLINE, error: r.error } : ({ ...OFFLINE, ...r } as Availability);
}
/** Messages for every error a learner can meet; never a raw code. */
export const ERR: Record<string, string> = {
  mic_denied: 'Microphone permission was denied. Allow the microphone for this site in the browser settings (the lock icon next to the address), then try again.',
  mic_missing: 'No microphone was found. Connect a headset or use a device with a microphone.',
  mic_busy: 'The microphone is used by another app. Close it and try again.',
  no_audio_api: 'This browser cannot record audio. Use a recent Chrome, Edge or Safari.',
  insecure: 'The microphone works only on a secure (https) page.',
  offline: 'You are offline. Check the internet connection. You can continue by typing.',
  network: 'No connection to LEVEL UP. The guided partner continues.',
  timeout: 'The AI did not answer in time. The guided partner continues.',
  quota: 'The AI service is busy now. The guided partner continues.', upstream: 'The AI service had an error. The guided partner continues.',
  rate_limited: 'You have reached the limit for this hour. Try again later.', too_fast: 'Too many requests in a minute. Please wait a moment.',
  user_day: 'You have reached today\'s AI limit. It starts again tomorrow.', user_limit: 'You have used today\'s pronunciation minutes. They start again tomorrow.',
  day_limit: 'The school\'s pronunciation minutes for today are used up.', budget: 'The school\'s monthly limit for AI is reached.',
  paused: 'The school has paused this AI feature.', not_configured: 'This AI feature is not switched on for LEVEL UP yet.', students_off: 'The school has not switched on AI for students.',
  no_consent: 'The AI features open after the school records a parent\'s permission.', sign_in: 'Sign in to use the AI features.', stt_network: 'Speech recognition has no connection now. Type your answers in the box.', no_speech: 'No speech was heard in the recording.',
  consent: 'Please agree to send the recording first.', too_long: 'The recording is too long.', too_short: 'The recording is too short.', limits: 'The limits could not be checked. Try again later.',
  no_server: 'The Speaking server is not available here.',
  voice_key: 'The voice service did not accept the server key. The text is shown on the screen.', voice_play: 'This browser could not play the voice. The text is shown on the screen.',
  voice_setup: 'The studio voice is not set up correctly yet. The text is shown on the screen.',
  voice_failed: 'The partner\'s voice did not load. Read the line on the screen; the session continues.'
};
export const why = (code: string) => ERR[code] || 'Something went wrong. Please try again.';

// ---------------------------------------------------------------- the partner's voice: ElevenLabs through /api/speaking
// One fixed voice for each role (chosen on the server). The MP3 is streamed: playback starts with the first chunk. Lines already
// heard in this tab are kept in memory, so "Listen again" costs nothing. If a line fails, the text stays on the screen and the
// browser voice is NOT used instead: the learner never hears a different voice by surprise.
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const heard = new Map<string, Blob>();
export class CloudSpeaker {
  private audio: HTMLAudioElement | null = null; private ctl: AbortController | null = null; private url = ''; private done: ((r: string) => void) | null = null;
  lastText = ''; lines = 0;
  private el() { if (!this.audio) { this.audio = new Audio(); this.audio.preload = 'auto'; } return this.audio; }
  /** Call inside the click that starts a session: Safari then lets this element play later lines without another tap. */
  unlock() { try { const a = this.el(); a.src = SILENT; const p = a.play(); if (p && p.catch) p.catch(() => undefined); } catch { /* fine */ } }
  stop() {
    if (this.ctl) { this.ctl.abort(); this.ctl = null; }
    if (this.audio) { try { this.audio.pause(); } catch { /* none */ } }
    if (this.url) { URL.revokeObjectURL(this.url); this.url = ''; }
    const d = this.done; this.done = null; if (d) d('interrupted');
  }
  /** Speaks exactly this text in the voice of this role. → 'ok' | 'interrupted' | an error code. */
  async play(text: string, rate: number, role: VoiceRole): Promise<string> {
    this.stop(); this.lastText = text; this.lines++;
    const key = role + '|' + rate.toFixed(2) + '|' + text, ctl = new AbortController(); this.ctl = ctl;
    let blob = heard.get(key) || null, res: Response | null = null;
    if (!blob) {
      const clerk = (window as any).Clerk, token = clerk && clerk.session ? await clerk.session.getToken().catch(() => null) : null;
      if (!token) return 'sign_in';
      try {
        res = await fetch('/api/speaking', { method: 'POST', signal: ctl.signal, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify({ op: 'voice', text, rate, role }) });
      } catch (e: any) { return ctl.signal.aborted ? 'interrupted' : 'network'; }
      if (!res.ok || !res.body) { const j = await res.json().catch(() => null); return (j && j.error) || 'voice_failed'; }
    }
    if (ctl.signal.aborted) return 'interrupted';
    const a = this.el();
    const ended = new Promise<string>(resolve => {
      this.done = resolve;
      a.onended = () => { if (this.done === resolve) { this.done = null; resolve('ok'); } };
      a.onerror = () => { if (this.done === resolve) { this.done = null; resolve('voice_play'); } };
    });
    const MS: any = (window as any).ManagedMediaSource || (window as any).MediaSource;
    if (!blob && res && MS && MS.isTypeSupported && MS.isTypeSupported('audio/mpeg')) {
      // streaming: append MP3 chunks as they arrive and start playing after the first one
      const ms = new MS(), parts: Uint8Array[] = []; this.url = URL.createObjectURL(ms); a.src = this.url; (a as any).disableRemotePlayback = true;
      await new Promise(r => ms.addEventListener('sourceopen', r, { once: true }));
      const sb = ms.addSourceBuffer('audio/mpeg'), reader = res.body!.getReader();
      const append = (c: Uint8Array) => new Promise<void>(r => { sb.addEventListener('updateend', () => r(), { once: true }); sb.appendBuffer(c); });
      let started = false;
      try {
        for (;;) {
          const { done, value } = await reader.read(); if (done) break; if (ctl.signal.aborted) return 'interrupted';
          parts.push(value); await append(value);
          if (!started) { started = true; a.play().catch(() => { const d = this.done; this.done = null; if (d) d('voice_play'); }); }
        }
        if (ms.readyState === 'open') ms.endOfStream();
        heard.set(key, new Blob(parts as any, { type: 'audio/mpeg' })); if (heard.size > 40) heard.delete(heard.keys().next().value as string);
      } catch { if (ctl.signal.aborted) return 'interrupted'; const d = this.done; this.done = null; if (d) d('voice_failed'); }
    } else {
      if (!blob && res) { try { blob = await res.blob(); } catch { return ctl.signal.aborted ? 'interrupted' : 'voice_failed'; } heard.set(key, blob); }
      if (ctl.signal.aborted) return 'interrupted';
      this.url = URL.createObjectURL(blob!); a.src = this.url;
      a.play().catch(() => { const d = this.done; this.done = null; if (d) d('voice_play'); });
    }
    const r = await ended; if (this.url) { URL.revokeObjectURL(this.url); this.url = ''; } if (this.ctl === ctl) this.ctl = null; return r;
  }
}
/** The browser's own voice: used only when the learner turns it on by name. The most natural English voice this device has. */
export function browserVoice(lang: string): SpeechSynthesisVoice | null {
  const s = typeof window !== 'undefined' ? window.speechSynthesis : null; if (!s) return null;
  const v = s.getVoices().filter(x => x.lang && x.lang.replace('_', '-').startsWith(lang));
  const rank = (x: SpeechSynthesisVoice) => (/premium|enhanced|neural|natural|siri/i.test(x.name) ? 4 : /google|microsoft .*online/i.test(x.name) ? 3 : /serena|libby|sonia|ryan|kate|martha|arthur/i.test(x.name) ? 2 : /compact|eloquence|albert|bad news|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph/i.test(x.name) ? -5 : 0);
  return v.sort((a, b) => rank(b) - rank(a))[0] || null;
}
/** Speaks one line with the browser voice; a new line always replaces the old one, so two lines never sound together. */
export function sayInBrowser(text: string, lang: string, rate: number): Promise<void> {
  return new Promise(resolve => {
    const s = typeof window !== 'undefined' ? window.speechSynthesis : null; if (!s) return resolve();
    s.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = rate; u.voice = browserVoice(lang); u.onend = () => resolve(); u.onerror = () => resolve(); s.speak(u);
    setTimeout(resolve, 2500 + text.split(/\s+/).length * 600 / rate); // some browsers never fire onend
  });
}

// ---------------------------------------------------------------- microphone + VAD (shared by both voice engines)
export interface Utterance { text: string; pcm: Float32Array; rate: number; ms: number; confidence: number | null; typed?: boolean; at?: number }
export interface VoiceEvents {
  onSpeechStart(bargeIn: boolean): void; onUtterance(u: Utterance): void; onInterim(text: string): void;
  onLevel(db: number): void; onError(code: string): void; onVoiceEnd(): void; onPartnerText?(text: string): void; onNote?(code: string): void;
}
function micError(e: any) {
  const n = e && e.name;
  return n === 'NotAllowedError' || n === 'SecurityError' ? (location.protocol !== 'https:' && location.hostname !== 'localhost' ? 'insecure' : 'mic_denied') : n === 'NotFoundError' || n === 'OverconstrainedError' ? 'mic_missing' : n === 'NotReadableError' ? 'mic_busy' : 'mic_denied';
}
class Mic {
  ctx: AudioContext | null = null; stream: MediaStream | null = null; node: ScriptProcessorNode | null = null; src: MediaStreamAudioSourceNode | null = null;
  rate = 48000; session: Float32Array[] = []; sessionLen = 0; maxLen = 0;
  async open(maxSec: number, onChunk: (x: Float32Array) => void) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw { name: 'NoApi' };
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    this.ctx = new AC(); const ctx = this.ctx as AudioContext; this.rate = ctx.sampleRate; this.maxLen = Math.floor(maxSec * this.rate);
    this.src = ctx.createMediaStreamSource(this.stream);
    this.node = ctx.createScriptProcessor(2048, 1, 1); // AudioWorklet would need a separate module file; this works in every browser
    this.node.onaudioprocess = ev => {
      const x = new Float32Array(ev.inputBuffer.getChannelData(0));
      if (this.sessionLen < this.maxLen) { this.session.push(x); this.sessionLen += x.length; }
      onChunk(x);
    };
    const mute = ctx.createGain(); mute.gain.value = 0; this.src.connect(this.node); this.node.connect(mute); mute.connect(ctx.destination);
    if (ctx.state === 'suspended') await ctx.resume();
  }
  recording() { return concat(this.session); }
  close() {
    try { this.node && (this.node.onaudioprocess = null); this.src && this.src.disconnect(); this.node && this.node.disconnect(); } catch { /* already closed */ }
    this.stream && this.stream.getTracks().forEach(t => t.stop()); this.ctx && this.ctx.close().catch(() => undefined);
    this.stream = null; this.ctx = null;
  }
}

// ---------------------------------------------------------------- Voice engine 1: free, in the browser
export interface VoiceEngine { readonly name: string; start(): Promise<void>; say(text: string, rate: number): Promise<void>; interrupt(): void; stop(): Float32Array; rate(): number; speaking(): boolean; recognises: boolean }
export class BrowserVoice implements VoiceEngine {
  name = 'microphone'; recognises: boolean;
  private mic = new Mic(); private vad: Vad; private rec: any = null; private talking = false; private live = false;
  private utt: Float32Array[] = []; private pre: Float32Array[] = []; private finals = ''; private interim = ''; private conf: number[] = []; private startedAt = 0;
  private pendingEnd: ReturnType<typeof setTimeout> | null = null; private frame: Float32Array = new Float32Array(0);
  constructor(private ev: VoiceEvents, private o: { lang: string; hangMs: number; maxSec: number; speaker?: CloudSpeaker | null; role: VoiceRole; /** the partner's lines are only shown as text */ silent?: () => boolean }) {
    this.vad = new Vad({ frameMs: 20, hangMs: o.hangMs, startMs: 140 });
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition; this.recognises = !!SR;
  }
  rate() { return this.mic.rate; }
  speaking() { return this.talking; }
  async start() {
    try {
      await this.mic.open(this.o.maxSec, x => this.chunk(x));
    } catch (e: any) { this.ev.onError(e && e.name === 'NoApi' ? 'no_audio_api' : micError(e)); throw e; }
    this.live = true; this.startRecognition();
  }
  private lost = 0;
  private startRecognition() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition; if (!SR) return;
    const r = new SR(); r.lang = this.o.lang; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
    r.onresult = (e: any) => {
      if (this.talking) return; // the partner's own voice from the loudspeaker must not become the learner's words
      this.lost = 0; let inter = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const x = e.results[i]; if (x.isFinal) { this.finals += ' ' + x[0].transcript; if (typeof x[0].confidence === 'number' && x[0].confidence > 0) this.conf.push(x[0].confidence); } else inter += x[0].transcript;
      }
      this.interim = inter; this.ev.onInterim((this.finals + ' ' + inter).trim());
    };
    r.onerror = (e: any) => {
      if (e.error === 'network' && ++this.lost >= 3) { this.recognises = false; this.ev.onError('stt_network'); return; } // no endless silent restarts
      if (e.error === 'language-not-supported') { this.recognises = false; this.ev.onError('stt_off'); return; }
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { this.recognises = false; this.ev.onError('stt_off'); } };
    r.onend = () => { if (this.live && this.recognises) { try { r.start(); } catch { /* restarts on the next end */ } } };
    try { r.start(); this.rec = r; } catch { this.recognises = false; }
  }
  private chunk(x: Float32Array) {
    // VAD on 20 ms frames
    const fs = Math.round(this.mic.rate * 0.02); const all = new Float32Array(this.frame.length + x.length); all.set(this.frame); all.set(x, this.frame.length);
    let o = 0;
    for (; o + fs <= all.length; o += fs) {
      const level = db(rms(all, o, o + fs)); this.ev.onLevel(level);
      const e = this.vad.push(level, this.talking ? 22 : 12); // while the partner talks only clear, louder speech counts (barge-in)
      if (e === 'start') {
        if (this.pendingEnd) { clearTimeout(this.pendingEnd); this.pendingEnd = null; }
        const barge = this.talking; if (barge) this.interrupt();
        this.utt = [...this.pre]; this.startedAt = Date.now(); this.ev.onSpeechStart(barge);
      } else if (e === 'end') this.finish();
    }
    this.frame = all.slice(o);
    if (this.vad.speaking) this.utt.push(x);
    else { this.pre.push(x); while (this.pre.length > 4) this.pre.shift(); } // ≈170 ms of audio before the start
  }
  private finish() {
    const pcm = concat(this.utt), ms = Date.now() - this.startedAt; this.utt = [];
    // recognition usually delivers the final words a moment after the silence; wait for them a little
    this.pendingEnd = setTimeout(() => {
      this.pendingEnd = null;
      const text = (this.finals + ' ' + this.interim).replace(/\s+/g, ' ').trim(), c = this.conf.length ? this.conf.reduce((a, b) => a + b, 0) / this.conf.length : null;
      this.finals = ''; this.interim = ''; this.conf = [];
      if (ms < 350 && !text) return; // a cough or a click
      this.ev.onUtterance({ text, pcm, rate: this.mic.rate, ms, confidence: c });
    }, this.recognises ? 700 : 0);
  }
  private settle: (() => void) | null = null;
  say(text: string, rate: number): Promise<void> {
    if (this.settle) this.settle(); // a new line replaces the old one: the old promise ends too
    const sp = this.o.speaker;
    if (sp) return new Promise(resolve => {
      let done = false;
      const end = () => { if (done) return; done = true; if (this.settle === end) this.settle = null; const was = this.talking; this.talking = false; if (was) { this.finals = ''; this.interim = ''; this.ev.onVoiceEnd(); } resolve(); };
      this.talking = true; this.settle = end;
      sp.play(text, rate, this.o.role).then(r => { if (r !== 'ok' && r !== 'interrupted' && this.ev.onNote) this.ev.onNote(r); end(); });
    });
    if (this.o.silent && this.o.silent()) { this.ev.onVoiceEnd(); return Promise.resolve(); }
    return new Promise(resolve => {
      const s = window.speechSynthesis; if (!s) { this.ev.onVoiceEnd(); return resolve(); }
      s.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = this.o.lang; u.rate = rate;
      u.voice = browserVoice(this.o.lang);
      let done = false;
      const end = () => { if (done) return; done = true; if (this.settle === end) this.settle = null; const was = this.talking; this.talking = false; if (was) { this.finals = ''; this.interim = ''; this.ev.onVoiceEnd(); } resolve(); };
      u.onend = end; u.onerror = end; this.talking = true; this.settle = end;
      s.speak(u);
      setTimeout(end, 2500 + text.split(/\s+/).length * 600 / rate); // some browsers never fire onend
    });
  }
  // Barge-in: the voice stops at once and the pending say() ends, so the dialogue never waits for a line nobody hears.
  interrupt() { const s = this.settle; if (this.talking) { this.talking = false; if (this.o.speaker) this.o.speaker.stop(); else { try { window.speechSynthesis.cancel(); } catch { /* none */ } } } if (s) s(); }
  stop() {
    this.live = false; this.interrupt(); if (this.pendingEnd) clearTimeout(this.pendingEnd);
    try { this.rec && this.rec.abort(); } catch { /* ended */ }
    const pcm = this.mic.recording(); this.mic.close(); return pcm;
  }
}

// ---------------------------------------------------------------- Voice engine 2: OpenAI Realtime over WebRTC (premium, server flag)
// Speech in, end of turn (semantic VAD), reply and voice all happen at OpenAI with low latency; interruption is handled by the
// server VAD (interrupt_response). The microphone is also recorded locally for the pronunciation engine.
export class RealtimeVoice implements VoiceEngine {
  name = 'OpenAI Realtime voice'; recognises = true;
  private pc: RTCPeerConnection | null = null; private dc: RTCDataChannel | null = null; private audio: HTMLAudioElement | null = null;
  private mic = new Mic(); private talking = false; private startedAt = 0; private turnStart = 0;
  constructor(private ev: VoiceEvents, private o: { level: string; mode: string; context: object; maxSec: number }) {}
  rate() { return this.mic.rate; }
  speaking() { return this.talking; }
  async start() {
    const s = await api<{ secret: string; model: string }>('realtime', { level: this.o.level, mode: this.o.mode, context: this.o.context }, 12000);
    if (s.error) { this.ev.onError(s.error); throw new Error(s.error); }
    let turn: Float32Array[] = [], inTurn = false;
    try { await this.mic.open(this.o.maxSec, x => { if (inTurn) turn.push(x); }); } catch (e) { this.ev.onError(micError(e)); throw e; }
    const pc = new RTCPeerConnection(); this.pc = pc;
    this.audio = new Audio(); this.audio.autoplay = true; pc.ontrack = e => { if (this.audio) this.audio.srcObject = e.streams[0]; };
    this.mic.stream!.getAudioTracks().forEach(t => pc.addTrack(t, this.mic.stream!));
    const dc = pc.createDataChannel('oai-events'); this.dc = dc;
    dc.onmessage = m => {
      let e: any; try { e = JSON.parse(m.data); } catch { return; }
      if (e.type === 'input_audio_buffer.speech_started') { const barge = this.talking; this.talking = false; inTurn = true; turn = []; this.turnStart = Date.now(); this.ev.onSpeechStart(barge); }
      else if (e.type === 'input_audio_buffer.speech_stopped') inTurn = false;
      else if (e.type === 'conversation.item.input_audio_transcription.completed') { this.ev.onUtterance({ text: String(e.transcript || '').trim(), pcm: concat(turn), rate: this.mic.rate, ms: Date.now() - this.turnStart, confidence: null }); turn = []; }
      else if (e.type === 'response.output_audio_transcript.done' || e.type === 'response.audio_transcript.done') this.ev.onPartnerText && this.ev.onPartnerText(String(e.transcript || ''));
      else if (e.type === 'output_audio_buffer.started') this.talking = true;
      else if (e.type === 'output_audio_buffer.stopped' || e.type === 'output_audio_buffer.cleared') { this.talking = false; this.ev.onVoiceEnd(); }
      else if (e.type === 'error') this.ev.onError('upstream');
    };
    const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
    const r = await fetch('https://api.openai.com/v1/realtime/calls', { method: 'POST', body: offer.sdp, headers: { authorization: 'Bearer ' + s.secret, 'content-type': 'application/sdp' } });
    if (!r.ok) { this.ev.onError('upstream'); throw new Error('sdp'); }
    await pc.setRemoteDescription({ type: 'answer', sdp: await r.text() });
    this.startedAt = Date.now();
    dc.onopen = () => dc.send(JSON.stringify({ type: 'response.create' })); // the partner opens the conversation
  }
  async say() { /* the realtime model speaks by itself */ }
  interrupt() { if (this.dc && this.dc.readyState === 'open') this.dc.send(JSON.stringify({ type: 'response.cancel' })); this.talking = false; }
  stop() { try { this.dc && this.dc.close(); this.pc && this.pc.close(); } catch { /* closed */ } if (this.audio) this.audio.srcObject = null; const pcm = this.mic.recording(); this.mic.close(); return pcm; }
}

// ---------------------------------------------------------------- Pronunciation engine (server adapter)
function b64(bytes: Uint8Array) { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + 0x8000))); return btoa(s); }
/** Sends the ORIGINAL audio of one utterance (≤ 28 s pieces, WAV 16 kHz) for assessment. Unscripted without a reference text. */
export async function assessAudio(pcm: Float32Array, rate: number, o: { locale: 'en-GB' | 'en-US'; reference?: string; consent: boolean }): Promise<{ results: PronResult[]; error?: string }> {
  const pieces = splitForService(resample(pcm, rate, 16000), 16000, 28).filter(p => p.length > 16000 * 0.6), results: PronResult[] = [];
  for (const p of pieces.slice(0, 4)) {
    const r = await api<{ result: PronResult }>('pronounce', { audio: b64(encodeWav(p)), locale: o.locale, reference: pieces.length === 1 ? o.reference || '' : '', consent: o.consent }, 25000);
    if (r.error) return { results, error: r.error };
    if (r.result) results.push(r.result as PronResult);
  }
  return { results };
}
export async function serverFeedback(payload: object) { const r = await api<{ feedback: any }>('feedback', payload, 30000); return r.error ? null : r.feedback; }
export async function serverTurn(payload: object) { return api<{ text: string; done?: boolean; care?: boolean }>('turn', payload, 14000); }
