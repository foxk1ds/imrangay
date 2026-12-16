// LEVEL UP · the English tutor for students. The server (api/assistant.js) decides whether a student may use the AI model, which
// homework rule applies and how many questions are left. When the model is not available the same window answers from the
// built-in rules and dictionary, and every answer says where it came from. Chats are not saved by LEVEL UP.
// 2026-12: no template answers in place of the model. When the model is not available the window says so honestly.
import React, { useEffect, useRef, useState } from 'react';
import { useApp, useSessionIfClerk, Btn, Ic, TutorButton, localOnlyReply, type AiCtx, type AiReply } from './app';
import { CLOUD_ON, cloudClient } from './cloud';
import { CLERK_ON } from './clerk';
import { act } from './schoolExtra';
import { classify, REDIRECT } from '../api/_tutor.js';
import { needsPerson, unsuitable, HELP_TEXT, ADULT_TEXT } from '../api/_student.js';

export interface TutorTask { id: string; title: string; policy: 'limited' | 'allowed' }
const OPEN = 'levelup-tutor';
/** Opens the tutor for one piece of homework; the server then applies that homework's rule. */
export const openTutor = (task: TutorTask) => window.dispatchEvent(new CustomEvent(OPEN, { detail: task }));

const KINDS: [string, string, string, string[]][] = [
  ['tutor', 'Question', 'Ask a question about English', ['What is the difference between "say" and "tell"?', 'How can I remember new words?']],
  ['grammar', 'Grammar', 'Which rule is difficult for you?', ['Explain Present Perfect', 'When do I use "a" and "the"?']],
  ['mistake', 'My mistake', 'Write your sentence and what confuses you', ['Why is "He don\'t like milk" wrong?']],
  ['words', 'Words', 'Write one to five English words', ['What does reluctant mean?', 'Words about travel']],
  ['reading', 'Reading', 'Write the difficult sentence from your text', ['How do I find the main idea of a text?']],
  ['writing', 'Writing', 'Write one paragraph of your own text', ['How do I start an opinion essay?', 'Useful phrases for a formal letter']]
];
type From = 'ai' | 'rules' | 'site';
interface Msg { me?: boolean; text: string; from?: From; note?: string; goto?: AiReply['goto']; sent?: 'ok' | 'no' }
const WHY: Record<string, string> = {
  teachers_only: 'The school has not switched on the AI model for students yet.', students_off: 'The school administrator has turned AI off for students.', not_configured: 'The AI service is not set up on the server yet.',
  limits: 'The AI limits cannot be checked right now.', network: 'There is no connection to LEVEL UP.', sign_in: 'Please sign in again.',
  no_consent: 'The AI model opens after the school records a parent’s permission.', user_day: 'You have reached your limit of AI questions for today. It starts again tomorrow.',
  budget: 'The AI limit for the whole school has been reached. It starts again tomorrow or next month.', rate_limited: 'You have sent a lot of questions this hour.', quota: 'The AI service is busy now.',
  paused: 'The school has paused the AI tutor for now.', too_fast: 'Please wait a minute before the next question.'
};
const FROM: Record<From, string> = { ai: 'AI answer. It can be wrong: check with your teacher or a dictionary.', rules: 'Answer from the built-in rules, without AI', site: '' };

const OFF = 'The AI tutor is temporarily unavailable.';
/** Asks the server whether the model is available to this person now. Nothing is sent to the AI service. */
async function checkServer(): Promise<string> {
  try {
    const clerk = (window as any).Clerk, token = clerk && clerk.session ? await clerk.session.getToken() : null; if (!token) return 'sign_in';
    const r = await fetch('/api/assistant', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify({ status: true }) });
    const j = await r.json().catch(() => null);
    return r.ok && j && j.ready ? 'ok' : (j && j.error) || 'http_' + r.status;
  } catch (e) { return 'network'; }
}
async function askServer(body: object): Promise<{ text: string; care?: boolean; mode?: string } | { error: string }> {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 30000);
  try {
    const clerk = (window as any).Clerk, token = clerk && clerk.session ? await clerk.session.getToken() : null; if (!token) return { error: 'sign_in' };
    const r = await fetch('/api/assistant', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify(body), signal: ctl.signal });
    const j = await r.json().catch(() => null);
    return r.ok && j && j.text ? j : { error: (j && j.error) || 'http_' + r.status };
  } catch (e) { return { error: 'network' }; } finally { clearTimeout(timer); }
}

