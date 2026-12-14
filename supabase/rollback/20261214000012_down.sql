-- LEVEL UP · rollback of migration 12: removes only those of its books that nobody has opened yet (deleting a book would also
-- delete students' reading places and bookmarks in it).
delete from public.books b where b.id in ('secret-garden', 'white-fang', 'call-of-the-wild', 'invisible-man', 'war-of-the-worlds', 'little-women', 'lu-happy-prince', 'lu-christmas-carol', 'lu-wizard-of-oz', 'lu-treasure-island', 'lu-time-machine', 'little-red-hen', 'benjamin-bunny', 'velveteen-rabbit', 'fifty-famous-stories', 'wizard-of-oz', 'black-beauty', 'railway-children', 'anne-of-green-gables', 'jungle-book', 'christmas-carol', 'treasure-island', 'time-machine', 'canterville-ghost', 'hound-of-the-baskervilles', 'wind-in-the-willows', 'frankenstein', 'jekyll-and-hyde', 'jane-eyre', 'great-expectations')
  and not exists (select 1 from public.reading_progress r where r.book_id = b.id)
  and not exists (select 1 from public.bookmarks m where m.book_id = b.id);
