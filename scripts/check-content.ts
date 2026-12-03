// Content checks: answer keys, option sets, sentence-building words, duplicates across lessons and the placement bank.

import * as A from '../src/learnContent';
import * as B from '../src/learnContent2';
import { norm, BANK } from '../src/assessment';
const LESSON_DEFS=[...A.LESSON_DEFS,...B.LESSON_DEFS_2], READING_DEFS=[...A.READING_DEFS,...B.READING_DEFS_2], LISTENING_DEFS=[...A.LISTENING_DEFS,...B.LISTENING_DEFS_2], WRITING=[...A.WRITING_TASKS,...B.WRITING_TASKS_2], SPEAK=[...A.SPEAKING_DEFS,...B.SPEAKING_DEFS_2];
const issues: string[] = []; const count: Record<string, number> = {}; const seen = new Map<string,string>();
const check = (where: string, lvl: string, rows: any[][]) => rows.forEach((r, i) => {
  const w = `${where} #${i + 1}`; count[lvl] = (count[lvl] || 0) + 1;
  const key = norm(String(r[1])); if (!/^(Choose the correct sentence|Which sentence is correct|Choose the best|What is the main purpose|What is the writer)/i.test(r[1])) { if (seen.has(key)) issues.push(w + ' DUPLICATE of ' + seen.get(key)); else seen.set(key, w); }
  if (r[0] === 'm') { if (!Array.isArray(r[2]) || r[2].length < 3) issues.push(w + ' options'); if (typeof r[3] !== 'string' || r[3].length < 3) issues.push(w + ' explain'); if (new Set(r[2]).size !== r[2].length) issues.push(w + ' dup options'); }
  else if (r[0] === 'f') { if (!Array.isArray(r[2]) || !r[2].length) issues.push(w + ' answers'); if (typeof r[3] !== 'string') issues.push(w + ' explain'); if (!String(r[1]).includes('___')) issues.push(w + ' no gap'); }
  else if (r[0] === 'o') { const words = String(r[1]).split(' / ').map(x => norm(x)).sort().join(' '); const ok = (r[2] as string[]).some(a => norm(a).split(' ').sort().join(' ') === words); if (!ok) issues.push(w + ' order words≠answer: ' + r[1]); }
  else if (r[0] === 'x') { if (r.length !== 5 || !String(r[1]).includes(r[2][0].replace(/\.$/, ''))) issues.push(w + ' mistake part not in sentence'); for (const part of r[2]) if (!String(r[1]).includes(String(part).replace(/[.,]$/, ''))) issues.push(w + ' option not in sentence: ' + part); }
  else issues.push(w + ' unknown type ' + r[0]);
});
const lessons: Record<string, number> = {};
LESSON_DEFS.forEach(l => { lessons[l.level]=(lessons[l.level]||0)+1; check(`${l.level} ${l.title}`, l.level, l.rows); });
READING_DEFS.forEach(l => check(`${l.level} R ${l.title}`, l.level, l.rows));
LISTENING_DEFS.forEach(l => check(`${l.level} L ${l.title}`, l.level, l.rows));
// overlap with placement bank
BANK.forEach(b => { const k = norm(b.q); if (seen.has(k) && !/^what is the main|^what does the writer|^which/i.test(b.q)) issues.push('placement ' + b.id + ' duplicates ' + seen.get(k)); });
const lv = ['A1','A2','B1','B2','C1','C2'];
console.log('level | lessons(new grammar) | reading (words) | listening | writing | speaking | auto-checked tasks');
for (const l of lv) console.log(l, '|', lessons[l]||0, '|', READING_DEFS.filter(r=>r.level===l).map(r=>r.text.split(/\s+/).length).join(','), '|', LISTENING_DEFS.filter(r=>r.level===l).length, '|', WRITING.filter(r=>r.level===l).length, '|', SPEAK.filter(r=>r.level===l).length, '|', count[l]||0);
console.log(issues.length ? issues.join('\n') : 'issues: none');
process.exit(issues.length ? 1 : 0);