export function StudentTutor() {
  const { ctx, go, me } = useApp() as { ctx: AiCtx; go: (tab: string) => void; me: any }, { session } = useSessionIfClerk();
  const [open, setOpen] = useState(false), [kind, setKind] = useState('tutor'), [task, setTask] = useState<TutorTask | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]), [val, setVal] = useState(''), [busy, setBusy] = useState(false);
  const [avail, setAvail] = useState(''); // '' checking · 'ok' · the reason it is unavailable
  const key = 'levelup-tutor-ok-v1-' + me.id; // removed at sign-out (device.ts)
  const [ready, setReady] = useState(() => { try { return localStorage.getItem(key) === '1'; } catch (e) { return false; } });
  const start = () => { try { localStorage.setItem(key, '1'); } catch (e) { /* storage blocked: shown again next time */ } setReady(true); };
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open && ready) { setAvail(''); checkServer().then(setAvail); } }, [open, ready]); // asked again each time the window opens
  useEffect(() => { if (body.current) body.current.scrollTop = body.current.scrollHeight; }, [msgs, open, busy]);
  useEffect(() => {
    const show = (e: Event) => { setTask((e as CustomEvent<TutorTask>).detail); setKind('tutor'); setMsgs([]); setOpen(true); };
    window.addEventListener(OPEN, show); return () => window.removeEventListener(OPEN, show);
  }, []);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [open]);
  const K = KINDS.find(x => x[0] === kind) || KINDS[0];

  async function send(raw: string) {
    const text = raw.trim().slice(0, 1500); if (!text || busy || !ready) return;
    const before = msgs; setMsgs([...before, { me: true, text }]); setVal('');
    const add = (m: Msg) => { setMsgs(x => [...x, m]); setBusy(false); };
    if (needsPerson(text)) return add({ text: HELP_TEXT, from: 'site' }); // at once, without any server
    if (unsuitable(text)) return add({ text: ADULT_TEXT, from: 'site' });
    if (classify(text) === 'blocked') return add({ text: REDIRECT, from: 'site' });
    const own = localOnlyReply(text, ctx); if (own) return add({ ...own, from: 'rules' });
    setBusy(true);
    // Safety answers above never need the model. For a real question, ask the server again if the model was unavailable:
    // the school may have switched it on (or recorded a permission) since the window opened.
    if (avail && avail !== 'ok') { const st = await checkServer(); setAvail(st); if (st !== 'ok') return add({ text: OFF, note: WHY[st] || 'Please try again later.', from: 'site' }); }
    const it = ctx.item, r = await askServer({
      messages: before.filter(m => m.me || m.from === 'ai').slice(-6).map(m => ({ role: m.me ? 'user' : 'model', text: m.text })).concat([{ role: 'user', text }]),
      help: kind, level: me.placed ? me.level : null, names: [me.name], assignment: task ? task.id : undefined,
      task: it ? { level: it.level, skill: it.skill, q: it.q, options: it.options, answered: ctx.answered, explain: ctx.answered ? it.explain : undefined } : undefined
    });
    if ('text' in r) return add({ text: r.text, from: r.care ? 'site' : 'ai', note: r.mode === 'limited' ? 'Hints only: you have homework that limits AI.' : undefined });
    if (r.error === 'no_ai_for_this_task') return add({ text: 'Your teacher set this homework without AI. Do it yourself; you can ask your teacher for help.', from: 'site' });
    if (r.error === 'hints_only') return add({ text: 'I can explain and give hints, but I do not make whole pages or finished work for students.', from: 'site' });
    if (!['quota', 'upstream', 'timeout', 'network', 'empty_reply', 'rate_limited', 'too_fast'].includes(r.error)) setAvail(r.error);
    add({ text: OFF, note: WHY[r.error] || 'The AI service did not answer this time. Please try again in a few minutes.', from: 'site' });
  }
  async function report(i: number) {
    let sent: Msg['sent'] = 'no';
    try { const c = CLOUD_ON && CLERK_ON && session ? await cloudClient(() => session.getToken()) : null; if (c) { await act(c, 'send_support', { p_category: 'AI answer', p_message: 'A student reported this answer of the tutor: ' + msgs[i].text.slice(0, 1300), p_page: 'tutor/' + kind, p_browser: '' }); sent = 'ok'; } } catch (e) { /* shown below */ }
    setMsgs(x => x.map((m, n) => (n === i ? { ...m, sent } : m)));
  }
  if (ctx.inTest) return null; // no help during placement, topic and mock tests
  return <>
    <TutorButton open={open} onClick={() => setOpen(o => !o)} label="English tutor" text="English tutor" />
    {open && <div className="ai-panel" role="dialog" aria-label="English tutor">
      <div className="ai-head"><div className="ai-title"><b>English tutor</b><span>Explains and gives hints · you do the work</span></div>
        <button className="icon-b" onClick={() => setOpen(false)} aria-label="Close the tutor"><Ic n="x" s={16} /></button></div>
      {!ready ? <div className="ai-body"><h2 className="h3">Before you start</h2>
        <ul className="small flex flex-col gap-1" style={{ paddingLeft: 18, listStyle: 'disc' }}>
          <li>This is a computer program, not a person and not your teacher.</li>
          <li>It can make mistakes. Check important things with your teacher or a dictionary.</li>
          <li>It explains and gives hints. It does not do homework and does not give marks.</li>
          <li>Do not write your name, phone, address, school or other personal details.</li>
          <li>If the AI model is connected, your question goes to a service outside Kazakhstan. Contacts and your name are removed first.</li>
          <li>LEVEL UP does not save this chat.</li>
        </ul><div><Btn kind="p" onClick={start}>I understand</Btn></div></div> : <>
        {task && <div className="tutor-task small"><span className="min-w-0"><b>Homework:</b> <span translate="no">{task.title}</span> <span className="pill">{task.policy === 'limited' ? 'Limited AI' : 'AI allowed'}</span></span><button className="link" onClick={() => { setTask(null); setMsgs([]); }}>Leave homework</button></div>}
        <div className="ai-chips tutor-kinds" role="group" aria-label="What do you need help with?">{KINDS.map(([k, t]) => <button key={k} className={'chip' + (k === kind ? ' on' : '')} aria-pressed={k === kind} onClick={() => setKind(k)}>{t}</button>)}</div>
        {avail && avail !== 'ok' && <div className="tutor-off small" role="status"><Ic n="warn" s={16} /><span className="flex flex-col"><b>{OFF}</b><span>{WHY[avail] || 'Please try again later.'}</span><span>You can still use the lessons, Review and the Library.</span></span></div>}
        <div className="ai-body" ref={body} aria-live="polite">
          {!msgs.length && <><p className="muted small">{K[2]}. Write in English or Russian.</p>{K[3].map(q => <button key={q} className="chip tutor-try" lang="en" onClick={() => send(q)}>{q}</button>)}</>}
          {msgs.map((m, i) => m.me ? <div key={i} className="ai-m me" translate="no">{m.text}</div> : <div key={i} className="tutor-answer">
            <div className="ai-m ai" lang={m.from !== 'site' && !/[Ѐ-ӿ]/.test(m.text) ? 'en' : undefined}>{m.text}</div>
            {m.goto && <button className="link small" onClick={() => { go(m.goto!.tab); setOpen(false); }}>{m.goto.label}</button>}
            {m.note && <span className="muted tiny">{m.note}</span>}
            {m.from && FROM[m.from] && <span className="muted tiny">{FROM[m.from]}</span>}
            {m.from === 'ai' && (m.sent ? <span className="tiny" role="status">{m.sent === 'ok' ? 'Sent to the administrator. Thank you.' : 'The report was not sent. Please tell your teacher.'}</span> : <button className="link tiny" onClick={() => report(i)}>Report a wrong or strange answer</button>)}
          </div>)}
          {busy && <div className="ai-m ai muted"><span className="typing"><i /><i /><i /></span></div>}
        </div>
        <form className="ai-form" onSubmit={e => { e.preventDefault(); send(val); }}>
          <input className="inp" value={val} onChange={e => setVal(e.target.value)} maxLength={1500} placeholder={K[2]} aria-label="Your question to the tutor" />
          <Btn kind="p" icon="send" type="submit" disabled={busy || !val.trim()} aria-label="Send" />
        </form></>}
    </div>}
  </>;
}

/** The student's own statement about AI (school standard, p. 8). Asked only when the homework allows some use of AI. */
export function AiStatement({ used, tool, onUsed, onTool }: { used: boolean | null; tool: string; onUsed: (v: boolean) => void; onTool: (v: string) => void }) {
  return <fieldset className="ai-said small"><legend>Did you use AI for this work?</legend>
    <label className="row"><input type="radio" name="ai-used" checked={used === false} onChange={() => onUsed(false)} /> No</label>
    <label className="row"><input type="radio" name="ai-used" checked={used === true} onChange={() => onUsed(true)} /> Yes</label>
    {used && <input className="inp" value={tool} onChange={e => onTool(e.target.value)} maxLength={80} placeholder="Which tool? For example: LEVEL UP tutor" aria-label="AI tool you used" />}
    <span className="muted tiny">An honest “yes” does not lower your mark. You do not have to show your chat.</span></fieldset>;
}
