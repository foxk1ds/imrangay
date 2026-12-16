// LEVEL UP · checks the library covers against the catalogue: every online book has its own cover file, the cover names the
// same title, author and CEFR level, the picture is the one chosen for that book, and textbook plans never get an online cover.
import fs from 'node:fs';
import { READER_BOOKS } from '../src/readers';
import { BOOKS } from '../src/books';
import { MOTIF_OF } from './cover-motifs.mjs';
let pass = 0, fail = 0; const check = (name: string, ok: boolean, info = '') => { if (ok) pass++; else { fail++; console.log('FAIL', name, info); } };
const unesc = (s: string) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
check('42 online books', READER_BOOKS.length === 42, String(READER_BOOKS.length));
check('ids are unique', new Set(READER_BOOKS.map(b => b.id)).size === READER_BOOKS.length);
for (const b of READER_BOOKS) {
  const file = 'public' + b.cover;
  check(`${b.id}: cover path is its own`, b.cover === `/covers/v2/${b.id}.svg`, b.cover);
  if (!fs.existsSync(file)) { check(`${b.id}: file exists`, false); continue; }
  const svg = fs.readFileSync(file, 'utf8'), label = unesc((/aria-label="([^"]*)"/.exec(svg) || [])[1] || '');
  check(`${b.id}: cover names title, author, level`, label === `${b.title} by ${b.author}, level ${b.level}`, label);
  check(`${b.id}: level badge on the cover = catalogue level`, new RegExp(`>${b.level}</text></svg>`).test(svg.trim()));
  check(`${b.id}: picture chosen for this book`, !!MOTIF_OF[b.id]);
  const shown = [...svg.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map(m => unesc(m[1])).join(' ');
  check(`${b.id}: title printed on the cover`, b.title.replace(/\s*\(easy English\)$/i, '') === shown, shown);
  check(`${b.id}: valid SVG with viewBox 300×400`, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 300 400"/.test(svg) && svg.trim().endsWith('</svg>'));
}
check('no cover file without a book', fs.readdirSync('public/covers/v2').every(f => READER_BOOKS.some(b => b.id + '.svg' === f)));
const online = new Set(READER_BOOKS.map(b => b.title.toLowerCase()));
check('26 textbook plans', BOOKS.length === 26, String(BOOKS.length));
for (const p of BOOKS) check(`plan "${p.title}" is not an online book and has no cover file`, !online.has(p.title.toLowerCase()) && !('cover' in p) && !READER_BOOKS.some(b => b.id === p.id));
console.log(`Covers: ${pass}/${pass + fail} passed`); process.exit(fail ? 1 : 0);
