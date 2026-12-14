-- LEVEL UP · read-only check before and after installing migrations. It changes nothing: run it in Supabase → SQL Editor.
-- Expected before: 1–7 "installed", 8–14 "not installed", and "access rules" = ok.
select step, case when found then 'installed' else 'not installed' end as state from (values
  ('1 core tables', to_regclass('public.profiles') is not null),
  ('4 classes', to_regclass('public.submissions') is not null),
  ('5 class leaderboard', exists (select 1 from pg_proc where pronamespace = 'public'::regnamespace and proname like '%leaderboard%')),
  ('8 points, help, AI limits', to_regclass('public.support_requests') is not null),
  ('8 answer keys filled', case when to_regclass('public.answer_keys') is null then false else (xpath('/row/c/text()', query_to_xml('select count(*) as c from public.answer_keys', false, true, '')))[1]::text::int > 0 end),
  ('9 story books', exists (select 1 from public.books where id = 'lu-new-school')),
  ('12 more books', exists (select 1 from public.books where id = 'secret-garden')),
  ('13 student AI', exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'submissions' and column_name = 'ai_used')),
  ('14 recording limit', exists (select 1 from pg_proc where pronamespace = 'public'::regnamespace and proname = 'recording_room'))
) as t(step, found)
union all select 'access rules', coalesce('NO ROW LEVEL SECURITY ON: ' || string_agg(relname, ', '), 'ok') from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity
union all select 'accounts in the database', count(*)::text from public.profiles
union all select 'homework handed in', count(*)::text from public.submissions;
