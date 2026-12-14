-- LEVEL UP · migration 9: the books table says the same as the app. Idempotent; nothing is deleted.
-- Four classics were one level too low in the database. The app has shown the reviewed levels since 12 December 2026
-- (src/readers.ts). Only rows that still hold the old value are changed. Rollback: supabase/rollback/20261213000009_down.sql.
begin; -- all or nothing
update public.books set level = 'B1' where id = 'peter-rabbit' and level = 'A2';
update public.books set level = 'B2' where id = 'happy-prince' and level = 'B1';
update public.books set level = 'C1' where id in ('alice', 'sherlock-holmes') and level = 'B2';
-- original short stories for A1 and A2, so that reading places and bookmarks can be saved for them
insert into public.books (id, title, author, level, language, category, format, words, license) values
  ('lu-new-school', 'The Red Apple', 'LEVEL UP Stories', 'A1', 'English', 'Short story', 'text', 383, 'Original text written for LEVEL UP'),
  ('lu-lost-cat', 'Where Is Pushok?', 'LEVEL UP Stories', 'A1', 'English', 'Short story', 'text', 403, 'Original text written for LEVEL UP'),
  ('lu-market-day', 'Something Sweet', 'LEVEL UP Stories', 'A1', 'English', 'Short story', 'text', 339, 'Original text written for LEVEL UP'),
  ('lu-robot-homework', 'A Robot Called Spoon', 'LEVEL UP Stories', 'A2', 'English', 'Short story', 'text', 488, 'Original text written for LEVEL UP'),
  ('lu-mountain-phone', 'Two Per Cent', 'LEVEL UP Stories', 'A2', 'English', 'Short story', 'text', 471, 'Original text written for LEVEL UP'),
  ('lu-night-train', 'The Night Train', 'LEVEL UP Stories', 'A2', 'English', 'Short story', 'text', 517, 'Original text written for LEVEL UP')
on conflict (id) do nothing;
commit;
