// LEVEL UP · the teacher's feedback as the student reads it: the comment first, then the notes by criteria (if there are any).
import React from 'react';
import { unpackFeedback } from './data';
import './teacher.css';

export function FeedbackView({ score, feedback }: { score: number | null; feedback: string | null }) {
  const f = unpackFeedback(feedback), parts = Object.entries(f.parts).filter(([, v]) => v);
  return (
    <div className="card tc-feedback">
      <div className="row"><b>Teacher feedback</b>{score !== null && <span className="pill graded" translate="no">{score}/100</span>}</div>
      {(f.overall || !parts.length) && (f.overall ? <p className="small tc-pre" translate="no">{f.overall}</p> : <p className="small">No comment.</p>)}
      {parts.length > 0 && <dl className="tc-notes">{parts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="tc-pre" translate="no">{v}</dd></div>)}</dl>}
    </div>
  );
}
