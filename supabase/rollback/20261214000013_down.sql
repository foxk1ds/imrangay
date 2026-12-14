-- LEVEL UP · rollback of migration 13. Students' statements about AI use are removed with their columns; homework, texts and grades stay.
begin;
drop trigger if exists submission_ai_guard on public.submissions;
drop function if exists public.submission_ai_guard(), public.set_student_ai(boolean, boolean), public.record_ai_consent(uuid, text, text), public.class_ai_consents(uuid);
create or replace function public.ai_mode(p_assignment uuid default null) returns text
language sql stable security definer set search_path = public as $$
  select case
    when public.current_role_name() in ('Teacher', 'Admin') then 'allowed'
    when public.current_role_name() is distinct from 'Student' then 'none'
    when p_assignment is not null then coalesce((select a.ai_policy from public.assignments a where a.id = p_assignment and public.is_class_member(a.class_id)), 'none')
    -- no homework named: while work with "No AI" is open and not handed in, only hints are possible
    when exists (select 1 from public.assignments a join public.class_members m on m.class_id = a.class_id and m.student_id = public.current_profile_id()
                 where a.ai_policy = 'none' and (a.due_at is null or a.due_at > now()) and a.created_at > now() - interval '60 days'
                   and not exists (select 1 from public.submissions s where s.assignment_id = a.id and s.student_id = m.student_id)) then 'limited'
    else 'allowed' end
$$;
create or replace function public.ai_report() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare d date := public.kz_day(now());
begin
  if public.current_role_name() is distinct from 'Admin' then raise exception 'not allowed' using errcode = '42501'; end if;
  return (select jsonb_build_object('enabled', enabled, 'user_day', user_day, 'all_day', all_day, 'month_tokens', month_tokens,
    'today', coalesce((select requests from public.ai_totals where day = d), 0),
    'month_used', coalesce((select sum(tokens) from public.ai_totals where day >= date_trunc('month', d::timestamp)::date), 0)) from public.ai_settings);
end $$;
drop function if exists public.has_ai_consent(uuid);
-- Recorded permissions ('parent_ai' rows in consents) are kept on purpose: they are evidence. So the wider check stays too.
alter table public.submissions drop column if exists ai_tool, drop column if exists ai_used;
alter table public.ai_settings drop column if exists students, drop column if exists student_consent;
commit;
