// LEVEL UP · points that count on the Leaderboard come from the database, not from the browser.
// The browser only reports WHAT was answered; the database (migration 8, record_answers) compares it with its own answer
// keys and gives the points. Answers wait in localStorage until they are sent, so nothing is lost offline. The queue is
// removed at sign-out together with all other LEVEL UP data (device.ts). While the migration is not installed,
// sending stops quietly and the app works as before.
import type { SupabaseClient } from '@supabase/supabase-js';
import { norm, ukSpelling } from './assessment';

const KEY = 'levelup-answers', MAX = 2000, BATCH = 100;
export interface Answered { id: string; v: string }
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
const store = (): Store | null => { try { return window.localStorage; } catch (e) { return null; } };

/** The text of the chosen option (options are shown in a different order than they are stored), or the typed text. */
export function choiceText(q: { options?: string[] }, value: number | string | null | undefined): string {
  if (value === null || value === undefined) return '';
  return typeof value === 'number' ? (q.options || [])[value] ?? '' : String(value);
}
/** The same form on both sides: lower case, no punctuation, British spelling. */
export const answerKey = (s: string) => ukSpelling(norm(s)).slice(0, 400);

export function readQueue(st = store()): Answered[] {
  try { const a = JSON.parse((st && st.getItem(KEY)) || '[]'); return Array.isArray(a) ? a.filter(x => x && typeof x.id === 'string' && typeof x.v === 'string') : []; } catch (e) { return []; }
}
export function noteAnswer(id: string, text: string, st = store()): void {
  const v = answerKey(text); if (!st || !id || !v) return; // an empty answer is not an attempt
  try { st.setItem(KEY, JSON.stringify([...readQueue(st), { id, v }].slice(-MAX))); } catch (e) { /* storage full or blocked */ }
}

const missing = (e: { code?: string; message?: string }) => /PGRST202|42883|Could not find the function/.test(`${e.code} ${e.message}`);
let off = false, running: Promise<number | null> | null = null;
/** Send waiting answers. Returns the points total from the database, or null when there is nothing to send or no function. */
export function flushAnswers(sb: SupabaseClient, st = store()): Promise<number | null> {
  if (running) return running; // two sends at once would count the same answers twice
  running = (async () => {
    let total: number | null = null;
    while (!off) {
      const part = readQueue(st).slice(0, BATCH); if (!part.length) break;
      const r = await sb.rpc('record_answers', { p_answers: part });
      if (r.error) { if (missing(r.error)) { off = true; st && st.removeItem(KEY); } else console.warn('LEVEL UP: points were not sent yet, will retry:', r.error.message); break; }
      total = Number((r.data as any)?.total ?? 0);
      const rest = readQueue(st).slice(part.length); // answers given during the request stay in the queue
      if (st) { if (rest.length) st.setItem(KEY, JSON.stringify(rest)); else st.removeItem(KEY); }
    }
    return total;
  })().catch(() => null).finally(() => { running = null; });
  return running;
}
