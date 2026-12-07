-- LEVEL UP · migration 3: close a recording-access hole in speaking submissions. Additive and idempotent.
--
-- Problem: a student could insert a speaking submission naming THEMSELVES as teacher_id and pointing
-- recording_path at another student's file. The "recordings teacher read" storage policy then let them
-- read that private recording.
-- Fix:
--   1. a submission may only point at a recording in the student's own folder,
--   2. teacher_id must be a real Teacher/Admin and not the student,
--   3. the teacher-read storage policy also requires the Teacher/Admin role and that the file sits in the
--      submitting student's own folder.

-- security definer helpers, so policies can look at other profiles without widening profile read access
create or replace function public.is_teacher_profile(p uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = p and role in ('Teacher', 'Admin'))
$$;
create or replace function public.profile_clerk_id(p uuid) returns text
language sql stable security definer set search_path = public as $$
  select clerk_id from public.profiles where id = p
$$;
revoke all on function public.is_teacher_profile(uuid) from public;
revoke all on function public.profile_clerk_id(uuid) from public;
grant execute on function public.is_teacher_profile(uuid) to authenticated;
grant execute on function public.profile_clerk_id(uuid) to authenticated;

drop policy if exists "speaking insert" on public.speaking_submissions;
create policy "speaking insert" on public.speaking_submissions for insert to authenticated with check (
  profile_id = public.current_profile_id() and status in ('practice', 'pending') and score is null
  and (teacher_id is null or (teacher_id <> profile_id and public.is_teacher_profile(teacher_id)))
  and (recording_path is null or (recording_bucket = 'recordings' and split_part(recording_path, '/', 1) = public.clerk_user_id())));

drop policy if exists "speaking student update" on public.speaking_submissions;
create policy "speaking student update" on public.speaking_submissions for update to authenticated
  using (profile_id = public.current_profile_id() and status <> 'graded')
  with check (profile_id = public.current_profile_id() and status in ('practice', 'pending') and score is null
    and (teacher_id is null or (teacher_id <> profile_id and public.is_teacher_profile(teacher_id)))
    and (recording_path is null or (recording_bucket = 'recordings' and split_part(recording_path, '/', 1) = public.clerk_user_id())));

drop policy if exists "recordings teacher read" on storage.objects;
create policy "recordings teacher read" on storage.objects for select to authenticated
  using (bucket_id = 'recordings' and public.current_role_name() in ('Teacher', 'Admin') and exists (
    select 1 from public.speaking_submissions s
    where s.recording_bucket = 'recordings' and s.recording_path = storage.objects.name
      and s.teacher_id = public.current_profile_id()
      and (storage.foldername(storage.objects.name))[1] = public.profile_clerk_id(s.profile_id)));
