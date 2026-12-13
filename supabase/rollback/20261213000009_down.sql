-- LEVEL UP · rollback of migration 9: the earlier levels of four classics. The story rows stay (removing them would also
-- remove students' reading places and bookmarks in them).
update public.books set level = 'A2' where id = 'peter-rabbit' and level = 'B1';
update public.books set level = 'B1' where id = 'happy-prince' and level = 'B2';
update public.books set level = 'B2' where id in ('alice', 'sherlock-holmes') and level = 'C1';
