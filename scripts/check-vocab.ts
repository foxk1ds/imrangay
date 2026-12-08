// Vocabulary-by-level check for Writing feedback (src/vocabLevels.ts, src/vocabSenses.ts, vocabProfile in src/assessment.ts).
// Covers: the word list itself, word forms, British and American spelling, words with several meanings,
// the "at least two words" level rule and the suggested words.
import { vocabProfile, CEFR } from '../src/assessment';
import type { Cefr } from '../src/assessment';
import { VOCAB_BY_LEVEL, TOPIC_KEYS } from '../src/vocabLevels';
import { SENSE_WORDS } from '../src/vocabSenses';

let pass = 0; const fails: string[] = [];
const ok = (cond: boolean, name: string) => { if (cond) pass++; else fails.push(name); };
const has = (text: string, level: Cefr, word: string) => vocabProfile(text, 'B1').found[level].includes(word);
const anywhere = (text: string, word: string) => CEFR.some(l => vocabProfile(text, 'B1').found[l].some(w => w === word || w.startsWith(word + ' (')));

// ---- the word list
const flat = CEFR.flatMap(l => Object.values(VOCAB_BY_LEVEL[l]).flat().map(w => [l, w] as [Cefr, string]));
ok(flat.length === 823, `list has 823 entries (found ${flat.length})`);
ok(new Set(flat.map(x => x[1])).size === flat.length, 'no word appears at two levels');
ok(CEFR.every(l => Object.values(VOCAB_BY_LEVEL[l]).flat().length >= 40), 'every level has at least 40 words');
ok(flat.every(([, w]) => /^[a-z][a-z' -]*[a-z]$/.test(w) && !/\s{2}/.test(w)), 'entries are clean lower-case words or phrases');
const topicIds = (await Promise.all(['a1', 'a2', 'b1', 'b2', 'c1', 'c2'].map(l => import(`../src/topics/${l}.ts`)))).flatMap(m => m.TOPICS.map((t: { id: string }) => t.id));
ok(topicIds.every(id => (TOPIC_KEYS[id] || '').includes('|')) && Object.keys(TOPIC_KEYS).length === topicIds.length, `topic keys exist for all ${topicIds.length} topics`);
for (const bad of ['this is', 'second street', 'brazil brazilian', 'the uk british', 'what about']) ok(!flat.some(x => x[1] === bad), `fragment removed: ${bad}`);
for (const [w, l] of [['replace', 'B1'], ['reason', 'A2'], ['nosy', 'B2'], ['stereotype', 'B2'], ['notorious', 'C1'], ['cogent', 'C1'], ['obsolete', 'B2'], ['brazilian', 'A1']] as [string, Cefr][])
  ok(flat.some(x => x[0] === l && x[1] === w), `${w} is ${l}`);

// ---- word forms
const forms: [string, Cefr, string][] = [
  ['We went sightseeing every day.', 'A2', 'sightseeing'], ['I love travelling abroad.', 'A2', 'abroad'],
  ['She gave up sugar.', 'B1', 'give up'], ['He is giving up.', 'B1', 'give up'], ['He gives up easily.', 'B1', 'give up'],
  ['They came up with a plan.', 'B2', 'come up with'], ['Two bus stops from here.', 'A1', 'bus stop'],
  ['We celebrated together.', 'A2', 'celebrate'], ['She is celebrating.', 'A2', 'celebrate'], ['I recycled the bottles.', 'A2', 'recycle'],
  ['They tackled it.', 'B2', 'tackle'], ['It was undermining trust.', 'C1', 'undermine'], ['We have two colleagues.', 'A2', 'colleague'],
  ['The flights were delayed.', 'A2', 'delay'], ['She complained twice.', 'A2', 'complain'], ['I got lost.', 'B1', 'get lost'],
  ['He fell out with his brother.', 'B1', 'fall out with'], ['Several devices broke.', 'B1', 'device']
];
for (const [t, l, w] of forms) ok(has(t, l, w), `form: "${t}" → ${l} ${w}`);
ok(!anywhere('The sightseer left.', 'sightseeing'), 'no match inside a different word');
ok(!anywhere('I have a backpacker friend.', 'backpack'), 'no match on a longer word');

// ---- British and American spelling
const spell: [string, Cefr, string][] = [
  ['I apologised.', 'B1', 'apologise'], ['I apologized.', 'B1', 'apologise'], ['Our neighbour is kind.', 'A2', 'neighbour'],
  ['Our neighbors are kind.', 'A2', 'neighbour'], ['I realised it.', 'B1', 'realise'], ['I realized it.', 'B1', 'realise'],
  ['I practise every day.', 'A2', 'practise'], ['I practice every day.', 'A2', 'practise'], ['We need globalization.', 'B2', 'globalisation'],
  ['A community center opened.', 'B1', 'community centre'], ['The neighborhood is quiet.', 'B1', 'neighbourhood']
];
for (const [t, l, w] of spell) ok(has(t, l, w), `spelling: "${t}" → ${l} ${w}`);

// ---- words with several meanings
const senses: [string, Cefr | null, string][] = [
  ['I made a reservation at the restaurant for two.', 'A2', 'reservation (a booking)'],
  ['We have two hotel reservations.', 'A2', 'reservation (a booking)'],
  ['I have serious reservations about this plan.', 'C2', 'reservation (doubts)'],
  ['She agreed without reservation.', 'C2', 'reservation (doubts)'],
  ['What is your email address?', 'A1', 'address (where you live)'],
  ['The government must address the problem of poverty.', 'C1', 'address (deal with a problem)'],
  ['We paid the electricity bill.', 'A2', 'bill (money you must pay)'],
  ['Parliament voted on the new bill.', 'C1', 'bill (a proposed law)'],
  ['We left a tip for the waiter.', 'A2', 'tip (extra money for service)'],
  ['Here are some useful tips for exams.', 'B1', 'tip (useful advice)'],
  ['The room has a sea view.', 'A2', 'view (what you can see)'],
  ['In my view, homework is useful.', 'B1', 'view (an opinion)'],
  ['It is 30 degrees today.', 'A2', 'degree (temperature)'],
  ['She has a degree from a good university.', 'B1', 'degree (university qualification)'],
  ['To some degree, I agree.', 'B2', 'degree (amount or extent)'],
  ['You must register for the course online.', 'A2', 'register (sign up)'],
  ['The essay uses an informal register.', 'C2', 'register (style of language)'],
  ['The motion was carried after the debate.', 'C1', 'motion (a debate proposal)'],
  ['I need to charge my phone.', 'A2', 'charge (fill a battery)'],
  ['Delivery is free of charge.', 'B1', 'charge (price or responsibility)'],
  ['He was charged with theft by the police.', 'C1', 'charge (a crime accusation)'],
  ['The plot of the film was clever.', 'B1', 'plot (the story of a film or book)'],
  ['Please flag up any risks early.', 'C2', 'flag (point out a problem)'],
  ['The study yielded useful results.', 'C1', 'yield (produce a result)']
];
for (const [t, l, w] of senses) ok(!!l && has(t, l, w), `meaning: "${t}" → ${l} ${w}`);
// unclear meaning: left out of the count, reported as unclear
for (const t of ['The reservations were a surprise.', 'The bill was long.', 'That is a nice tip.', 'He changed the register.', 'There was a flag.', 'Some reservations for tonight were cancelled, and we had serious reservations.']) {
  const r = vocabProfile(t, 'B1');
  const words = CEFR.flatMap(l => r.found[l]);
  if (t.startsWith('Some reservations')) ok(words.includes('reservation (doubts)') && words.includes('reservation (a booking)') || r.unclear.includes('reservation'), `mixed sentence handled: "${t}"`);
  else ok(r.unclear.length === 1 && !words.some(w => /^(reservation|bill|tip|register|flag)\b/.test(w)), `unclear meaning not counted: "${t}"`);
}
ok(SENSE_WORDS.every(s => s.senses.length >= 1 && s.senses.every(x => x.cues.length >= 1)), 'every meaning has context cues');
ok(SENSE_WORDS.every(s => new Set(s.senses.map(x => x.level)).size === s.senses.length), 'each meaning of a word has its own level');

// ---- the level rule: at least two different words of a level
ok(vocabProfile('I think this is a cogent idea.', 'B1').estimate === null, 'one C1 word does not give a level');
ok(vocabProfile('A cogent and nuanced idea.', 'B1').estimate === 'C1', 'two C1 words give C1');
ok(vocabProfile('I have serious reservations, and the design is cutting-edge.', 'B1').estimate === null, 'one C2 + one B2 word give no level');
ok(vocabProfile('We went abroad and went sightseeing. It was cutting-edge.', 'A2').estimate === 'A2', 'mixed levels: highest level with two words wins');
ok(vocabProfile('Hello.', 'A1').estimate === null, 'no words, no level');

// ---- suggestions
for (const l of CEFR) {
  const r = vocabProfile('I like it.', l, 'Write about a trip you enjoyed: where you went, travel, hotel');
  const own = new Set(Object.values(VOCAB_BY_LEVEL[l]).flat());
  ok(r.suggest.length >= 3 && r.suggest.length <= 6 && r.suggest.every(w => own.has(w)), `suggestions are ${l} words (${r.suggest.join(', ')})`);
}
const used = vocabProfile('I went abroad with my backpack and passport.', 'A2', 'A trip you enjoyed travel');
ok(!used.suggest.some(w => ['abroad', 'backpack', 'passport'].includes(w)), 'words already used are not suggested');
ok(vocabProfile('I like it.', 'A2', 'Invitation: invite a friend to a party, accept, refuse').suggest.includes('invite'), 'suggestions follow the task topic');

console.log(`vocabulary: ${pass} passed, ${fails.length} failed`);
if (fails.length) { console.log(fails.map(f => '  ✗ ' + f).join('\n')); process.exit(1); }
