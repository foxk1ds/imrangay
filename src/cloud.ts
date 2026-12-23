// LEVEL UP · optional Supabase sync.
// The app keeps working fully offline from localStorage. When VITE_SUPABASE_URL and a publishable (anon) key are
// set, each signed-in student's data is also saved to Supabase Postgres, so progress survives a new browser or
// device. Requests carry the student's Clerk session token; Row Level Security in supabase/migrations decides
// what each user can read or write. The service-role key is never used in the browser.
import type { SupabaseClient } from '@supabase/supabase-js';
import { MORE_CLASSICS } from './readers';
import { RETOLD } from './stories';

const env = ((import.meta as any).env || {}) as Record<string, string | undefined>;
// Default project: LEVEL UP on Supabase. Both values are public by design (the publishable key ships to every browser,
// like the Clerk publishable key); what each user may read or write is enforced by Row Level Security in the database.
// Env variables override them; set VITE_SUPABASE_URL to "off" to run without the database.
const DEFAULT_URL = 'https://psoqccybdsclqxgfexle.supabase.co';
const DEFAULT_KEY = 'sb_publishable_h8A1j4dX2luf3Vq352NxBg_1l6cy8SD';
// A Preview deployment (team address "…-projects.vercel.app") must never write to the live school database. It runs without a
// database unless its own test project is set in VITE_SUPABASE_URL; the live address is refused there even if it is set.
export const isPreviewHost = (host: string) => /-projects\.vercel\.app$/i.test(host);
export const databaseUrl = (url: string, host: string) => isPreviewHost(host) && (!url || url.replace(/\/$/, '') === DEFAULT_URL) ? 'off' : url;
const ENV_URL = databaseUrl(String(env.VITE_SUPABASE_URL || ''), typeof location === 'undefined' ? '' : location.hostname);
export const SUPABASE_URL = ENV_URL === 'off' ? '' : ENV_URL || DEFAULT_URL;
export const SUPABASE_KEY = ENV_URL === 'off' ? '' : String(env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY || (ENV_URL ? '' : DEFAULT_KEY));
// a service-role key must never reach the browser: refuse to start if one is configured by mistake
const looksSecret = /^sb_secret_/.test(SUPABASE_KEY) || /"role"\s*:\s*"service_role"/.test(decodeJwtPayload(SUPABASE_KEY));
export const CLOUD_ON = /^https:\/\/[^/]+$/.test(SUPABASE_URL.replace(/\/$/, '')) && !!SUPABASE_KEY && !looksSecret;
if (looksSecret) console.error('LEVEL UP: a Supabase secret/service-role key was configured for the browser. Cloud sync is disabled; use the publishable (anon) key.');

function decodeJwtPayload(t: string): string {
  const p = t.split('.')[1]; if (!p) return '';
  try { return atob(p.replace(/-/g, '+').replace(/_/g, '/')); } catch { return ''; }
}

let client: SupabaseClient | null = null;
// the client is shared, but the token getter always belongs to the account that is signed in now
// (otherwise the next student on a shared computer would send the previous student's session)
let tokenFn: () => Promise<string | null> = async () => null;
export async function cloudClient(getToken: () => Promise<string | null>): Promise<SupabaseClient | null> {
  if (!CLOUD_ON) return null;
  tokenFn = getToken;
  if (client) return client;
  const { createClient } = await import('@supabase/supabase-js'); // loaded only when cloud sync is configured
  client = createClient(SUPABASE_URL.replace(/\/$/, ''), SUPABASE_KEY, { accessToken: () => tokenFn(), auth: { persistSession: false } });
  return client;
}

export interface CloudUser {
  id: string; clerkId?: string; name: string; level: string; placed: boolean;
  reading?: Record<string, { para: number; pct: number; t: number }>;
  bookmarks?: Record<string, number[]>;
  mocks?: { id: string; examId: string; t: number; score: number | null; max: number | null; estimate: string | null; seconds: number; detail?: any }[];
  testHistory?: { t: number; cefr: string; confidence: string; items: number; v: number }[];
  writings?: { id: string; t: number; words: number; est: string | null }[];
  [k: string]: any;
}

