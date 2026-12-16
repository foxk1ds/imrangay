-- LEVEL UP · migration 15 (pilot 200–300 students): wrong class codes are counted, old usage counters are removed.
-- 1. join_class: after 10 wrong codes in one hour the account must wait. A wrong code returns no row (instead of an error),
--    so the wrong try is saved; an error would undo it. The browser shows "No class with this code" in both cases.
-- 2. cleanup_old_counters(): deletes AI usage rows and wrong-code rows older than 90 days. Only the owner runs it
--    (service role), for example once a day with pg_cron. Nothing here deletes accounts, work, grades or recordings.
-- Needs migrations 4 and 8. Rollback: supabase/rollback/20261216000015_down.sql.

create table if not exists public.join_failures (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists join_failures_idx on public.join_failures(profile_id, at desc);
alter table public.join_failures enable row level security;
revoke all on public.join_failures from anon, authenticated;

create or replace function public.join_class(p_code text) returns table (class_id uuid, class_name text)
language plpgsql security definer set search_path = public as $$
declare me uuid := public.current_profile_id(); k public.classes%rowtype;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if (select count(*) from public.join_failures f where f.profile_id = me and f.at > now() - interval '1 hour') >= 10 then
    raise exception 'too many wrong class codes' using errcode = '54000';
  end if;
  select * into k from public.classes c where c.code = upper(btrim(coalesce(p_code, ''))) and not c.archived;
  if not found then insert into public.join_failures (profile_id) values (me); return; end if;
  if k.teacher_id = me then raise exception 'this is your own class' using errcode = '22023'; end if;
  insert into public.class_members (class_id, student_id) values (k.id, me) on conflict do nothing;
  return query select k.id, k.name;
end $$;
revoke all on function public.join_class(text) from public;
grant execute on function public.join_class(text) to authenticated;

create or replace function public.cleanup_old_counters() returns jsonb
language plpgsql security definer set search_path = public as $$
declare a int; j int;
begin
  delete from public.ai_usage where day < (now() at time zone 'UTC')::date - 90; get diagnostics a = row_count;
  delete from public.join_failures where at < now() - interval '90 days'; get diagnostics j = row_count;
  return jsonb_build_object('ai_usage', a, 'join_failures', j);
end $$;
revoke all on function public.cleanup_old_counters() from public, anon, authenticated;
