// LEVEL UP · lesson questions, lessons and grammar rules built from the content files. No React here, so the same
// module is used by the app and by supabase/export-keys.ts (answer keys for the database).
import { BANK, seededShuffle } from './assessment';
import type { Line } from './assessment';
import { LESSON_DEFS as LESSON_DEFS_1, READING_DEFS as READING_DEFS_1, LISTENING_DEFS as LISTENING_DEFS_1 } from './learnContent';
import { LESSON_DEFS_2, READING_DEFS_2, LISTENING_DEFS_2 } from './learnContent2';
import type { Row } from './learnContent';
// batch 2 is appended so the ids of existing lessons (and saved progress) do not change
const LESSON_DEFS = [...LESSON_DEFS_1, ...LESSON_DEFS_2];
const READING_DEFS = [...READING_DEFS_1, ...READING_DEFS_2];
const LISTENING_DEFS = [...LISTENING_DEFS_1, ...LISTENING_DEFS_2];
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type Skill = 'vocab' | 'grammar' | 'reading' | 'context' | 'listening';

export interface Item {
  id: string; level: Level; skill: Skill; kind: 'mcq' | 'fill' | 'order';
  q: string; passage?: string; options?: string[]; words?: string[]; script?: Line[]; tag?: string;
  answer: number | string[]; explain: string; topic?: string; test?: boolean;
}
export interface Lesson { id: string; level: Level; title: string; topic: string; items: string[]; skill?: 'grammar' | 'vocab' | 'reading' | 'listening'; sub?: string; script?: Line[] }

export const ITEMS: Record<string, Item> = {};
export const TEST_IDS: string[] = [];
export const LESSONS: Lesson[] = [];

export function T(level: Level, n: number, skill: Skill, q: string, options: string[], answer: number, explain: string, topic?: string, passage?: string) {
  const id = `t-${level}-${n}`;
  ITEMS[id] = { id, level, skill, kind: 'mcq', q, options, answer, explain, topic, passage, test: true };
  TEST_IDS.push(id);
}
// строки урока: ['m', вопрос, варианты, индекс ответа, объяснение] | ['f', вопрос, [допустимые ответы], объяснение]
export function LS(level: Level, n: number, title: string, topic: string, rows: any[][]) {
  const ids = rows.map((r, i) => {
    const id = `${level}-${n}-${i + 1}`;
    if (r[0] === 'f') ITEMS[id] = { id, level, skill: 'grammar', kind: 'fill', q: r[1], answer: r[2], explain: r[3], topic };
    else ITEMS[id] = { id, level, skill: (r[5] || 'grammar') as Skill, kind: 'mcq', q: r[1], options: r[2], answer: r[3], explain: r[4], topic };
    return id;
  });
  LESSONS.push({ id: `${level}-${n}`, level, title, topic, items: ids });
}

// ---------- Mock Test: 30 вопросов в банке, 25 задаются адаптивно ----------
T('A1', 1, 'vocab', 'I drink ___ every morning.', ['coffee', 'chair', 'window', 'happy'], 0, 'The verb drink goes with drinks: drink coffee.');
T('A1', 2, 'grammar', 'Hermione ___ a student at Hogwarts.', ['am', 'is', 'are', 'be'], 1, 'With he/she/it we use is.', 'tobe');
T('A1', 3, 'grammar', 'There ___ two books on the table.', ['is', 'are', 'am', 'be'], 1, 'Books are plural, so: there are.', 'tobe');
T('A1', 4, 'reading', 'What colour is the dog?', ['brown', 'black', 'white', 'yellow'], 0, 'The text says: The dog is brown.', undefined, 'Tom is ten. He has a dog. The dog is brown. Tom plays with the dog in the park.');
T('A1', 5, 'context', '— How are you?  — ___', ["I'm fine, thanks.", "I'm twenty.", "It's Monday.", 'Yes, please.'], 0, 'To How are you? we answer about how we feel.');
T('A1', 6, 'vocab', 'Monday, Tuesday, ___', ['Wednesday', 'March', 'Winter', 'Morning'], 0, 'These are days of the week; the day after Tuesday is Wednesday.');

