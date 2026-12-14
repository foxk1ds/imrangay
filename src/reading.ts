// The online reader without the screen: how the text of a book is split into paragraphs, chapters and pages.
// A saved place and a bookmark are paragraph numbers, so splitParas must never change the numbering of a published book.
export type Para = { text: string; pre: boolean; head?: boolean };
export interface Chapter { para: number; title: string }

export function splitParas(raw: string): Para[] {
  // Project Gutenberg leftovers that are not part of the text: picture captions and layout markers (/* NIND … */)
  const clean = raw.replace(/\r\n/g, '\n').replace(/\[Picture:[^\]]*\]/g, '').replace(/\/\*\s*(?:NIND|RIGHT|IND|CENTER)?\s*/g, '').replace(/\s*\*\//g, '');
  return clean.split(/\n\s*\n/).map(p => p.replace(/\s+$/, '')).filter(p => p.trim()).map(p => {
    if (p.startsWith('## ')) return { text: p.slice(3).trim(), pre: false, head: true }; // a chapter heading marked in the file
    const lines = p.split('\n');
    const pre = lines.length > 1 && (lines.every(l => l.trim().length < 48) || lines.some(l => /^\s{3,}/.test(l)));
    return { text: pre ? lines.map(l => l.trim()).join('\n') : lines.map(l => l.trim()).join(' '), pre };
  });
}

/** Scraps of the paper edition that mean nothing on a screen: a lone "]" after a picture and the list of pictures with page
 *  numbers. They keep their paragraph number (saved places stay right) and are simply not shown. */
export function isScrap(p: Para): boolean {
  return /^[\]\[*\s]+$/.test(p.text) && !/\*/.test(p.text) || p.text === 'PAGE' || (!p.pre && /^\S.{0,90}\s{6,}(?:\d+|[ivxl]+)$/.test(p.text));
}

const TALES = ['The Happy Prince.', 'The Nightingale and the Rose.', 'The Selfish Giant.', 'The Devoted Friend.', 'The Remarkable Rocket.'];
const tidy = (s: string) => s.replace(/\s+/g, ' ').trim().replace(/\.$/, '');
const small = /^(a|an|and|in|of|the|to|with)$/i;
const titleCase = (s: string) => s.toLowerCase().split(' ').map((w, i) => i && small.test(w) ? w : w.replace(/^[^a-z]*[a-z]|-[a-z]/g, c => c.toUpperCase())).join(' ');

/** Chapters (or separate stories) of a book, found in its own headings. Empty when the book has none. */
export function chaptersOf(id: string, paras: Para[]): Chapter[] {
  const out: Chapter[] = [], marked = paras.some(p => p.head);
  paras.forEach((p, i) => {
    const t = p.text;
    if (p.head) { out.push({ para: i, title: t }); return; }
    if (marked) return; // the file marks its own chapters
    if (id === 'happy-prince') { if (TALES.includes(t)) out.push({ para: i, title: tidy(t) }); return; }
    if (id === 'sherlock-holmes') { const m = t.match(/^([IVX]+)\. ([A-Z’' -]{6,})$/); if (m) out.push({ para: i, title: `${m[1]}. ${titleCase(m[2])}` }); return; }
    // the only chapter whose heading was a picture in the printed book
    if (id === 'pride-and-prejudice' && t.startsWith('It is a truth universally acknowledged')) { out.push({ para: i, title: 'Chapter I' }); return; }
    if (t === 'PREFACE.') { out.push({ para: i, title: 'Preface' }); return; }
    const m = t.match(/^CHAPTER ([IVXL]+|\d+)\.?(?:\s+(.{1,80}))?$/i);
    if (m) out.push({ para: i, title: `Chapter ${m[1]}${m[2] ? '. ' + tidy(m[2]) : ''}` });
  });
  return out;
}

/** First paragraph of every page. A chapter starts on a new page unless the page before it would stay almost empty. */
export function paginate(paras: Para[], size: number, chapters: Chapter[] = []): number[] {
  const budget = Math.round(1900 * Math.pow(17 / size, 2)), heads = new Set(chapters.map(c => c.para));
  const starts = [0]; let acc = 0, alone = false; // alone: the page holds only a chapter heading so far, so its text must follow
  paras.forEach((p, i) => {
    if (isScrap(p)) return;
    const n = p.text.length + 40;
    if (acc > 0 && !alone && (acc + n > budget || (heads.has(i) && acc > budget * 0.5))) { starts.push(i); acc = 0; }
    alone = heads.has(i) && (acc === 0 || alone) && p.text.length < 120; acc += n;
  });
  return starts;
}
