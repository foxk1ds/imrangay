// British English standard (docs/BRITISH_ENGLISH_STANDARD.md): content strings must use British spelling and
// vocabulary. A line may mention the American form when it also gives the British one, e.g. "(US: apartment)"
// or an answer list ['apologised', 'apologized'].
import { readFileSync, readdirSync } from 'node:fs';
import { ukSpelling } from '../src/assessment';
const dir = new URL('../src/', import.meta.url).pathname;
const files = ['assessment.ts', 'mockExams.ts', 'learnContent.ts', 'learnContent2.ts', 'listening/authentic.ts',
  ...readdirSync(dir + 'topics').filter(f => /^[abc][12]\.ts$/.test(f)).map(f => 'topics/' + f),
  ...readdirSync(dir + 'levelMocks').filter(f => /^[abc][12]\.ts$/.test(f)).map(f => 'levelMocks/' + f)];
const US_VOCAB: Record<string, string> = { apartment: 'flat', elevator: 'lift', vacation: 'holiday', sneakers: 'trainers', cookie: 'biscuit', cookies: 'biscuits', gasoline: 'petrol', sidewalk: 'pavement', 'parking lot': 'car park', trash: 'rubbish', garbage: 'rubbish', 'cell phone': 'mobile phone', cellphone: 'mobile phone', dollars: 'pounds', semester: 'term', 'french fries': 'chips', faucet: 'tap', 'zip code': 'postcode', downtown: 'city centre', subway: 'underground', restroom: 'toilet' };
const issues: string[] = [];
for (const f of files) {
  readFileSync(dir + f, 'utf8').split('\n').forEach((line, i) => {
    if (/^\s*(\/\/|import|export (type|interface))/.test(line) || /\(US:|American English|\bUS\b/.test(line)) return;
    for (const s of line.match(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`/g) || []) {
      if (/^.(https?:|[\w-]+\.(mp3|jpg|png))/.test(s)) continue;
      const lower = s.toLowerCase();
      for (const w of lower.match(/[a-z]+/g) || []) { const uk = ukSpelling(w); if (uk !== w && !line.toLowerCase().includes(uk)) issues.push(`${f}:${i + 1} American spelling "${w}" (British: ${uk})`); }
      for (const [us, uk] of Object.entries(US_VOCAB)) if (new RegExp(`\\b${us}\\b`).test(lower) && !line.toLowerCase().includes(uk)) issues.push(`${f}:${i + 1} American word "${us}" (British: ${uk})`);
    }
  });
}
console.log(issues.length ? 'British English issues:\n' + issues.join('\n') : 'British English issues: none');
if (issues.length) process.exit(1);