T('A2', 1, 'grammar', 'Yesterday we ___ to the cinema to watch Spirited Away.', ['go', 'went', 'gone', 'going'], 1, 'Yesterday requires Past Simple: went.', 'pastsimple');
T('A2', 2, 'grammar', 'Gandalf is ___ than a hobbit.', ['tall', 'taller', 'tallest', 'more tall'], 1, 'Short adjective + -er + than.', 'compare');
T('A2', 3, 'vocab', 'A person who cooks in a restaurant is a ___.', ['chef', 'pilot', 'nurse', 'driver'], 0, 'A chef is a person who cooks professionally.');
T('A2', 4, 'reading', 'What will Anna do after breakfast?', ['Call her grandmother', 'Go to work', 'Clean the house', 'Sleep until 10:00'], 0, 'The last sentence: she will call her grandmother.', undefined, 'Anna usually gets up at 7:00. Today it is Sunday, so she is sleeping until 10:00. After breakfast she will call her grandmother.');
T('A2', 5, 'context', "I'm sorry I'm late.  — ___", ["That's OK, come in.", "You're welcome.", 'Nice to meet you.', 'Same to you.'], 0, 'The natural reply to an apology is "that\'s okay".');
T('A2', 6, 'grammar', 'We ___ dinner when the phone rang.', ['were having', 'have', 'had had', 'are having'], 0, 'A longer action in the past that was interrupted: Past Continuous.', 'pastcont');

T('B1', 1, 'grammar', 'I ___ a Studio Ghibli fan since 2019.', ['am', 'was', 'have been', 'being'], 2, 'Since + a point in the past requires Present Perfect.', 'perfect');
T('B1', 2, 'grammar', 'If it rains tomorrow, we ___ at home and watch Your Name.', ['stay', 'will stay', 'would stay', 'stayed'], 1, 'First conditional: If + Present, will + verb.', 'cond');
T('B1', 3, 'vocab', 'The meeting was ___ until next Monday.', ['postponed', 'prevented', 'pretended', 'provided'], 0, 'Postpone means to move to a later time.');
T('B1', 4, 'reading', 'What disadvantage of remote work is mentioned?', ['Employees may feel lonely', 'Employees earn less', 'Offices are too expensive', 'Commuting takes longer'], 0, 'The text says: some say they feel lonely.', undefined, "Remote work has become popular. Many employees save time because they don't commute, but some say they feel lonely and find it harder to separate work from home life.");
T('B1', 5, 'context', 'Could you give me a hand with these boxes?  — ___', ['Sure, no problem.', 'Yes, I could give.', 'I have two hands.', "You're welcome."], 0, 'Give me a hand means to help. The natural reply: Sure, no problem.');
T('B1', 6, 'grammar', 'The Death Star ___ by Rebel pilots at the end of the first film.', ['was destroyed', 'destroyed', 'has destroyed', 'is destroying'], 0, 'Passive in the past: was/were + V3.', 'passive');

T('B2', 1, 'grammar', 'If Neo ___ the blue pill, he would have stayed in the Matrix.', ['took', 'had taken', 'would take', 'has taken'], 1, 'Third conditional: If + Past Perfect, would have + V3.', 'cond3');
T('B2', 2, 'vocab', "The company's profits ___ sharply last quarter.", ['plummeted', 'proposed', 'preserved', 'pretended'], 0, 'Plummet means to fall sharply.');
T('B2', 3, 'grammar', 'Shuri suggested ___ the new suit before the battle.', ['to test', 'testing', 'test', 'tested'], 1, 'After suggest we use a gerund.', 'gerund');
T('B2', 4, 'reading', 'What was the unintended result of the policy?', ['Traffic worsened in nearby areas', 'Traffic disappeared', 'Drivers paid less', 'Neighbouring districts built new roads'], 0, 'Drivers sought alternative routes, so traffic grew in nearby districts.', undefined, 'Although the new policy was intended to reduce traffic, it unexpectedly increased congestion in neighbouring districts, as drivers sought alternative routes.');
T('B2', 5, 'context', '"He\'s been burning the candle at both ends lately." This means he is ___', ['working or playing too hard without rest', 'spending too much on light', 'being very romantic', 'wasting time'], 0, 'The idiom means exhausting yourself without rest.');
T('B2', 6, 'grammar', 'Not only ___ late, but he also forgot the documents.', ['he arrived', 'did he arrive', 'he did arrive', 'arrived he'], 1, 'After Not only at the start of a sentence, the auxiliary verb comes first.', 'inversion');

