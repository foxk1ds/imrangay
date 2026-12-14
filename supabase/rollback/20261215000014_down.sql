-- LEVEL UP · rollback of migration 14: the rule of migration 2 comes back; files stay.
begin;
drop policy if exists "recordings own insert" on storage.objects;
create policy "recordings own insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'recordings' and (storage.foldername(name))[1] = public.clerk_user_id());
drop function if exists public.recording_room(text);
commit;
