-- LEVEL UP · migration 10: the same read rules, evaluated once per request instead of once per row.
-- Found by the load test (npm run test:load): reading homework cost 2 ms with 100 students and 20 ms with 1000, because
-- the rule called functions for every row of the whole school. WHO may read WHAT does not change: the RLS, school and
-- hardening tests run against these rules. Only SELECT policies are touched; no data changes. Safe to run twice.
-- Rollback: supabase/rollback/20261213000010_down.sql
begin;
create or replace function public.my_taught_classes() returns setof uuid
language sql stable security definer set search_path = public as $$ select id from public.classes where teacher_id = public.current_profile_id() $$;
create or replace function public.my_joined_classes() returns setof uuid
language sql stable security definer set search_path = public as $$ select class_id from public.class_members where student_id = public.current_profile_id() $$;
create or replace function public.my_taught_assignments() returns setof uuid
language sql stable security definer set search_path = public as $$ select a.id from public.assignments a join public.classes c on c.id = a.class_id where c.teacher_id = public.current_profile_id() $$;
-- my students and my teachers
create or replace function public.my_people() returns setof uuid
language sql stable security definer set search_path = public as $$
  select m.student_id from public.class_members m join public.classes c on c.id = m.class_id where c.teacher_id = public.current_profile_id()
  union select c.teacher_id from public.class_members m join public.classes c on c.id = m.class_id where m.student_id = public.current_profile_id()
$$;
revoke all on function public.my_taught_classes(), public.my_joined_classes(), public.my_taught_assignments(), public.my_people() from public, anon;
grant execute on function public.my_taught_classes(), public.my_joined_classes(), public.my_taught_assignments(), public.my_people() to authenticated;

create index if not exists submissions_student_idx on public.submissions(student_id);
create index if not exists class_members_student_idx on public.class_members(student_id);
create index if not exists classes_teacher_idx on public.classes(teacher_id);

alter policy "submission read" on public.submissions using (
  student_id = (select public.current_profile_id()) or assignment_id in (select public.my_taught_assignments()));
alter policy "assignment read" on public.assignments using (
  class_id in (select public.my_taught_classes()) or class_id in (select public.my_joined_classes()) or (select public.current_role_name()) = 'Admin');
alter policy "member read" on public.class_members using (
  student_id = (select public.current_profile_id()) or class_id in (select public.my_taught_classes()) or (select public.current_role_name()) = 'Admin');
alter policy "class read" on public.classes using (
  teacher_id = (select public.current_profile_id()) or id in (select public.my_joined_classes()) or (select public.current_role_name()) = 'Admin');
alter policy "profile class read" on public.profiles using (id in (select public.my_people()));
commit;
