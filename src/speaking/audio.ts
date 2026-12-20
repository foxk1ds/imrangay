// LEVEL UP Speaking · audio measures computed from the ORIGINAL recording (not from the transcript). Pure functions, no browser APIs,
// so they run in tests with synthetic signals. These are signal measures (timing, pauses, pitch movement); they cannot tell which
// sound was pronounced, so they never produce phoneme results. Phoneme and word accuracy come only from a pronunciation service.

/** Linear-interpolation resampling to 16 kHz mono (what pronunciation services expect). */
export function resample(input: Float32Array, from: number, to = 16000): Float32Array {
  if (from === to) return input.slice();
  const ratio = from / to, n = Math.floor(input.length / ratio), out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = i * ratio, a = Math.floor(x), b = Math.min(a + 1, input.length - 1), f = x - a;
    out[i] = input[a] * (1 - f) + input[b] * f;
  }
  return out;
}

/** 16-bit PCM WAV file (RIFF) from float samples in [-1, 1]. */
export function encodeWav(pcm: Float32Array, rate = 16000): Uint8Array {
  const buf = new ArrayBuffer(44 + pcm.length * 2), v = new DataView(buf);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, pcm.length * 2, true);
  for (let i = 0; i < pcm.length; i++) { const s = Math.max(-1, Math.min(1, pcm[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return new Uint8Array(buf);
}
/** Reads back a 16-bit mono WAV (used by tests and the server's size checks). */
export function decodeWav(bytes: Uint8Array): { rate: number; pcm: Float32Array } | null {
  if (bytes.length < 44) return null;
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (o: number) => String.fromCharCode(bytes[o], bytes[o + 1], bytes[o + 2], bytes[o + 3]);
  if (tag(0) !== 'RIFF' || tag(8) !== 'WAVE' || v.getUint16(20, true) !== 1 || v.getUint16(22, true) !== 1 || v.getUint16(34, true) !== 16) return null;
  const rate = v.getUint32(24, true), n = Math.floor((bytes.length - 44) / 2), pcm = new Float32Array(n);
  for (let i = 0; i < n; i++) pcm[i] = v.getInt16(44 + i * 2, true) / 0x8000;
  return { rate, pcm };
}

export const rms = (x: Float32Array, a = 0, b = x.length) => { let s = 0; for (let i = a; i < b; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, b - a)); };
export const db = (v: number) => 20 * Math.log10(Math.max(v, 1e-6));

/** Streaming voice-activity detector with an adaptive noise floor. Feed it one frame (≈20 ms) at a time.
 *  It decides the end of a turn (silence for `hangMs` after speech) and is used for barge-in while the partner talks. */
export class Vad {
  floor = -60; speaking = false; private loud = 0; private quiet = 0; speechMs = 0;
  constructor(public opts: { frameMs: number; startMs?: number; hangMs: number; margin?: number; minDb?: number }) {}
  /** → 'start' when speech begins, 'end' when the turn ends, otherwise null. */
  push(level: number, margin = this.opts.margin ?? 12): 'start' | 'end' | null {
    const fr = this.opts.frameMs, min = this.opts.minDb ?? -50, on = level > Math.max(this.floor + margin, min);
    if (!this.speaking) this.floor = on ? this.floor : this.floor * 0.95 + level * 0.05; // learn the room noise only in silence
    if (on) { this.loud += fr; this.quiet = 0; } else { this.quiet += fr; if (!this.speaking) this.loud = 0; }
    if (this.speaking) this.speechMs += fr;
    if (!this.speaking && this.loud >= (this.opts.startMs ?? 120)) { this.speaking = true; this.speechMs = this.loud; return 'start'; }
    if (this.speaking && this.quiet >= this.opts.hangMs) { this.speaking = false; this.loud = 0; return 'end'; }
    return null;
  }
  reset() { this.speaking = false; this.loud = 0; this.quiet = 0; this.speechMs = 0; }
}

/** Pitch of one frame by autocorrelation, 70–400 Hz (human voice); null when the frame is not clearly voiced. */
export function pitchOf(frame: Float32Array, rate: number): number | null {
  const minLag = Math.floor(rate / 400), maxLag = Math.floor(rate / 70);
  if (frame.length < maxLag * 2 || rms(frame) < 0.01) return null;
  let e0 = 0; for (let i = 0; i < frame.length; i++) e0 += frame[i] * frame[i];
  let best = 0, lag = 0;
  for (let l = minLag; l <= maxLag; l++) {
    let s = 0; for (let i = 0; i + l < frame.length; i++) s += frame[i] * frame[i + l];
    const c = s / e0; if (c > best) { best = c; lag = l; }
  }
  return best > 0.5 && lag ? rate / lag : null;
}

export interface AudioStats {
  seconds: number; speechSeconds: number; pauses: number; longPauses: number; longestPause: number; meanPause: number;
  speechRatio: number; syllablesPerSec: number | null; pitchRangeSt: number | null; pitchMedianHz: number | null; voicedShare: number; clipped: boolean; quiet: boolean;
}
/** Timing and melody measures from a mono recording. A pause = silence of ≥ 0.25 s between stretches of speech; a long pause ≥ 1 s. */
export function audioStats(pcm: Float32Array, rate: number): AudioStats {
  const frame = Math.round(rate * 0.02), n = Math.floor(pcm.length / frame), lv: number[] = [];
  let peak = 0; for (let i = 0; i < pcm.length; i++) peak = Math.max(peak, Math.abs(pcm[i]));
  for (let i = 0; i < n; i++) lv.push(db(rms(pcm, i * frame, (i + 1) * frame)));
  const sorted = [...lv].sort((a, b) => a - b), noise = sorted[Math.floor(sorted.length * 0.1)] ?? -60, top = sorted[Math.floor(sorted.length * 0.95)] ?? -60;
  const thr = Math.max(noise + Math.min(15, (top - noise) * 0.45), -50);
  const on = lv.map(x => x > thr);
  // smooth: speech shorter than 60 ms is noise; silence shorter than 100 ms is a stop consonant, not a pause
  const fill = (arr: boolean[], val: boolean, max: number) => { let i = 0; while (i < arr.length) { if (arr[i] === val) { i++; continue; } let j = i; while (j < arr.length && arr[j] !== val) j++; if (j - i <= max && i > 0 && j < arr.length) for (let k = i; k < j; k++) arr[k] = val; i = j; } };
  fill(on, true, 5); fill(on, false, 3);
  const first = on.indexOf(true), last = on.lastIndexOf(true);
  const pauses: number[] = [];
  if (first >= 0) { let run = 0; for (let i = first; i <= last; i++) { if (!on[i]) run++; else { if (run * 0.02 >= 0.25) pauses.push(run * 0.02); run = 0; } } }
  const speechFrames = on.filter(Boolean).length, span = first >= 0 ? (last - first + 1) * 0.02 : 0;
  // syllable nuclei ≈ local peaks of the smoothed level inside speech, at least 100 ms apart and 3 dB above the dips around them
  const sm = lv.map((_, i) => (lv[i - 1] ?? lv[i]) * 0.25 + lv[i] * 0.5 + (lv[i + 1] ?? lv[i]) * 0.25);
  let nuclei = 0, lastPk = -10, dip = Infinity;
  for (let i = 1; i < sm.length - 1; i++) {
    if (!on[i]) { dip = Math.min(dip, sm[i]); continue; }
    dip = Math.min(dip, sm[i]);
    if (sm[i] >= sm[i - 1] && sm[i] > sm[i + 1] && sm[i] - dip >= 3 && i - lastPk >= 5) { nuclei++; lastPk = i; dip = sm[i]; }
  }
  const pf = Math.round(rate * 0.04), pitches: number[] = [];
  let voiced = 0;
  for (let i = 0; i + pf <= pcm.length; i += pf) {
    if (!on[Math.floor(i / frame)]) continue;
    const p = pitchOf(pcm.subarray(i, i + pf), rate); if (p) { pitches.push(p); voiced++; }
  }
  pitches.sort((a, b) => a - b);
  const q = (f: number) => pitches[Math.min(pitches.length - 1, Math.floor(pitches.length * f))];
  const range = pitches.length >= 10 ? 12 * Math.log2(q(0.9) / q(0.1)) : null;
  const speechSeconds = speechFrames * 0.02;
  return {
    seconds: pcm.length / rate, speechSeconds, pauses: pauses.length, longPauses: pauses.filter(p => p >= 1).length,
    longestPause: pauses.length ? Math.max(...pauses) : 0, meanPause: pauses.length ? pauses.reduce((a, b) => a + b, 0) / pauses.length : 0,
    speechRatio: span ? speechSeconds / span : 0, syllablesPerSec: speechSeconds >= 1 ? nuclei / speechSeconds : null,
    pitchRangeSt: range === null ? null : Math.round(range * 10) / 10, pitchMedianHz: pitches.length ? Math.round(q(0.5)) : null,
    voicedShare: pf ? voiced / Math.max(1, Math.ceil(speechFrames * frame / pf)) : 0, clipped: peak >= 0.999, quiet: top < -40
  };
}

/** Joins chunks of float samples (one utterance from the microphone). */
export function concat(parts: Float32Array[]): Float32Array {
  const out = new Float32Array(parts.reduce((a, p) => a + p.length, 0)); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; } return out;
}
/** Splits a long recording into pieces of at most maxSec (services accept ≤ 30 s per request), cutting in the quietest place. */
export function splitForService(pcm: Float32Array, rate: number, maxSec = 28): Float32Array[] {
  const out: Float32Array[] = [], max = Math.floor(maxSec * rate), win = Math.floor(rate * 0.05);
  let start = 0;
  while (pcm.length - start > max) {
    let best = start + max, bestE = Infinity;
    for (let c = start + Math.floor(max * 0.6); c + win < start + max; c += win) { const e = rms(pcm, c, c + win); if (e < bestE) { bestE = e; best = c + Math.floor(win / 2); } }
    out.push(pcm.slice(start, best)); start = best;
  }
  if (pcm.length - start > rate * 0.3) out.push(pcm.slice(start));
  return out;
}
