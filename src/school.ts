// LEVEL UP · school system client: classes, invitation codes, homework, submissions, recordings, feedback.
// Every call goes to Supabase with the signed-in user's Clerk token. What each user may read or change is decided by
// Row Level Security and triggers in supabase/migrations/20261209000004_school_classes.sql, not by this file.
import type { SupabaseClient } from '@supabase/supabase-js';

export interface SchoolClass { id: string; name: string; level: string | null; code: string; archived: boolean; teacher_id: string; created_at: string }
export interface Member { student_id: string; joined_at: string; name: string; level: string | null }
export interface Assignment { id: string; class_id: string; kind: 'writing' | 'speaking'; title: string; instructions: string; min_words: number | null; due_at: string | null; created_at: string }
export interface Submission {
  id: string; assignment_id: string; student_id: string; body: string | null; words: number | null;
  recording_bucket: string | null; recording_path: string | null; duration_seconds: number | null;
  status: 'submitted' | 'graded'; score: number | null; feedback: string | null; graded_at: string | null; submitted_at: string;
  ai?: { used: boolean | null; tool: string | null }; // the student's statement about AI (migration 13)
}

const fail = (e: any): never => { throw new Error(friendly(e)); };
/** Turn database errors into short messages a student or teacher understands. */
export function friendly(e: any): string {
  const m = String((e && (e.message || e.error_description)) || e || '');
  if (/class code not found/i.test(m)) return 'No class with this code. Check the code with your teacher.';
  if (/too many wrong class codes/i.test(m)) return 'Too many wrong class codes. Please wait an hour or ask your teacher for the code.';
  if (/your own class/i.test(m)) return 'This is your own class.';
  if (/already been graded/i.test(m)) return 'This work has already been graded and cannot be changed.';
  if (/row-level security|permission denied|not allowed|42501/i.test(m)) return 'You do not have permission to do this.';
  if (/Failed to fetch|NetworkError|network/i.test(m)) return 'No connection to the server. Check the internet and try again.';
  // the server itself is down or paused: its raw answer (often an HTML page) means nothing to a student
  if (/<[a-z!]|service unavailable|bad gateway|gateway time-?out|upstream|paused|\b50[234]\b/i.test(m) || m.length > 200) return 'The school server is not answering right now. Try again in a few minutes; if it keeps happening, tell your teacher.';
  return m || 'Something went wrong. Please try again.';
}

/** Copy the role from the signed Clerk session token into the database (only if the token carries "levelup_role"). */
export async function syncRole(sb: SupabaseClient): Promise<string | null> {
  const r = await sb.rpc('sync_profile_role'); if (r.error) fail(r.error); return (r.data as string) || null;
}
export async function myProfileId(sb: SupabaseClient, clerkId: string): Promise<string> {
  const r = await sb.from('profiles').select('id').eq('clerk_id', clerkId).maybeSingle();
  if (r.error) fail(r.error); if (!r.data) throw new Error('Your profile is not ready yet. Reload the page.');
  return (r.data as any).id;
}