T('C1', 1, 'grammar', 'Had I known about the delay, I ___ earlier.', ['would have left', 'would leave', 'had left', 'left'], 0, 'Inversion instead of If I had known: Had I known…, would have + V3.', 'cond3');
T('C1', 2, 'vocab', 'Her argument was so ___ that nobody could refute it.', ['cogent', 'frugal', 'gullible', 'reluctant'], 0, 'Cogent means convincing and logical.');
T('C1', 3, 'grammar', 'It is high time they ___ the problem seriously.', ['take', 'took', 'will take', 'have taken'], 1, "It's high time + Past Simple means \"it should have happened already\".", 'subj');
T('C1', 4, 'reading', 'What does the author do?', ['Avoids a definitive answer', 'Confirms the narrator is reliable', 'Offers an easy resolution', 'Rejects all narrators'], 0, 'Eschews easy resolutions and lingers in ambiguity: the author avoids a definitive answer.', undefined, 'The author eschews easy resolutions; instead, the novel lingers in ambiguity, inviting readers to reconcile conflicting accounts without ever confirming which is reliable.');
T('C1', 5, 'context', 'The minister\'s remarks were, to put it mildly, ill-advised. This implies they were ___', ['very unwise', 'mildly helpful', 'very polite', 'only slightly criticised'], 0, 'To put it mildly is an understatement: in reality it is worse.');
T('C1', 6, 'grammar', 'Rarely ___ such a talented musician.', ['have I seen', 'I have seen', 'I saw', 'did I saw'], 0, 'After Rarely at the start of a sentence we use inversion.', 'inversion');

// ---------- Уроки: 5 уровней × 3 урока × 4 задания ----------
LS('A1', 1, 'Introductions and to be', 'tobe', [
  ['m', 'I ___ from Kazakhstan.', ['is', 'am', 'are'], 1, 'With I we use am.'],
  ['m', 'The Avengers ___ my favourite team.', ['is', 'am', 'are'], 2, 'They → are.'],
  ['f', 'Spock ___ a Vulcan. (to be)', ['is'], 'With he we use is.'],
  ['m', 'Hello! My ___ is Dana.', ['house', 'name', 'colour'], 1, 'My name is… is the standard way to introduce yourself.', 'vocab']]);
LS('A1', 2, 'Daily life', 'presimple', [
  ['m', 'Luffy ___ meat every day.', ['eat', 'eats', 'eating'], 1, 'In Present Simple with she, add -s to the verb.'],
  ['f', 'I ___ (go) to school by bus.', ['go'], 'With I the verb has no ending: go.'],
  ['m', '___ you like pizza?', ['Do', 'Does', 'Are'], 0, 'In a question with you we use Do.'],
  ['m', "He doesn't ___ TV in the morning.", ['watch', 'watches', 'watching'], 0, "After doesn't the verb has no -s."]]);
LS('A1', 3, 'Food and numbers', 'quant', [
  ['m', 'Which one is a fruit?', ['bread', 'apple', 'milk', 'rice'], 1, 'An apple is a fruit.', 'vocab'],
  ['m', '3 + 4 = ___', ['six', 'eight', 'seven'], 2, 'Three plus four is seven.', 'vocab'],
  ['f', 'Twelve + eight = ___ (write the word)', ['twenty'], '12 + 8 = 20: twenty.'],
  ['m', "I'd like ___ water, please.", ['a', 'some', 'many'], 1, 'With uncountable nouns (water) we use some.']]);

LS('A2', 1, 'Past tense', 'pastsimple', [
  ['m', 'Last week we ___ Princess Mononoke.', ['watch', 'watched', 'watching'], 1, 'Last week points to Past Simple.'],
  ['f', 'She ___ (buy) a new bag yesterday.', ['bought'], 'Buy is irregular: bought.'],
  ['m', 'Did you ___ your homework?', ['did', 'done', 'do'], 2, 'After did the verb stays in its base form.'],
  ['m', 'They ___ at home last night.', ["don't", "weren't", "isn't"], 1, 'Negative of to be in the past: weren\'t.']]);