/** Find or create the profile row for the signed-in Clerk user. */
export async function ensureProfile(sb: SupabaseClient, u: CloudUser): Promise<string> {
  const name = (u.name || 'Student').slice(0, 80);
  const found = await sb.from('profiles').select('id, display_name').eq('clerk_id', u.clerkId).maybeSingle();
  if (found.error) throw found.error;
  if (found.data) {
    // the name was changed in the account: class lists must show the new one (a failure here must not block the sign-in)
    if (found.data.display_name !== name) await sb.from('profiles').update({ display_name: name }).eq('id', found.data.id);
    return found.data.id as string;
  }
  const made = await sb.from('profiles').insert({ clerk_id: u.clerkId, display_name: (u.name || 'Student').slice(0, 80), cefr_level: u.level, placed: !!u.placed }).select('id').single();
  if (made.error) {
    // first sign-in: another part of the page may have created the profile a moment earlier (unique clerk_id)
    if ((made.error as any).code === '23505') {
      const again = await sb.from('profiles').select('id').eq('clerk_id', u.clerkId).maybeSingle();
      if (!again.error && again.data) return again.data.id as string;
    }
    throw made.error;
  }
  return made.data.id as string;
}

export async function pullState(sb: SupabaseClient, profileId: string): Promise<{ data: CloudUser; updatedAt: number } | null> {
  const r = await sb.from('user_state').select('data, updated_at').eq('profile_id', profileId).maybeSingle();
  if (r.error) throw r.error;
  return r.data ? { data: r.data.data as CloudUser, updatedAt: new Date(r.data.updated_at as string).getTime() } : null;
}

const iso = (t: number) => new Date(t || Date.now()).toISOString();
/** Save the snapshot and the structured records (reading, bookmarks, test history). Returns the server time. `onSaved` is called as soon as
 *  the snapshot itself is in the database: a page closed during the smaller records must not take its own copy for a newer one from another device. */
export async function pushState(sb: SupabaseClient, profileId: string, u: CloudUser, onSaved?: (t: number) => void): Promise<number> {
  const now = new Date().toISOString();
  const snap = await sb.from('user_state').upsert({ profile_id: profileId, data: u, client_version: 5, updated_at: now }, { onConflict: 'profile_id' });
  if (snap.error) throw snap.error; if (onSaved) onSaved(Date.parse(now));
  await sb.from('profiles').update({ display_name: (u.name || 'Student').slice(0, 80), cefr_level: u.level, placed: !!u.placed }).eq('id', profileId);
  const reading = Object.entries(u.reading || {}).map(([book_id, r]) => ({ profile_id: profileId, book_id, position: r.para, percent: r.pct, updated_at: iso(r.t) }));
  // LEVEL UP Stories (migration 9) and the books of migration 12 are sent apart: until those migrations add them to the books
  // table the database refuses them, and one refused row would take the places in all other books with it (the place is also kept
  // in the snapshot above).
  const part = (id: string) => [...RETOLD, ...MORE_CLASSICS].some(b => b.id === id) ? 2 : id.startsWith('lu-') ? 1 : 0;
  for (const group of [0, 1, 2].map(n => reading.filter(x => part(x.book_id) === n)))
    if (group.length) await sb.from('reading_progress').upsert(group, { onConflict: 'profile_id,book_id' });
  // bookmarks: replace the set for each book that has any
  for (const [book_id, list] of Object.entries(u.bookmarks || {})) {
    await sb.from('bookmarks').delete().eq('profile_id', profileId).eq('book_id', book_id);
    if (list.length) await sb.from('bookmarks').insert(list.map(position => ({ profile_id: profileId, book_id, position })));
  }
  const attempts = [
    ...(u.testHistory || []).map(h => ({ profile_id: profileId, kind: 'placement', client_id: String(h.t), finished_at: iso(h.t), cefr_estimate: h.cefr, confidence: h.confidence, result: h })),
    ...(u.mocks || []).map(m => ({ profile_id: profileId, kind: 'mock', exam_id: m.examId, client_id: m.id, finished_at: iso(m.t), score: m.score, max_score: m.max, cefr_estimate: m.estimate, result: { seconds: m.seconds } }))
  ];
  if (attempts.length) await sb.from('test_attempts').upsert(attempts, { onConflict: 'profile_id,kind,client_id' });
  return Date.parse(now);
}