// ---------------------------------------------------------------- classes
export async function listClasses(sb: SupabaseClient): Promise<SchoolClass[]> {
  const r = await sb.from('classes').select('id, name, level, code, archived, teacher_id, created_at').order('created_at', { ascending: false });
  if (r.error) fail(r.error); return (r.data || []) as SchoolClass[];
}
export async function createClass(sb: SupabaseClient, teacherId: string, name: string, level: string | null): Promise<SchoolClass> {
  const clean = name.trim().slice(0, 80); if (!clean) throw new Error('Give the class a name.');
  const r = await sb.from('classes').insert({ teacher_id: teacherId, name: clean, level: level || null }).select('id, name, level, code, archived, teacher_id, created_at').single();
  if (r.error) fail(r.error); return r.data as SchoolClass;
}
export async function setArchived(sb: SupabaseClient, classId: string, archived: boolean) {
  const r = await sb.from('classes').update({ archived }).eq('id', classId); if (r.error) fail(r.error);
}
/** New name and level of a class (only its teacher, by policy). */
export async function updateClass(sb: SupabaseClient, classId: string, name: string, level: string | null) {
  const clean = name.trim().slice(0, 80); if (!clean) throw new Error('Give the class a name.');
  const r = await sb.from('classes').update({ name: clean, level: level || null }).eq('id', classId).select('id'); if (r.error) fail(r.error);
  if (!(r.data || []).length) throw new Error('The class was not changed. Reload the page and try again.');
}
export async function joinClass(sb: SupabaseClient, code: string): Promise<{ class_id: string; class_name: string }> {
  const c = normCode(code); if (!isCodeShape(c)) throw new Error('A class code has 8 letters and digits, for example K7MP2QXA.');
  const r = await sb.rpc('join_class', { p_code: c }); if (r.error) fail(r.error);
  const row = Array.isArray(r.data) ? r.data[0] : r.data;
  if (!row) throw new Error('No class with this code. Check the code with your teacher.'); // migration 15: a wrong code returns no row
  return row as { class_id: string; class_name: string };
}
export async function leaveClass(sb: SupabaseClient, classId: string, studentId: string) {
  const r = await sb.from('class_members').delete().eq('class_id', classId).eq('student_id', studentId); if (r.error) fail(r.error);
}
export async function listMembers(sb: SupabaseClient, classId: string): Promise<Member[]> {
  const r = await sb.from('class_members').select('student_id, joined_at').eq('class_id', classId).order('joined_at');
  if (r.error) fail(r.error);
  const rows = (r.data || []) as { student_id: string; joined_at: string }[];
  if (!rows.length) return [];
  const p = await sb.from('profiles').select('id, display_name, cefr_level, placed').in('id', rows.map(x => x.student_id));
  if (p.error) fail(p.error);
  const by = new Map(((p.data || []) as any[]).map(x => [x.id, x]));
  return rows.map(x => ({ student_id: x.student_id, joined_at: x.joined_at, name: by.get(x.student_id)?.display_name || 'Student', level: (by.get(x.student_id)?.placed && by.get(x.student_id)?.cefr_level) || null })); // A1 is only the starting value: no level is shown before the placement test
}

// ---------------------------------------------------------------- homework
export async function listAssignments(sb: SupabaseClient, classIds: string[]): Promise<Assignment[]> {
  if (!classIds.length) return [];
  const r = await sb.from('assignments').select('id, class_id, kind, title, instructions, min_words, due_at, created_at').in('class_id', classIds).order('due_at', { ascending: true, nullsFirst: false });
  if (r.error) fail(r.error); return (r.data || []) as Assignment[];
}
export async function createAssignment(sb: SupabaseClient, a: { class_id: string; created_by: string; kind: 'writing' | 'speaking'; title: string; instructions: string; min_words: number | null; due_at: string | null }) {
  if (!a.title.trim()) throw new Error('Give the homework a title.');
  if (a.due_at && Date.parse(a.due_at) < Date.now() - 60e3) throw new Error('The deadline is in the past.');
  const r = await sb.from('assignments').insert({ ...a, title: a.title.trim().slice(0, 120), instructions: a.instructions.slice(0, 4000) }).select('id').single();
  if (r.error) fail(r.error); return (r.data as any).id as string;
}
/** New deadline (or none). Handed-in work, grades and comments are not touched; the database allows this only to the class teacher. */
export async function setDeadline(sb: SupabaseClient, id: string, due_at: string | null) {
  if (due_at && Date.parse(due_at) < Date.now() - 60e3) throw new Error('The deadline is in the past.');
  const r = await sb.from('assignments').update({ due_at }).eq('id', id).select('id'); if (r.error) fail(r.error);
  if (!(r.data || []).length) throw new Error('The deadline was not changed. Reload the page and try again.');
}
/** Title, instructions and minimum words of a homework. The class and the type stay: students may already have handed in. */
export async function updateAssignment(sb: SupabaseClient, id: string, a: { title: string; instructions: string; min_words: number | null; due_at: string | null }) {
  if (!a.title.trim()) throw new Error('Give the homework a title.');
  const r = await sb.from('assignments').update({ title: a.title.trim().slice(0, 120), instructions: a.instructions.slice(0, 4000), min_words: a.min_words, due_at: a.due_at }).eq('id', id).select('id');
  if (r.error) fail(r.error); if (!(r.data || []).length) throw new Error('The homework was not changed. Reload the page and try again.');
}
export async function deleteAssignment(sb: SupabaseClient, id: string) {
  const r = await sb.from('assignments').delete().eq('id', id); if (r.error) fail(r.error);
}

