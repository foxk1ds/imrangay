-- Takes back migration 10: the read rules of migration 4, word for word. No data changes.
begin;
alter policy "submission read" on public.submissions using (
  student_id = public.current_profile_id() or public.is_class_teacher(public.assignment_class(assignment_id)));
alter policy "assignment read" on public.assignments using (
  public.is_class_teacher(class_id) or public.is_class_member(class_id) or public.current_role_name() = 'Admin');
alter policy "member read" on public.class_members using (
  student_id = public.current_profile_id() or public.is_class_teacher(class_id) or public.current_role_name() = 'Admin');
alter policy "class read" on public.classes using (
  teacher_id = public.current_profile_id() or public.is_class_member(id) or public.current_role_name() = 'Admin');
alter policy "profile class read" on public.profiles using (public.teaches_student(id) or public.is_my_teacher(id));
drop function if exists public.my_taught_classes(), public.my_joined_classes(), public.my_taught_assignments(), public.my_people();
commit;
