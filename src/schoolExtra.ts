// LEVEL UP · client for the functions of migration 8: help and privacy requests, reports, AI rules, reviews.
// Until the migration is installed every read returns null ("not available yet") and the page says so; nothing is faked.
import type { SupabaseClient } from '@supabase/supabase-js';
import { friendly } from './school';

export const missing = (e: { code?: string; message?: string } | null) => !!e && /PGRST202|PGRST205|42883|42P01|42703|PGRST204|schema cache|does not exist/.test(`${e.code} ${e.message}`);
const say = (e: any) => new Error(/too many requests today/i.test(String(e && e.message)) ? 'You have already sent 5 messages today. Please try again tomorrow.' : friendly(e));
export class NotInstalled extends Error { constructor() { super('This works as soon as the school database is updated. Ask the administrator.'); } }

export async function rpc<T>(sb: SupabaseClient, fn: string, args: Record<string, unknown> = {}): Promise<T | null> {
  const r = await sb.rpc(fn, args); if (r.error) { if (missing(r.error)) return null; throw say(r.error); } return r.data as T;
}
/** For actions: a missing function is an error the person must see, never a silent "done". */
export async function act<T = unknown>(sb: SupabaseClient, fn: string, args: Record<string, unknown> = {}): Promise<T> {
  const r = await sb.rpc(fn, args); if (r.error) throw missing(r.error) ? new NotInstalled() : say(r.error); return r.data as T;
}
export async function rows<T>(sb: SupabaseClient, table: string, columns: string, order: string, limit = 100, only?: [string, string]): Promise<T[] | null> {
  let q = sb.from(table).select(columns); if (only) q = q.eq(only[0], only[1]);
  const r = await q.order(order, { ascending: false }).limit(limit);
  if (r.error) { if (missing(r.error)) return null; throw say(r.error); } return (r.data || []) as T[];
}
export type AiPolicy = 'none' | 'limited' | 'allowed';
export const AI_POLICY: Record<AiPolicy, { label: string; text: string }> = {
  none: { label: 'No AI', text: 'Do this work without AI tools.' },
  limited: { label: 'Limited AI', text: 'You may ask for hints and explanations. The text must be your own.' },
  allowed: { label: 'AI allowed', text: 'You may use AI. Say in your work how you used it.' }
};
/** AI rule of each homework; null before migration 8. */
export async function aiPolicies(sb: SupabaseClient, classIds: string[]): Promise<Record<string, AiPolicy> | null> {
  if (!classIds.length) return {};
  const r = await sb.from('assignments').select('id, ai_policy').in('class_id', classIds);
  if (r.error) { if (missing(r.error)) return null; throw say(r.error); }
  return Object.fromEntries((r.data as any[]).map(x => [x.id, x.ai_policy]));
}
export async function setAiPolicy(sb: SupabaseClient, id: string, ai_policy: AiPolicy) {
  const r = await sb.from('assignments').update({ ai_policy }).eq('id', id).select('id');
  if (r.error) throw missing(r.error) ? new NotInstalled() : say(r.error); if (!(r.data || []).length) throw new Error('The AI rule was not changed. Reload the page and try again.');
}
/** What the student said about AI in each piece of work; null before migration 13. */
export interface AiSaid { used: boolean | null; tool: string | null }
export async function aiStatements(sb: SupabaseClient, assignmentIds: string[]): Promise<Record<string, AiSaid> | null> {
  const r = await sb.from('submissions').select('id, ai_used, ai_tool').in('assignment_id', assignmentIds.length ? assignmentIds : ['00000000-0000-4000-8000-000000000000']);
  if (r.error) { if (missing(r.error)) return null; throw say(r.error); }
  return Object.fromEntries((r.data as any[]).map(x => [x.id, { used: x.ai_used, tool: x.ai_tool }]));
}
export async function sayAi(sb: SupabaseClient, assignmentId: string, studentId: string, s: AiSaid) {
  const r = await sb.from('submissions').update({ ai_used: s.used, ai_tool: s.used ? (s.tool || '').trim().slice(0, 80) || null : null }).eq('assignment_id', assignmentId).eq('student_id', studentId);
  if (r.error) throw missing(r.error) ? new NotInstalled() : say(r.error);
}
export interface Support { id: string; category: string; message: string; page: string | null; browser: string | null; status: 'open' | 'closed'; reply: string | null; created_at: string; profile_id: string }
export interface Privacy { id: string; kind: 'access' | 'correction' | 'deletion' | 'withdraw_consent'; note: string | null; status: 'open' | 'approved' | 'done' | 'declined'; answer: string | null; created_at: string; profile_id: string | null }
export const PRIVACY_KIND: Record<Privacy['kind'], string> = { access: 'A copy of my data', correction: 'Correct my data', deletion: 'Delete my account and data', withdraw_consent: 'Withdraw consent' };
export interface AdminUser { profile_id: string; name: string; role: string; level: string; placed: boolean; classes: string | null; last_active: string | null; created_at: string; total: number }
export interface ClassRow { student_id: string; name: string; level: string | null; tasks_week: number; last_active: string | null; handed_in: number; homework: number; late: number; average: number | null; consent: 'given' | 'withdrawn' | null }
export interface Weak { topic: string; level: string; answers: number; right_share: number; students: number }
export interface SchoolRow { class_name: string; level: string | null; teacher: string; students: number; active_week: number; homework: number; handed_in_share: number | null; average: number | null }
export interface AiReport { students?: boolean; student_consent?: boolean; enabled: boolean; user_day: number; all_day: number; month_tokens: number; today: number; month_used: number }
export interface Audit { id: number; at: string; actor: string | null; action: string; target: string | null; detail: Record<string, unknown> }
export interface Review { id: string; item_id: string; status: 'approved' | 'needs_changes'; comment: string | null; content_version: string; at: string }
/** Documents shown to users. All of them are drafts until the school and a lawyer approve them. */
export const DOCS_VERSION = '2026-12-14-draft';
/** Short fingerprint of a material: when the text changes, an earlier approval no longer counts for it. */
export function fingerprint(x: unknown): string {
  const s = JSON.stringify(x); let a = 0x811c9dc5, b = 5381; for (let i = 0; i < s.length; i++) { a = Math.imul(a ^ s.charCodeAt(i), 0x01000193); b = (Math.imul(b, 33) + s.charCodeAt(i)) | 0; }
  return (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0');
}
