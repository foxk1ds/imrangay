-- LEVEL UP · migration 6: friends between classmates (additive, idempotent, nothing is dropped)
-- Rules:
--  * only Students, and only students who share a (non-archived) class, can send each other a friend request;
--  * the other student accepts or declines; either side can remove the friendship or cancel a request;
--  * other users only ever see the first word of a display name — no e-mail, level, homework or class of strangers;
--  * there is NO messaging: a friendship only lists names (and lets friends see each other on the class leaderboard).
-- All writes go through the security-definer functions below; the table itself is read-only for its two members.

create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  requester uuid not null references public.profiles(id) on delete cascade,
  addressee uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  check (requester <> addressee)
);
create unique index if not exists friendships_pair_idx on public.friendships (least(requester, addressee), greatest(requester, addressee));
create index if not exists friendships_addressee_idx on public.friendships(addressee);

alter table public.friendships enable row level security;
revoke all on public.friendships from anon, authenticated;
grant select on public.friendships to authenticated;
drop policy if exists friendships_read_own on public.friendships;
create policy friendships_read_own on public.friendships for select to authenticated
  using (requester = public.current_profile_id() or addressee = public.current_profile_id());

-- two students share an active class
create or replace function public.share_class(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.class_members m1
    join public.class_members m2 on m2.class_id = m1.class_id
    join public.classes c on c.id = m1.class_id
    where m1.student_id = a and m2.student_id = b and not c.archived)
$$;

-- classmates of the caller with the friendship state: none | sent | received | friends
create or replace function public.class_roster()
returns table (profile_id uuid, first_name text, class_name text, state text)
language sql stable security definer set search_path = public as $$
  with me as (select public.current_profile_id() as id)
  select distinct on (p.id) p.id, split_part(btrim(p.display_name), ' ', 1), c.name,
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

-- the caller's friends and open requests (names only); also lists friends who have since left the class
create or replace function public.my_friends()
returns table (profile_id uuid, first_name text, state text)
language sql stable security definer set search_path = public as $$
  with me as (select public.current_profile_id() as id)
  select o.id, split_part(btrim(o.display_name), ' ', 1),
    case when f.status = 'accepted' then 'friends' when f.requester = me.id then 'sent' else 'received' end
  from me join public.friendships f on me.id in (f.requester, f.addressee)
  join public.profiles o on o.id = case when f.requester = me.id then f.addressee else f.requester end
$$;

create or replace function public.send_friend_request(p_to uuid) returns text
language plpgsql security definer set search_path = public as $$
declare me uuid := public.current_profile_id(); f public.friendships;
begin
  if me is null then raise exception 'not signed in'; end if;
  if p_to = me then raise exception 'you cannot add yourself'; end if;
  if (select role from public.profiles where id = me) <> 'Student' or (select role from public.profiles where id = p_to) is distinct from 'Student'
    then raise exception 'friends are for students only'; end if;
  if not public.share_class(me, p_to) then raise exception 'you can only add classmates'; end if;
  select * into f from public.friendships where least(requester, addressee) = least(me, p_to) and greatest(requester, addressee) = greatest(me, p_to);
  if found then
    if f.status = 'accepted' then return 'friends'; end if;
    if f.requester = me then return 'sent'; end if;
    update public.friendships set status = 'accepted', responded_at = now() where id = f.id; return 'friends'; -- they had asked you already
  end if;
  insert into public.friendships (requester, addressee) values (me, p_to);
  return 'sent';
end $$;

create or replace function public.respond_friend_request(p_from uuid, p_accept boolean) returns text
language plpgsql security definer set search_path = public as $$
declare me uuid := public.current_profile_id(); n int;
begin
  if me is null then raise exception 'not signed in'; end if;
  if p_accept then
    update public.friendships set status = 'accepted', responded_at = now() where requester = p_from and addressee = me and status = 'pending';
  else
    delete from public.friendships where requester = p_from and addressee = me and status = 'pending';
  end if;
  get diagnostics n = row_count;
  if n = 0 then raise exception 'no such request'; end if;
  return case when p_accept then 'friends' else 'none' end;
end $$;

-- remove a friend, or cancel a request you sent
create or replace function public.remove_friend(p_other uuid) returns text
language plpgsql security definer set search_path = public as $$
declare me uuid := public.current_profile_id();
begin
  if me is null then raise exception 'not signed in'; end if;
  delete from public.friendships where least(requester, addressee) = least(me, p_other) and greatest(requester, addressee) = greatest(me, p_other);
  return 'none';
end $$;

revoke all on function public.share_class(uuid, uuid), public.class_roster(), public.my_friends(), public.send_friend_request(uuid),
  public.respond_friend_request(uuid, boolean), public.remove_friend(uuid) from public, anon;
grant execute on function public.class_roster(), public.my_friends(), public.send_friend_request(uuid),
  public.respond_friend_request(uuid, boolean), public.remove_friend(uuid) to authenticated;
