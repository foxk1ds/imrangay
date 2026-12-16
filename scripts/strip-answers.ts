// LEVEL UP · removes answers and explanations from test questions for the server-graded build.
// A question is any object with a "q" text and an "answer"; "explain" goes too because it gives the answer away.
// Used by vite.config.ts (VITE_SERVER_GRADING=on) and checked by scripts/check-server-grading.ts.
export const STRIPPED_MODULES = ['src/assessmentBank.ts', 'src/mockExamsData.ts', ...['a1', 'a2', 'b1', 'b2', 'c1', 'c2'].map(l => `src/levelMocks/${l}.ts`)];

export function stripAnswers(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(stripAnswers);
  if (!v || typeof v !== 'object') return v;
  const o = v as Record<string, unknown>, isQ = typeof o.q === 'string' && 'answer' in o;
  const out: Record<string, unknown> = {};
  for (const [k, x] of Object.entries(o)) if (!(isQ && (k === 'answer' || k === 'explain'))) out[k] = stripAnswers(x);
  return out;
}

/** The text of a module whose exports are the stripped copies of the real ones. Every export must be plain data. */
export function strippedModule(mod: Record<string, unknown>): string {
  return Object.entries(mod).filter(([k]) => k !== 'default' && k !== '__esModule').map(([k, v]) => {
    if (typeof v === 'function') throw new Error(`${k} is a function; a stripped module may only export data`);
    return `export const ${k} = ${JSON.stringify(stripAnswers(v))};`;
  }).join('\n') + '\n';
}
