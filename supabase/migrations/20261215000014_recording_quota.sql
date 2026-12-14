-- LEVEL UP · migration 14: a limit on voice recordings. Additive; nothing that is already stored is changed or deleted.
-- Problem: each new answer makes a new file of up to 20 MB and nothing counted them, so one account could fill the school's storage.
-- Now: at most 10 recordings for one homework and 200 for one student. Rollback: supabase/rollback/20261215000014_down.sql
begin;
-- security definer: a policy on storage.objects cannot count rows of storage.objects itself (endless recursion)
create or replace function public.recording_room(p_name text) returns boolean
language sql stable security definer set search_path = public as $$
  select split_part(p_name, '/', 1) = public.clerk_user_id()
    and (select count(*) < 200 and count(*) filter (where split_part(o.name, '/', 2) = split_part(p_name, '/', 2) and split_part(p_name, '/', 3) <> '') < 10
         from storage.objects o where o.bucket_id = 'recordings' and split_part(o.name, '/', 1) = public.clerk_user_id())
$$;
revoke all on function public.recording_room(text) from public, anon, authenticated;
grant execute on function public.recording_room(text) to authenticated;
drop policy if exists "recordings own insert" on storage.objects;
create policy "recordings own insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'recordings' and (storage.foldername(name))[1] = public.clerk_user_id() and public.recording_room(name));
commit;