LS('A2', 2, 'Comparisons', 'compare', [
  ['m', 'This bag is ___ than that one.', ['cheap', 'cheaper', 'cheapest'], 1, 'Comparative: cheap + er.'],
  ['m', 'She is the ___ student in class.', ['smart', 'smarter', 'smartest'], 2, 'After the we need the superlative: smartest.'],
  ['f', 'Today is ___ (hot) than yesterday.', ['hotter'], 'Hot doubles the consonant: hotter.'],
  ['m', 'Chess is ___ interesting than football for me.', ['more', 'most', 'much'], 0, 'Long adjective: more + adjective.']]);
LS('A2', 3, 'Plans and prepositions', 'prep', [
  ['m', "I'm going ___ visit my aunt.", ['for', 'at', 'to'], 2, 'Going to + verb expresses a plan for the future.'],
  ['m', 'The meeting is ___ Monday.', ['on', 'at', 'in'], 0, 'With days of the week we use on.'],
  ['f', 'I am ___ to travel next summer. (going)', ['going'], 'The structure be going to.'],
  ['m', 'She lives ___ a small town.', ['on', 'in', 'at'], 1, 'In is used with cities and countries.']]);

LS('B1', 1, 'Present Perfect', 'perfect', [
  ['m', 'I have never ___ sushi.', ['eat', 'ate', 'eaten'], 2, 'Present Perfect: have + V3 (eaten).'],
  ['m', 'She ___ here for three years.', ['works', 'has worked', 'is working'], 1, 'For + a period that continues until now: Present Perfect.'],
  ['f', 'Have you ___ (see) this film?', ['seen'], 'Have you + V3: seen.'],
  ['m', 'He has ___ finished his work — look, it\'s done.', ['already', 'yet', 'ago'], 0, 'Already is used in affirmative sentences.']]);
LS('B1', 2, 'Conditionals', 'cond', [
  ['m', 'If I ___ rich, I would travel the world.', ['am', 'were', 'will be'], 1, 'Second conditional: If + Past, would + verb.'],
  ['m', 'If you heat ice, it ___.', ['melts', 'will melted', 'would melt'], 0, 'Zero conditional (general truth): Present + Present.'],
  ['f', 'If she ___ (study), she will pass.', ['studies'], 'First conditional: If + Present Simple.'],
  ['m', 'I will call you when I ___ home.', ['will get', 'get', 'got'], 1, 'After when in a clause about the future we use Present Simple.']]);
LS('B1', 3, 'Work and the passive', 'passive', [
  ['m', 'English ___ in many countries.', ['speaks', 'is spoken', 'spoke'], 1, 'Passive in the present: is/are + V3.'],
  ['m', 'The bridge ___ in 1990.', ['built', 'was built', 'is building'], 1, 'Passive in the past: was/were + V3.'],
  ['m', 'A person you work with is a ___.', ['colleague', 'neighbour', 'guest'], 0, 'A colleague is someone you work with.', 'vocab'],
  ['f', 'The windows ___ (clean) every week. (passive)', ['are cleaned', 'get cleaned'], 'Passive in Present Simple: are cleaned.']]);

LS('B2', 1, 'Modal verbs of deduction', 'modal', [
  ['m', "That ___ be Batman — he is wearing the mask.", ['must', "can't", "needn't"], 0, 'Must expresses a confident deduction.'],
  ['m', 'You ___ have told me earlier!', ['should', 'must', 'can'], 0, 'Should have + V3 is a reproach about the past.'],
  ['m', 'She ___ be 40 — she looks so young.', ["can't", 'must', 'should'], 0, "Can't be means you are sure it is impossible."],
  ['m', "You ___ come, I'll do it myself.", ["needn't", "mustn't", "can't"], 0, "Needn't means it is not necessary.", 'modal']]);
LS('B2', 2, 'Gerunds and infinitives', 'gerund', [
  ['m', 'I enjoy ___ to music.', ['listen', 'listening', 'to listen'], 1, 'After enjoy we use a gerund.'],
  ['m', 'He decided ___ abroad.', ['studying', 'to study', 'study'], 1, 'After decide we use to + infinitive.'],
  ['m', 'She stopped ___ when she saw the sign.', ['to drive', 'driving', 'drive'], 1, 'Stop + gerund: to stop doing something.'],
  ['m', "I remember ___ the door — I'm sure!", ['locking', 'to lock', 'lock'], 0, 'Remember + gerund: I remember doing it.']]);
