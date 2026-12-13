-- LEVEL UP · migration 11: say every browser right explicitly, so safety does not depend on the platform's defaults.
-- Found by npm run test:attack: on a project or server where new tables are opened to the browser roles by default,
-- "grant update (display_name, …) on profiles" did not take the wider right away, and a student could give themself a role.
-- The live project does not have those defaults (checked 2026-12-13: changing role is refused with 42501), but a move to
-- another server, for example in Kazakhstan, could have opened the hole. Rights on the live project do not change.
-- No data changes. Safe to run twice. There is nothing to roll back: the final rights are the ones migrations 1–10 intended.
begin;
-- nobody needs these from a browser, on any table
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
-- shared content: read only
revoke insert, update, delete on public.cefr_levels, public.lessons, public.lesson_activities, public.question_bank, public.books, public.book_files from anon, authenticated;
-- profiles: create and edit only harmless columns; never role or clerk_id; never delete
revoke insert, update, delete on public.profiles from anon, authenticated;
grant insert (clerk_id, display_name, cefr_level, placed) on public.profiles to authenticated;
grant update (display_name, cefr_level, placed, hide_on_board) on public.profiles to authenticated;
-- school tables: nothing without an account
revoke all on public.classes, public.class_members, public.assignments, public.submissions, public.friendships from anon;
do $$ declare f text; begin -- helper functions that the browser never calls
  foreach f in array array['share_class'] loop
    for f in select p.oid::regprocedure::text from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname = f loop execute 'revoke all on function ' || f || ' from public, anon, authenticated'; end loop;
  end loop;
end $$;
commit;
