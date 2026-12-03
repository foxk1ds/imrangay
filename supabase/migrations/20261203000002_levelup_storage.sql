-- LEVEL UP · storage buckets and policies (migration 2). Additive only.
--   book-files   public  — public-domain and openly licensed book files (text, PDF)
--   audio        public  — listening audio, if recorded audio replaces browser speech later
--   recordings   private — students' own speaking recordings; path must start with the owner's Clerk id:
--                          recordings/<clerk user id>/<file>.webm . Read them with short signed URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('book-files', 'book-files', true, 52428800, array['text/plain', 'application/pdf']),
  ('audio', 'audio', true, 20971520, array['audio/mpeg', 'audio/mp4', 'audio/webm', 'audio/ogg']),
  ('recordings', 'recordings', false, 20971520, array['audio/webm', 'audio/mp4', 'audio/ogg', 'audio/mpeg'])
on conflict (id) do nothing;

-- public buckets are readable without policies through the public URL; writes need the service role (no policy).
drop policy if exists "recordings own read" on storage.objects;
create policy "recordings own read" on storage.objects for select to authenticated
  using (bucket_id = 'recordings' and (storage.foldername(name))[1] = public.clerk_user_id());
drop policy if exists "recordings own insert" on storage.objects;
create policy "recordings own insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'recordings' and (storage.foldername(name))[1] = public.clerk_user_id());
drop policy if exists "recordings own update" on storage.objects;
create policy "recordings own update" on storage.objects for update to authenticated
  using (bucket_id = 'recordings' and (storage.foldername(name))[1] = public.clerk_user_id())
  with check (bucket_id = 'recordings' and (storage.foldername(name))[1] = public.clerk_user_id());
drop policy if exists "recordings own delete" on storage.objects;
create policy "recordings own delete" on storage.objects for delete to authenticated
  using (bucket_id = 'recordings' and (storage.foldername(name))[1] = public.clerk_user_id());
-- a teacher may listen to a recording only when it is attached to a submission assigned to them
drop policy if exists "recordings teacher read" on storage.objects;
create policy "recordings teacher read" on storage.objects for select to authenticated
  using (bucket_id = 'recordings' and exists (
    select 1 from public.speaking_submissions s
    where s.recording_bucket = 'recordings' and s.recording_path = storage.objects.name
      and s.teacher_id = public.current_profile_id()));