LS('B2', 3, 'Collocations', 'vocab', [
  ['m', 'to ___ a decision', ['do', 'make', 'have'], 1, 'Fixed expression: make a decision.', 'vocab'],
  ['m', 'She has a great ___ of humour.', ['feel', 'mind', 'sense'], 2, 'Sense of humour is a fixed collocation.', 'vocab'],
  ['m', 'There was heavy ___ on the road.', ['traffic', 'crowd', 'people'], 0, 'Heavy traffic is a fixed collocation.', 'vocab'],
  ['f', 'The news ___ shocking. (be, past)', ['was'], 'News is uncountable, so the verb is singular: was.']]);

LS('C1', 1, 'Inversion', 'inversion', [
  ['m', 'Seldom ___ such dedication.', ['have I witnessed', 'I have witnessed', 'I witnessed'], 0, 'Seldom at the start requires inversion.'],
  ['m', 'Under no circumstances ___ the door.', ['you should open', 'should you open', 'you open'], 1, 'A negative expression at the start: the auxiliary verb comes first.'],
  ['m', 'Only after the meeting ___ the truth.', ['did she learn', 'she learned', 'she did learn'], 0, 'After Only after… we use inversion.'],
  ['m', 'No sooner had he left ___ it began to rain.', ['than', 'when', 'then'], 0, 'No sooner … than.']]);
LS('C1', 2, 'Subjunctive', 'subj', [
  ['m', 'I suggest that he ___ the form today.', ['completes', 'complete', 'completed'], 1, 'After suggest that we use the base form of the verb (subjunctive).'],
  ['m', "It's essential that she ___ on time.", ['is', 'be', 'will be'], 1, 'After essential that we use be.'],
  ['m', 'I wish I ___ more time yesterday.', ['had', 'had had', 'have'], 1, 'Regret about the past: wish + Past Perfect.'],
  ['m', 'He talks as if he ___ everything.', ['knew', 'knows', 'has known'], 0, 'As if + Past Simple: an unreal comparison.']]);
LS('C1', 3, 'Academic vocabulary', 'vocab', [
  ['m', 'The study yielded ___ results.', ['inconclusive', 'inconclusion', 'conclusively'], 0, 'We need an adjective: inconclusive means not convincing.', 'vocab'],
  ['m', 'The findings ___ the earlier hypothesis.', ['corroborate', 'corrode', 'correspond to'], 0, 'Corroborate means to confirm.', 'vocab'],
  ['m', 'to ___ light on a problem', ['put', 'shed', 'make'], 1, 'Shed light on means to clarify.', 'vocab'],
  ['m', 'A cogent argument is logical and ___.', ['careless', 'vague', 'persuasive'], 2, 'Cogent means convincing.', 'vocab']]);