// ---------------------------------------------------------------- submissions
const SUB_COLS = 'id, assignment_id, student_id, words, recording_bucket, recording_path, duration_seconds, status, score, feedback, graded_at, submitted_at';
/** The database answers with at most 1,000 rows at a time, and a very long list of ids does not fit into one address:
 *  read in parts, so that numbers on the teacher's pages are never quietly too small. */
async function submissionRows(sb: SupabaseClient, ids: string[], cols: string): Promise<Submission[]> {
  const out: Submission[] = [], PAGE = 1000;
  for (let i = 0; i < ids.length; i += 80) {
    for (let from = 0; ; from += PAGE) {
      const r = await sb.from('submissions').select(cols).in('assignment_id', ids.slice(i, i + 80)).order('id').range(from, from + PAGE - 1);
      if (r.error) fail(r.error); const rows = (r.data || []) as unknown as Submission[]; out.push(...rows); if (rows.length < PAGE) break;
    }
  }
  return out;
}
export const listSubmissions = (sb: SupabaseClient, assignmentIds: string[]) => submissionRows(sb, assignmentIds, SUB_COLS + ', body');
/** The same rows without the students' texts, for lists and numbers that are read again every few seconds. */
export async function listWorks(sb: SupabaseClient, assignmentIds: string[]): Promise<Submission[]> { return (await submissionRows(sb, assignmentIds, SUB_COLS)).map(x => ({ ...x, body: null })); }
/** One work with its text, read when the teacher opens it. */
export async function getWork(sb: SupabaseClient, id: string): Promise<Submission> {
  const r = await sb.from('submissions').select(SUB_COLS + ', body').eq('id', id).maybeSingle(); if (r.error) fail(r.error);
  if (!r.data) throw new Error('This work is no longer here. The student may have withdrawn it.'); return r.data as unknown as Submission;
}
export async function submitWriting(sb: SupabaseClient, assignmentId: string, studentId: string, body: string, existing?: Submission | null) {
  const text = body.trim(); if (!text) throw new Error('Write your answer first.');
  if (text.length > 12000) throw new Error('The text is too long (maximum 12,000 characters).');
  const words = wordCount(text);
  const r = existing
    ? await sb.from('submissions').update({ body: text, words }).eq('id', existing.id)
    : await sb.from('submissions').insert({ assignment_id: assignmentId, student_id: studentId, body: text, words });
  if (r.error) fail(r.error);
}
/** Upload the recording to the private "recordings" bucket in the student's own folder, then attach it to the homework. */
export async function submitSpeaking(sb: SupabaseClient, assignmentId: string, studentId: string, clerkId: string, audio: Blob, seconds: number, existing?: Submission | null) {
  if (!audio || !audio.size) throw new Error('Record or choose an audio file first.');
  if (audio.size > 20 * 1024 * 1024) throw new Error('The recording is larger than 20 MB. Record a shorter answer.');
  const type = audioType(audio.type);
  if (!type) throw new Error('This file type is not supported. Use a recording from the page, or an MP3, M4A, OGG or WebM file.');
  const path = recordingPath(clerkId, assignmentId, type);
  const up = await sb.storage.from('recordings').upload(path, audio, { contentType: type, upsert: true });
  if (up.error) fail(up.error);
  const row = { recording_bucket: 'recordings', recording_path: path, duration_seconds: Math.max(0, Math.min(1800, Math.round(seconds || 0))) };
  const r = existing
    ? await sb.from('submissions').update(row).eq('id', existing.id)
    : await sb.from('submissions').insert({ assignment_id: assignmentId, student_id: studentId, ...row });
  if (r.error) fail(r.error);
}
/** The original recording as a file in the memory of this tab. The database lets only its owner and the class teacher read it. No link is
 *  made, so there is nothing that could be copied, shared or left in the browser history. */
