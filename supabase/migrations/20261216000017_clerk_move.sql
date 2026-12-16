-- LEVEL UP · migration 17: moving accounts from the Clerk development instance to the production instance.
-- A Clerk production instance gives every person a NEW user id, and LEVEL UP finds a person's data by that id
-- (profiles.clerk_id) and keeps their voice recordings in a folder named after it. move_clerk_account(old, new)
-- points the profile and the saved recording paths at the new id in one transaction. The recording FILES are moved
-- with the Storage API by scripts/clerk-prod-move.mjs, which calls this function afterwards.
-- Only the database owner / service role can run it (never a browser). It refuses when the new id already has a
-- profile (the person signed in to production before the move): then that empty profile is handled by hand.
-- Rollback: supabase/rollback/20261216000017_down.sql (drops the function; a finished move is undone by calling it
-- again with the ids swapped).

create or replace function public.move_clerk_account(p_old text, p_new text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare pid uuid; t record; n int; moved int := 0;
begin
  if coalesce(p_old, '') !~ '^user_[A-Za-z0-9]{10,60}$' or coalesce(p_new, '') !~ '^user_[A-Za-z0-9]{10,60}$' or p_old = p_new then
    raise exception 'two different Clerk user ids are needed' using errcode = '22023';
  end if;
  if exists (select 1 from public.profiles where clerk_id = p_new) then
    raise exception 'the new id already has a profile; move it by hand' using errcode = '23505';
  end if;
  update public.profiles set clerk_id = p_new, updated_at = now() where clerk_id = p_old returning id into pid;
  if pid is null then return jsonb_build_object('moved', false, 'reason', 'no profile with the old id'); end if;
  -- saved recording paths start with the Clerk id folder: "<clerk id>/<assignment>/<file>"
  for t in select c.table_name from information_schema.columns c
           where c.table_schema = 'public' and c.column_name = 'recording_path' and c.data_type = 'text' loop
    execute format('update public.%I set recording_path = $2 || substr(recording_path, length($1) + 1) where split_part(recording_path, ''/'', 1) = $1', t.table_name)
      using p_old, p_new;
    get diagnostics n = row_count; moved := moved + n;
  end loop;
  return jsonb_build_object('moved', true, 'profile', pid, 'paths', moved);
end $$;
revoke all on function public.move_clerk_account(text, text) from public, anon, authenticated;