// ---------- Справочник правил и словарь для ИИ-помощника ----------
BANK.forEach(b => {
  if (b.skill === 'listening' || ITEMS[b.id] || b.answer === undefined || b.answer === null) return; // no answer in the server-graded build
  const lvl = b.level as Level;
  ITEMS[b.id] = { id: b.id, level: lvl, skill: b.skill as Skill, kind: b.type === 'gap' ? 'fill' : 'mcq', q: b.q, passage: b.passage, options: b.options, answer: b.answer, explain: b.explain, test: true };
});
export const RULES: Record<string, { title: string; text: string; ex: string[] }> = {
  tobe: { title: 'The verb to be', text: 'I am, he/she/it is, we/you/they are. There is is singular, there are is plural.', ex: ['I am a student.', 'She is at home.', 'They are friends.'] },
  presimple: { title: 'Present Simple', text: 'Regular actions. With he/she/it add -s to the verb. Questions and negatives use do/does + the verb without -s.', ex: ['He works every day.', 'Do you like tea?', "She doesn't drive."] },
  quant: { title: 'Countable and uncountable', text: 'Some is used with uncountable and plural nouns in affirmative sentences. Many goes with countable nouns, much with uncountable.', ex: ['some water', 'many books', 'much time'] },
  pastsimple: { title: 'Past Simple', text: 'A completed action in the past. Regular verbs: +ed; irregular verbs must be learned (go → went). Questions and negatives: did / didn\'t + base form.', ex: ['I visited Almaty.', 'She bought a bag.', 'Did you see him?'] },
  pastcont: { title: 'Past Continuous', text: 'was/were + V-ing. An action in progress at a moment in the past, or interrupted by another action.', ex: ['I was reading when you called.', 'They were having dinner.'] },
  compare: { title: 'Comparison', text: 'Short adjectives: -er / the -est. Long adjectives: more / the most. Doubled consonant: big → bigger, hot → hotter.', ex: ['taller than', 'the smartest', 'more interesting'] },
  prep: { title: 'Prepositions and plans', text: 'on — days of the week, in — months, years, cities, at — exact time. Be going to + verb expresses plans.', ex: ['on Monday', 'in 2025', 'at 5 p.m.', "I'm going to travel."] },
  perfect: { title: 'Present Perfect', text: 'have/has + V3. Links the past with the present: experience (ever, never), result (already, yet), period up to now (for, since).', ex: ['I have lived here since 2019.', 'Have you ever been to Rome?'] },
  cond: { title: 'Conditionals 0–2', text: '0: If + Present, Present (facts). 1: If + Present, will (real future). 2: If + Past, would (unreal present).', ex: ['If you heat ice, it melts.', 'If it rains, we will stay.', 'If I were rich, I would travel.'] },
  cond3: { title: 'Third conditional', text: 'If + Past Perfect, would have + V3 — an unreal situation in the past. You can use inversion: Had I known, I would have left.', ex: ['If I had studied, I would have passed.', 'Had I known, I would have called.'] },
  passive: { title: 'The passive voice', text: 'be + V3. The form of be sets the tense: is/are (present), was/were (past). The agent is introduced with by.', ex: ['English is spoken here.', 'The report was written by Tom.'] },
  modal: { title: 'Modal verbs of deduction', text: 'must — sure that it is so; can\'t — sure that it isn\'t; might/may — possibly. should have + V3 — a reproach about the past; needn\'t — not necessary.', ex: ["He must be at home.", "She can't be 40.", 'You should have called.'] },
  gerund: { title: 'Gerunds and infinitives', text: 'After enjoy, suggest, avoid, finish — a gerund. After decide, want, hope — to + verb. Stop/remember change meaning depending on the form.', ex: ['I enjoy reading.', 'He decided to go.', 'She stopped talking.'] },
  vocab: { title: 'Vocabulary and collocations', text: 'Learn words in fixed combinations: make a decision, heavy traffic, sense of humour. Learn a word together with its typical neighbours.', ex: ['make a decision', 'heavy traffic', 'shed light on'] },
  inversion: { title: 'Inversion', text: 'After negative or restrictive adverbs at the start of a sentence (rarely, seldom, not only, no sooner) the auxiliary verb comes before the subject.', ex: ['Rarely have I seen it.', 'Not only did he arrive late…'] },
  subj: { title: 'Subjunctive', text: 'After suggest/essential that — the base form: that he complete it. It\'s high time + Past Simple. Wish + Past Perfect — regret about the past.', ex: ["It's essential that she be on time.", 'I wish I had had more time.'] }
};
export const DICT: Record<string, [string, string]> = {
  reluctant: ['unwilling', 'He was reluctant to leave early.'], postpone: ['to put off until later', 'They postponed the meeting.'], postponed: ['put off', 'The match was postponed.'],
  colleague: ['a person you work with', 'My colleague helped me.'], cogent: ['convincing', 'She made a cogent argument.'], anxious: ['worried, nervous', 'I felt anxious before the exam.'],
  congestion: ['a blockage, overcrowding', 'Traffic congestion is increasing.'], plummet: ['to fall sharply', 'Prices plummeted in March.'], plummeted: ['fell sharply', 'Profits plummeted.'],
  ambiguity: ['double meaning, unclear', 'The text is full of ambiguity.'], deadline: ['final date for finishing', 'The deadline is Friday.'], schedule: ['timetable', 'Check the schedule.'],
  eschew: ['to avoid', 'He eschews flattery.'], corroborate: ['to confirm', 'Data corroborate the theory.'], yield: ['to produce (a result)', 'The study yielded new data.'],
  refute: ['to prove wrong', 'Nobody could refute it.'], gullible: ['too ready to believe', 'Gullible people believe everything.'], frugal: ['careful with money', 'She is frugal with money.'],
  chef: ['a professional cook', 'The chef cooks pasta.'], commute: ['to travel regularly to work', 'I commute by train.'], lonely: ['sad because of being alone', 'He felt lonely.'], achieve: ['to reach, to accomplish', 'You can achieve your goals.'],
  improve: ['to make better', 'I want to improve my English.'], borrow: ['to take and return later', 'Can I borrow a pen?'], lend: ['to give temporarily', 'Can you lend me a pen?'], fluent: ['speaking easily and accurately', 'She is fluent in three languages.']
};
export const SPEAKING_PROMPTS: Record<Level, string> = {
  A1: 'Introduce yourself: your name, age, city and hobbies (30–40 seconds).',
  A2: 'Describe your favourite anime or film character: who they are and why you like them.',
  B1: 'Talk about a trip you remember. What happened and why was it memorable?',
  B2: 'Is remote work better than office work? Give reasons and examples.',
  C1: 'Do film adaptations of anime, manga or novels ever beat the original? Support your view.',
  C2: 'Some argue that a society should be judged by how it treats its least powerful members. Evaluate this claim, considering competing priorities.'
};

