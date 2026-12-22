// LEVEL UP · is the AI model switched on for this person? Asked once per sign-in; nothing is sent to the AI service.
// While the school has not activated it (no key, not allowed for students …) the tutor's button is not shown at all:
// a button that can only say "unavailable" helps nobody.
import { useEffect, useState } from 'react';

/** 'ok' or the reason the model is unavailable. */
export async function checkAi(): Promise<string> {
  try {
    const clerk = (window as any).Clerk, token = clerk && clerk.session ? await clerk.session.getToken() : null; if (!token) return 'sign_in';
    const r = await fetch('/api/assistant', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify({ status: true }) });
    const j = await r.json().catch(() => null);
    return r.ok && j && j.ready ? 'ok' : (j && j.error) || 'http_' + r.status;
  } catch (e) { return 'network'; }
}
const NOT_ACTIVE = new Set(['', 'not_configured', 'teachers_only', 'students_off', 'sign_in', 'http_404', 'http_405', 'http_200']);
/** false: the feature is not activated here. A temporary problem (limit, no connection) still shows the button and a clear message. */
export const aiActive = (status: string) => !NOT_ACTIVE.has(status);
let last: { who: string; status: Promise<string> } | null = null;
export function useAiActive(who: string): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let live = true; setOn(false);
    if (!last || last.who !== who) last = { who, status: checkAi() };
    last.status.then(s => { if (live) setOn(aiActive(s)); });
    return () => { live = false; };
  }, [who]);
  return on;
}
