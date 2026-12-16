// LEVEL UP · answers checked by the database (record_answers, migrations 8 and 16).
// Built with VITE_SERVER_GRADING=on, Placement and Mock Test questions arrive without answers (vite.config.ts), so the
// browser asks the database which answers were right. Without the flag the browser checks them as before.
import type { SupabaseClient } from '@supabase/supabase-js';
import { cloudClient } from './cloud';
import { answerKey } from './points';

export const SERVER_GRADING = String((import.meta as any).env?.VITE_SERVER_GRADING || '') === 'on';
/** True when this question still has its answer in the browser (practice, or a build without the flag). */
export const hasKey = (q: { answer?: unknown }) => q.answer !== undefined && q.answer !== null;

const RIGHT = new Map<string, boolean>();
export const serverRight = (id: string) => RIGHT.get(id) === true;

const BATCH = 100; // record_answers accepts at most 100 answers per request
/**
 * Asks the database which answers are right and remembers the results. Empty answers are wrong without asking.
 * Returns false when the check could not be done (signed out, offline, limit reached); then nothing should be scored.
 */
export async function gradeOnServer(getToken: () => Promise<string | null>, list: { id: string; text: string }[], client?: SupabaseClient | null): Promise<boolean> {
  const sb = client === undefined ? await cloudClient(getToken) : client;
  const send = list.map(x => ({ id: x.id, v: answerKey(x.text || '') })).filter(x => x.v);
  list.forEach(x => { if (!answerKey(x.text || '')) RIGHT.set(x.id, false); });
  if (!send.length) return true;
  if (!sb) return false;
  for (let i = 0; i < send.length; i += BATCH) {
    const r = await sb.rpc('record_answers', { p_answers: send.slice(i, i + BATCH) }).then(x => x, () => ({ error: { message: 'offline' }, data: null }));
    if (r.error) return false;
    const res = (r.data as any)?.results;
    if (!Array.isArray(res)) return false; // migration 16 is not installed
    for (const x of res) if (x && typeof x.id === 'string') RIGHT.set(x.id, x.right === true);
  }
  return send.every(x => RIGHT.has(x.id));
}
