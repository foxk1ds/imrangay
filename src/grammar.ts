// LEVEL UP · rule-based check of common learner mistakes. It is NOT artificial intelligence and NOT a full grammar check:
// it knows the patterns below and nothing else. Every rule is written to stay silent when it is unsure, because a wrong
// correction hurts a learner more than a missed one. Tested in scripts/check-grammar.ts on mistakes and on correct texts.
export interface Finding { kind: 'error' | 'style'; rule: string; found: string; fix?: string; why: string; at: number }

// base form → he/she/it form. Verbs whose base form is also the past form (put, read, cut…) are left out on purpose.
const S3: Record<string, string> = { go: 'goes', do: 'does', have: 'has', watch: 'watches', study: 'studies', try: 'tries', teach: 'teaches', wash: 'washes', carry: 'carries', cry: 'cries', fly: 'flies', finish: 'finishes', miss: 'misses', pass: 'passes' };
for (const v of 'like want need live work play eat drink speak write make take come get know think say see give use feel look love hate help start stop walk run sleep buy sell sing dance cook drive ride wear win learn listen talk tell ask answer open close call wait stay visit enjoy prefer believe understand remember forget meet bring leave show send spend travel paint draw swim seem mean keep become begin happen'.split(' ')) S3[v] = v + 's';
const BASE = Object.keys(S3).join('|');
const FORM3 = new Map(Object.entries(S3).map(([a, b]) => [b, a]));
// past simple → past participle, only where they differ and the past form is not also a common noun after "have"
const V3: Record<string, string> = { went: 'gone', saw: 'seen', did: 'done', ate: 'eaten', wrote: 'written', drove: 'driven', took: 'taken', gave: 'given', came: 'come', became: 'become', began: 'begun', drank: 'drunk', swam: 'swum', sang: 'sung', rode: 'ridden', wore: 'worn', chose: 'chosen', knew: 'known', flew: 'flown', fell: 'fallen', ran: 'run', forgot: 'forgotten', was: 'been', were: 'been', spoke: 'spoken', broke: 'broken', grew: 'grown', threw: 'thrown', drew: 'drawn' };
const V1: Record<string, string> = { went: 'go', saw: 'see', did: 'do', ate: 'eat', wrote: 'write', drove: 'drive', took: 'take', gave: 'give', came: 'come', became: 'become', began: 'begin', drank: 'drink', swam: 'swim', sang: 'sing', rode: 'ride', wore: 'wear', chose: 'choose', knew: 'know', flew: 'fly', fell: 'fall', ran: 'run', forgot: 'forget', spoke: 'speak', broke: 'break', grew: 'grow', had: 'have', bought: 'buy', thought: 'think', made: 'make', told: 'tell', said: 'say', got: 'get', met: 'meet', slept: 'sleep', sent: 'send', spent: 'spend', liked: 'like', wanted: 'want', played: 'play', worked: 'work', lived: 'live', watched: 'watch', studied: 'study', visited: 'visit', walked: 'walk', started: 'start', finished: 'finish', helped: 'help', looked: 'look', asked: 'ask' };
const PAST = Object.keys(V1).join('|');
// A subject pronoun at the start of a clause: "Tom and I", "next to you" or "help him and she" are not that.
const START = String.raw`(^|[.!?;:,"“(]\s*|\n\s*|\b(?:and|but|because|so|when|if|then|that|while|although|also|sometimes|usually|always|yesterday|today|now)\s+)`;
const ADV = String.raw`(?:(?:always|usually|often|sometimes|never|really|also|just|still|only)\s+)?`;
const ING = 'going|doing|playing|working|studying|reading|writing|watching|eating|living|learning|waiting|looking|trying|talking|sleeping|walking|running|listening|cooking|making';
const NOUNS = 'book|day|friend|student|teacher|apple|car|dog|cat|brother|sister|lesson|school|question|word|game|film|year|week|month|hour|minute|boy|girl|house|room|subject|exam|problem|reason|thing|idea|time|place|city|country|language|song|photo|phone|computer|pen|bag|table|chair';
const PROPER: Record<string, string> = {};
for (const w of 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February April June July September October November December English Russian Kazakh German French Kazakhstan Almaty Astana London Russia England America'.split(' ')) PROPER[w.toLowerCase()] = w;
const SPELL: Record<string, string> = { becouse: 'because', becase: 'because', beacause: 'because', beautifull: 'beautiful', freind: 'friend', freinds: 'friends', recieve: 'receive', tommorow: 'tomorrow', tomorow: 'tomorrow', wich: 'which', definately: 'definitely', alot: 'a lot', untill: 'until', goverment: 'government', enviroment: 'environment', intresting: 'interesting', diffrent: 'different', belive: 'believe', favorit: 'favourite', realy: 'really', allways: 'always', usualy: 'usually', peaple: 'people', studing: 'studying', writting: 'writing', speling: 'spelling', wether: 'whether', truely: 'truly', scool: 'school' };

type Fix = string | null;
type Rule = { id: string; re: RegExp; why: string; fix: (m: RegExpExecArray, before: string) => Fix };
/** words of the same sentence before the match, in lower case */
const tail = (before: string) => (before.split(/[.!?\n]/).pop() || '').toLowerCase().trim().split(/\s+/).filter(Boolean);
const AUX = /^(do|does|did|don't|doesn't|didn't|can|could|will|would|shall|should|may|might|must|let|lets|make|makes|made|help|helps|helped|see|saw|seen|hear|heard|watch|watched|have|having|suggest|suggests|suggested|insist|insisted|recommend|recommended|demand|demanded|important|essential|vital|necessary|than|lest|why|won't|can't|couldn't|wouldn't|shouldn't|or)$/;
const asksBefore = (b: string) => tail(b).slice(-5).some(w => AUX.test(w.replace(/[^a-z']/g, '')));

const RULES: Rule[] = [
  { id: 'he-go', re: new RegExp(String.raw`\b(he|she|it)\s+(${ADV})(${BASE})\b(?!['’-])`, 'gi'), why: 'With he, she and it, the present simple verb takes -s.', fix: (m, b) => asksBefore(b) || /^it like$/i.test(m[0]) ? null : `${m[1]} ${m[2]}${S3[m[3].toLowerCase()]}` },
  { id: 'noun-go', re: new RegExp(String.raw`(?:^|[.!?]\s+|\n)((?:my|his|her|our|your)\s+(?:mother|father|mum|dad|brother|sister|friend|teacher|son|daughter|uncle|aunt|grandmother|grandfather|cat|dog))\s+(${ADV})(${BASE})\b(?!['’-])`, 'gi'), why: 'One person or thing: the present simple verb takes -s.', fix: m => `${m[1]} ${m[2]}${S3[m[3].toLowerCase()]}` },
  { id: 'he-dont', re: /\b(he|she|it)\s+(don['’]t|do not)\b/gi, why: 'With he, she and it, use doesn’t.', fix: (m, b) => asksBefore(b) ? null : `${m[1]} ${/not/i.test(m[2]) ? 'does not' : 'doesn’t'}` },
  { id: 'they-doesnt', re: new RegExp(START + String.raw`(I|you|we|they)\s+(doesn['’]t|does not)\b`, 'gi'), why: 'With I, you, we and they, use don’t.', fix: m => `${m[2]} ${/not/i.test(m[3]) ? 'do not' : 'don’t'}` },
  { id: 'they-goes', re: new RegExp(START + String.raw`(I|you|we|they)\s+(${ADV})(${Object.values(S3).join('|')})\b(?!['’-])`, 'gi'), why: 'With I, you, we and they, the verb has no -s.', fix: m => `${m[2]} ${m[3]}${FORM3.get(m[4].toLowerCase())}` },
  { id: 'they-is', re: new RegExp(START + String.raw`(you|we|they)\s+(is|was|am)\b`, 'gi'), why: 'With you, we and they, use are or were.', fix: m => `${m[2]} ${m[3].toLowerCase() === 'was' ? 'were' : 'are'}` },
  { id: 'i-is', re: new RegExp(START + String.raw`I\s+(is|are)\b`, 'g'), why: 'With I, use am.', fix: () => 'I am' },
  { id: 'he-are', re: new RegExp(START + String.raw`(he|she|it)\s+(are|am)\b`, 'gi'), why: 'With he, she and it, use is.', fix: m => `${m[2]} is` },
  { id: 'have-went', re: new RegExp(String.raw`\b(have|has|had|['’]ve|haven['’]t|hasn['’]t|hadn['’]t)\s+((?:not|never|ever|already|just|also|always|I|you|we|they|he|she)\s+){0,2}(${Object.keys(V3).join('|')})\b`, 'gi'), why: 'After have, has or had, use the past participle (third form).', fix: m => `${m[1]} ${m[2] || ''}${V3[m[3].toLowerCase()]}` },
  { id: 'perfect-yesterday', re: /\b(?:I|you|we|they|he|she|it)(?:\s+(?:have|has)|['’]ve)\s+(?!to\b|got\b|a\b|an\b|the\b|no\b)(?:(?:just|already|never)\s+)?([a-z]+)((?:\s+[a-z]+){0,3})\s+(yesterday|last\s+(?:night|week|month|year|summer|winter|weekend)|(?:[a-z]+|\d+)\s+(?:minutes?|hours?|days?|weeks?|months?|years?)\s+ago)\b/gi,
    why: 'A finished time (yesterday, last week, two days ago) needs the past simple, not have or has.', fix: m => {
      const v = m[1].toLowerCase(); if (!(v.endsWith('ed') || Object.values(V3).includes(v) || Object.keys(V3).includes(v) || /^(been|had|made|met|bought|found|left|lost|read|seen|told|sent|spent|won|got|thought|taught|put|cut|heard|paid|said)$/.test(v))) return null;
      return /\b(since|until|till|from|for|that|which|who|i|we|you|they|he|she|by|about|of)\b/i.test(m[2]) ? null : ''; } },
  { id: 'did-went', re: new RegExp(String.raw`\b(didn['’]t|did not|did\s+(?:I|you|we|they|he|she|it))\s+(${PAST})\b(?!\s+(?:up|by)\s+of)`, 'gi'), why: 'After did or didn’t, use the base form of the verb.', fix: m => `${m[1]} ${V1[m[2].toLowerCase()]}` },
  { id: 'doesnt-likes', re: new RegExp(String.raw`\b(doesn['’]t|does not|don['’]t|didn['’]t|do not|did not|can['’]t|cannot|can|must|should|will|would|could|might)\s+(${[...FORM3.keys()].filter(x => !/^(does|works|looks|calls|needs|starts|shows|plays|visits|drinks|walks|stops|rides|runs|uses|travels|answers|dances|wins|means|helps|talks|stays|says|thinks|loves|draws|paints)$/.test(x)).join('|')})\b`, 'gi'), why: 'After this helping verb, use the base form: no -s.', fix: m => `${m[1]} ${FORM3.get(m[2].toLowerCase())}` },
  { id: 'to-went', re: new RegExp(String.raw`\b(want|wants|wanted|need|needs|needed|like|likes|liked|decided|hope|hopes|tried|going)\s+to\s+(${PAST})\b`, 'gi'), why: 'After to, use the base form of the verb.', fix: m => `${m[1]} to ${V1[m[2].toLowerCase()]}` },
  { id: 'i-going', re: new RegExp(START + String.raw`(I|he|she|we|they|you)\s+(${ING})\b`, 'gi'), why: 'The -ing form needs am, is or are (or was, were) before it.', fix: m => `${m[2]} ${m[2] === 'I' || m[2] === 'i' ? 'am' : /^(he|she)$/i.test(m[2]) ? 'is' : 'are'} ${m[3]}` },
  { id: 'am-go', re: /\b(I am|I['’]m|he is|she is|we are|they are|you are)\s+(agree|go|like|want|live|study|play|think|know)\b/gi, why: 'Do not put am, is or are before the base form of a verb.', fix: m => { const p = m[1].split(/[\s'’]/)[0], v = m[2].toLowerCase(); return `${p} ${/^(he|she)$/i.test(p) ? (S3[v] || v + 's') : v}`; } },
  { id: 'a-apple', re: /\ba\s+(apple|orange|egg|umbrella|idea|animal|elephant|island|office|actor|artist|engineer|example|exam|email|e-mail|interesting|important|old|easy|excellent|expensive|amazing|awful|English|eight|onion|uncle|aunt|airport|hour|honest|event|opinion|answer|exercise|aeroplane|adventure|adult|ice cream)\b/gi, why: 'Use an before a vowel sound.', fix: m => `an ${m[1]}` },
  { id: 'an-book', re: /\ban\s+(book|car|dog|cat|teacher|student|friend|house|school|big|small|good|bad|new|beautiful|boy|girl|film|game|phone|computer|university|uniform|useful|European|unique|lesson|problem|question|room|table|teenager|doctor)\b/gi, why: 'Use a before a consonant sound.', fix: m => `a ${m[1]}` },
  { id: 'two-book', re: new RegExp(String.raw`\b(two|three|four|five|six|seven|eight|nine|ten|many|several)\s+(${NOUNS})(?=\s*(?:[.,!?;]|$|\n|\s(?:in|on|at|and|ago|every|because|but|for|from|with)\b))`, 'gi'), why: 'After a number above one, or after many and several, the noun is plural.', fix: m => `${m[1]} ${/[^aeiou]y$/i.test(m[2]) ? m[2].slice(0, -1) + 'ies' : m[2] + 's'}` },
  { id: 'there-is-many', re: /\bthere(?:\s+is|['’]s)\s+(many|two|three|four|five|six|seven|eight|nine|ten|several)\b/gi, why: 'More than one: use there are.', fix: m => `there are ${m[1]}` },
  { id: 'uncountable', re: /\b(informations|advices|homeworks|furnitures|knowledges|equipments|luggages)\b/gi, why: 'This noun is uncountable in English: it has no plural.', fix: m => m[1].slice(0, -1) },
  { id: 'more-better', re: /\bmore\s+(better|worse|easier|bigger|smaller|faster|cheaper|older|younger|happier|higher|taller|nicer|stronger)\b/gi, why: 'The word is already comparative: do not add more.', fix: m => m[1] },
  { id: 'preposition', re: /\b(depends?\s+(?:from|of)|listen(?:s|ed|ing)?\s+(?:music|radio|songs)|married\s+with|discuss(?:es|ed|ing)?\s+about|explain(?:s|ed)?\s+(?:me|us|him|them)|interested\s+(?:about|for)|(?:in|at)\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b(?!\s+(?:evening|morning|afternoon|night)?['’]s))/gi, why: 'Wrong or missing preposition.', fix: m => m[1].replace(/^(depends?)\s+\w+/i, '$1 on').replace(/^(listen\w*)\s+/i, '$1 to ').replace(/^married\s+with/i, 'married to').replace(/^(discuss\w*)\s+about/i, '$1').replace(/^(explain\w*)\s+/i, '$1 to ').replace(/^interested\s+\w+/i, 'interested in').replace(/^(?:in|at)\s+(\w+)$/i, 'on $1') },
  { id: 'its', re: /(^|[.!?,]\s*)its\s+(a|an|the|very|really|not|my)\b/gi, why: 'It’s = it is. Its means “belonging to it”.', fix: m => `it’s ${m[2]}` },
  { id: 'spelling', re: new RegExp(String.raw`\b(${Object.keys(SPELL).join('|')})\b`, 'gi'), why: 'Spelling.', fix: m => SPELL[m[1].toLowerCase()] },
  { id: 'proper', re: new RegExp(String.raw`\b(${Object.keys(PROPER).join('|')})\b`, 'g'), why: 'Days, months, languages and places start with a capital letter.', fix: m => PROPER[m[1]] },
  { id: 'i-small', re: /(^|[\s("“])i(?=\s|['’](?:m|ve|ll|d)\b)/g, why: 'The word I is always a capital letter.', fix: () => 'I' },
  { id: 'capital', re: /(^|[.!?]\s+)([a-z][a-z'’]*)/g, why: 'A sentence starts with a capital letter.', fix: m => m[2] === 'i' || /(\b(e\.g|i\.e|etc|mr|mrs|dr|p\.m|a\.m|vs)\.\s+)$/i.test(m.input.slice(0, m.index + m[1].length)) ? null : m[2][0].toUpperCase() + m[2].slice(1) },
  { id: 'twice', re: /\b([a-z]+)\s+\1\b/gi, why: 'The same word is written twice.', fix: m => /^(that|had|very|ha|bye|no|so|really|knock|is|do)$/i.test(m[1]) ? null : m[1] }
];
/** Mistakes the rules are sure about, in the order of the text. `fix` is missing when the sentence has to be rewritten by the learner. */
export function findErrors(text: string): Finding[] {
  const t = text.slice(0, 12000), out: Finding[] = [];
  for (const r of RULES) {
    r.re.lastIndex = 0; let m: RegExpExecArray | null;
    while ((m = r.re.exec(t))) {
      if (!m[0]) { r.re.lastIndex++; continue; }
      const fix = r.fix(m, t.slice(0, m.index)); if (fix === null) { r.re.lastIndex = m.index + Math.max(1, m[0].search(/\s/) + 1); continue; }
      const found = m[0].replace(/^[\s.!?;:,"“(]+/, '').replace(/^(and|but|because|so|when|if|then|that|while|although|also|sometimes|usually|always|yesterday|today|now)\s+(?=\S+\s)/i, ''), at = m.index + m[0].indexOf(found);
      const start = found.length && /[A-Z]/.test(found[0]) && fix ? fix[0].toUpperCase() + fix.slice(1) : fix;
      out.push({ kind: 'error', rule: r.id, found, fix: start || undefined, why: r.why, at });
    }
  }
  return out.sort((a, b) => a.at - b.at || b.found.length - a.found.length).filter((f, i, a) => !a.slice(0, i).some(g => g.rule !== 'perfect-yesterday' && f.rule !== 'perfect-yesterday' && f.at < g.at + g.found.length && f.rule !== 'proper' && f.rule !== 'spelling'));
}
/** Advice, not mistakes: never counted against the learner. */
export function findStyle(text: string, formal: boolean): Finding[] {
  const out: Finding[] = [], add = (rule: string, found: string, why: string, at = 0) => out.push({ kind: 'style', rule, found, why, at });
  for (const m of text.matchAll(/[^.!?\n]+[.!?]*/g)) { const n = m[0].trim().split(/\s+/).length; if (n > 38) add('long', m[0].trim().split(/\s+/).slice(0, 6).join(' ') + '…', `This sentence has ${n} words. Two shorter sentences are easier to read.`, m.index); }
  const very = text.match(/\bvery\b/gi) || []; if (very.length >= 4) add('very', 'very', `“Very” appears ${very.length} times. Try a stronger word: very big → huge.`);
  const slang = /\b(gonna|wanna|gotta|kinda|lol|u|ur|pls|thx)\b/i.exec(text); if (slang) add('slang', slang[0], 'This is for chats. Write the full form.', slang.index);
  if (formal) { const c = /\b(?:don|can|won|isn|doesn|didn|couldn|wouldn|shouldn|aren)['’]t\b|\b(?:I|it|we|they)['’](?:m|s|re|ve|ll)\b/i.exec(text); if (c) add('contraction', c[0], 'In an essay or report, write the full form (do not, it is).', c.index); }
  const starts = text.split(/[.!?]+\s+/).map(s => (s.trim().split(/\s+/)[0] || '').toLowerCase()); for (let i = 2; i < starts.length; i++) if (starts[i] && starts[i] === starts[i - 1] && starts[i] === starts[i - 2]) { add('start', starts[i], 'Three sentences in a row start with the same word. Try another beginning.'); break; }
  return out;
}
