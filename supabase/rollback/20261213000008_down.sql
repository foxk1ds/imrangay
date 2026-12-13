-- LEVEL UP · rollback of migration 8. Make a backup first: the tables created by migration 8 are removed with their rows
-- (points, audit log, Help and privacy requests, consent records, AI usage, reviews). Classes, homework, grades,
-- progress and profiles are not touched.
begin;
drop trigger if exists audit_profiles on public.profiles; drop trigger if exists audit_classes on public.classes; drop trigger if exists audit_members on public.class_members;
drop trigger if exists audit_assignments on public.assignments; drop trigger if exists audit_submissions on public.submissions; drop trigger if exists submission_points on public.submissions;
drop trigger if exists profile_level_guard on public.profiles;
drop function if exists public.audit_trigger(), public.submission_points(), public.profile_level_guard(), public.record_answers(jsonb), public.my_points(), public.level_supported(uuid, text),
  public.send_support(text, text, text, text), public.close_support(uuid, text), public.ask_privacy(text, text), public.cancel_privacy(uuid), public.answer_privacy(uuid, text, text), public.erase_account(uuid, text),
  public.record_reading(text, text), public.record_parent_consent(uuid, text, text), public.ai_mode(uuid), public.ai_take(int), public.ai_report(), public.set_ai_limits(boolean, int, int, bigint),
  public.admin_users(text, text, int, int), public.class_report(uuid), public.class_weak_topics(uuid), public.school_report(), public.can_see_class(uuid);
create or replace function public.class_leaderboard()
returns table (class_id uuid, class_name text, is_me boolean, first_name text,
               xp_week int, xp_all int, tasks_week int, tasks_all int, streak int)
language sql stable security definer set search_path = public as $$
  with me as (select public.current_profile_id() as id),
  my_classes as (
    select c.id, c.name from public.classes c, me
    where not c.archived and me.id is not null
      and (c.teacher_id = me.id or exists (select 1 from public.class_members m where m.class_id = c.id and m.student_id = me.id))
  )
  select mc.id, mc.name, (p.id = (select id from me)),
         public.short_name(p.display_name),
         case when us.updated_at >= date_trunc('week', now()) then coalesce((us.data->>'xpWeek')::numeric, 0)::int else 0 end,
         coalesce((us.data->>'xpAll')::numeric, 0)::int,
         case when us.updated_at >= date_trunc('week', now()) then coalesce((us.data->>'tasksWeek')::numeric, 0)::int else 0 end,
         coalesce((us.data->>'tasksAll')::numeric, 0)::int,
         coalesce((us.data->>'streak')::numeric, 0)::int
  from my_classes mc
  join public.class_members cm on cm.class_id = mc.id
  join public.profiles p on p.id = cm.student_id
  left join public.user_state us on us.profile_id = p.id
$$;
drop function if exists public.points_of(uuid), public.kz_day(timestamptz), public.audit(text, text, jsonb);
drop table if exists public.content_reviews, public.consents, public.privacy_requests, public.support_requests, public.ai_usage, public.ai_totals, public.ai_settings,
  public.answer_rate, public.answer_attempts, public.xp_events, public.answer_keys, public.audit_log;
alter table public.assignments drop column if exists ai_policy;
alter table public.profiles drop column if exists hide_on_board;
update public.profiles set role = 'Student' where role = 'Director';
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('Student', 'Teacher', 'Moderator', 'Admin'));
-- kept on purpose, because they only make access stricter: closed answer tables, safer class codes, size limits,
-- functions that visitors without an account can no longer call, and sync_profile_role (a Director claim becomes an error here,
-- so remove that role in Clerk before the rollback).
commit;
