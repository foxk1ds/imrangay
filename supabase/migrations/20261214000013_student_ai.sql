-- LEVEL UP · migration 13: the AI tutor for students. Needs migration 8. Additive; running it twice is safe.
-- Rollback: supabase/rollback/20261214000013_down.sql
-- 1. Two switches for the administrator: students may use the tutor; only with a recorded consent of a parent.
-- 2. The homework rule cannot be avoided by opening the tutor outside the homework.
-- 3. A student says whether AI was used and which tool (school standard No. 283-НҚ, p. 8).
begin;
alter table public.ai_settings add column if not exists students boolean not null default true;
alter table public.ai_settings add column if not exists student_consent boolean not null default true;

alter table public.submissions add column if not exists ai_used boolean;                 -- null = not stated (work handed in earlier)
alter table public.submissions add column if not exists ai_tool text;
do $$ begin if not exists (select 1 from pg_constraint where conname = 'submissions_ai_tool_check') then
  alter table public.submissions add constraint submissions_ai_tool_check check (ai_tool is null or char_length(ai_tool) between 1 and 80); end if; end $$;
grant insert (ai_used, ai_tool) on public.submissions to authenticated;
grant update (ai_used, ai_tool) on public.submissions to authenticated;
-- only the student states it; a teacher or an administrator cannot write it for them
create or replace function public.submission_ai_guard() returns trigger
language plpgsql set search_path = public as $$
begin
  if current_user in ('postgres', 'service_role', 'supabase_admin') then return new; end if;
  if tg_op = 'UPDATE' and (new.ai_used is distinct from old.ai_used or new.ai_tool is distinct from old.ai_tool)
     and old.student_id is distinct from public.current_profile_id() then
    raise exception 'only the student can say how AI was used' using errcode = '42501'; end if;
  if new.ai_used is distinct from true then new.ai_tool := null; end if;
  return new;
end $$;
drop trigger if exists submission_ai_guard on public.submissions;
create trigger submission_ai_guard before insert or update on public.submissions for each row execute function public.submission_ai_guard();

-- A parent's permission for the AI tutor is kept apart from the general form: one can be given or withdrawn without the other.
alter table public.consents drop constraint if exists consents_doc_check;
alter table public.consents add constraint consents_doc_check check (doc in ('privacy', 'terms', 'ai', 'parent', 'parent_ai'));
drop policy if exists "consent read" on public.consents;
create policy "consent read" on public.consents for select to authenticated using (
  profile_id = public.current_profile_id() or public.current_role_name() = 'Admin' or (doc in ('parent', 'parent_ai') and public.teaches_student(profile_id)));
create or replace function public.has_ai_consent(p uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select c.decision = 'given' from public.consents c where c.profile_id = p and c.doc = 'parent_ai' order by c.at desc limit 1), false)
     and coalesce((select c.decision = 'given' from public.consents c where c.profile_id = p and c.doc = 'parent' order by c.at desc limit 1), true)
$$;
-- the class teacher or an administrator records that the school holds (or no longer holds) a signed paper permission
create or replace function public.record_ai_consent(p_student uuid, p_version text, p_decision text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not (public.current_role_name() = 'Admin' or (public.current_role_name() = 'Teacher' and public.teaches_student(p_student))) then
    raise exception 'not allowed' using errcode = '42501'; end if;
  insert into public.consents (profile_id, doc, version, decision, method, recorded_by) values (p_student, 'parent_ai', p_version, p_decision, 'paper', public.current_profile_id());
  perform public.audit('consent.ai.' || p_decision, p_student::text, jsonb_build_object('version', p_version));
end $$;
create or replace function public.class_ai_consents(p_class uuid) returns table (student_id uuid, decision text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.can_see_class(p_class) then raise exception 'not allowed' using errcode = '42501'; end if;
  return query select distinct on (c.profile_id) c.profile_id, c.decision from public.consents c
    join public.class_members m on m.student_id = c.profile_id and m.class_id = p_class where c.doc = 'parent_ai' order by c.profile_id, c.at desc;
end $$;

-- 'off' | 'no_consent' | 'none' | 'limited' | 'allowed'. The server function asks this; the browser cannot choose it.
create or replace function public.ai_mode(p_assignment uuid default null) returns text
language sql stable security definer set search_path = public as $$
  select case
    when public.current_role_name() in ('Teacher', 'Admin') then 'allowed'
    when public.current_role_name() is distinct from 'Student' then 'none'
    when not coalesce((select s.enabled and s.students from public.ai_settings s), false) then 'off'
    when (select s.student_consent from public.ai_settings s) and not public.has_ai_consent(public.current_profile_id()) then 'no_consent'
    when p_assignment is not null then coalesce((select a.ai_policy from public.assignments a where a.id = p_assignment and public.is_class_member(a.class_id)), 'none')
    -- no homework named: while work with "No AI" or "Limited AI" is open and not handed in, only hints are possible
    when exists (select 1 from public.assignments a join public.class_members m on m.class_id = a.class_id and m.student_id = public.current_profile_id()
                 where a.ai_policy in ('none', 'limited') and (a.due_at is null or a.due_at > now()) and a.created_at > now() - interval '60 days'
                   and not exists (select 1 from public.submissions s where s.assignment_id = a.id and s.student_id = m.student_id)) then 'limited'
    else 'allowed' end
$$;

create or replace function public.ai_report() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare d date := public.kz_day(now());
begin
  if public.current_role_name() is distinct from 'Admin' then raise exception 'not allowed' using errcode = '42501'; end if;
  return (select jsonb_build_object('enabled', enabled, 'user_day', user_day, 'all_day', all_day, 'month_tokens', month_tokens,
    'students', students, 'student_consent', student_consent,
    'today', coalesce((select requests from public.ai_totals where day = d), 0),
    'month_used', coalesce((select sum(tokens) from public.ai_totals where day >= date_trunc('month', d::timestamp)::date), 0)) from public.ai_settings);
end $$;
create or replace function public.set_student_ai(p_students boolean, p_consent boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.current_role_name() is distinct from 'Admin' then raise exception 'not allowed' using errcode = '42501'; end if;
  update public.ai_settings set students = coalesce(p_students, false), student_consent = coalesce(p_consent, true), updated_at = now();
  perform public.audit('ai.students', null, jsonb_build_object('students', coalesce(p_students, false), 'consent', coalesce(p_consent, true)));
end $$;
revoke all on function public.set_student_ai(boolean, boolean), public.submission_ai_guard(), public.has_ai_consent(uuid),
  public.record_ai_consent(uuid, text, text), public.class_ai_consents(uuid), public.ai_mode(uuid), public.ai_report() from public, anon, authenticated;
grant execute on function public.set_student_ai(boolean, boolean), public.record_ai_consent(uuid, text, text), public.class_ai_consents(uuid),
  public.ai_mode(uuid), public.ai_report() to authenticated;
commit;
