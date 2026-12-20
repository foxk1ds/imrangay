// LEVEL UP Speaking · saving results. A short summary of each session goes into the learner's own profile state (localStorage,
// and the cloud copy in user_state when signed in), so progress survives a reload and a new device. When the school database has
// migration 18, the same summary is also saved to speaking_results, where the class teacher can read it. No audio, no transcript.
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Report } from './analysis';

export interface Entry {
  id: string; mode: Report['mode']; title: string; level: string; at: number; seconds: number; overall: number | null; cefr: string; band: number | null;
  s: Partial<Record<keyof Report['scores'], number | null>>; missions?: [number, number]; scenario?: string; part?: string;
  well: string[]; next: string[]; fixes: { said: string; better?: string }[]; pron: string[]; ai?: boolean;
}
export function toEntry(r: Report, extra: { scenario?: string; part?: string } = {}): Entry {
  const s: Entry['s'] = {}; for (const [k, v] of Object.entries(r.scores)) s[k as keyof Report['scores']] = v.value;
  return { id: r.id, mode: r.mode, title: r.title.slice(0, 120), level: r.level, at: r.at, seconds: r.seconds, overall: r.overall, cefr: r.cefr.level, band: r.ielts ? r.ielts.overall : null, s,
    missions: r.missions ? [r.missions.filter(m => m.done).length, r.missions.length] : undefined, ...extra,
    well: r.didWell.slice(0, 3).map(x => x.slice(0, 200)), next: r.next.slice(0, 3).map(x => x.slice(0, 200)), fixes: r.mistakes.slice(0, 3).map(m => ({ said: m.said.slice(0, 160), better: m.better ? m.better.slice(0, 160) : undefined })),
    pron: r.practice.slice(0, 4).map(p => p.word.slice(0, 40)), ai: r.ai };
}
/** The list kept in the profile: newest first, at most 60 sessions. */
export const addEntry = (list: Entry[] | undefined, e: Entry) => [e, ...(list || []).filter(x => x.id !== e.id)].slice(0, 60);

export interface Stats { sessions: number; minutes: number; avg: number | null; situations: string[]; ielts: number; series: Record<'pronunciation' | 'fluency' | 'grammar' | 'overall', { at: number; v: number }[]>; last: Entry[] }
export function stats(list: Entry[] | undefined): Stats {
  const l = [...(list || [])].sort((a, b) => a.at - b.at), ov = l.map(e => e.overall).filter((v): v is number => v !== null);
  const ser = (f: (e: Entry) => number | null | undefined) => l.map(e => ({ at: e.at, v: f(e) })).filter((x): x is { at: number; v: number } => typeof x.v === 'number');
  return { sessions: l.length, minutes: Math.round(l.reduce((a, e) => a + e.seconds, 0) / 60), avg: ov.length ? Math.round(ov.reduce((a, b) => a + b, 0) / ov.length) : null,
    situations: Array.from(new Set(l.filter(e => e.mode === 'situation' && e.scenario).map(e => e.scenario as string))), ielts: l.filter(e => e.mode === 'ielts').length,
    series: { pronunciation: ser(e => e.s.pronunciation), fluency: ser(e => e.s.fluency), grammar: ser(e => e.s.grammar), overall: ser(e => e.overall) }, last: [...l].reverse().slice(0, 8) };
}

/** Saves to the school database (migration 18). Returns 'saved' | 'no_table' | an error text; never throws. */
export async function saveCloud(sb: SupabaseClient | null, clerkId: string | undefined, e: Entry): Promise<string> {
  if (!sb || !clerkId) return 'local';
  try {
    const p = await sb.from('profiles').select('id').eq('clerk_id', clerkId).maybeSingle();
    if (p.error || !p.data) return 'no_profile';
    const r = await sb.from('speaking_results').upsert({ profile_id: (p.data as any).id, client_id: e.id, mode: e.mode, title: e.title, level: e.level, cefr_estimate: e.cefr, seconds: Math.min(7200, e.seconds),
      overall: e.overall, band: e.band, scores: e.s, summary: { well: e.well, next: e.next, fixes: e.fixes, pron: e.pron, missions: e.missions || null }, finished_at: new Date(e.at).toISOString() }, { onConflict: 'profile_id,client_id', ignoreDuplicates: true });
    if (r.error) return /relation|does not exist|42P01|PGRST205/.test(r.error.message + (r.error as any).code) ? 'no_table' : r.error.message;
    return 'saved';
  } catch (x: any) { return String(x && x.message || x); }
}
export async function deleteCloud(sb: SupabaseClient | null, id: string | null): Promise<string> {
  if (!sb) return 'local';
  try {
    const r = id ? await sb.from('speaking_results').delete().eq('client_id', id) : await sb.rpc('delete_my_speaking');
    return r.error ? r.error.message : 'deleted';
  } catch (x: any) { return String(x && x.message || x); }
}
