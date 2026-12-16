// LEVEL UP · builds the library covers as SVG files: one design for every online book, made from the catalogue itself.
// Title, author and level come from src/readers.ts unchanged; the picture is an original line drawing (cover-motifs.mjs).
// Run: npx tsx scripts/make-covers.mts            → public/covers/v2/<id>.svg (style "editorial")
//      npx tsx scripts/make-covers.mts --variants → three trial styles in covers-variants/ (not part of the site)
import fs from 'node:fs';
import path from 'node:path';
import { READER_BOOKS, type ReaderBook } from '../src/readers';
import { MOTIFS, MOTIF_OF } from './cover-motifs.mjs';

const W = 300, H = 400;
// calm, dark level colours: light text on all of them passes WCAG AA
export const LEVEL_COLOUR: Record<string, string> = { A1: '#4F6F5B', A2: '#2F6B6A', B1: '#3E5C7E', B2: '#2C3F66', C1: '#5E3A4C', C2: '#2E3140' };
const CREAM = '#F5F0E6', NAVY = '#1A2240', CORAL = '#D9765F', GOLD = '#E3B66B';
const SERIF = "Georgia, 'Times New Roman', 'Noto Serif', serif", SANS = "-apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Greedy line breaking with an estimate of Georgia's average letter width of bold Georgia (0.6 em). */
function wrap(text: string, size: number, width: number) {
  const max = Math.max(6, Math.floor(width / (size * 0.6))), lines: string[] = [];
  for (const word of text.split(/\s+/)) {
    const last = lines[lines.length - 1];
    if (last !== undefined && (last + ' ' + word).length <= max) lines[lines.length - 1] = last + ' ' + word; else lines.push(word);
  }
  return lines;
}
/** Biggest title size (34 → 20) that fits in at most `rows` lines. */
function fit(text: string, width: number, rows: number, top = 34) {
  for (let size = top; size >= 18; size -= 2) {
    const lines = wrap(text, size, width);
    if (lines.length <= rows && lines.every(l => l.length * size * 0.6 <= width)) return { size, lines };
  }
  return { size: 18, lines: wrap(text, 18, width) };
}
// Retold books: "(easy English)" and "retold by LEVEL UP" move to the small series line, so the big title stays readable.
const retold = (b: ReaderBook) => /, retold by LEVEL UP$/i.test(b.author);
const series = (b: ReaderBook) => (retold(b) ? 'Easy English · retold' : b.id.startsWith('lu-') ? 'LEVEL UP Stories' : 'LEVEL UP Classics');
const coverTitle = (b: ReaderBook) => b.title.replace(/\s*\(easy English\)$/i, '');
const author = (b: ReaderBook) => (retold(b) ? b.author.replace(/, retold by LEVEL UP$/i, '') : b.author.replace(/^LEVEL UP.*$/i, 'LEVEL UP')).toUpperCase();
const motif = (b: ReaderBook, s: string, a: string) => MOTIFS[MOTIF_OF[b.id] || 'openBook'](s, a);
const title = (lines: string[], x: number, y: number, size: number, colour: string, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${SERIF}" font-size="${size}" font-weight="700" fill="${colour}" text-anchor="${anchor}">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? size * 1.12 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
const svg = (b: ReaderBook, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(`${b.title} by ${b.author}, level ${b.level}`)}">${body}</svg>\n`;

const STYLES: Record<string, (b: ReaderBook) => string> = {
  // A: cream page, coloured picture panel, large serif title below. Chosen for the site.
  editorial: b => {
    const c = LEVEL_COLOUR[b.level];
    // the title block sits between the series line (y 222) and the coral rule (y 330)
    let t = fit(coverTitle(b), 248, 3, 32);
    while (t.size > 18 && 226 + t.size + (t.lines.length - 1) * t.size * 1.12 > 318) t = fit(coverTitle(b), 248, 3, t.size - 2);
    const by = author(b), bySize = by.length > 26 ? 10.5 : 12;
    return svg(b, `<rect width="${W}" height="${H}" fill="${CREAM}"/><rect x="0" y="0" width="${W}" height="200" fill="${c}"/>
<circle cx="150" cy="100" r="74" fill="#fff" opacity=".07"/><g transform="translate(85 35) scale(1.3)">${motif(b, CREAM, GOLD)}</g>
<rect x="0" y="0" width="10" height="${H}" fill="#000" opacity=".12"/>
<text x="26" y="222" font-family="${SANS}" font-size="11" font-weight="700" letter-spacing="1.6" fill="${c}">${esc(series(b).toUpperCase())}</text>
${title(t.lines, 26, 226 + t.size, t.size, NAVY)}
<rect x="26" y="330" width="36" height="3" fill="${CORAL}"/>
<text x="26" y="351" font-family="${SANS}" font-size="${bySize}" font-weight="600" letter-spacing="1" fill="#4A5068">${esc(by)}</text>
<text x="26" y="378" font-family="${SANS}" font-size="10" font-weight="800" letter-spacing="1.4" fill="${NAVY}" opacity=".5">LEVEL UP</text>
<rect x="232" y="362" width="46" height="24" rx="12" fill="${c}"/><text x="255" y="378.5" font-family="${SANS}" font-size="12.5" font-weight="700" fill="#fff" text-anchor="middle">${b.level}</text>`);
  },
  // B: three horizontal bands, title centred in the middle band
  bands: b => {
    const c = LEVEL_COLOUR[b.level], t = fit(coverTitle(b), 240, 3), mid = 130 + (110 - (t.lines.length - 1) * t.size * 1.12) / 2 + t.size * .35;
    return svg(b, `<rect width="${W}" height="${H}" fill="${c}"/><rect x="0" y="110" width="${W}" height="150" fill="${CREAM}"/>
<text x="150" y="62" font-family="${SANS}" font-size="12" font-weight="700" letter-spacing="2" fill="${CREAM}" text-anchor="middle">${esc(series(b).toUpperCase())}</text>
${title(t.lines, 150, mid, t.size, NAVY, 'middle')}
<text x="150" y="248" font-family="${SANS}" font-size="11" font-weight="600" letter-spacing="1" fill="#4A5068" text-anchor="middle">${esc(author(b))}</text>
<g transform="translate(120 274) scale(.6)">${motif(b, CREAM, GOLD)}</g>
<text x="150" y="88" font-family="${SANS}" font-size="13" font-weight="700" fill="${GOLD}" text-anchor="middle">${b.level}</text>`);
  },
  // C: full navy, large picture, title on top
  navy: b => {
    const t = fit(coverTitle(b), 250, 3);
    return svg(b, `<rect width="${W}" height="${H}" fill="${NAVY}"/>
${title(t.lines, 26, 40 + t.size, t.size, CREAM)}
<rect x="26" y="${52 + t.size + (t.lines.length - 1) * t.size * 1.12}" width="36" height="3" fill="${CORAL}"/>
<g transform="translate(80 170) scale(1.4)">${motif(b, CREAM, CORAL)}</g>
<text x="26" y="378" font-family="${SANS}" font-size="11" font-weight="600" letter-spacing="1" fill="#C9CEDD">${esc(author(b))}</text>
<text x="274" y="378" font-family="${SANS}" font-size="13" font-weight="700" fill="${GOLD}" text-anchor="end">${b.level}</text>`);
  }
};

const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
if (process.argv.includes('--variants')) {
  const out = path.join(root, 'covers-variants'); fs.mkdirSync(out, { recursive: true });
  const pick = ['lu-lost-cat', 'peter-rabbit', 'secret-garden', 'jekyll-and-hyde', 'sherlock-holmes', 'pride-and-prejudice'];
  for (const [name, make] of Object.entries(STYLES)) for (const id of pick) fs.writeFileSync(path.join(out, `${name}-${id}.svg`), make(READER_BOOKS.find(b => b.id === id)!));
  console.log('variants in', out);
} else {
  const out = path.join(root, 'public/covers/v2'); fs.mkdirSync(out, { recursive: true });
  for (const b of READER_BOOKS) { if (!MOTIF_OF[b.id]) console.warn('no picture for', b.id); fs.writeFileSync(path.join(out, b.id + '.svg'), STYLES.editorial(b)); }
  console.log(READER_BOOKS.length, 'covers in', out);
}
