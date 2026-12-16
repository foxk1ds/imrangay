// LEVEL UP — books students can read online: public-domain classics, and original LEVEL UP Stories for A1–A2 (stories.ts).
import { STORIES, RETOLD } from './stories';
//
// Classics:
// Source: Project Gutenberg (mirror gutenberg.pglaf.org), downloaded 2026-12-03. The Project Gutenberg
// header, footer and licence text were removed, as the Project Gutenberg licence allows for redistribution
// of public-domain works without the trademark. All authors died more than 70 years ago, so the works are
// in the public domain in the USA and in countries with a life + 70 years term.
// Covers: scans of early printed editions, taken from the same Project Gutenberg ebooks (public domain).
export type ReaderLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export interface ReaderBook {
  id: string; title: string; author: string; level: ReaderLevel; category: string; language: 'English';
  format: 'text'; file: string; cover: string; words: number; year: number; about: string;
  source: string; license: string; note?: string;
}
// CEFR labels reviewed 2026-12-12 against sentence length, share of low-frequency words and old-fashioned style
// (see the library audit report): these are original, unsimplified texts, so they sit higher than graded readers.
const PD = 'Public domain (author died more than 70 years ago). Text from Project Gutenberg with the Project Gutenberg header and licence removed.';
/** Shown next to books whose original text has words that are insulting today. The text itself is never changed. */
export const OLD_WORDS = 'Old words: the book uses some words about people that are rude or racist today. They show how people wrote then; do not use them.';
export const CLASSICS: ReaderBook[] = [
  { id: 'peter-rabbit', title: 'The Tale of Peter Rabbit', author: 'Beatrix Potter', level: 'B1', category: 'Children\'s story', language: 'English', format: 'text', file: '/books/peter-rabbit.txt', cover: '/covers/v2/peter-rabbit.svg', words: 983, year: 1902,
    about: 'A very short classic story about a naughty rabbit in Mr McGregor\'s garden. Short and in the past simple, but the original 1902 text has many garden words and old-fashioned verbs (implored, sieve, scuttered): a good first real book at B1.', source: 'https://www.gutenberg.org/ebooks/14838', license: PD },
  { id: 'happy-prince', title: 'The Happy Prince and Other Tales', author: 'Oscar Wilde', level: 'B2', category: 'Fairy tales', language: 'English', format: 'text', file: '/books/happy-prince.txt', cover: '/covers/v2/happy-prince.svg', words: 16372, year: 1888,
    about: 'Five short fairy tales about kindness and sacrifice. Each tale can be read in one sitting.', source: 'https://www.gutenberg.org/ebooks/902', license: PD },
  { id: 'alice', title: 'Alice\'s Adventures in Wonderland', author: 'Lewis Carroll', level: 'C1', category: 'Novel', language: 'English', format: 'text', file: '/books/alice.txt', cover: '/covers/v2/alice.svg', words: 26524, year: 1865,
    about: 'Alice falls down a rabbit hole into a world of nonsense, wordplay and strange logic. Great for noticing how English plays with meaning.', source: 'https://www.gutenberg.org/ebooks/11', license: PD },
  { id: 'sherlock-holmes', title: 'The Adventures of Sherlock Holmes', author: 'Arthur Conan Doyle', level: 'C1', category: 'Detective stories', language: 'English', format: 'text', file: '/books/sherlock-holmes.txt', cover: '/covers/v2/sherlock-holmes.svg', words: 104506, year: 1892,
    about: 'Twelve detective stories. Each story is complete in itself, so you can read one at a time and practise following an argument.', source: 'https://www.gutenberg.org/ebooks/1661', license: PD },
  { id: 'three-men-in-a-boat', title: 'Three Men in a Boat', author: 'Jerome K. Jerome', level: 'C1', category: 'Comic novel', language: 'English', format: 'text', file: '/books/three-men-in-a-boat.txt', cover: '/covers/v2/three-men-in-a-boat.svg', words: 66823, year: 1889,
    about: 'Three friends and a dog take a boating holiday on the Thames. Famous for its dry British humour, digressions and irony.', source: 'https://www.gutenberg.org/ebooks/308', license: PD, note: OLD_WORDS },
  { id: 'pride-and-prejudice', title: 'Pride and Prejudice', author: 'Jane Austen', level: 'C2', category: 'Novel', language: 'English', format: 'text', file: '/books/pride-and-prejudice.txt', cover: '/covers/v2/pride-and-prejudice.svg', words: 126630, year: 1813,
    about: 'Elizabeth Bennet and Mr Darcy in Austen\'s sharpest social comedy. Long sentences, irony and formal 19th-century style — real C2 reading. Includes George Saintsbury\'s 1894 preface.', source: 'https://www.gutenberg.org/ebooks/1342', license: PD }
];
// Added 2026-12-14 from the same mirror. Only the Project Gutenberg wrapper, contents pages, dedications, the prefaces of
// Jane Eyre, picture captions and line breaks were taken out; "## " marks a chapter. In Fifty Famous Stories the syllable marks of
// the printed school reader (Eng-land, Po-ca-hon'tas) were joined. No author or cover artist known to us died after 1955.
// Covers: early editions from the same Project Gutenberg ebooks; from Wikimedia Commons (public domain): Benjamin Bunny, Fifty
// Famous Stories, The Railway Children, The Canterville Ghost (1906) and the 1818 title page of Frankenstein. The Velveteen Rabbit
// shows a picture by William Nicholson from the 1922 book.
export const MORE_CLASSICS: ReaderBook[] = [
  { id: 'secret-garden', title: 'The Secret Garden', author: 'Frances Hodgson Burnett', level: 'B2', category: 'Novel', language: 'English', format: 'text', file: '/books/secret-garden.txt', cover: '/covers/v2/secret-garden.svg', words: 80494, year: 1911,
    about: 'A lonely girl comes to a big house in Yorkshire and finds a garden that has been locked for ten years. Clear story; the local people speak Yorkshire dialect.', source: 'https://www.gutenberg.org/ebooks/113', license: PD, note: OLD_WORDS },
  { id: 'white-fang', title: 'White Fang', author: 'Jack London', level: 'C1', category: 'Adventure novel', language: 'English', format: 'text', file: '/books/white-fang.txt', cover: '/covers/v2/white-fang.svg', words: 72097, year: 1906,
    about: 'The life of a wolf-dog in the frozen North, from the cave to a human home. Strong, precise vocabulary. There are dog fights and cruel people.', source: 'https://www.gutenberg.org/ebooks/910', license: PD, note: OLD_WORDS },
  { id: 'call-of-the-wild', title: 'The Call of the Wild', author: 'Jack London', level: 'C1', category: 'Adventure novel', language: 'English', format: 'text', file: '/books/call-of-the-wild.txt', cover: '/covers/v2/call-of-the-wild.svg', words: 31772, year: 1903,
    about: 'Buck, a family dog, is stolen and sold to pull sledges in the gold rush. Short, with rich description. Some scenes are cruel.', source: 'https://www.gutenberg.org/ebooks/215', license: PD, note: OLD_WORDS },
  { id: 'invisible-man', title: 'The Invisible Man', author: 'H. G. Wells', level: 'C1', category: 'Science fiction', language: 'English', format: 'text', file: '/books/invisible-man.txt', cover: '/covers/v2/invisible-man.svg', words: 48367, year: 1897,
    about: 'A stranger covered in bandages takes a room in a village inn. Fast and often funny, with village speech spelled as it sounds.', source: 'https://www.gutenberg.org/ebooks/5230', license: PD, note: OLD_WORDS },
  { id: 'war-of-the-worlds', title: 'The War of the Worlds', author: 'H. G. Wells', level: 'C1', category: 'Science fiction', language: 'English', format: 'text', file: '/books/war-of-the-worlds.txt', cover: '/covers/v2/war-of-the-worlds.svg', words: 59976, year: 1898,
    about: 'Martians land near London with weapons nobody can stop. Told like a news report by a man who saw it. Scientific and military vocabulary.', source: 'https://www.gutenberg.org/ebooks/36', license: PD },
  { id: 'little-women', title: 'Little Women', author: 'Louisa May Alcott', level: 'C1', category: 'Novel', language: 'English', format: 'text', file: '/books/little-women.txt', cover: '/covers/v2/little-women.svg', words: 185933, year: 1868,
    about: 'Four sisters grow up while their father is away at war. Warm family story with long, old-fashioned sentences. American spelling.', source: 'https://www.gutenberg.org/ebooks/514', license: PD },
  { id: 'little-red-hen', title: 'The Little Red Hen', author: 'Florence White Williams', level: 'B1', category: 'Children\'s story', language: 'English', format: 'text', file: '/books/little-red-hen.txt', cover: '/covers/v2/little-red-hen.svg', words: 1295, year: 1918,
    about: 'A short folk tale: nobody wants to help the hen, but everybody wants to eat the bread. The same phrases come back again and again, so it is easy to follow.', source: 'https://www.gutenberg.org/ebooks/18735', license: PD },
  { id: 'benjamin-bunny', title: 'The Tale of Benjamin Bunny', author: 'Beatrix Potter', level: 'B1', category: 'Children\'s story', language: 'English', format: 'text', file: '/books/benjamin-bunny.txt', cover: '/covers/v2/benjamin-bunny.svg', words: 1121, year: 1904,
    about: 'Peter Rabbit goes back to Mr McGregor\'s garden with his cousin Benjamin to find his lost clothes. A few minutes of reading.', source: 'https://www.gutenberg.org/ebooks/14407', license: PD },
  { id: 'velveteen-rabbit', title: 'The Velveteen Rabbit', author: 'Margery Williams', level: 'B1', category: 'Children\'s story', language: 'English', format: 'text', file: '/books/velveteen-rabbit.txt', cover: '/covers/v2/velveteen-rabbit.svg', words: 3873, year: 1922,
    about: 'A toy rabbit wants to become real. A short, gentle story about love and growing up, told in clear English.', source: 'https://www.gutenberg.org/ebooks/11757', license: PD },
  { id: 'fifty-famous-stories', title: 'Fifty Famous Stories Retold', author: 'James Baldwin', level: 'B1', category: 'Famous stories', language: 'English', format: 'text', file: '/books/fifty-famous-stories.txt', cover: '/covers/v2/fifty-famous-stories.svg', words: 31631, year: 1896,
    about: 'Fifty very short stories about famous people and legends, from Robin Hood to Diogenes. Each takes a few minutes. Simple sentences, American spelling.', source: 'https://www.gutenberg.org/ebooks/18442', license: PD },
  { id: 'wizard-of-oz', title: 'The Wonderful Wizard of Oz', author: 'L. Frank Baum', level: 'B1', category: 'Children\'s story', language: 'English', format: 'text', file: '/books/wizard-of-oz.txt', cover: '/covers/v2/wizard-of-oz.svg', words: 39506, year: 1900,
    about: 'A storm carries Dorothy to the Land of Oz, and she looks for the way home with three new friends. Clear sentences and lots of dialogue. American spelling.', source: 'https://www.gutenberg.org/ebooks/43936', license: PD },
  { id: 'black-beauty', title: 'Black Beauty', author: 'Anna Sewell', level: 'B2', category: 'Novel', language: 'English', format: 'text', file: '/books/black-beauty.txt', cover: '/covers/v2/black-beauty.svg', words: 59770, year: 1877,
    about: 'A horse tells the story of his own life, with kind and cruel owners. Short chapters and everyday words, but some long sentences.', source: 'https://www.gutenberg.org/ebooks/271', license: PD },
  { id: 'railway-children', title: 'The Railway Children', author: 'E. Nesbit', level: 'B2', category: 'Novel', language: 'English', format: 'text', file: '/books/railway-children.txt', cover: '/covers/v2/railway-children.svg', words: 59248, year: 1906,
    about: 'Three children move to a house near a railway line and find adventures, friends and a family secret. Lively British dialogue.', source: 'https://www.gutenberg.org/ebooks/1874', license: PD },
  { id: 'anne-of-green-gables', title: 'Anne of Green Gables', author: 'L. M. Montgomery', level: 'B2', category: 'Novel', language: 'English', format: 'text', file: '/books/anne-of-green-gables.txt', cover: '/covers/v2/anne-of-green-gables.svg', words: 102263, year: 1908,
    about: 'An orphan girl with red hair and a huge imagination comes to a farm in Canada by mistake. Funny and warm, with rich description.', source: 'https://www.gutenberg.org/ebooks/45', license: PD },
  { id: 'jungle-book', title: 'The Jungle Book', author: 'Rudyard Kipling', level: 'B2', category: 'Adventure stories', language: 'English', format: 'text', file: '/books/jungle-book.txt', cover: '/covers/v2/jungle-book.svg', words: 50800, year: 1894,
    about: 'Mowgli grows up with the wolves, and Rikki-tikki-tavi fights the cobras. Seven separate stories with songs between them; some old-fashioned forms.', source: 'https://www.gutenberg.org/ebooks/236', license: PD },
  { id: 'christmas-carol', title: 'A Christmas Carol', author: 'Charles Dickens', level: 'C1', category: 'Ghost story', language: 'English', format: 'text', file: '/books/christmas-carol.txt', cover: '/covers/v2/christmas-carol.svg', words: 28492, year: 1843,
    about: 'On Christmas Eve three spirits visit Scrooge, a rich man who hates to share. Short, but full of description and 19th-century vocabulary.', source: 'https://www.gutenberg.org/ebooks/46', license: PD },
  { id: 'treasure-island', title: 'Treasure Island', author: 'Robert Louis Stevenson', level: 'C1', category: 'Adventure novel', language: 'English', format: 'text', file: '/books/treasure-island.txt', cover: '/covers/v2/treasure-island.svg', words: 67911, year: 1883,
    about: 'A map, a ship and the pirate Long John Silver. A fast story with sea vocabulary and pirate speech that breaks grammar rules on purpose.', source: 'https://www.gutenberg.org/ebooks/120', license: PD },
  { id: 'time-machine', title: 'The Time Machine', author: 'H. G. Wells', level: 'C1', category: 'Science fiction', language: 'English', format: 'text', file: '/books/time-machine.txt', cover: '/covers/v2/time-machine.svg', words: 32394, year: 1895,
    about: 'An inventor travels to the year 802,701 and finds out what has become of people. Short, with scientific and abstract vocabulary.', source: 'https://www.gutenberg.org/ebooks/35', license: PD },
  { id: 'canterville-ghost', title: 'The Canterville Ghost', author: 'Oscar Wilde', level: 'C1', category: 'Ghost story', language: 'English', format: 'text', file: '/books/canterville-ghost.txt', cover: '/covers/v2/canterville-ghost.svg', words: 11308, year: 1887,
    about: 'An American family buys an English house with a ghost, and the ghost is the one who suffers. A short comic story with Wilde\'s irony.', source: 'https://www.gutenberg.org/ebooks/14522', license: PD },
  { id: 'hound-of-the-baskervilles', title: 'The Hound of the Baskervilles', author: 'Arthur Conan Doyle', level: 'C1', category: 'Detective novel', language: 'English', format: 'text', file: '/books/hound-of-the-baskervilles.txt', cover: '/covers/v2/hound-of-the-baskervilles.svg', words: 59127, year: 1902,
    about: 'Sherlock Holmes and the legend of a giant hound on the moor. One long case, good for following clues and arguments.', source: 'https://www.gutenberg.org/ebooks/2852', license: PD },
  { id: 'wind-in-the-willows', title: 'The Wind in the Willows', author: 'Kenneth Grahame', level: 'C1', category: 'Novel', language: 'English', format: 'text', file: '/books/wind-in-the-willows.txt', cover: '/covers/v2/wind-in-the-willows.svg', words: 58367, year: 1908,
    about: 'Mole, Rat, Badger and the impossible Mr Toad. A children\'s classic, but the language is rich and poetic, so it sits at C1.', source: 'https://www.gutenberg.org/ebooks/289', license: PD },
  { id: 'frankenstein', title: 'Frankenstein', author: 'Mary Shelley', level: 'C2', category: 'Novel', language: 'English', format: 'text', file: '/books/frankenstein.txt', cover: '/covers/v2/frankenstein.svg', words: 75003, year: 1818,
    about: 'A young scientist creates a living being and runs away from it. Long, formal sentences and big questions about responsibility.', source: 'https://www.gutenberg.org/ebooks/84', license: PD },
  { id: 'jekyll-and-hyde', title: 'The Strange Case of Dr Jekyll and Mr Hyde', author: 'Robert Louis Stevenson', level: 'C2', category: 'Novel', language: 'English', format: 'text', file: '/books/jekyll-and-hyde.txt', cover: '/covers/v2/jekyll-and-hyde.svg', words: 25584, year: 1886,
    about: 'A lawyer tries to understand the link between a respected doctor and a violent stranger. Short, but dense and formal.', source: 'https://www.gutenberg.org/ebooks/43', license: PD },
  { id: 'jane-eyre', title: 'Jane Eyre', author: 'Charlotte Brontë', level: 'C2', category: 'Novel', language: 'English', format: 'text', file: '/books/jane-eyre.txt', cover: '/covers/v2/jane-eyre.svg', words: 184491, year: 1847,
    about: 'The life of an orphan who becomes a governess and insists on her independence. Long sentences and precise vocabulary of feeling.', source: 'https://www.gutenberg.org/ebooks/1260', license: PD },
  { id: 'great-expectations', title: 'Great Expectations', author: 'Charles Dickens', level: 'C2', category: 'Novel', language: 'English', format: 'text', file: '/books/great-expectations.txt', cover: '/covers/v2/great-expectations.svg', words: 184395, year: 1861,
    about: 'Pip, a village boy, suddenly becomes rich and does not know who to thank. Irony, dialect and a large cast.', source: 'https://www.gutenberg.org/ebooks/1400', license: PD }
];
const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const READER_BOOKS: ReaderBook[] = [...STORIES, ...RETOLD, ...CLASSICS, ...MORE_CLASSICS].sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));
