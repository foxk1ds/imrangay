// LEVEL UP · Google and Apple sign-in in a small window of their own, while LEVEL UP stays open behind it.
// Google and Apple check the password themselves and do not allow their page inside another site, so a window is the
// smoothest honest way. Clerk still does the sign-in (its official authenticateWithPopup); this file only adds what the
// person sees: a LEVEL UP loading page instead of a white window, a waiting card, clear messages, and the finishing step.
import React, { useEffect, useRef, useState } from 'react';
import { useClerk } from '@clerk/react';
import { tr } from './i18n';

export type Provider = 'google' | 'apple';
export const PROVIDER_NAME: Record<Provider, string> = { google: 'Google', apple: 'Apple' };
/** Which provider button of the sign-in form was pressed (Clerk documents these class names), or null. */
export function providerOf(target: EventTarget | null): Provider | null {
  const b = target instanceof Element ? target.closest('button') : null, m = b && /\bcl-socialButtons(?:Block|Icon)Button__(google|apple)\b/.exec(b.className);
  return m ? m[1] as Provider : null;
}
/** The address the provider's answer comes back to when one more step is needed (a new account, or a cancelled sign-in). */
export const isCallback = (hash: string) => /^#\/?sso-callback/.test(hash);
/** "…#/signup/continue" → the form and the step of that form, or null when the attempt failed. */
export function nextStep(to: string): { form: 'signup' | 'signin'; path: string } | null {
  const m = /#\/(signup|signin)(\/[a-z-]+)$/.exec(to); return m ? { form: m[1] as 'signup' | 'signin', path: m[2] } : null;
}
/** Size and place of the window: in the middle of LEVEL UP, never larger than the screen. */
export function windowBox(w: { screenX: number; screenY: number; outerWidth: number; outerHeight: number; screen: { availWidth: number; availHeight: number } }) {
  const width = Math.min(480, w.screen.availWidth), height = Math.min(680, w.screen.availHeight);
  return { width, height, left: Math.max(0, Math.round(w.screenX + (w.outerWidth - width) / 2)), top: Math.max(0, Math.round(w.screenY + (w.outerHeight - height) / 2)) };
}
/** A plain sentence for a failed or cancelled attempt. Codes come from Clerk; its own text is technical. */
export function failText(code: string, name: string): string {
  if (/access_denied|cancel/i.test(code)) return `Sign-in with ${name} was cancelled. Nothing was changed.`;
  if (/too_many|rate/i.test(code)) return 'Too many attempts. Wait a minute and try again.';
  return `Sign-in with ${name} did not finish. Try again or use your email.`;
}

function openWindow(name: string): Window | null {
  const b = windowBox(window); let w: Window | null = null;
  try { w = window.open('about:blank', 'levelup-signin', `popup=yes,width=${b.width},height=${b.height},left=${b.left},top=${b.top}`); } catch (e) { return null; }
  if (!w || w.closed) return null;
  try { // our own page inside our own empty window, until the provider's page arrives
    const doc = w.document, css = (el: HTMLElement, s: string) => { el.style.cssText = s; return el; };
    doc.title = 'LEVEL UP'; doc.documentElement.lang = document.documentElement.lang; doc.body.replaceChildren();
    css(doc.body, 'margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0B4F66;color:#FFFFFF;font:16px/1.5 Inter,system-ui,sans-serif;text-align:center');
    const logo = css(doc.createElement('b'), 'font-size:26px;letter-spacing:-.01em'), text = css(doc.createElement('p'), 'margin:0;padding:0 24px;color:#C9DFE8');
    logo.textContent = 'LEVEL UP'; text.textContent = tr(`Opening ${name}…`); doc.body.append(logo, text);
    w.focus();
  } catch (e) { /* the window is still usable without our page */ }
  return w;
}

