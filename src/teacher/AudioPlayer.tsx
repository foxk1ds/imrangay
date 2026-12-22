// LEVEL UP · player for a handed-in recording. It plays the ORIGINAL file of the student (never a computer voice), only after Play is
// pressed, and only one recording at a time. The file is read once into the memory of this tab, so there is no link that could expire
// in the middle of listening or be copied from the page.
import React, { useEffect, useRef, useState } from 'react';
import { Btn, Ic } from '../app';
import { clock } from './data';
import './teacher.css';

export const SPEEDS = [0.75, 1, 1.25, 1.5];
let playing: HTMLAudioElement | null = null, speed = 1; // the chosen speed stays for the next recording

export function AudioPlayer({ load, id, seconds, label }: { load: () => Promise<Blob>; id: string; seconds?: number | null; label: string }) {
  const el = useRef<HTMLAudioElement>(null), measuring = useRef(false), read = useRef(load); read.current = load;
  const [url, setUrl] = useState(''), [err, setErr] = useState(''), [on, setOn] = useState(false), [t, setT] = useState(0), [len, setLen] = useState(0), [rate, setRate] = useState(speed), [n, setN] = useState(0);
  useEffect(() => {
    let live = true, made = ''; setUrl(''); setErr(''); setT(0); setLen(0); setOn(false);
    read.current().then(b => { if (!live) return; if (!b.size) throw new Error('The recording is empty.'); made = URL.createObjectURL(b); setUrl(made); }).catch(e => { if (live) setErr(String((e && e.message) || e)); });
    return () => { live = false; if (made) URL.revokeObjectURL(made); };
  }, [id, n]);
  useEffect(() => () => { if (playing === el.current) playing = null; }, []);
  const total = len || seconds || 0;
  // Browsers write no length into a fresh recording. Going to the end once makes the browser measure it; nothing is heard.
  function measured() {
    const a = el.current; if (!a) return;
    if (Number.isFinite(a.duration) && a.duration > 0) { setLen(a.duration); if (measuring.current) { measuring.current = false; a.currentTime = 0; setT(0); } return; }
    if (!measuring.current) { measuring.current = true; try { a.currentTime = 1e7; } catch { measuring.current = false; } }
  }
  function toggle() {
    const a = el.current; if (!a || !url) return;
    if (!a.paused) { a.pause(); return; }
    if (measuring.current) { measuring.current = false; a.currentTime = 0; }
    if (playing && playing !== a) playing.pause();
    playing = a; a.playbackRate = rate; a.play().catch(() => setErr('This browser could not play the recording. Try Chrome or Edge.'));
  }
  const seek = (x: number) => { const a = el.current; if (!a) return; const v = Math.max(0, Math.min(total, x)); a.currentTime = v; setT(v); };
  const pick = (r: number) => { speed = r; setRate(r); if (el.current) el.current.playbackRate = r; };
  if (err) return <div className="tc-player" role="alert"><span className="small">{err}</span><Btn className="btn-sm" onClick={() => setN(n + 1)}>Try again</Btn></div>;
  return (
    <div className="tc-player" role="group" aria-label={label}>
      <audio ref={el} src={url || undefined} preload="metadata" onLoadedMetadata={measured} onDurationChange={measured}
        onTimeUpdate={e => { if (measuring.current) measured(); else setT(e.currentTarget.currentTime); }} onPlay={() => setOn(true)} onPause={() => setOn(false)}
        onEnded={() => { setOn(false); seek(0); }} onError={() => { if (url) setErr('This browser could not play the recording. Try Chrome or Edge.'); }} />
      <button type="button" className="tc-play" onClick={toggle} disabled={!url} aria-label={on ? 'Pause' : 'Play'} title={on ? 'Pause' : 'Play'}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">{on ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5l11 7-11 7z" />}</svg>
      </button>
      <button type="button" className="icon-b" onClick={() => seek(t - 5)} disabled={!url} aria-label="Back 5 seconds" title="Back 5 seconds"><Ic n="repeat" s={16} /></button>
      <span className="tc-time num-only" translate="no">{clock(t)}</span>
      <input type="range" className="tc-seek" min={0} max={total || 1} step={0.1} value={Math.min(t, total || 1)} disabled={!url || !total} onChange={e => seek(Number(e.target.value))}
        onKeyDown={e => { const k = e.key === 'ArrowRight' ? 2 : e.key === 'ArrowLeft' ? -2 : 0; if (k) { e.preventDefault(); seek(t + k); } }}
        aria-label="Position in the recording" aria-valuetext={`${clock(t)} / ${clock(total)}`} style={{ '--p': `${total ? Math.min(100, (t / total) * 100) : 0}%` } as React.CSSProperties} />
      <span className="tc-time num-only" translate="no">{total ? clock(total) : '–:––'}</span>
      <span className="tc-speeds" role="group" aria-label="Playback speed">{SPEEDS.map(r => <button key={r} type="button" className={rate === r ? 'on' : ''} aria-pressed={rate === r} aria-label={`Playback speed: ${r}`} onClick={() => pick(r)}>{r}×</button>)}</span>
      {!url && <span className="tiny muted" role="status">Loading the recording…</span>}
    </div>
  );
}
