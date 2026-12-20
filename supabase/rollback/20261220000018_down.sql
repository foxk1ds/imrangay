-- LEVEL UP · rollback of migration 18 (AI Speaking). Removes the Speaking results and the speech-service counters of this
-- migration. Export speaking_results first if the school wants to keep them. Nothing older is touched.
begin;
drop function if exists public.speaking_take(text, int);
drop function if exists public.speaking_report();
drop function if exists public.set_speaking_limits(boolean, int, int, int);
drop function if exists public.delete_my_speaking();
drop function if exists public.cleanup_speaking(int);
drop trigger if exists speaking_results_cap on public.speaking_results;
drop function if exists public.speaking_results_cap();
drop table if exists public.speaking_results;
drop table if exists public.speaking_usage;
drop table if exists public.speaking_settings;
commit;
