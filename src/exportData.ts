// LEVEL UP · "Download my data". Reads only the rows that belong to the signed-in person: every query is limited to
// their own profile id here, and Row Level Security in the database checks it again. A teacher's file therefore never
// contains students' work. If any part cannot be read, nothing is saved, so an incomplete file is never shown as complete.
import type { SupabaseClient } from '@supabase/supabase-js';
import { friendly, myProfileId } from './school';

const PAGE = 500;
export interface MyData { service: string; exported_at: string; note: string; [k: string]: unknown }

async function all(sb: SupabaseClient, table: string, columns: string, owner: string, pid: string, ...order: string[]): Promise<any[]> {
  const out: any[] = [];
  for (let from = 0; ; from += PAGE) {
    let q = sb.from(table).select(columns).eq(owner, pid);
    for (const o of order) q = q.order(o);
    const r = await q.range(from, from + PAGE - 1);
    if (r.error) throw new Error(friendly(r.error));
    out.push(...(r.data || []));
    if ((r.data || []).length < PAGE) return out;
  }
}

export async function collectMyData(sb: SupabaseClient, clerkId: string, now = new Date()): Promise<MyData> {
  const pid = await myProfileId(sb, clerkId);
  const profile = await all(sb, 'profiles', 'display_name, role, cefr_level, placed, created_at', 'id', pid, 'id');
  const progress = await all(sb, 'user_state', 'data, updated_at', 'profile_id', pid, 'profile_id');
  const tests = await all(sb, 'test_attempts', 'kind, exam_id, finished_at, score, max_score, cefr_estimate, confidence, result', 'profile_id', pid, 'id');
  const reading = await all(sb, 'reading_progress', 'book_id, position, percent, updated_at', 'profile_id', pid, 'book_id');
  const bookmarks = await all(sb, 'bookmarks', 'book_id, position', 'profile_id', pid, 'book_id', 'position');
  const memberships = await all(sb, 'class_members', 'class_id, joined_at', 'student_id', pid, 'class_id');
  const homework = await all(sb, 'submissions', 'assignment_id, body, words, duration_seconds, status, score, feedback, submitted_at, graded_at, recording_path', 'student_id', pid, 'id');
  const classes = await all(sb, 'classes', 'name, level, archived, created_at', 'teacher_id', pid, 'id');
  return {
    service: 'LEVEL UP', exported_at: now.toISOString(),
    note: 'Your own data from the LEVEL UP database. Voice recordings are listed, but the audio files are not inside this file: listen to them in Classes. Sign-in details (e-mail, login) are kept by the sign-in service, Clerk, and are not included. The friends list is not included because it holds other people\'s names.',
    profile: profile[0] || null, progress: progress[0] || null, tests, reading, bookmarks, class_memberships: memberships,
    homework: homework.map(({ recording_path, ...h }) => ({ ...h, has_voice_recording: !!recording_path })), classes_i_teach: classes
  };
}
