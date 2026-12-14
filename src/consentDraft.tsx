// LEVEL UP · DRAFT of the consent step. It is shown only on Preview and local copies, never on the live site, and it saves nothing.
// The button stays switched off on purpose: the texts in /legal/consent.html must first be approved by the owner and a lawyer.
// Transfer abroad is shown as information, without a box. There is no tick "I allow storage abroad instead of in Kazakhstan": consent does not replace Article 12 of Law No. 94-V.
import React, { useState } from 'react';
import { Btn } from './app';

const LIVE = 'lvlup-catalyst.vercel.app';
export const isPreview = (host = typeof location === 'undefined' ? LIVE : location.hostname) => host !== LIVE;
const PARTS: [string, string, string][] = [
  ['data', 'Collecting and processing data', 'Name, e-mail, class, work, recordings and grades, only for English lessons.'],
  ['third', 'Services that process the data', 'Each service is named in the Privacy policy. A new service needs a new consent.'],
  ['ai', 'AI tutor (optional)', 'A separate permission. Without it the student uses everything else.']
];
export function ConsentDraft() {
  const [who, setWho] = useState(''), [on, setOn] = useState<Record<string, boolean>>({});
  if (!isPreview()) return null;
  return <details className="card consent-draft">
    <summary><b>Consent step (draft, Preview only)</b></summary>
    <div className="flex flex-col gap-3">
      <p className="small muted">This is how the step could look. Nothing is saved and nothing is legally binding until the owner of the platform and a lawyer approve the text.</p>
      <fieldset className="ai-said small"><legend>Who is signing?</legend>
        <label className="row"><input type="radio" name="consent-who" checked={who === 'parent'} onChange={() => setWho('parent')} /> A parent or another legal representative of a student under 18</label>
        <label className="row"><input type="radio" name="consent-who" checked={who === 'student'} onChange={() => setWho('student')} /> A student under 18</label>
        <label className="row"><input type="radio" name="consent-who" checked={who === 'adult'} onChange={() => setWho('adult')} /> An adult, for themself</label>
      </fieldset>
      {who === 'student' ? <p className="small" role="status">You cannot sign this yourself. Ask a parent: the school gives them a paper form and checks who signs it.</p> : who && <div className="flex flex-col gap-2">
        <p className="small"><b>Information about transfer abroad</b><br /><span className="muted">Some services work outside Kazakhstan. This does not replace storage in Kazakhstan, which the law requires.</span></p>
        {PARTS.map(([k, t, d]) => <label key={k} className="row small" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}><input type="checkbox" checked={!!on[k]} onChange={e => setOn({ ...on, [k]: e.target.checked })} /><span><b>{t}</b><br /><span className="muted">{d}</span></span></label>)}
        <span className="muted tiny">No box is ticked in advance. Each part is a separate choice and can be withdrawn later in Help.</span>
      </div>}
      <div className="row flex-wrap"><Btn disabled>Save consent</Btn><a className="link small" href="/legal/consent.html" target="_blank" rel="noopener">Read the full draft</a><span className="muted tiny">Switched off: the text is not approved yet.</span></div>
    </div>
  </details>;
}
