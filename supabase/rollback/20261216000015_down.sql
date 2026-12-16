-- Rollback of migration 15: the earlier join_class (wrong code = error, not counted); counters table and cleanup removed.
create or replace function public.join_class(p_code text) returns table (class_id uuid, class_name text)
language plpgsql security definer set search_path = public as $$
declare me uuid := public.current_profile_id(); k public.classes%rowtype;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  select * into k from public.classes where code = upper(btrim(coalesce(p_code, ''))) and not archived;
  if not found then raise exception 'class code not found' using errcode = 'P0002'; end if;
  if k.teacher_id = me then raise exception 'this is your own class' using errcode = '22023'; end if;
  insert into public.class_members (class_id, student_id) values (k.id, me) on conflict do nothing;
  return query select k.id, k.name;
end $$;
revoke all on function public.join_class(text) from public;
grant execute on function public.join_class(text) to authenticated;
drop function if exists public.cleanup_old_counters();
drop table if exists public.join_failures;
