-- LEVEL UP · migration 7: tell classmates with the same first name apart (additive, idempotent, nothing is dropped)
-- The class leaderboard, class roster and friends list now show "Aigerim K." instead of "Aigerim":
-- the first word of the display name plus the first letter of its last word. The full surname is never returned.

create or replace function public.short_name(n text) returns text
language sql immutable set search_path = public as $$
  select case when cardinality(w) > 1 and w[cardinality(w)] ~ '^[[:alpha:]]' then w[1] || ' ' || upper(left(w[cardinality(w)], 1)) || '.' else w[1] end
  from (select regexp_split_to_array(btrim(n), '\s+') as w) x
$$;
revoke all on function public.short_name(text) from public, anon, authenticated;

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

create or replace function public.class_roster()
returns table (profile_id uuid, first_name text, class_name text, state text)
language sql stable security definer set search_path = public as $$
  with me as (select public.current_profile_id() as id)
  select distinct on (p.id) p.id, public.short_name(p.display_name), c.name,
    case when f.status = 'accepted' then 'friends'
         when f.status = 'pending' and f.requester = (select id from me) then 'sent'
         when f.status = 'pending' then 'received' else 'none' end
  from me
  join public.class_members mine on mine.student_id = me.id
  join public.classes c on c.id = mine.class_id and not c.archived
  join public.class_members cm on cm.class_id = c.id and cm.student_id <> me.id
  join public.profiles p on p.id = cm.student_id and p.role = 'Student'
  left join public.friendships f on least(f.requester, f.addressee) = least(p.id, me.id) and greatest(f.requester, f.addressee) = greatest(p.id, me.id)
  order by p.id, c.name
$$;

create or replace function public.my_friends()
returns table (profile_id uuid, first_name text, state text)
language sql stable security definer set search_path = public as $$
  with me as (select public.current_profile_id() as id)
  select o.id, public.short_name(o.display_name),
    case when f.status = 'accepted' then 'friends' when f.requester = me.id then 'sent' else 'received' end
  from me join public.friendships f on me.id in (f.requester, f.addressee)
  join public.profiles o on o.id = case when f.requester = me.id then f.addressee else f.requester end
$$;

