// Interface translations: every line has three parts, the same placeholders, no duplicates, the right alphabet.
// Run: npm run test:i18n
import { TEXTS } from '../src/i18n/texts';
import { parse, translate } from '../src/i18n/index';

let ok = 0, bad = 0;
const t = (name: string, c: boolean, x = '') => { if (c) ok++; else { bad++; console.log('FAIL', name, x); } };
const lines = TEXTS.split('\n').filter(l => l.trim()), seen = new Set<string>(), count = (s: string) => s.split('{}').length - 1;
const SAME = new Set(['XP', 'of', '{} → {}', '{}: {} of {}']);
for (const l of lines) {
  const p = l.split(' | '); t('three parts', p.length === 3, l.slice(0, 90)); if (p.length !== 3) continue;
  t('no duplicate', !seen.has(p[0]), p[0]); seen.add(p[0]);
  t('same placeholders', count(p[0]) === count(p[1]) && count(p[0]) === count(p[2]), p[0]);
  if (!SAME.has(p[0])) { t('Russian text', /[А-Яа-яЁё]/.test(p[1]), p[0]); t('Kazakh text', /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/.test(p[2]), p[0]); }
  t('no Kazakh letters in Russian', !/[ӘәҒғҚқҢңӨөҰұҮүҺһІі]/.test(p[1]), p[0]);
  t('no old exam name', !/\b(KBO|КБО)\b/.test(l), p[0]);
}
const ru = parse(TEXTS, 'ru'), kk = parse(TEXTS, 'kk');
t('exact', translate(ru, 'Home') === 'Главная'); t('kazakh', translate(kk, 'Home') === 'Басты бет');
t('keeps outer spaces', translate(ru, ' Back ') === ' Назад '); t('pattern', translate(ru, 'Mistakes (12)') === 'Ошибки (12)', String(translate(ru, 'Mistakes (12)')));
t('learning text stays English', translate(ru, 'This film is better than the book.') === null); t('translated text is not translated again', translate(ru, 'Главная') === null);
t('№32 name', translate(ru, 'Books by English Level') === 'Книги по уровням английского');
console.log(`i18n: ${lines.length} texts, ${ok} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
