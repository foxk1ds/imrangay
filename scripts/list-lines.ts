// Collects every listening script (an array of { speaker, accent, text } lines) from the content modules,
// for scripts/listening-audio (pre-rendered voices). Usage: tsx scripts/list-lines.ts out.json
import { writeFileSync } from 'node:fs';
import { scriptKey } from '../src/listenKey';
const mods = ['assessment', 'mockExams', 'learnContent', 'learnContent2',
  ...['a1', 'a2', 'b1', 'b2', 'c1', 'c2'].flatMap(l => [`levelMocks/${l}`, `topics/${l}`])];
const isLine = (x: any) => x && typeof x.speaker === 'string' && typeof x.accent === 'string' && typeof x.text === 'string';
const out = new Map<string, any>(); const seen = new Set<any>();
function walk(x: any) {
  if (!x || typeof x !== 'object' || seen.has(x)) return; seen.add(x);
  if (Array.isArray(x) && x.length && x.every(isLine)) { out.set(scriptKey(x), x); return; }
  for (const v of Object.values(x)) walk(v);
}
for (const m of mods) walk(await import(`../src/${m}.ts`));
const arr = [...out.entries()].map(([key, lines]) => ({ key, lines }));
writeFileSync(process.argv[2], JSON.stringify(arr));
console.log(arr.length, 'scripts', arr.reduce((s, x) => s + x.lines.length, 0), 'lines');
