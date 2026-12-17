// "My words" spaced repetition: saving, self-checks, gaps, limits and cleaning of stored data.
// Run: npm run test:srs
import { addWord, removeWord, reviewWord, dueWords, nextDue, cleanWords, hasWord, GAPS_DAYS, MAX_BOX, MAX_WORDS } from '../src/srs';

let ok = 0, bad = 0;
const t = (name: string, c: boolean, x = '') => { if (c) ok++; else { bad++; console.log('FAIL', name, x); } };
const DAY = 86400000, t0 = Date.UTC(2026, 11, 17, 9);

let w = addWord(undefined, 'commute', 'to travel to work', t0, 'a2-work');
t('saved', w.length === 1 && w[0].box === 0 && w[0].due === t0 && w[0].src === 'a2-work');
t('no duplicate (case and spaces)', addWord(w, '  Commute ', 'x', t0).length === 1);
t('empty word refused', addWord(w, '   ', 'x', t0).length === 1);
t('hasWord', hasWord(w, 'COMMUTE') && !hasWord(w, 'borrow'));
w = addWord(w, 'borrow', 'take and give back', t0 + 1);
t('due now: both, oldest first', dueWords(w, t0 + 5).map(c => c.w).join() === 'commute,borrow');

w = reviewWord(w, 'commute', true, t0);
t('known → box 1, due in 1 day', w[0].box === 1 && w[0].due === t0 + GAPS_DAYS[1] * DAY);
t('not due before the gap', !dueWords(w, t0 + DAY - 1).some(c => c.w === 'commute'));
t('due after the gap', dueWords(w, t0 + DAY).some(c => c.w === 'commute'));
t('next due', nextDue(w, t0 + 5) === t0 + DAY && nextDue([], t0) === null);
w = reviewWord(w, 'commute', false, t0 + DAY);
t('not known → box 0, due now', w[0].box === 0 && w[0].due === t0 + DAY);

let c = w;
for (let i = 0; i < 10; i++) c = reviewWord(c, 'borrow', true, t0);
t('box stops at the last one', c[1].box === MAX_BOX && c[1].due === t0 + GAPS_DAYS[MAX_BOX] * DAY);
t('session limit', dueWords(Array.from({ length: 30 }, (_, i) => ({ w: 'w' + i, m: '', box: 0, due: t0, added: i })), t0).length === 10);
t('removed', removeWord(w, 'Borrow').length === 1);

let full: any[] = [];
for (let i = 0; i < MAX_WORDS + 5; i++) full = addWord(full, 'word' + i, '', t0);
t('list is capped', full.length === MAX_WORDS);
t('long text is cut', addWord([], 'x'.repeat(200), 'y'.repeat(500), t0)[0].w.length === 80);

const dirty = cleanWords([{ w: 'ok', m: 'fine', box: 9, due: 'x', added: 1 }, { w: 'OK', m: 'dup', box: 0, due: 0, added: 0 }, null, 'text', { w: '', m: '' }, { m: 'no word' }, { w: 'two', box: -3, due: 5, added: 2, src: 7 }]);
t('clean: only good cards', dirty.length === 2 && dirty[0].box === MAX_BOX && dirty[0].due === 0 && dirty[1].box === 0 && !('src' in dirty[1]), JSON.stringify(dirty));
t('clean: not an array', cleanWords({ w: 'x' }).length === 0);

console.log(`srs: ${ok} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