// ---------- New Learn content (learnContent.ts) ----------
export function regRows(prefix: string, level: Level, rows: Row[], base: Partial<Item>): string[] {
  return rows.map((r, i) => {
    const id = `${prefix}-${i + 1}`;
    const def = (base.skill || 'grammar') as Skill;
    let it: Item;
    if (r[0] === 'm' || r[0] === 'x') {
      const sh = seededShuffle(r[2] as string[], id);
      const ans = sh.order.indexOf(0);
      it = r[0] === 'm'
        ? { id, level, skill: (r[4] || def) as Skill, kind: 'mcq', q: r[1], options: sh.items, answer: ans, explain: r[3], tag: 'Choose the answer' } as Item
        : { id, level, skill: def, kind: 'mcq', q: r[1], options: sh.items, answer: ans, explain: `"${r[2][0]}" → ${r[3]}. ${r[4]}`, tag: 'Find the mistake' } as Item;
    } else if (r[0] === 'o') {
      const words = seededShuffle(String(r[1]).split(' / '), id).items;
      it = { id, level, skill: def, kind: 'order', q: 'Put the words in the right order.', words, answer: r[2], explain: r[3], tag: 'Build the sentence' } as Item;
    } else {
      it = { id, level, skill: (r[4] || def) as Skill, kind: 'fill', q: r[1], answer: r[2], explain: r[3], tag: /\([A-Z]{3,}\)/.test(r[1]) ? 'Word formation' : /[A-Z]{3,} →/.test(r[1]) ? 'Rewrite the sentence' : 'Type the answer' } as Item;
    }
    ITEMS[id] = { ...it, ...base, skill: it.skill } as Item;
    return id;
  });
}
LESSON_DEFS.forEach((l, n) => {
  if (l.theory && !RULES[l.topic]) RULES[l.topic] = l.theory;
  const id = `N-${l.level}-${n + 1}`;
  LESSONS.push({ id, level: l.level, title: l.title, topic: l.topic, skill: l.skill, items: regRows(id, l.level, l.rows, { topic: l.topic, skill: l.skill === 'vocab' ? 'vocab' : 'grammar' }) });
});
READING_DEFS.forEach((r, n) => {
  const id = `R-${r.level}-${n + 1}`;
  LESSONS.push({ id, level: r.level, title: r.title, topic: 'reading', skill: 'reading', sub: `${r.text.split(/\s+/).length}-word text · ${r.rows.length} questions`, items: regRows(id, r.level, r.rows, { skill: 'reading', passage: r.text }) });
});
LISTENING_DEFS.forEach((r, n) => {
  const id = `H-${r.level}-${n + 1}`;
  const acc = Array.from(new Set(r.script.map(x => x.accent)));
  LESSONS.push({ id, level: r.level, title: r.title, topic: 'listening', skill: 'listening', script: r.script, sub: `${r.script.length} lines · ${r.rows.length} questions`, items: regRows(id, r.level, r.rows, { skill: 'listening', script: r.script }) });
  void acc;
});
// older lessons: mark skill; drop the duplicated "Hello! My ___ is Dana." task from the first grammar lesson
LESSONS.forEach(l => { if (!l.skill) l.skill = l.topic === 'vocab' ? 'vocab' : 'grammar'; });
LESSONS[0].items = LESSONS[0].items.filter(id => id !== 'A1-1-4');