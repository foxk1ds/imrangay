// LEVEL UP · Teacher → Settings. Only switches that change something real: the language, two habits of the cabinet (kept with the
// account), the animations of this browser, the sign-in window of Clerk and the way to Help. There is one light theme, so no theme switch.
import React, { useEffect, useState } from 'react';
import { useClerk } from '@clerk/react';
import { Avatar, Btn, useApp } from '../app';
import { currentLang, LANGS, setLang, type Lang } from '../i18n';
import { useSchool } from './ctx';
import { teacherPrefs } from './data';

function Switch({ on, title, text, set }: { on: boolean; title: string; text: string; set: (v: boolean) => void }) {
  return <div className="tc-setting"><div><b className="small">{title}</b><p className="small muted">{text}</p></div><button type="button" className={'switch ' + (on ? 'on' : '')} role="switch" aria-checked={on} aria-label={title} onClick={() => set(!on)}><i /></button></div>;
}
export default function Settings() {
  const { me, d, go, prefs, setPrefs } = useApp(), clerk = useClerk(), { sum } = useSchool(), p = teacherPrefs(me.tprefs), [l, setL] = useState<Lang>(currentLang());
  useEffect(() => { const f = () => setL(currentLang()); window.addEventListener('levelup-lang', f); return () => window.removeEventListener('levelup-lang', f); }, []);
  const save = (x: object) => d({ type: 'setTeacherPrefs', prefs: x });
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <div><h1 className="h1">Settings</h1><p className="lead mt-1 max-w-2xl">Language, messages, account and help.</p></div>
      <section className="card tc-settings"><h2 className="h2">Interface language</h2><p className="small muted">Menus, buttons and messages change at once. Lessons, tests and your students' works stay in English.</p>
        <div className="segctl" role="group" aria-label="Interface language">{LANGS.map(([k, t]) => <button key={k} type="button" lang={k} translate="no" className={l === k ? 'on' : ''} aria-pressed={l === k} onClick={() => void setLang(k)}>{t}</button>)}</div></section>
      <section className="card tc-settings"><h2 className="h2">Notifications and reviewing</h2>
        <Switch on={p.notify} title="New work messages" text="A short message appears in LEVEL UP when a student hands in homework while the site is open. E-mails are not sent." set={v => save({ notify: v })} />
        <Switch on={p.autoNext} title="Open the next work after saving" text="In the Review Center the next waiting work opens by itself when you save feedback." set={v => save({ autoNext: v })} /></section>
      <section className="card tc-settings"><h2 className="h2">Appearance</h2>
        <Switch on={!!prefs.motion} title="Animations" text="Turn off movement on the pages of this browser." set={v => setPrefs({ motion: v })} /></section>
      <section className="card tc-settings"><h2 className="h2">Account</h2>
        <div className="row"><Avatar u={me} size={44} /><div className="min-w-0 grow"><b translate="no">{me.name}</b><p className="small muted tc-cut" translate="no">{me.email}</p></div><Btn icon="edit" onClick={() => go('profile')}>Name and photo</Btn></div>
        <div className="tc-setting"><div><b className="small">Sign-in and security</b><p className="small muted">E-mail, password, Google or Apple, and the devices where you are signed in.</p></div><Btn icon="shield" onClick={() => clerk.openUserProfile()}>Manage</Btn></div>
        <div className="tc-setting"><div><b className="small">My classes</b><p className="small muted">{sum ? `Classes: ${sum.classes} · students: ${sum.students}` : 'Names, levels and codes of your classes.'}</p></div><Btn icon="users" onClick={() => go('classes')}>Open Classes</Btn></div>
        <div className="tc-setting"><div><b className="small">Sign out</b><p className="small muted">On a shared computer always sign out: your data is removed from this browser.</p></div><Btn icon="logout" onClick={() => { d({ type: 'signout' }); go('home'); }}>Sign out</Btn></div></section>
      <section className="card tc-settings"><h2 className="h2">Help and support</h2>
        <div className="tc-setting"><div><b className="small">Answers, problem report and your data</b><p className="small muted">How the cabinet works, how to report a problem and how to download your data.</p></div><Btn icon="arrowR" onClick={() => go("help")}>Open Help</Btn></div></section>
    </div>
  );
}
