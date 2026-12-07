// Normalises every listening file to -20 dBFS RMS (peak kept under -0.5 dBFS) and re-encodes AAC.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const [wavDir, outDir] = process.argv.slice(2); const T = Math.pow(10, -20 / 20), PK = 0.944;
let n = 0;
for (const f of readdirSync(wavDir)) {
  const b = readFileSync(`${wavDir}/${f}`); const i = b.indexOf('data') + 8; const len = (b.length - i) >> 1;
  let sum = 0, peak = 0; for (let k = 0; k < len; k++) { const v = b.readInt16LE(i + 2 * k) / 32768; sum += v * v; peak = Math.max(peak, Math.abs(v)); }
  const g = Math.min(T / Math.sqrt(sum / len), PK / peak);
  for (let k = 0; k < len; k++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(b.readInt16LE(i + 2 * k) * g))), i + 2 * k);
  const tmp = `${wavDir}/../n.wav`; writeFileSync(tmp, b);
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '40000', tmp, `${outDir}/${f.replace('.wav', '.m4a')}`]); n++;
}
console.log('normalised', n);
