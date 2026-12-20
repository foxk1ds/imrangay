// LEVEL UP Speaking · pronunciation test set. One phrase, several recordings made with the macOS voice "Daniel" (synthetic,
// NOT a learner): correct, wrong sounds, long pauses, repetitions, self-correction, slow and fast. It shows what the FREE
// path measures from the original audio (timing, pauses, pace) and that pauses and repetitions change FLUENCY, never the
// pronunciation score. Sounds themselves (th → s, v → w) need the pronunciation service: without it the score is
// "not measured" for every file, even where the words differ. Run (macOS): npx tsx scripts/pron-testset.ts <empty folder>
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { audioStats, decodeWav, resample } from '../src/speaking/audio';
import { analyseLanguage, fluencyScore, pronunciationScore } from '../src/speaking/analysis';
const dir = process.argv[2]; if (!dir) { console.log('usage: npx tsx scripts/pron-testset.ts <folder>'); process.exit(1); }
const SET: [string, string, string, number][] = [ // name, what is said, transcript the learner "said", words per minute
  ['correct', 'I think three thin trees are very beautiful.', 'I think three thin trees are very beautiful.', 170],
  ['wrong sounds', 'I sink tree sin trees are wery beautiful.', 'I think three thin trees are very beautiful.', 170], // same transcript, different sounds
  ['long pauses', 'I think [[slnc 1400]] three thin trees [[slnc 1600]] are very [[slnc 1200]] beautiful.', 'I think three thin trees are very beautiful.', 170],
  ['repetitions', 'I think, I think three, three thin trees are are very beautiful.', 'I think, I think three, three thin trees are are very beautiful.', 170],
  ['self-correction', 'I think three thin tree, sorry, trees are very beautiful.', 'I think three thin tree, sorry, trees are very beautiful.', 170],
  ['slow', 'I think three thin trees are very beautiful.', 'I think three thin trees are very beautiful.', 100],
  ['fast', 'I think three thin trees are very beautiful.', 'I think three thin trees are very beautiful.', 260]
];
const rows: string[] = [];
for (const [name, say, words, wpm] of SET) {
  const aiff = `${dir}/${name}.aiff`, wav = `${dir}/${name}.wav`;
  execFileSync('say', ['-v', 'Daniel', '-r', String(wpm), '-o', aiff, say]);
  execFileSync('afconvert', ['-f', 'WAVE', '-d', 'LEI16@16000', '-c', '1', aiff, wav]);
  const w = decodeWav(new Uint8Array(fs.readFileSync(wav))); const pcm = w.rate === 16000 ? w.pcm : resample(w.pcm, w.rate, 16000);
  const a = audioStats(pcm, 16000), lang = analyseLanguage([{ who: 'me', text: words, t: 0 }] as any, 'B1');
  const fl = fluencyScore(a, lang, null), pr = pronunciationScore(null);
  rows.push(`| ${name} | ${a.speechSeconds.toFixed(1)} s | ${a.pauses} / ${a.longPauses} | ${a.longestPause.toFixed(1)} s | ${a.syllablesPerSec == null ? '—' : a.syllablesPerSec.toFixed(1)} | ${fl.value == null ? 'not measured' : fl.value} | ${pr.value == null ? 'not measured' : pr.value} |`);
}
console.log('| recording | speech | pauses / long | longest pause | syllables/s | fluency | pronunciation (no service) |\n|---|---|---|---|---|---|---|\n' + rows.join('\n'));
