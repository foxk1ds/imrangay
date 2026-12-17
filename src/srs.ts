// LEVEL UP · "My words": a personal word list with spaced repetition (Leitner boxes with growing gaps).
// The student saves words from topic vocabulary lists and checks themselves: "I knew it" moves a word to the next box
// and a longer gap, "Not yet" sends it back to box 0 for today. The result is the student's own self-check, not a score.
export interface WordCard { w: string; m: string; box: number; due: number; added: number; src?: string }

const DAY = 86400000;
/** Gap before the next check, by box: today, 1, 3, 7, 16 and 35 days. Box 5 is the last one. */
export const GAPS_DAYS = [0, 1, 3, 7, 16, 35];
export const MAX_BOX = GAPS_DAYS.length - 1;
export const MAX_WORDS = 400; // keeps the synced progress small
export const SESSION_SIZE = 10;

const key = (w: string) => w.trim().toLowerCase();

export function hasWord(cards: WordCard[] | undefined, w: string): boolean {
  return !!cards && cards.some(c => key(c.w) === key(w));
}

/** Save a word (once). Returns the same list when the word is already there or the list is full. */
export function addWord(cards: WordCard[] | undefined, w: string, m: string, now: number, src?: string): WordCard[] {
  const list = cards || [];
  const word = String(w || '').trim().slice(0, 80), meaning = String(m || '').trim().slice(0, 240);
  if (!word || hasWord(list, word) || list.length >= MAX_WORDS) return list;
  return [...list, { w: word, m: meaning, box: 0, due: now, added: now, ...(src ? { src: String(src).slice(0, 40) } : {}) }];
}

export function removeWord(cards: WordCard[] | undefined, w: string): WordCard[] {
  return (cards || []).filter(c => key(c.w) !== key(w));
}

/** Apply one self-check. Known → next box, due after its gap. Not known → box 0, due now. */
export function reviewWord(cards: WordCard[] | undefined, w: string, known: boolean, now: number): WordCard[] {
  return (cards || []).map(c => {
    if (key(c.w) !== key(w)) return c;
    const box = known ? Math.min(c.box + 1, MAX_BOX) : 0;
    return { ...c, box, due: now + GAPS_DAYS[box] * DAY };
  });
}

/** Words to check now: due first by date, the oldest-due first. */
export function dueWords(cards: WordCard[] | undefined, now: number, limit = SESSION_SIZE): WordCard[] {
  return (cards || []).filter(c => c.due <= now).sort((a, b) => a.due - b.due || a.added - b.added).slice(0, limit);
}

/** Earliest future check, for "next check in N days". null when nothing is waiting. */
export function nextDue(cards: WordCard[] | undefined, now: number): number | null {
  const later = (cards || []).filter(c => c.due > now).map(c => c.due);
  return later.length ? Math.min(...later) : null;
}

/** Only well-formed cards survive (data comes from the browser and the synced copy). */
export function cleanWords(raw: unknown): WordCard[] {
  if (!Array.isArray(raw)) return [];
  const out: WordCard[] = [];
  for (const c of raw) {
    if (!c || typeof c !== 'object') continue;
    const x = c as any;
    if (typeof x.w !== 'string' || !x.w.trim() || hasWord(out, x.w)) continue;
    const box = Number.isInteger(x.box) ? Math.max(0, Math.min(MAX_BOX, x.box)) : 0;
    out.push({ w: x.w.slice(0, 80), m: typeof x.m === 'string' ? x.m.slice(0, 240) : '', box, due: Number(x.due) || 0, added: Number(x.added) || 0, ...(typeof x.src === 'string' ? { src: x.src.slice(0, 40) } : {}) });
    if (out.length >= MAX_WORDS) break;
  }
  return out;
}