type Wait = { p: Provider; step: 'open' | 'checking' | 'stopped'; msg: string };
/** Runs one attempt at a time. `start` must be called directly in the click, or the browser blocks the window. */
export function useProviderSignIn(mode: 'signin' | 'signup', role: string) {
  const clerk = useClerk(), [wait, setWait] = useState<Wait | null>(null), win = useRef<Window | null>(null), timer = useRef(0), run = useRef(0);
  const stop = () => { window.clearInterval(timer.current); run.current++; };
  useEffect(() => stop, []);
  async function start(p: Provider) {
    const client = clerk.client; if (!client) return;
    stop(); const mine = run.current, name = PROVIDER_NAME[p], home = location.origin + '/';
    const params = { strategy: `oauth_${p}` as const, redirectUrl: home + '#/sso-callback', redirectUrlComplete: home, oidcPrompt: 'select_account' };
    const popup = openWindow(name); win.current = popup; setWait({ p, step: 'open', msg: '' });
    try {
      if (!popup) { // windows are blocked: the same tab goes to the provider and comes back by itself
        if (mode === 'signup') await client.signUp.authenticateWithRedirect({ ...params, unsafeMetadata: { role } }); else await client.signIn.authenticateWithRedirect(params);
        return;
      }
      let gone = 0;
      timer.current = window.setInterval(() => {
        if (!popup.closed) return;
        // closed by the person, or by itself after success: then the account opens within a few seconds
        if (!gone) { gone = Date.now(); setWait({ p, step: 'checking', msg: '' }); }
        else if (Date.now() - gone > 8000) { stop(); setWait({ p, step: 'stopped', msg: `The ${name} window was closed before sign-in finished.` }); }
      }, 400);
      if (mode === 'signup') await client.signUp.authenticateWithPopup({ ...params, popup, unsafeMetadata: { role } }); else await client.signIn.authenticateWithPopup({ ...params, popup });
    } catch (e: any) {
      if (mine !== run.current) return;
      stop(); try { popup && popup.close(); } catch (x) { /* already closed */ }
      setWait({ p, step: 'stopped', msg: failText(String(e?.errors?.[0]?.code || ''), name) });
    }
  }
  function cancel() { stop(); try { win.current && win.current.close(); } catch (e) { /* already closed */ } setWait(null); }
  return { wait, start, cancel, show: () => { try { win.current && win.current.focus(); } catch (e) { /* closed */ } } };
}

export function WaitCard({ wait, start, cancel, show }: ReturnType<typeof useProviderSignIn>) {
  const h = useRef<HTMLHeadingElement>(null); useEffect(() => { h.current && h.current.focus(); }, [wait && wait.step]);
  if (!wait) return null; const name = PROVIDER_NAME[wait.p], stopped = wait.step === 'stopped';
  return (
    <div className="card auth-card oauth-wait" role="status">
      {!stopped && <span className="oauth-spin" aria-hidden="true" />}
      <h1 className="h2" tabIndex={-1} ref={h}>{stopped ? 'Not signed in yet' : wait.step === 'checking' ? 'Finishing sign-in…' : `Continue in the ${name} window`}</h1>
      <p className="muted small">{stopped ? wait.msg : wait.step === 'checking' ? 'Your account opens in a few seconds.' : `Choose your account there. LEVEL UP stays open here and signs you in by itself.`}</p>
      <div className="oauth-btns">
        {stopped ? <button type="button" className="btn btn-p" onClick={() => void start(wait.p)}>Try again</button> : wait.step === 'open' && <button type="button" className="btn btn-s" onClick={show}>Show the window</button>}
        <button type="button" className="linkbtn" onClick={cancel}>{stopped ? 'Use another way to sign in' : 'Cancel'}</button>
      </div>
    </div>
  );
}

/** The last step after Google or Apple when Clerk needs one: the person is new here, already has an account, or cancelled.
 *  Before this step existed, such a person came back to "Create your account" and nothing happened. */
export function FinishSignIn({ role, onFail, onMore }: { role: string | null; onFail: (msg: string) => void; onMore: (path: string, form: 'signup' | 'signin') => void }) {
  const clerk = useClerk(), once = useRef(false);
  useEffect(() => {
    if (!clerk.loaded || once.current) return; once.current = true;
    const intent = new URLSearchParams(location.search).get('intent'), home = location.origin + '/';
    const failed = () => {
      const c = clerk.client, errs = [c?.signIn?.firstFactorVerification, c?.signUp?.verifications?.externalAccount].filter(v => v?.error), v = errs[0];
      onFail(failText(String(v?.error?.code || ''), /apple/.test(String(v?.strategy)) ? 'Apple' : /google/.test(String(v?.strategy)) ? 'Google' : 'Google or Apple'));
    };
    const late = window.setTimeout(failed, 25000);
    // every extra step opens in the form on this site ("signup" or "signin" says which form), never on Clerk's own pages
    const up = (s: string) => home + '#/signup/' + s, inn = (s: string) => home + '#/signin/' + s;
    clerk.handleRedirectCallback({
      signInUrl: home + '#/failed', signUpUrl: home + '#/failed', continueSignUpUrl: up('continue'), verifyEmailAddressUrl: up('verify-email-address'), signUpProtectCheckUrl: up('protect-check'),
      firstFactorUrl: inn('factor-one'), secondFactorUrl: inn('factor-two'), resetPasswordUrl: inn('reset-password'), signInProtectCheckUrl: inn('protect-check'),
      signInFallbackRedirectUrl: home, signUpFallbackRedirectUrl: home, reloadResource: intent === 'signIn' || intent === 'signUp' ? intent : undefined, ...(role ? { unsafeMetadata: { role } } : {})
    }, async to => { window.clearTimeout(late); const next = nextStep(String(to)); if (next) onMore(next.path, next.form); else failed(); })
      .catch(() => { window.clearTimeout(late); failed(); });
  }, [clerk.loaded]); // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="card auth-card oauth-wait" role="status"><span className="oauth-spin" aria-hidden="true" /><h1 className="h2">Finishing sign-in…</h1><p className="muted small">Your account opens in a few seconds.</p></div>;
}
