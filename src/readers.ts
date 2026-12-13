// LEVEL UP — books students can read online: public-domain classics, and original LEVEL UP Stories for A1–A2 (stories.ts).
import { STORIES } from './stories';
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
  source: string; license: string;
}
// CEFR labels reviewed 2026-12-12 against sentence length, share of low-frequency words and old-fashioned style
// (see the library audit report): these are original, unsimplified texts, so they sit higher than graded readers.
const PD = 'Public domain (author died more than 70 years ago). Text from Project Gutenberg with the Project Gutenberg header and licence removed.';
export const CLASSICS: ReaderBook[] = [
  { id: 'peter-rabbit', title: 'The Tale of Peter Rabbit', author: 'Beatrix Potter', level: 'B1', category: 'Children\'s story', language: 'English', format: 'text', file: '/books/peter-rabbit.txt', cover: '/covers/peter-rabbit.jpg', words: 983, year: 1902,
    about: 'A very short classic story about a naughty rabbit in Mr McGregor\'s garden. Short and in the past simple, but the original 1902 text has many garden words and old-fashioned verbs (implored, sieve, scuttered): a good first real book at B1.', source: 'https://www.gutenberg.org/ebooks/14838', license: PD },
  { id: 'happy-prince', title: 'The Happy Prince and Other Tales', author: 'Oscar Wilde', level: 'B2', category: 'Fairy tales', language: 'English', format: 'text', file: '/books/happy-prince.txt', cover: '/covers/happy-prince.jpg', words: 16372, year: 1888,
    about: 'Five short fairy tales about kindness and sacrifice. Each tale can be read in one sitting.', source: 'https://www.gutenberg.org/ebooks/902', license: PD },
  { id: 'alice', title: 'Alice\'s Adventures in Wonderland', author: 'Lewis Carroll', level: 'C1', category: 'Novel', language: 'English', format: 'text', file: '/books/alice.txt', cover: '/covers/alice.jpg', words: 26524, year: 1865,
    about: 'Alice falls down a rabbit hole into a world of nonsense, wordplay and strange logic. Great for noticing how English plays with meaning.', source: 'https://www.gutenberg.org/ebooks/11', license: PD },
  { id: 'sherlock-holmes', title: 'The Adventures of Sherlock Holmes', author: 'Arthur Conan Doyle', level: 'C1', category: 'Detective stories', language: 'English', format: 'text', file: '/books/sherlock-holmes.txt', cover: '/covers/sherlock-holmes.jpg', words: 104506, year: 1892,
    about: 'Twelve detective stories. Each story is complete in itself, so you can read one at a time and practise following an argument.', source: 'https://www.gutenberg.org/ebooks/1661', license: PD },
  { id: 'three-men-in-a-boat', title: 'Three Men in a Boat', author: 'Jerome K. Jerome', level: 'C1', category: 'Comic novel', language: 'English', format: 'text', file: '/books/three-men-in-a-boat.txt', cover: '/covers/three-men-in-a-boat.jpg', words: 66823, year: 1889,
    about: 'Three friends and a dog take a boating holiday on the Thames. Famous for its dry British humour, digressions and irony.', source: 'https://www.gutenberg.org/ebooks/308', license: PD },
  { id: 'pride-and-prejudice', title: 'Pride and Prejudice', author: 'Jane Austen', level: 'C2', category: 'Novel', language: 'English', format: 'text', file: '/books/pride-and-prejudice.txt', cover: '/covers/pride-and-prejudice.jpg', words: 126630, year: 1813,
    about: 'Elizabeth Bennet and Mr Darcy in Austen\'s sharpest social comedy. Long sentences, irony and formal 19th-century style — real C2 reading. Includes George Saintsbury\'s 1894 preface.', source: 'https://www.gutenberg.org/ebooks/1342', license: PD }
];
export const READER_BOOKS: ReaderBook[] = [...STORIES, ...CLASSICS];
