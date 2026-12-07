// Collects every listening script (an array of { speaker, accent, text } lines) from the content modules,
// for scripts/listening-audio (pre-rendered voices). Usage: tsx scripts/list-lines.ts out.json
import { writeFileSync } from 'node:fs';
import { scriptKey } from '../src/listenKey';
const mods = ['assessment', 'mockExams', 'learnContent', 'learnContent2',
  ...['a1', 'a2', 'b1', 'b2', 'c1', 'c2'].flatMap(l => [`levelMocks/${l}`, `topics/${l}`])];
const isLine = (x: any) => x && typeof x.speaker === 'string' && typeof x.accent === 'string' && typeof x.text === 'string';
const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const out = new Map<string, { lines: any[]; level: string }>(); const seen = new Set<any>();
// level = the nearest enclosing object with a CEFR level; IELTS-style mocks (no level) count as B2
function walk(x: any, level: string) {
  if (!x || typeof x !== 'object' || seen.has(x)) return; seen.add(x);
  const lv = typeof x.level === 'string' && CEFR.includes(x.level) ? x.level : level;
  if (Array.isArray(x) && x.length && x.every(isLine)) { const k = scriptKey(x); if (!out.has(k)) out.set(k, { lines: x, level: lv }); return; }
  for (const v of Object.values(x)) walk(v, lv);
}
// placement items carry their own level; walk them first so a shared script gets the item's level
const A = await import('../src/assessment.ts');
for (const it of A.BANK) if (it.script) walk(it.script, it.level);
for (const m of mods) walk(await import(`../src/${m}.ts`), 'B2');
const arr = [...out.entries()].map(([key, v]) => ({ key, level: v.level, lines: v.lines }));
writeFileSync(process.argv[2], JSON.stringify(arr));
console.log(arr.length, 'scripts', arr.reduce((s, x) => s + x.lines.length, 0), 'lines');
