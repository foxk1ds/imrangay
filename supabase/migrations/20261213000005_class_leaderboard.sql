-- LEVEL UP · migration 5: class leaderboard (additive, idempotent, nothing is dropped)
-- A student sees a leaderboard of the classes they belong to; a teacher sees their own classes.
-- Only the first word of each classmate's display name and their XP / task / streak counters are returned:
-- no e-mail, no level, no homework, no profile id of other students. Nothing outside the caller's classes is visible.
-- Weekly counters count only if that student's progress was saved this week (otherwise they are 0).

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
         split_part(btrim(p.display_name), ' ', 1),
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
revoke all on function public.class_leaderboard() from public, anon;
grant execute on function public.class_leaderboard() to authenticated;
