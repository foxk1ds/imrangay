-- LEVEL UP · migration 12: 25 public-domain books and five short versions of our own in the books table, so that reading places and bookmarks can be saved
-- for them as rows (until then they are kept in the user_state snapshot). Idempotent; nothing is changed or deleted.
-- Rollback: supabase/rollback/20261214000012_down.sql.
begin; -- all or nothing
insert into public.books (id, title, author, level, language, category, format, words, source_url, license) values
  ('secret-garden', 'The Secret Garden', 'Frances Hodgson Burnett', 'B2', 'English', 'Novel', 'text', 80494, 'https://www.gutenberg.org/ebooks/113', 'Public domain'),
  ('white-fang', 'White Fang', 'Jack London', 'C1', 'English', 'Adventure novel', 'text', 72097, 'https://www.gutenberg.org/ebooks/910', 'Public domain'),
  ('call-of-the-wild', 'The Call of the Wild', 'Jack London', 'C1', 'English', 'Adventure novel', 'text', 31772, 'https://www.gutenberg.org/ebooks/215', 'Public domain'),
  ('invisible-man', 'The Invisible Man', 'H. G. Wells', 'C1', 'English', 'Science fiction', 'text', 48367, 'https://www.gutenberg.org/ebooks/5230', 'Public domain'),
  ('war-of-the-worlds', 'The War of the Worlds', 'H. G. Wells', 'C1', 'English', 'Science fiction', 'text', 59976, 'https://www.gutenberg.org/ebooks/36', 'Public domain'),
  ('little-women', 'Little Women', 'Louisa May Alcott', 'C1', 'English', 'Novel', 'text', 185933, 'https://www.gutenberg.org/ebooks/514', 'Public domain'),
  ('lu-happy-prince', 'The Happy Prince (easy English)', 'Oscar Wilde, retold by LEVEL UP', 'A1', 'English', 'Easy classic', 'text', 527, null, 'Written for LEVEL UP from a public-domain original'),
  ('lu-christmas-carol', 'A Christmas Carol (easy English)', 'Charles Dickens, retold by LEVEL UP', 'A2', 'English', 'Easy classic', 'text', 713, null, 'Written for LEVEL UP from a public-domain original'),
  ('lu-wizard-of-oz', 'The Wizard of Oz (easy English)', 'L. Frank Baum, retold by LEVEL UP', 'A2', 'English', 'Easy classic', 'text', 787, null, 'Written for LEVEL UP from a public-domain original'),
  ('lu-treasure-island', 'Treasure Island (easy English)', 'Robert Louis Stevenson, retold by LEVEL UP', 'B1', 'English', 'Easy classic', 'text', 935, null, 'Written for LEVEL UP from a public-domain original'),
  ('lu-time-machine', 'The Time Machine (easy English)', 'H. G. Wells, retold by LEVEL UP', 'B1', 'English', 'Easy classic', 'text', 888, null, 'Written for LEVEL UP from a public-domain original'),
  ('little-red-hen', 'The Little Red Hen', 'Florence White Williams', 'B1', 'English', 'Children''s story', 'text', 1295, 'https://www.gutenberg.org/ebooks/18735', 'Public domain'),
  ('benjamin-bunny', 'The Tale of Benjamin Bunny', 'Beatrix Potter', 'B1', 'English', 'Children''s story', 'text', 1121, 'https://www.gutenberg.org/ebooks/14407', 'Public domain'),
  ('velveteen-rabbit', 'The Velveteen Rabbit', 'Margery Williams', 'B1', 'English', 'Children''s story', 'text', 3873, 'https://www.gutenberg.org/ebooks/11757', 'Public domain'),
  ('fifty-famous-stories', 'Fifty Famous Stories Retold', 'James Baldwin', 'B1', 'English', 'Famous stories', 'text', 31631, 'https://www.gutenberg.org/ebooks/18442', 'Public domain'),
  ('wizard-of-oz', 'The Wonderful Wizard of Oz', 'L. Frank Baum', 'B1', 'English', 'Children''s story', 'text', 39506, 'https://www.gutenberg.org/ebooks/43936', 'Public domain'),
  ('black-beauty', 'Black Beauty', 'Anna Sewell', 'B2', 'English', 'Novel', 'text', 59770, 'https://www.gutenberg.org/ebooks/271', 'Public domain'),
  ('railway-children', 'The Railway Children', 'E. Nesbit', 'B2', 'English', 'Novel', 'text', 59248, 'https://www.gutenberg.org/ebooks/1874', 'Public domain'),
  ('anne-of-green-gables', 'Anne of Green Gables', 'L. M. Montgomery', 'B2', 'English', 'Novel', 'text', 102263, 'https://www.gutenberg.org/ebooks/45', 'Public domain'),
  ('jungle-book', 'The Jungle Book', 'Rudyard Kipling', 'B2', 'English', 'Adventure stories', 'text', 50800, 'https://www.gutenberg.org/ebooks/236', 'Public domain'),
  ('christmas-carol', 'A Christmas Carol', 'Charles Dickens', 'C1', 'English', 'Ghost story', 'text', 28492, 'https://www.gutenberg.org/ebooks/46', 'Public domain'),
  ('treasure-island', 'Treasure Island', 'Robert Louis Stevenson', 'C1', 'English', 'Adventure novel', 'text', 67911, 'https://www.gutenberg.org/ebooks/120', 'Public domain'),
  ('time-machine', 'The Time Machine', 'H. G. Wells', 'C1', 'English', 'Science fiction', 'text', 32394, 'https://www.gutenberg.org/ebooks/35', 'Public domain'),
  ('canterville-ghost', 'The Canterville Ghost', 'Oscar Wilde', 'C1', 'English', 'Ghost story', 'text', 11308, 'https://www.gutenberg.org/ebooks/14522', 'Public domain'),
  ('hound-of-the-baskervilles', 'The Hound of the Baskervilles', 'Arthur Conan Doyle', 'C1', 'English', 'Detective novel', 'text', 59127, 'https://www.gutenberg.org/ebooks/2852', 'Public domain'),
  ('wind-in-the-willows', 'The Wind in the Willows', 'Kenneth Grahame', 'C1', 'English', 'Novel', 'text', 58367, 'https://www.gutenberg.org/ebooks/289', 'Public domain'),
  ('frankenstein', 'Frankenstein', 'Mary Shelley', 'C2', 'English', 'Novel', 'text', 75003, 'https://www.gutenberg.org/ebooks/84', 'Public domain'),
  ('jekyll-and-hyde', 'The Strange Case of Dr Jekyll and Mr Hyde', 'Robert Louis Stevenson', 'C2', 'English', 'Novel', 'text', 25584, 'https://www.gutenberg.org/ebooks/43', 'Public domain'),
  ('jane-eyre', 'Jane Eyre', 'Charlotte Brontë', 'C2', 'English', 'Novel', 'text', 184491, 'https://www.gutenberg.org/ebooks/1260', 'Public domain'),
  ('great-expectations', 'Great Expectations', 'Charles Dickens', 'C2', 'English', 'Novel', 'text', 184395, 'https://www.gutenberg.org/ebooks/1400', 'Public domain')
on conflict (id) do nothing;
commit;