export async function recordingFile(sb: SupabaseClient, path: string): Promise<Blob> {
  const r = await sb.storage.from('recordings').download(path);
  if (r.error || !r.data) { const m = String((r.error && r.error.message) || ''); if (/not.?found|\{\}|400|404/i.test(m)) throw new Error('The recording was not found, or you do not have permission to listen to it.'); fail(r.error); }
  return r.data as Blob;
}
export async function gradeSubmission(sb: SupabaseClient, id: string, score: number | null, feedback: string) {
  if (score !== null && (!Number.isFinite(score) || score < 0 || score > 100)) throw new Error('The score must be between 0 and 100.');
  if (feedback.trim().length > 4000) throw new Error('The feedback is too long (maximum 4,000 characters).');
  const r = await sb.from('submissions').update({ score, feedback: feedback.trim() || null }).eq('id', id).select('id');
  if (r.error) fail(r.error); if (!(r.data || []).length) throw new Error('The grade was not saved. Reload the page and try again.');
}

// ---------------------------------------------------------------- small pure helpers (tested in scripts/check-school.ts)
export const normCode = (c: string) => String(c || '').toUpperCase().replace(/[\s-]/g, '');
export const isCodeShape = (c: string) => /^[A-HJ-NP-Z2-9]{8}$/.test(c);
export const wordCount = (t: string) => (String(t || '').trim().match(/[A-Za-zÀ-ÿ0-9'’-]+/g) || []).length;
export function audioType(t: string): string | null {
  const base = String(t || '').split(';')[0].trim().toLowerCase();
  if (base === 'audio/webm' || base === 'video/webm') return 'audio/webm';
  if (base === 'audio/mp4' || base === 'audio/x-m4a' || base === 'audio/m4a' || base === 'video/mp4' || base === 'audio/aac') return 'audio/mp4';
  if (base === 'audio/ogg') return 'audio/ogg';
  if (base === 'audio/mpeg' || base === 'audio/mp3') return 'audio/mpeg';
  return null;
}
export function recordingPath(clerkId: string, assignmentId: string, type: string): string {
  const ext = type === 'audio/mp4' ? 'm4a' : type === 'audio/ogg' ? 'ogg' : type === 'audio/mpeg' ? 'mp3' : 'webm';
  if (!/^[A-Za-z0-9_]+$/.test(clerkId) || !/^[0-9a-f-]{36}$/i.test(assignmentId)) throw new Error('Invalid account or homework id.');
  return `${clerkId}/${assignmentId}/answer-${Date.now()}.${ext}`;
}
export type DueState = 'none' | 'open' | 'soon' | 'late';
export function dueState(due: string | null, now = Date.now()): DueState {
  if (!due) return 'none'; const t = Date.parse(due); if (!Number.isFinite(t)) return 'none';
  if (t < now) return 'late'; if (t - now < 48 * 3600e3) return 'soon'; return 'open';
}

/** One row of the class leaderboard: first name and progress counters of a classmate (migration 5). */
export interface LeaderRow { class_id: string; class_name: string; is_me: boolean; first_name: string; xp_week: number; xp_all: number; tasks_week: number; tasks_all: number; streak: number }
/** Leaderboard of the caller's classes; null when the database function is not installed yet. */
export async function classLeaderboard(sb: SupabaseClient): Promise<LeaderRow[] | null> {
  const r = await sb.rpc('class_leaderboard');
  if (r.error) { if (/class_leaderboard|PGRST202|42883/.test(`${r.error.code} ${r.error.message}`)) return null; fail(r.error); }
  return (r.data as LeaderRow[]) || [];
}

/** A classmate (or friend) with the friendship state, from migration 6. Names are first names only. */
export interface Mate { profile_id: string; first_name: string; class_name?: string; state: 'none' | 'sent' | 'received' | 'friends' }
const missingFn = (e: { code?: string; message?: string }) => /PGRST202|42883|does not exist|Could not find the function/.test(`${e.code} ${e.message}`);
/** Classmates and friends; null when the database functions are not installed yet. */
export async function friendsData(sb: SupabaseClient): Promise<{ roster: Mate[]; friends: Mate[] } | null> {
  const [r, f] = await Promise.all([sb.rpc('class_roster'), sb.rpc('my_friends')]);
  if (r.error) { if (missingFn(r.error)) return null; fail(r.error); }
  if (f.error) { if (missingFn(f.error)) return null; fail(f.error); }
  return { roster: (r.data as Mate[]) || [], friends: (f.data as Mate[]) || [] };
}
export async function friendAction(sb: SupabaseClient, kind: 'add' | 'accept' | 'decline' | 'remove', id: string): Promise<void> {
  const r = kind === 'add' ? await sb.rpc('send_friend_request', { p_to: id })
    : kind === 'remove' ? await sb.rpc('remove_friend', { p_other: id })
    : await sb.rpc('respond_friend_request', { p_from: id, p_accept: kind === 'accept' });
  if (r.error) fail(r.error);
}

// ---------- deadlines in Kazakhstan time ----------
// The whole country uses UTC+5 since 1 March 2024. A fixed offset is used on purpose: devices with old time-zone data still
// show UTC+6 for Almaty and Astana, which would move a 23:59 deadline to the next day.
const KZ_OFFSET = 5 * 3600e3;
/** "Wed 23 Dec, 23:59" */
export const kzDeadline = (iso: string, locale = 'en-GB') => new Date(Date.parse(iso) + KZ_OFFSET).toLocaleString(locale, { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
/** Value of a datetime-local field ("2026-12-23T23:59"), meant as Kazakhstan time → ISO for the database; empty → no deadline. */
export const kzInputToIso = (v: string) => v ? new Date(v + (v.length === 16 ? ':00' : '') + '+05:00').toISOString() : null;
/** ISO → value of a datetime-local field in Kazakhstan time. */
export const isoToKzInput = (iso: string | null) => iso ? new Date(Date.parse(iso) + KZ_OFFSET).toISOString().slice(0, 16) : '';

// ---------------------------------------------------------------- the teacher's day
export interface HomeworkState { id: string; class_id: string; title: string; students: number; missing: string[]; late: boolean; tomorrow: boolean }
const kzDay = (ms: number) => Math.floor((ms + KZ_OFFSET) / 864e5);
/** Homework with a deadline: who has not handed it in, is the deadline over, is it tomorrow (Kazakhstan days).
 *  A student who joined the class after the deadline is not counted: that homework was never theirs. */
export function homeworkState(tasks: Assignment[], members: (Member & { class_id: string })[], subs: Pick<Submission, 'assignment_id' | 'student_id'>[], now = Date.now()): HomeworkState[] {
  const handed = new Set(subs.map(x => x.assignment_id + '|' + x.student_id));
  return tasks.filter(t => t.due_at).map(t => {
    const due = Date.parse(t.due_at as string), mine = members.filter(m => m.class_id === t.class_id && !(Date.parse(m.joined_at) > due));
    return { id: t.id, class_id: t.class_id, title: t.title, students: mine.length, missing: mine.filter(m => !handed.has(t.id + '|' + m.student_id)).map(m => m.name), late: due < now, tomorrow: due >= now && kzDay(due) === kzDay(now) + 1 };
  });
}
