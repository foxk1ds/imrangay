-- LEVEL UP · migration 18: AI Speaking. Needs migrations 4 (classes) and 8 (audit, kz_day). Additive; running it twice is safe.
-- Rollback: supabase/rollback/20261220000018_down.sql (keeps nothing of this migration; touches nothing older).
-- 1. speaking_results: one row per finished Speaking session: scores and a short summary only. No audio and no transcript are
--    stored here (recordings stay in the learner's open browser tab). Readers: the owner, the teacher of one of the owner's
--    classes, the administrator. Only the owner writes and deletes; nobody can edit a result afterwards.
-- 2. speaking_settings / speaking_usage / speaking_take(): limits for the paid speech services (pronunciation assessment,
--    realtime voice), counted in seconds of audio per person per day and for the whole school per day. OFF by default:
--    nothing paid can run until the administrator switches it on (and the server flags are set).
begin;
create table if not exists public.speaking_results (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  client_id text not null check (char_length(client_id) between 1 and 60),
  mode text not null check (mode in ('conversation', 'ielts', 'situation', 'pronunciation')),
  title text not null check (char_length(title) between 1 and 120),
  level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  cefr_estimate text check (cefr_estimate is null or cefr_estimate in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  seconds int not null default 0 check (seconds between 0 and 7200),
  overall int check (overall is null or overall between 0 and 100),
  band numeric(2, 1) check (band is null or band between 0 and 9),
  scores jsonb not null default '{}' check (jsonb_typeof(scores) = 'object' and pg_column_size(scores) < 2000),
  summary jsonb not null default '{}' check (jsonb_typeof(summary) = 'object' and pg_column_size(summary) < 6000),
  finished_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (profile_id, client_id)
);
create index if not exists speaking_results_profile_idx on public.speaking_results(profile_id, finished_at desc);
alter table public.speaking_results enable row level security;
revoke all on public.speaking_results from anon, authenticated;
grant select, insert, delete on public.speaking_results to authenticated;
drop policy if exists "speaking read" on public.speaking_results;
create policy "speaking read" on public.speaking_results for select to authenticated using (
  profile_id = public.current_profile_id() or public.teaches_student(profile_id) or public.current_role_name() = 'Admin');
drop policy if exists "speaking own insert" on public.speaking_results;
create policy "speaking own insert" on public.speaking_results for insert to authenticated with check (profile_id = public.current_profile_id());
drop policy if exists "speaking own delete" on public.speaking_results;
create policy "speaking own delete" on public.speaking_results for delete to authenticated using (profile_id = public.current_profile_id());
-- a learner keeps at most 500 results (the oldest go first): one account cannot fill the database
create or replace function public.speaking_results_cap() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.speaking_results where id in (select id from public.speaking_results where profile_id = new.profile_id order by finished_at desc offset 500);
  return null;
end $$;
drop trigger if exists speaking_results_cap on public.speaking_results;
create trigger speaking_results_cap after insert on public.speaking_results for each row execute function public.speaking_results_cap();

create table if not exists public.speaking_settings (
  one boolean primary key default true check (one),
  enabled boolean not null default false,                 -- paid speech services: off until the administrator decides
  user_day_seconds int not null default 300 check (user_day_seconds between 0 and 7200),
  all_day_seconds int not null default 3600 check (all_day_seconds between 0 and 360000),
  month_seconds int not null default 36000 check (month_seconds between 0 and 3600000),
  updated_at timestamptz not null default now()
);
insert into public.speaking_settings (one) values (true) on conflict do nothing;
create table if not exists public.speaking_usage (
  profile_id uuid references public.profiles(id) on delete set null,
  day date not null, kind text not null check (kind in ('pronunciation', 'realtime', 'voice')), seconds int not null default 0
);
create unique index if not exists speaking_usage_key on public.speaking_usage(coalesce(profile_id, '00000000-0000-0000-0000-000000000000'::uuid), day, kind);
create index if not exists speaking_usage_day_idx on public.speaking_usage(day);
alter table public.speaking_settings enable row level security; alter table public.speaking_usage enable row level security;
revoke all on public.speaking_settings, public.speaking_usage from anon, authenticated;

-- 'ok' | 'off' | 'user_limit' | 'day_limit' | 'budget'. The server function calls it BEFORE it sends audio to a paid service.
create or replace function public.speaking_take(p_kind text, p_seconds int) returns text
language plpgsql security definer set search_path = public as $$
declare me uuid := public.current_profile_id(); s public.speaking_settings; d date := public.kz_day(now()); sec int := least(600, greatest(1, coalesce(p_seconds, 0))); mine int; alln int; used bigint;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if p_kind not in ('pronunciation', 'realtime', 'voice') then raise exception 'unknown kind' using errcode = '22023'; end if;
  if public.current_role_name() not in ('Teacher', 'Admin', 'Student') then return 'off'; end if;
  perform pg_advisory_xact_lock(hashtext('levelup-speaking'));
  select * into s from public.speaking_settings; if not found or not s.enabled then return 'off'; end if;
  select coalesce(sum(seconds), 0) into mine from public.speaking_usage where profile_id = me and day = d; if mine + sec > s.user_day_seconds then return 'user_limit'; end if;
  select coalesce(sum(seconds), 0) into alln from public.speaking_usage where day = d; if alln + sec > s.all_day_seconds then return 'day_limit'; end if;
  select coalesce(sum(seconds), 0) into used from public.speaking_usage where day >= date_trunc('month', d::timestamp)::date; if used + sec > s.month_seconds then return 'budget'; end if;
  insert into public.speaking_usage as u (profile_id, day, kind, seconds) values (me, d, p_kind, sec)
    on conflict (coalesce(profile_id, '00000000-0000-0000-0000-000000000000'::uuid), day, kind) do update set seconds = u.seconds + sec;
  return 'ok';
end $$;
create or replace function public.speaking_report() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare d date := public.kz_day(now());
begin
  if public.current_role_name() is distinct from 'Admin' then raise exception 'not allowed' using errcode = '42501'; end if;
  return (select jsonb_build_object('enabled', enabled, 'user_day_seconds', user_day_seconds, 'all_day_seconds', all_day_seconds, 'month_seconds', month_seconds,
    'today_seconds', coalesce((select sum(seconds) from public.speaking_usage where day = d), 0),
    'month_used_seconds', coalesce((select sum(seconds) from public.speaking_usage where day >= date_trunc('month', d::timestamp)::date), 0)) from public.speaking_settings);
end $$;
create or replace function public.set_speaking_limits(p_enabled boolean, p_user_day int, p_all_day int, p_month int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.current_role_name() is distinct from 'Admin' then raise exception 'not allowed' using errcode = '42501'; end if;
  update public.speaking_settings set enabled = coalesce(p_enabled, false), user_day_seconds = p_user_day, all_day_seconds = p_all_day, month_seconds = p_month, updated_at = now();
  perform public.audit('speaking.limits', null, jsonb_build_object('enabled', coalesce(p_enabled, false), 'user_day', p_user_day, 'all_day', p_all_day, 'month', p_month));
end $$;
-- the learner removes all their Speaking results at once (one row each can also be deleted directly)
create or replace function public.delete_my_speaking() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  delete from public.speaking_results where profile_id = public.current_profile_id(); get diagnostics n = row_count; return n;
end $$;
-- the owner (service role) can remove results older than p_days, e.g. at the end of the school year
create or replace function public.cleanup_speaking(p_days int default 400) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  delete from public.speaking_results where finished_at < now() - make_interval(days => greatest(30, p_days)); get diagnostics n = row_count;
  delete from public.speaking_usage where day < (now() at time zone 'UTC')::date - 90;
  return n;
end $$;
revoke all on function public.speaking_take(text, int), public.speaking_report(), public.set_speaking_limits(boolean, int, int, int),
  public.delete_my_speaking(), public.cleanup_speaking(int), public.speaking_results_cap() from public, anon, authenticated;
grant execute on function public.speaking_take(text, int), public.speaking_report(), public.set_speaking_limits(boolean, int, int, int), public.delete_my_speaking() to authenticated;
commit;
