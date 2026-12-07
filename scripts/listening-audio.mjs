// Pre-renders listening audio. Not a project dependency: run from a scratch folder where kokoro-js is installed:
//   npx tsx scripts/list-lines.ts /tmp/x/scripts.json && (cd /tmp/x && npm i kokoro-js && node <repo>/scripts/listening-audio.mjs scripts.json <repo>/public/audio/listen)
// Only missing files are rendered, so re-running after adding content is cheap. macOS (uses afconvert for AAC).
// Renders every listening line with Kokoro-82M (Apache-2.0) and saves AAC files: <out>/<key>-<i>.m4a
import { KokoroTTS } from 'kokoro-js';
import { readFileSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const [,, scriptsFile, outDir] = process.argv;
mkdirSync(outDir, { recursive: true });
const scripts = JSON.parse(readFileSync(scriptsFile, 'utf8'));
if (process.argv[4] === 'reverse') scripts.reverse();
const TMP = `${outDir}/.tmp-${process.pid}.wav`;
const FEMALE = new Set('aigerim dana aruzhan aisha lina mia asel megan jess chloe grace fiona siobhan margaret mum lisa priya emma lucy hannah zoe ana nina maya lena kate ella carmen lily leah amira karen sofia julia helen woman girl ms'.split(' '));
const MALE = new Set('josh mark oliver ben tom sam boy mr man marcus raj pedro son jack leo marco chris ravi daniel bill owen dev dan liam'.split(' '));
const V = { // best-rated Kokoro voices per accent and gender; Australian lines use British voices (Kokoro has no Australian voice)
  GB: { f: ['bf_isabella', 'bf_alice', 'bf_lily', 'bf_emma'], m: ['bm_george', 'bm_fable', 'bm_daniel', 'bm_lewis'] },
  US: { f: ['af_bella', 'af_heart', 'af_nicole', 'af_sarah'], m: ['am_michael', 'am_fenrir', 'am_puck', 'am_eric'] },
};
function gender(name) { const w = name.toLowerCase().replace(/[^a-z ]/g, '').split(' ')[0]; return FEMALE.has(w) ? 'f' : MALE.has(w) ? 'm' : null; }
function assign(lines) { // one distinct voice per speaker in a script
  const speakers = [...new Set(lines.map(l => l.speaker))], used = new Set(), map = {};
  let lastG = null; const g0 = {};
  for (const s of speakers) { let g = gender(s); if (!g) g = lastG === 'f' ? 'm' : 'f'; g0[s] = g; lastG = g; }
  for (const s of speakers) {
    const acc = lines.find(l => l.speaker === s).accent === 'en-US' ? 'US' : 'GB';
    const pool = V[acc][g0[s]]; map[s] = pool.find(v => !used.has(v)) || pool[0]; used.add(map[s]);
  }
  return map;
}
export { assign, V };
if (process.argv[4] === 'plan') { const { writeFileSync } = await import('node:fs'); const plan = {}; for (const { key, lines } of scripts) { const m = assign(lines); lines.forEach((l, i) => plan[`${key}-${i}.m4a`] = m[l.speaker]); } writeFileSync(process.argv[5], JSON.stringify(plan)); process.exit(0); }
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'cpu' });
let n = 0, total = scripts.reduce((s, x) => s + x.lines.length, 0);
for (const { key, lines } of scripts) {
  const map = assign(lines);
  for (let i = 0; i < lines.length; i++) {
    n++; const out = `${outDir}/${key}-${i}.m4a`;
    if (existsSync(out)) continue;
    const a = await tts.generate(lines[i].text, { voice: map[lines[i].speaker], speed: 0.95 });
    const wav = TMP; await a.save(wav);
    execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '40000', wav, out]); unlinkSync(wav);
    if (n % 25 === 0) console.log(n, '/', total);
  }
}
console.log('done', n);
