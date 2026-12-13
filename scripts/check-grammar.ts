// The Writing check: mistakes it must find, correct sentences it must leave alone, and whole correct texts (stories, sample
// answers, reading passages) as a measure of false alarms.
import { readFileSync, readdirSync } from 'node:fs';
import { findErrors, findStyle } from '../src/grammar';
import { analyseWriting, PLACEMENT_WRITING, BANK } from '../src/assessment';
let pass = 0, fail = 0; const ok = (n: string, c: any, x: any = '') => { if (c) pass++; else { fail++; console.log('  ✗', n, x); } };
const BAD: [string, string, string?][] = [
  ['He go to school.', 'he-go', 'He goes'], ["She don't like coffee.", 'he-dont', 'She doesn’t'], ['I have went there yesterday.', 'have-went', 'have gone'], ['I have went there yesterday.', 'perfect-yesterday'],
  ['She always do her homework.', 'he-go', 'She always does'], ['My brother play football.', 'noun-go', 'My brother plays'], ["They doesn't know.", 'they-doesnt', 'They don’t'], ['We goes home.', 'they-goes', 'We go'], ['They was happy.', 'they-is', 'They were'],
  ["I didn't went to school.", 'did-went', 'didn’t go'], ['Did you saw the film?', 'did-went'], ['I want to went home.', 'to-went'], ['I going to the shop.', 'i-going', 'I am going'], ['I am agree with you.', 'am-go', 'I agree'], ['It was a interesting day.', 'a-apple'], ['She is an teacher.', 'an-book'],
  ['I have two brother and a cat.', 'two-book', 'two brothers'], ['There is many people.', 'there-is-many'], ['I need some informations.', 'uncountable'], ['This is more better.', 'more-better'], ['It depends from the weather.', 'preposition'], ['I listen music every day.', 'preposition'], ['We met in Monday.', 'preposition', 'on Monday'],
  ['I like it becouse it is fun.', 'spelling'], ['I study english.', 'proper'], ['My friend and i play.', 'i-small'], ['it is late.', 'capital'], ['I saw the the film.', 'twice'], ["He doesn't likes tea.", 'doesnt-likes'], ['She has ate lunch.', 'have-went'], ['I have seen him two days ago.', 'perfect-yesterday'], ['He are my friend.', 'he-are']];
for (const [t, rule, fix] of BAD) { const f = findErrors(t).find(x => x.rule === rule); ok(`"${t}" → ${rule}`, f && (!fix || (f.fix || '').replace(/'/g, '’') === fix), JSON.stringify(findErrors(t))); }
const GOOD = ['He goes to school.', "She doesn't like coffee.", 'I went there yesterday.', 'Did he go home?', 'Does she like tea?', 'Let it go.', 'I saw him and she saw me.', 'It is important that he go now.', 'Where did it come from?', 'I have been to London.', 'They have gone.', 'I have known her since last year.', 'The man next to you doesn’t speak English.', 'An hour is a long time.', 'It was a useful idea.', 'She studies at a university.', 'I had had enough.', 'A two-day trip.', 'It took us two hours.', 'On Monday we went out.', 'He can play well.', 'Help her make it work.', 'The dog wagged its tail.', 'You look as if he made it.', 'What does it mean?', 'We should go.', 'He might like it.', 'I heard it start.', 'I have to see the doctor my mother met last week.', 'He has a saw in the garage.', 'Why don’t you come?', 'If I were you, I would wait.', 'He did the dishes and he went out.', 'She made him do it.', 'Watch it grow!', 'Could he or she help?'];
for (const t of GOOD) ok(`leaves alone: "${t}"`, findErrors(t).length === 0, JSON.stringify(findErrors(t)));
// false alarms on correct published and reviewed texts
const texts = readdirSync('public/books').map(f => readFileSync('public/books/' + f, 'utf8').slice(0, 12000)).concat([...new Set(BANK.map((b: any) => b.passage).filter(Boolean))] as string[]);
const words = texts.reduce((n, t) => n + t.split(/\s+/).length, 0);
const alarms = texts.flatMap(t => findErrors(t).filter(f => f.rule !== 'capital').map(f => `${f.rule}: ${f.found}`));
ok('fewer than one false alarm per 2,000 words of correct English', alarms.length / words < 1 / 2000, alarms.join(' | ')); console.log(`  ${alarms.length} false alarms in ${words} words of correct text${alarms.length ? ': ' + alarms.slice(0, 12).join(' | ') : ''}`);
// style is separate and never lowers the result
ok('contractions are advice in an essay', findStyle("I don't agree.", true).some(x => x.kind === 'style') && !findErrors("I don't agree.").length); ok('and nothing in a message', !findStyle("I don't agree.", false).length);
const task = PLACEMENT_WRITING[0], good = 'Hi Aru! Please come to my birthday party on Saturday at six. It is at my house near the school. We will have pizza and cake, and then we will listen to music and dance. My brother will take photos. See you there!';
const w1 = analyseWriting(good, task), w2 = analyseWriting(good.replace('We will have', 'She have').replace('My brother will take', 'He take').replace('It is at', 'It are at').replace('Please come', 'She don’t like to dance. Please come'), task);
ok('a correct message has no errors', w1.errors.length === 0, JSON.stringify(w1.errors)); ok('mistakes are listed and lower only the grammar criterion', w2.errors.length >= 4 && w2.criteria[0].level === w1.criteria[0].level && w2.criteria[2].level === w1.criteria[2].level, JSON.stringify([w2.errors.length, w1.criteria.map(c => c.level), w2.criteria.map(c => c.level)]));
ok('the result says that it is rule-based', /not a complete grammar check/i.test(w1.notes.join(' ')));
const t0 = Date.now(); findErrors('he '.repeat(4000)); findErrors('a'.repeat(12000)); findErrors('I have a '.repeat(1300)); ok('long or strange text stays fast', Date.now() - t0 < 1500, Date.now() - t0);
console.log(`grammar: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
