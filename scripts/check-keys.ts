// Regression checks for answer keys that were found wrong or ambiguous in the 2026-12-09 content audit,
// plus a guard that C2 grammar/vocabulary lessons stay at C2 (no lesson reused from B2).
import { BANK, BANK_BY_ID, isCorrect } from '../src/assessment';
import { TOPICS as C1 } from '../src/topics/c1';
import { TOPICS as B2 } from '../src/topics/b2';
import { MOCK as MC1 } from '../src/levelMocks/c1';
import { MOCK as MB2 } from '../src/levelMocks/b2';
import { LESSON_DEFS_2 } from '../src/learnContent2';
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.log('  ✗ ' + m); } };
function find(root: unknown, id: string): any {
  const seen = new Set<unknown>(); const st = [root];
  while (st.length) { const x: any = st.pop(); if (!x || typeof x !== 'object' || seen.has(x)) continue; seen.add(x);
    if (x.id === id && ('answer' in x || 'q' in x)) return x; for (const v of Object.values(x)) st.push(v); }
  return null;
}
const q = (root: unknown, id: string) => { const x = find(root, id); ok(!!x, `item ${id} exists`); return x || {}; };

// every placement item can be scored (items added late in assessment.ts were once missing from the index)
ok(BANK.every(i => BANK_BY_ID[i.id] === i), `all ${BANK.length} placement items are indexed for scoring`);
// confirmed key errors
ok(q(C1, 'c1-research-t3').answer === 1, 'c1-research-t3: "harmless but must be addressed" is the key');
ok(q(C1, 'c1-literature-t1').answer === 2, 'c1-literature-t1: "calm version before undermining it" is the key');
const g7 = BANK_BY_ID['p-C2-g7'];
ok(!!g7 && isCorrect(g7 as any, 'should') && !isCorrect(g7 as any, 'were'), 'p-C2-g7 accepts "should" and rejects "were"');
// ambiguous items
const g2 = BANK_BY_ID['p-C1-g2'] as any;
ok(!!g2 && !g2.options.includes('of which the'), 'p-C1-g2 no longer offers a second grammatical option');
const cl = q(MC1, 'mock-c1-cloze-5');
ok(isCorrect(cl, 'which') && isCorrect(cl, 'that'), 'mock-c1-cloze-5 accepts which and that');
ok(/over the following decade/.test(q(MB2, 'mock-b2-use1-7').q), 'mock-b2-use1-7 has a past time marker (third conditional only)');
ok(!q(C1, 'c1-social-t2').options.includes('Renters are less likely to vote than homeowners.'), 'c1-social-t2 inferable distractor replaced');
ok(!q(B2, 'b2-argument-t4').options.some((o: string) => /may hand in/.test(o)), 'b2-argument-t4 has no second hedge');

// C2 lessons: the ellipsis and collocation lessons must not reuse B2/A2 targets
const c2 = (t: string) => LESSON_DEFS_2.find(l => l.level === 'C2' && l.title === t) as any;
const ell = JSON.stringify(c2('Ellipsis and substitution')?.rows || []);
ok(!/the blue ___|I hope ___|so ___ I/.test(ell), 'C2 ellipsis lesson has no A2-B1 items (ones / hope not / so have I)');
const col = JSON.stringify(c2('Advanced collocations')?.rows || []);
ok(!/heated debate|bitterly|pose|poses/.test(col), 'C2 collocations do not repeat the B2 culture topic');
for (const t of ['Ellipsis and substitution', 'Advanced collocations', 'Nuances of modality']) {
  const rows: any[] = c2(t)?.rows || [];
  ok(rows.length >= 8, `${t}: at least 8 items`);
  // correct option is written first; it must not be the longest in most multiple-choice rows (guessable)
  const mc = rows.filter(r => r[0] === 'm');
  const longest = mc.filter(r => { const o: string[] = r[2]; return o[0].length > Math.max(...o.slice(1).map(x => x.length)); }).length;
  ok(longest <= Math.ceil(mc.length / 2), `${t}: correct option is the longest in ${longest}/${mc.length} items (max half)`);
}
console.log(`keys: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
