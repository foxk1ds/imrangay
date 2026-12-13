// =============================================================================
// LEVEL UP · Assessment module
// Original question bank (A1–C2), adaptive placement engine and scoring.
//
// Methodology (summarised from the brief and public descriptions; nothing copied):
// - CEFR (Council of Europe) is the framework for levels A1–C2.
// - Cambridge Linguaskill: Reading/Listening adapt item difficulty to answers and
//   report a CEFR level. We follow the principle, not its calibrated model.
// - IELTS public criteria are used for Writing (Task Response, Coherence and
//   Cohesion, Lexical Resource, Grammatical Range and Accuracy) and Speaking
//   (Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy,
//   Pronunciation).
//
// IMPORTANT: item difficulties are expert-assigned, not statistically calibrated.
// Results are estimates and are labelled as such. This is not IRT/Rasch scoring.
// =============================================================================
import { VOCAB_BY_LEVEL, TOPIC_KEYS } from './vocabLevels';
import { SENSE_WORDS, SENSE_SET } from './vocabSenses';

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export const CEFR: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const CI = (l: Cefr) => CEFR.indexOf(l);
export const CEFR_TITLE: Record<Cefr, string> = {
  A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper Intermediate', C1: 'Advanced', C2: 'Proficient'
};
// One-line paraphrases of what a learner can do at each level (our own wording).
export const CEFR_CAN_DO: Record<Cefr, string> = {
  A1: 'Understands and uses familiar everyday phrases and very simple sentences.',
  A2: 'Handles routine everyday exchanges and understands short, simple texts.',
  B1: 'Deals with most everyday situations and understands the main points of clear texts.',
  B2: 'Understands complex texts on concrete and abstract topics and argues a point of view.',
  C1: 'Understands demanding, longer texts, recognises implicit meaning and writes well-structured texts.',
  C2: 'Understands virtually everything heard or read and expresses fine shades of meaning precisely.'
};

export type ASkill = 'grammar' | 'vocab' | 'reading' | 'listening';
export const ASKILL_LABEL: Record<ASkill, string> = { grammar: 'Grammar', vocab: 'Vocabulary', reading: 'Reading', listening: 'Listening' };

// LEVEL UP teaches British English: every listening line is voiced in British English (see docs/BRITISH_ENGLISH_STANDARD.md).
export interface Line { speaker: string; accent: 'en-GB'; text: string }
export interface AItem {
  id: string; level: Cefr; skill: ASkill; sub: string;
  difficulty: 1 | 2 | 3;                       // within the level: 1 lower, 3 upper boundary
  type: 'mcq' | 'gap' | 'tfng';
  q: string; options?: string[]; answer: number | string[];
  explain: string; time: number;               // expected seconds
  criteria: string;                            // what a correct answer shows
  source: string;                              // content provenance
  passage?: string; script?: Line[]; group?: string;
}
const SRC = 'LEVEL UP original item, written 2026';
export const BANK: AItem[] = [];
// filled by add(), so items added later in this file (batch 3) are indexed too
export const BANK_BY_ID: Record<string, AItem> = {};
const TFNG = ['True', 'False', 'Not Given'];
// Options are written with the key first for readability, then shuffled with a fixed
// per-item seed so the correct letter varies without changing between sessions.
export function seededShuffle<T>(arr: T[], key: string): { items: T[]; order: number[] } {
  let h = 2166136261; for (const ch of key) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const order = arr.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return { items: order.map(i => arr[i]), order };
}
function add(i: Omit<AItem, 'source' | 'time'> & { time?: number }) {
  const time = i.time || (i.skill === 'listening' ? 45 : i.skill === 'reading' ? 60 : i.type === 'gap' ? 35 : 25);
  let item: AItem = { ...i, time, source: SRC };
  if (item.type === 'mcq' && item.options && typeof item.answer === 'number') {
    const { items, order } = seededShuffle(item.options, item.id);
    item = { ...item, options: items, answer: order.indexOf(item.answer) };
  }
  BANK.push(item);
  BANK_BY_ID[item.id] = item;
}

// ------------------------------------------------------------------ A1
add({ id: 'p-A1-g1', level: 'A1', skill: 'grammar', sub: 'present simple: have/has', difficulty: 1, type: 'mcq', q: 'My sister ___ two children.', options: ['have', 'has', 'is', 'are'], answer: 1, explain: 'With she / he / it we use has.', criteria: 'Third-person -s with have' });
add({ id: 'p-A1-g2', level: 'A1', skill: 'grammar', sub: 'questions with do', difficulty: 2, type: 'mcq', q: '___ you like green tea?', options: ['Do', 'Does', 'Are', 'Is'], answer: 0, explain: 'Questions with you in the present simple use do.', criteria: 'Forms present simple questions' });
add({ id: 'p-A1-g3', level: 'A1', skill: 'grammar', sub: 'there is / there are', difficulty: 2, type: 'gap', q: 'Type one word: There ___ a big park near my house.', answer: ['is', "'s"], explain: 'A park is singular, so: there is.', criteria: 'Produces there is without choices' });
add({ id: 'p-A1-v1', level: 'A1', skill: 'vocab', sub: 'everyday nouns', difficulty: 1, type: 'mcq', q: "I'm really hungry. Can I have a ___, please?", options: ['sandwich', 'ticket', 'towel', 'pencil'], answer: 0, explain: 'Hungry people want food: a sandwich.', criteria: 'Basic topic vocabulary in context' });
add({ id: 'p-A1-v2', level: 'A1', skill: 'vocab', sub: 'family', difficulty: 2, type: 'mcq', q: "My mother's father is my ___.", options: ['grandfather', 'uncle', 'brother', 'cousin'], answer: 0, explain: "Your mother's father is your grandfather.", criteria: 'Family words' });
add({ id: 'p-A1-v3', level: 'A1', skill: 'vocab', sub: 'days of the week', difficulty: 2, type: 'gap', q: 'Type the next day: Monday, Tuesday, Wednesday, ___', answer: ['thursday'], explain: 'The day after Wednesday is Thursday.', criteria: 'Spells a high-frequency word' });
const A1P = 'Hi Dana! I\'m at the new café on Abay Street. It\'s next to the bank. I have a table by the window. My phone battery is low, so please don\'t call me — just come at four o\'clock. See you soon! Aru';
add({ id: 'p-A1-r1', level: 'A1', skill: 'reading', sub: 'specific information', difficulty: 1, type: 'mcq', passage: A1P, group: 'A1P', q: 'Where is the café?', options: ['Next to the bank', 'Opposite the bank', 'Next to the school', 'In the station'], answer: 0, explain: 'The message says: It\'s next to the bank.', criteria: 'Finds a detail in a short message' });
add({ id: 'p-A1-r2', level: 'A1', skill: 'reading', sub: 'reason', difficulty: 2, type: 'mcq', passage: A1P, group: 'A1P', q: 'Why should Dana not call Aru?', options: ["Aru's phone battery is low.", 'Aru is at work.', 'The café is very noisy.', 'Aru has no phone.'], answer: 0, explain: 'My phone battery is low, so please don\'t call me.', criteria: 'Understands a simple reason (so)' });
const A1L: Line[] = [
  { speaker: 'Customer', accent: 'en-GB', text: 'Excuse me, how much is this bag?' },
  { speaker: 'Seller', accent: 'en-GB', text: 'The blue one? It is twelve pounds.' },
  { speaker: 'Customer', accent: 'en-GB', text: 'And the black one?' },
  { speaker: 'Seller', accent: 'en-GB', text: 'That one is fifteen pounds.' },
  { speaker: 'Customer', accent: 'en-GB', text: 'OK. I will take the blue one, please.' }
];
add({ id: 'p-A1-l1', level: 'A1', skill: 'listening', sub: 'numbers and prices', difficulty: 1, type: 'mcq', script: A1L, group: 'A1L', q: 'How much is the bag the customer buys?', options: ['£12', '£15', '£20', '£50'], answer: 0, explain: 'She buys the blue bag, which is twelve pounds.', criteria: 'Understands prices in a short exchange' });
add({ id: 'p-A1-l2', level: 'A1', skill: 'listening', sub: 'specific detail', difficulty: 2, type: 'mcq', script: A1L, group: 'A1L', q: 'Which bag does she take?', options: ['The blue one', 'The black one', 'Both bags', 'Neither bag'], answer: 0, explain: '"I will take the blue one."', criteria: 'Identifies a choice in a conversation' });

// ------------------------------------------------------------------ A2
add({ id: 'p-A2-g1', level: 'A2', skill: 'grammar', sub: 'past simple', difficulty: 1, type: 'mcq', q: 'When I was a child, I ___ in a small village near Shymkent.', options: ['lived', 'live', 'have lived', 'am living'], answer: 0, explain: 'A finished period in the past (when I was a child) needs the past simple.', criteria: 'Past simple for finished time' });
add({ id: 'p-A2-g2', level: 'A2', skill: 'grammar', sub: 'comparatives', difficulty: 2, type: 'mcq', q: 'This film is ___ than the book.', options: ['more boring', 'boringer', 'most boring', 'the more boring'], answer: 0, explain: 'Long adjectives form the comparative with more.', criteria: 'Comparative of long adjectives' });
add({ id: 'p-A2-g3', level: 'A2', skill: 'grammar', sub: 'past simple negative', difficulty: 3, type: 'gap', q: "Type the missing words: I'm tired because I ___ (not / sleep) well last night.", answer: ["didn't sleep", 'did not sleep'], explain: 'Past simple negative: did not + base verb.', criteria: 'Produces a past negative form' });
add({ id: 'p-A2-v1', level: 'A2', skill: 'vocab', sub: 'phrasal verbs', difficulty: 2, type: 'mcq', q: "Could you ___ the music down? I'm trying to study.", options: ['turn', 'put', 'take', 'make'], answer: 0, explain: 'Turn down = make quieter.', criteria: 'Common phrasal verb in context' });
add({ id: 'p-A2-v2', level: 'A2', skill: 'vocab', sub: 'travel', difficulty: 1, type: 'mcq', q: 'The train was ___, so we waited forty minutes at the station.', options: ['delayed', 'early', 'expensive', 'empty'], answer: 0, explain: 'Waiting forty minutes means the train was late: delayed.', criteria: 'Infers word meaning from context' });
add({ id: 'p-A2-v3', level: 'A2', skill: 'vocab', sub: 'word formation: adjectives', difficulty: 3, type: 'gap', q: 'Type the correct form: She is very ___ (friend) — everybody likes her.', answer: ['friendly'], explain: 'friend → friendly (adjective).', criteria: 'Forms a common adjective' });
const A2P = 'SWIMMING POOL — NEW OPENING HOURS. From 1 March the pool opens at 7:00 on weekdays, one hour earlier than before. At weekends it opens at 9:00. The pool is closed every Tuesday afternoon for cleaning. Children under 12 must swim with an adult.';
add({ id: 'p-A2-r1', level: 'A2', skill: 'reading', sub: 'main change', difficulty: 2, type: 'mcq', passage: A2P, group: 'A2P', q: 'What changes on 1 March?', options: ['The pool opens earlier on weekdays.', 'The pool closes on Tuesday mornings.', 'Children can swim alone.', 'The pool opens later at weekends.'], answer: 0, explain: 'It opens at 7:00, one hour earlier than before.', criteria: 'Understands the purpose of a notice' });
add({ id: 'p-A2-r2', level: 'A2', skill: 'reading', sub: 'combining information', difficulty: 3, type: 'mcq', passage: A2P, group: 'A2P', q: 'A ten-year-old girl wants to swim on Tuesday afternoon. What is true?', options: ['She cannot swim then — the pool is closed.', 'She can swim alone.', 'She can swim if an adult comes with her.', 'She must wait until 9:00.'], answer: 0, explain: 'The pool is closed every Tuesday afternoon, whoever comes with her.', criteria: 'Combines two pieces of information' });
const A2L: Line[] = [
  { speaker: 'Josh', accent: 'en-GB', text: "Hi, it's Josh. I'm calling about the bike you're selling online." },
  { speaker: 'Seller', accent: 'en-GB', text: "Oh, yes. It's still available." },
  { speaker: 'Josh', accent: 'en-GB', text: 'Great. Is it OK if I come and look at it on Saturday morning?' },
  { speaker: 'Seller', accent: 'en-GB', text: 'Saturday morning is difficult, I work until one. How about the afternoon, around three?' },
  { speaker: 'Josh', accent: 'en-GB', text: "Three is perfect. What's the address?" },
  { speaker: 'Seller', accent: 'en-GB', text: 'Forty-two Hill Road.' }
];
add({ id: 'p-A2-l1', level: 'A2', skill: 'listening', sub: 'arrangements', difficulty: 2, type: 'mcq', script: A2L, group: 'A2L', q: 'When will Josh look at the bike?', options: ['Saturday at 3 pm', 'Saturday morning', 'Saturday at 1 pm', 'Sunday afternoon'], answer: 0, explain: 'The seller suggests three in the afternoon and Josh agrees.', criteria: 'Follows a change of plan' });
add({ id: 'p-A2-l2', level: 'A2', skill: 'listening', sub: 'form completion', difficulty: 2, type: 'gap', script: A2L, group: 'A2L', q: 'Complete the note (number only): Address: ___ Hill Road', answer: ['42', 'forty-two', 'forty two'], explain: 'Forty-two Hill Road.', criteria: 'Notes a number from speech' });

// ------------------------------------------------------------------ B1
add({ id: 'p-B1-g1', level: 'B1', skill: 'grammar', sub: 'present perfect', difficulty: 1, type: 'mcq', q: 'I ___ here for three years, and I still love the city.', options: ['have lived', 'lived', 'am living', 'live'], answer: 0, explain: 'For + a period up to now needs the present perfect.', criteria: 'Present perfect with for' });
add({ id: 'p-B1-g2', level: 'B1', skill: 'grammar', sub: 'second conditional', difficulty: 2, type: 'mcq', q: 'If I ___ more free time, I would learn to play the guitar.', options: ['had', 'have', 'would have', 'will have'], answer: 0, explain: 'Second conditional: if + past simple, would + verb.', criteria: 'Hypothetical present' });
add({ id: 'p-B1-g3', level: 'B1', skill: 'grammar', sub: 'passive (past)', difficulty: 3, type: 'gap', q: 'Type the missing words: The new bridge ___ (build) last year.', answer: ['was built'], explain: 'Past passive: was/were + past participle.', criteria: 'Produces the past passive' });
add({ id: 'p-B1-v1', level: 'B1', skill: 'vocab', sub: 'events', difficulty: 1, type: 'mcq', q: 'The concert was ___ because of the storm, so everyone got their money back.', options: ['cancelled', 'crowded', 'rehearsed', 'booked'], answer: 0, explain: 'A refund suggests the concert did not happen: cancelled.', criteria: 'Vocabulary inferred from consequence' });
add({ id: 'p-B1-v2', level: 'B1', skill: 'vocab', sub: 'fixed expressions', difficulty: 2, type: 'mcq', q: 'Could you ___ an eye on my bag while I buy a ticket?', options: ['keep', 'hold', 'put', 'have'], answer: 0, explain: 'Keep an eye on = watch / look after.', criteria: 'Common collocation' });
add({ id: 'p-B1-v3', level: 'B1', skill: 'vocab', sub: 'word formation', difficulty: 3, type: 'gap', q: 'Type the correct form: The museum has very ___ (inform) displays about the history of the city.', answer: ['informative'], explain: 'inform → informative (adjective: giving useful information).', criteria: 'Adjective suffix -ative' });
const B1P = 'Volunteering abroad has become popular among students, but not every programme is worthwhile. Some charge high fees and give volunteers tasks that local workers could do better, such as building schools without proper training. Experts recommend choosing projects that are run by local organisations, last at least a few months and match the volunteer\'s skills. A short trip may feel rewarding, but a long-term commitment usually benefits communities more.';
add({ id: 'p-B1-r1', level: 'B1', skill: 'reading', sub: 'main idea', difficulty: 2, type: 'mcq', passage: B1P, group: 'B1P', q: "What is the writer's main point?", options: ['Volunteers should choose programmes carefully.', 'Volunteering abroad is always a waste of money.', 'Students should only volunteer in their own country.', 'Short trips are the most useful kind of volunteering.'], answer: 0, explain: 'The text warns that not every programme is worthwhile and gives advice on choosing.', criteria: 'Identifies the main idea' });
add({ id: 'p-B1-r2', level: 'B1', skill: 'reading', sub: 'vocabulary in context', difficulty: 2, type: 'mcq', passage: B1P, group: 'B1P', q: 'In the text, "worthwhile" is closest in meaning to:', options: ['useful enough to justify the effort', 'very expensive', 'easy to find', 'popular with students'], answer: 0, explain: 'Worthwhile = worth the time, money or effort.', criteria: 'Vocabulary in context' });
const B1L: Line[] = [
  { speaker: 'Guide', accent: 'en-GB', text: 'Welcome to the City Museum. Before you start, a few things. The café on the ground floor is open until four, but the museum itself stays open until six.' },
  { speaker: 'Guide', accent: 'en-GB', text: 'Photography is allowed in most rooms, except the special exhibition on the second floor, where flash can damage the paintings.' },
  { speaker: 'Guide', accent: 'en-GB', text: "And if you'd like a guided tour, tours start every hour from the main entrance. The next one is at two thirty." }
];
add({ id: 'p-B1-l1', level: 'B1', skill: 'listening', sub: 'specific information', difficulty: 2, type: 'mcq', script: B1L, group: 'B1L', q: 'Where is photography not allowed?', options: ['In the special exhibition on the second floor', 'In the café', 'Anywhere in the museum', 'On the ground floor'], answer: 0, explain: 'Photography is allowed except in the special exhibition on the second floor.', criteria: 'Understands an exception' });
add({ id: 'p-B1-l2', level: 'B1', skill: 'listening', sub: 'note completion', difficulty: 3, type: 'gap', script: B1L, group: 'B1L', q: 'Complete the note: Next guided tour at ___', answer: ['2:30', '2.30', '230', 'two thirty', 'half past two', '14:30', '1430', '2:30 pm', '2.30 pm', '2:30pm'], explain: 'The next one is at two thirty.', criteria: 'Notes a time from a monologue' });

// ------------------------------------------------------------------ B2
add({ id: 'p-B2-g1', level: 'B2', skill: 'grammar', sub: 'past perfect', difficulty: 1, type: 'mcq', q: 'By the time we arrived at the cinema, the film ___.', options: ['had already started', 'already started', 'has already started', 'was already starting'], answer: 0, explain: 'An action completed before another past action: past perfect.', criteria: 'Sequencing past events' });
add({ id: 'p-B2-g2', level: 'B2', skill: 'grammar', sub: 'verb patterns', difficulty: 2, type: 'mcq', q: 'She denied ___ the email, even though her name was on it.', options: ['sending', 'to send', 'that she send', 'send'], answer: 0, explain: 'Deny is followed by a gerund (-ing).', criteria: 'Gerund after reporting verbs' });
add({ id: 'p-B2-g3', level: 'B2', skill: 'grammar', sub: 'third conditional', difficulty: 3, type: 'gap', q: 'Type the missing words: If he had checked the forecast, he ___ (not / get) caught in the rain.', answer: ["wouldn't have got", 'would not have got', "wouldn't have gotten", 'would not have gotten'], explain: 'Third conditional: would (not) have + past participle.', criteria: 'Produces an unreal past result' });
add({ id: 'p-B2-v1', level: 'B2', skill: 'vocab', sub: 'collocation', difficulty: 2, type: 'mcq', q: 'The government has introduced new measures to ___ youth unemployment.', options: ['tackle', 'cope', 'deal', 'face'], answer: 0, explain: 'Tackle a problem; cope and deal need with, and face means experience.', criteria: 'Verb–noun collocation' });
add({ id: 'p-B2-v2', level: 'B2', skill: 'vocab', sub: 'precise adjectives', difficulty: 1, type: 'mcq', q: 'His instructions were so ___ that nobody knew what he actually wanted.', options: ['vague', 'concise', 'accurate', 'persuasive'], answer: 0, explain: 'Nobody understood, so the instructions were unclear: vague.', criteria: 'Meaning from consequence' });
add({ id: 'p-B2-v3', level: 'B2', skill: 'vocab', sub: 'word formation: negative nouns', difficulty: 3, type: 'gap', q: 'Type the correct form: Passengers often wait for hours, which the report blames on the ___ (rely) of rural bus services.', answer: ['unreliability'], explain: 'rely → reliable → unreliability (negative noun).', criteria: 'Prefix and suffix together' });
const B2P = 'When the city introduced free public transport in 2020, officials predicted that car traffic in the centre would fall sharply. Two years later, the results were mixed. Bus and tram use rose by almost a third, yet most new passengers had previously walked or cycled rather than driven. Car traffic fell only slightly, mainly on routes where buses were frequent. Supporters argue that the policy still improved access for low-income residents, who now travel more often to clinics and job interviews. Critics reply that the same money could have been spent on more frequent services, which, in their view, persuade drivers far more effectively than a zero fare.';
add({ id: 'p-B2-r1', level: 'B2', skill: 'reading', sub: 'unexpected result', difficulty: 2, type: 'mcq', passage: B2P, group: 'B2P', q: 'What was the main unexpected result of the policy?', options: ['Many new passengers had previously walked or cycled.', 'Car traffic fell sharply across the city.', 'Fewer people used trams.', 'Low-income residents stopped visiting clinics.'], answer: 0, explain: 'Most new passengers had walked or cycled rather than driven.', criteria: 'Understands contrast with expectation' });
add({ id: 'p-B2-r2', level: 'B2', skill: 'reading', sub: 'true / false / not given', difficulty: 2, type: 'tfng', passage: B2P, group: 'B2P', q: 'Critics believe that more frequent services would attract drivers more effectively than free fares.', options: TFNG, answer: 0, explain: 'Critics say frequent services "persuade drivers far more effectively than a zero fare".', criteria: 'Distinguishes stated views' });
add({ id: 'p-B2-r3', level: 'B2', skill: 'reading', sub: 'true / false / not given', difficulty: 3, type: 'tfng', passage: B2P, group: 'B2P', q: 'The city plans to stop free public transport in the near future.', options: TFNG, answer: 2, explain: 'The text says nothing about future plans.', criteria: 'Recognises missing information' });
const B2L: Line[] = [
  { speaker: 'Aigerim', accent: 'en-GB', text: 'Have you seen the proposal to move the team to a four-day week?' },
  { speaker: 'Mark', accent: 'en-GB', text: "I have. On paper it sounds great, but I'm not convinced it would work for us." },
  { speaker: 'Aigerim', accent: 'en-GB', text: 'Why not? The trial at the Almaty office went well.' },
  { speaker: 'Mark', accent: 'en-GB', text: "It did, but they don't deal with clients in other time zones. If we're all off on Fridays, our partners in London lose a whole day of contact." },
  { speaker: 'Aigerim', accent: 'en-GB', text: 'We could stagger it, so half the team takes Monday off instead.' },
  { speaker: 'Mark', accent: 'en-GB', text: "That might work, as long as we don't end up with longer meetings to make up for it." }
];
add({ id: 'p-B2-l1', level: 'B2', skill: 'listening', sub: 'main concern', difficulty: 2, type: 'mcq', script: B2L, group: 'B2L', q: "What is Mark's main concern about the four-day week?", options: ['Partners abroad would lose a day of contact.', 'The trial in Almaty failed.', 'Staff would earn less money.', 'Meetings would become shorter.'], answer: 0, explain: 'Partners in London would lose a whole day of contact.', criteria: 'Identifies a speaker’s reason' });
add({ id: 'p-B2-l2', level: 'B2', skill: 'listening', sub: 'attitude', difficulty: 3, type: 'mcq', script: B2L, group: 'B2L', q: "How does Mark react to the idea of staggering the days off?", options: ['He is cautiously positive, with a condition.', 'He is completely enthusiastic.', 'He rejects it immediately.', 'He shows no interest.'], answer: 0, explain: '"That might work, as long as…" signals cautious agreement with a condition.', criteria: 'Infers attitude from language' });

// ------------------------------------------------------------------ C1
add({ id: 'p-C1-g1', level: 'C1', skill: 'grammar', sub: 'negative inversion', difficulty: 1, type: 'mcq', q: 'Rarely ___ such a clear explanation of a complex topic.', options: ['have I heard', 'I have heard', 'did I heard', 'I heard'], answer: 0, explain: 'After a negative adverbial at the start (rarely), the auxiliary comes before the subject.', criteria: 'Inversion after negative adverbials' });
add({ id: 'p-C1-g2', level: 'C1', skill: 'grammar', sub: 'relative clauses', difficulty: 2, type: 'mcq', q: 'The project, ___ funding was cut last spring, has finally been completed.', options: ['whose', 'which', 'that', 'who'], answer: 0, explain: 'Whose shows possession: the project\'s funding.', criteria: 'Possessive relative in a non-defining clause' });
add({ id: 'p-C1-g3', level: 'C1', skill: 'grammar', sub: "would rather + past", difficulty: 3, type: 'gap', q: "Type the missing words: I'd rather you ___ (not / mention) this to anyone yet.", answer: ["didn't mention", 'did not mention'], explain: 'Would rather + another subject + past simple for present or future preference.', criteria: 'Unreal past after would rather' });
add({ id: 'p-C1-v1', level: 'C1', skill: 'vocab', sub: 'collocation', difficulty: 2, type: 'mcq', q: "The minister's speech was full of ___ promises that were never likely to be kept.", options: ['hollow', 'vacant', 'bare', 'plain'], answer: 0, explain: 'Hollow promises = promises without real value or intention.', criteria: 'Advanced collocation' });
add({ id: 'p-C1-v2', level: 'C1', skill: 'vocab', sub: 'nuanced adjectives', difficulty: 2, type: 'mcq', q: 'Despite the setback, the team remained ___ about meeting the deadline.', options: ['sanguine', 'sombre', 'indignant', 'wary'], answer: 0, explain: '"Despite the setback" signals optimism: sanguine = optimistic.', criteria: 'Precise vocabulary with a contrast signal' });
add({ id: 'p-C1-v3', level: 'C1', skill: 'vocab', sub: 'word formation: abstract nouns', difficulty: 3, type: 'gap', q: 'Type the correct form: The committee criticised the plan for its lack of ___ (transparent).', answer: ['transparency'], explain: 'transparent → transparency (abstract noun).', criteria: 'Abstract noun formation' });
const C1P = 'Few ideas in urban planning have been embraced as enthusiastically, or examined as rarely, as the "fifteen-minute city": the notion that residents should reach work, shops and services within a short walk or cycle. Its appeal is obvious: less commuting, cleaner air, livelier neighbourhoods. Yet the concept quietly assumes that jobs can be distributed as evenly as bakeries. In practice, specialised employment tends to cluster, and a hospital surgeon or a software engineer is unlikely to find suitable work around the corner. None of this makes the idea worthless; it may well succeed for daily errands. But presenting it as a cure for long commutes risks promising what the economics of employment cannot deliver.';
add({ id: 'p-C1-r1', level: 'C1', skill: 'reading', sub: 'writer’s attitude', difficulty: 2, type: 'mcq', passage: C1P, group: 'C1P', q: "What is the writer's attitude towards the fifteen-minute city?", options: ['Sympathetic, but sceptical about some of its claims', 'Entirely dismissive of the concept', 'Uncritically enthusiastic', 'Indifferent to its effects'], answer: 0, explain: '"None of this makes the idea worthless… But presenting it as a cure… risks promising" — balanced but critical.', criteria: 'Identifies a nuanced stance' });
add({ id: 'p-C1-r2', level: 'C1', skill: 'reading', sub: 'implicit meaning', difficulty: 3, type: 'mcq', passage: C1P, group: 'C1P', q: 'The phrase "as evenly as bakeries" suggests that the writer thinks:', options: ['jobs are much harder to spread out than everyday shops', 'bakeries are badly distributed in cities', 'most people work in shops', 'commuting to bakeries is a serious problem'], answer: 0, explain: 'The comparison implies the assumption about jobs is unrealistic.', criteria: 'Interprets figurative comparison' });
add({ id: 'p-C1-r3', level: 'C1', skill: 'reading', sub: 'true / false / not given', difficulty: 2, type: 'tfng', passage: C1P, group: 'C1P', q: 'According to the writer, the concept could work for everyday shopping.', options: TFNG, answer: 0, explain: '"It may well succeed for daily errands."', criteria: 'Matches paraphrase to text' });
const C1L: Line[] = [
  { speaker: 'Lecturer', accent: 'en-GB', text: 'So, why do so many language learners plateau at an intermediate level? One common explanation is that they simply stop being challenged. But I would argue the problem is subtler than that.' },
  { speaker: 'Lecturer', accent: 'en-GB', text: 'At lower levels, almost every lesson produces visible progress. You learn the past tense, and suddenly you can tell stories. Beyond that point, gains are spread across thousands of words and expressions, each of which you might meet only a few times a year.' },
  { speaker: 'Lecturer', accent: 'en-GB', text: "Progress doesn't stop; it simply becomes invisible, and learners mistake invisibility for stagnation. That's why I encourage students to keep a record of what they read and listen to, rather than judging themselves by how fluent they feel on a given day." }
];
add({ id: 'p-C1-l1', level: 'C1', skill: 'listening', sub: 'speaker’s argument', difficulty: 2, type: 'mcq', script: C1L, group: 'C1L', q: 'According to the speaker, why do learners believe they have stopped improving?', options: ['Their progress becomes harder to notice.', 'They are no longer challenged by teachers.', 'They stop studying grammar.', 'They forget the vocabulary they learned.'], answer: 0, explain: 'She rejects the "not challenged" explanation: progress becomes invisible.', criteria: 'Separates the speaker’s view from a rejected view' });
add({ id: 'p-C1-l2', level: 'C1', skill: 'listening', sub: 'recommendation', difficulty: 2, type: 'mcq', script: C1L, group: 'C1L', q: 'What does the speaker recommend?', options: ['Keeping a record of what they read and listen to', 'Judging progress by how fluent they feel', 'Studying the past tense again', 'Taking a break from learning'], answer: 0, explain: '"Keep a record of what they read and listen to."', criteria: 'Identifies a recommendation in a lecture' });

// ------------------------------------------------------------------ C2
add({ id: 'p-C2-g1', level: 'C2', skill: 'grammar', sub: 'inversion after little', difficulty: 1, type: 'mcq', q: 'Little ___ that the decision would come back to haunt him.', options: ['did he suspect', 'he suspected', 'he did suspect', 'suspected he'], answer: 0, explain: 'Little at the start of a clause triggers inversion with did.', criteria: 'Emphatic inversion' });
add({ id: 'p-C2-g2', level: 'C2', skill: 'grammar', sub: 'such … that inversion', difficulty: 2, type: 'mcq', q: 'Such ___ the demand for tickets that the theatre added three extra performances.', options: ['was', 'were', 'had', 'did'], answer: 0, explain: 'Such + be + subject (the demand, singular) + that.', criteria: 'Fronted such-clause' });
add({ id: 'p-C2-g3', level: 'C2', skill: 'grammar', sub: 'conditional inversion', difficulty: 3, type: 'gap', q: 'Type one word: ___ it not been for her timely intervention, the negotiations would have collapsed.', answer: ['had'], explain: 'Had it not been for… = If it had not been for…', criteria: 'Produces an inverted conditional' });
add({ id: 'p-C2-v1', level: 'C2', skill: 'vocab', sub: 'precise adjectives', difficulty: 2, type: 'mcq', q: "The novel's ending is deliberately ___, leaving readers to decide what really happened.", options: ['equivocal', 'emphatic', 'perfunctory', 'derivative'], answer: 0, explain: 'Equivocal = open to more than one interpretation.', criteria: 'Low-frequency vocabulary in context' });
add({ id: 'p-C2-v2', level: 'C2', skill: 'vocab', sub: 'collocation', difficulty: 2, type: 'mcq', q: 'After years of ___ relations, the two companies finally agreed to merge.', options: ['fraught', 'fragrant', 'frugal', 'fervent'], answer: 0, explain: 'Fraught relations = tense, full of problems; "finally agreed" signals a difficult past.', criteria: 'Collocation and discourse signal' });
add({ id: 'p-C2-v3', level: 'C2', skill: 'vocab', sub: 'word formation: plural abstract nouns', difficulty: 3, type: 'gap', q: "Type the correct form: The witness's account was riddled with ___ (consistent).", answer: ['inconsistencies', 'inconsistency'], explain: 'Riddled with + plural noun: inconsistencies.', criteria: 'Complex word formation' });
const C2P = 'It has become fashionable to describe every new technology as "disruptive", a word that once carried a precise meaning. In its original sense, disruption referred to cheaper, initially inferior products that crept up from the bottom of a market until established firms, preoccupied with their most demanding customers, found themselves displaced. The term now decorates press releases for devices that are neither cheap nor inferior, and that threaten no one except, perhaps, their owners\' savings. One might dismiss this as harmless inflation of language, but vocabulary shapes judgement. When investors hear "disruptive", they hear inevitability, and inevitability discourages the awkward question of whether anyone actually needs the product.';
add({ id: 'p-C2-r1', level: 'C2', skill: 'reading', sub: 'author’s purpose', difficulty: 2, type: 'mcq', passage: C2P, group: 'C2P', q: "What is the writer's main purpose?", options: ['To argue that careless use of a term can distort judgement', 'To explain how to build a disruptive product', 'To praise new technology companies', 'To describe the history of press releases'], answer: 0, explain: '"Vocabulary shapes judgement" — the text argues that the inflated term discourages critical questions.', criteria: 'Identifies the purpose of an argument' });
add({ id: 'p-C2-r2', level: 'C2', skill: 'reading', sub: 'tone', difficulty: 3, type: 'mcq', passage: C2P, group: 'C2P', q: 'The remark that these devices threaten "no one except, perhaps, their owners\' savings" is intended to be:', options: ['ironic', 'literal', 'sympathetic', 'neutral'], answer: 0, explain: 'It mocks the claim of disruption by pointing to price instead.', criteria: 'Recognises irony' });
add({ id: 'p-C2-r3', level: 'C2', skill: 'reading', sub: 'true / false / not given', difficulty: 3, type: 'tfng', passage: C2P, group: 'C2P', q: 'According to the text, investors usually lose money on products described as disruptive.', options: TFNG, answer: 2, explain: 'The text discusses how investors think, not whether they lose money.', criteria: 'Avoids over-inference' });
const C2L: Line[] = [
  { speaker: 'Dana', accent: 'en-GB', text: 'So the review panel finally published its findings on the merger.' },
  { speaker: 'Oliver', accent: 'en-GB', text: '"Broadly supportive, subject to conditions." Which, if you\'ve read as many of these as I have, means they would have blocked it if they could.' },
  { speaker: 'Dana', accent: 'en-GB', text: "That seems a bit cynical. The conditions are fairly modest, aren't they?" },
  { speaker: 'Oliver', accent: 'en-GB', text: "Modest on paper. But requiring them to keep every regional office open for ten years, in a business that's moving entirely online? That's not a condition, that's a deterrent." },
  { speaker: 'Dana', accent: 'en-GB', text: 'Unless they were planning to keep the offices anyway.' },
  { speaker: 'Oliver', accent: 'en-GB', text: "Which, judging by their own investor presentations, they weren't." }
];
add({ id: 'p-C2-l1', level: 'C2', skill: 'listening', sub: 'implied meaning', difficulty: 3, type: 'mcq', script: C2L, group: 'C2L', q: "What does Oliver imply about the panel's phrase \"broadly supportive, subject to conditions\"?", options: ['The panel actually disapproved of the merger.', 'The panel strongly approved of the merger.', 'The panel had not read the proposal.', 'The conditions are irrelevant to the decision.'], answer: 0, explain: '"They would have blocked it if they could."', criteria: 'Understands implied meaning' });
add({ id: 'p-C2-l2', level: 'C2', skill: 'listening', sub: 'speaker’s reasoning', difficulty: 2, type: 'mcq', script: C2L, group: 'C2L', q: 'Why does Oliver call the office requirement "a deterrent"?', options: ["It conflicts with the companies' plans to move online.", 'It is cheaper than the other conditions.', 'The offices are already closed.', 'It only lasts for one year.'], answer: 0, explain: 'Keeping offices for ten years conflicts with a business moving entirely online.', criteria: 'Follows reasoning across turns' });

// ------------------------------------------------------------------ batch 2 (2026-12): more evidence at B1–C2
// Typed answers count as stronger evidence than multiple choice (no guessing), so each upper level
// gains typed grammar/vocabulary items and a second reading passage with inference and tone questions.
add({ id: 'p-A1-g4', level: 'A1', skill: 'grammar', sub: 'present continuous', difficulty: 2, type: 'mcq', q: 'Be quiet, please. The baby ___.', options: ['is sleeping', 'sleeps', 'sleeping', 'are sleep'], answer: 0, explain: 'Happening now → is + -ing.', criteria: 'Present continuous for now' });
add({ id: 'p-A1-v4', level: 'A1', skill: 'vocab', sub: 'everyday nouns', difficulty: 2, type: 'gap', q: 'Type one word: You sleep in a ___. (b _ _)', answer: ['bed'], explain: 'You sleep in a bed.', criteria: 'Produces basic vocabulary' });
add({ id: 'p-A2-g4', level: 'A2', skill: 'grammar', sub: 'obligation', difficulty: 2, type: 'mcq', q: "It's a holiday tomorrow, so we ___ go to school.", options: ["don't have to", "mustn't", 'have to', 'should'], answer: 0, explain: "Not necessary → don't have to.", criteria: "Distinguishes mustn't / don't have to" });
add({ id: 'p-A2-v4', level: 'A2', skill: 'vocab', sub: '-ed / -ing adjectives', difficulty: 2, type: 'gap', q: 'Type the correct form: The film was so ___ that I almost fell asleep. (bore)', answer: ['boring'], explain: 'The film causes the feeling → boring.', criteria: 'Forms -ing adjectives' });
add({ id: 'p-B1-g4', level: 'B1', skill: 'grammar', sub: 'wish + past perfect', difficulty: 2, type: 'gap', q: 'Type the missing words: I failed the exam. I wish I ___ harder. (study)', answer: ['had studied', "'d studied"], explain: 'Regret about the past → wish + past perfect.', criteria: 'Produces wish + past perfect' });
add({ id: 'p-B1-g5', level: 'B1', skill: 'grammar', sub: 'passive', difficulty: 3, type: 'gap', q: 'Type the missing words: The bridge ___ in 1932. (build, passive)', answer: ['was built'], explain: 'Past simple passive: was + past participle.', criteria: 'Produces the past passive' });
add({ id: 'p-B1-v4', level: 'B1', skill: 'vocab', sub: 'phrasal verbs', difficulty: 2, type: 'mcq', q: "We've ___ milk — can you buy some on your way home?", options: ['run out of', 'run into', 'run over', 'run off with'], answer: 0, explain: 'Run out of = have no more.', criteria: 'Common phrasal verbs in context' });
const B1P2 = 'When Lena moved to a new city for work, she expected to feel lonely for a few weeks. What she did not expect was how difficult it would be to make friends as an adult. At school and university, she said, friendships happened almost automatically because people saw each other every day. In her new job, colleagues were friendly but went straight home after work. In the end, Lena joined a running club. At first she only went for the exercise, but after a few months the Sunday runs, followed by breakfast in a café, had become the highlight of her week.';
add({ id: 'p-B1-r3', level: 'B1', skill: 'reading', sub: 'main idea', difficulty: 2, type: 'mcq', passage: B1P2, group: 'B1P2', q: 'What is the text mainly about?', options: ['How an adult found it hard to make friends and found a solution', 'Why running is good for your health', 'Problems with colleagues at work', 'Why Lena left university'], answer: 0, explain: 'The text describes Lena\'s difficulty making friends and how a running club helped.', criteria: 'Identifies the main idea' });
add({ id: 'p-B1-r4', level: 'B1', skill: 'reading', sub: 'inference', difficulty: 3, type: 'mcq', passage: B1P2, group: 'B1P2', q: 'What can we infer about the running club?', options: ['The social side became more important to Lena than the exercise.', 'Lena stopped running after a few months.', 'The club only met on weekdays.', 'Lena already knew the members from work.'], answer: 0, explain: 'She went "only for the exercise" at first, but the runs and breakfast became the highlight.', criteria: 'Infers change of attitude' });
add({ id: 'p-B2-g4', level: 'B2', skill: 'grammar', sub: 'future perfect', difficulty: 2, type: 'gap', q: 'Type the missing words: By the time you arrive, we ___ dinner. (finish)', answer: ['will have finished', "'ll have finished"], explain: 'Completed before a future moment → will have + past participle.', criteria: 'Produces the future perfect' });
add({ id: 'p-B2-g5', level: 'B2', skill: 'grammar', sub: 'reporting verbs', difficulty: 3, type: 'gap', q: 'Type the missing words: "I didn\'t take the money," he said. → He denied ___ the money.', answer: ['taking', 'having taken'], explain: 'deny + -ing.', criteria: 'Uses reporting verb patterns' });
add({ id: 'p-B2-v4', level: 'B2', skill: 'vocab', sub: 'word formation', difficulty: 3, type: 'gap', q: 'Type the correct form: The company apologised for the ___ caused to customers. (convenient)', answer: ['inconvenience'], explain: 'Negative prefix + noun: inconvenience.', criteria: 'Complex word formation' });
const B2P2 = 'Supporters of congestion charges — fees for driving into busy city centres — point to cities such as Stockholm, where traffic fell by around a fifth after the scheme was introduced. Less often mentioned is that public opinion in Stockholm was strongly against the charge before the trial began, and only turned in its favour once residents had experienced quieter streets. Opponents argue that such charges hit lower-income drivers hardest, since wealthier commuters can simply absorb the cost. Defenders reply that the poorest residents are the least likely to own cars at all, and that revenue can be spent on the buses they depend on.';
add({ id: 'p-B2-r4', level: 'B2', skill: 'reading', sub: 'implied attitude', difficulty: 3, type: 'mcq', passage: B2P2, group: 'B2P2', q: 'Why does the writer mention public opinion in Stockholm?', options: ['To show that people can change their minds after experiencing a policy', 'To prove that the charge was a failure', 'To argue that residents were never consulted', 'To explain why traffic increased'], answer: 0, explain: 'Opinion "only turned in its favour once residents had experienced quieter streets".', criteria: 'Understands the function of a detail' });
add({ id: 'p-B2-r5', level: 'B2', skill: 'reading', sub: 'argument structure', difficulty: 2, type: 'tfng', passage: B2P2, group: 'B2P2', q: 'According to the text, defenders claim the poorest residents often do not own cars.', options: TFNG, answer: 0, explain: '"the poorest residents are the least likely to own cars at all".', criteria: 'Locates a specific claim' });
add({ id: 'p-C1-g4', level: 'C1', skill: 'grammar', sub: 'participle clauses', difficulty: 2, type: 'gap', q: 'Type one word: ___ finished the report, she sent it to her manager.', answer: ['having'], explain: 'Perfect participle: Having + past participle.', criteria: 'Produces a perfect participle clause' });
add({ id: 'p-C1-g5', level: 'C1', skill: 'grammar', sub: 'key word transformation', difficulty: 3, type: 'gap', q: 'Complete with 3–5 words: People believe the fire was started deliberately. → The fire ___ started deliberately.', answer: ['is believed to have been'], explain: 'Impersonal passive with an earlier event: is believed to have been.', criteria: 'Complex passive transformation' });
add({ id: 'p-C1-v4', level: 'C1', skill: 'vocab', sub: 'hedging', difficulty: 2, type: 'mcq', q: 'Which sentence is the most appropriately cautious for an academic report based on one small study?', options: ['The findings suggest that the method may be effective.', 'The findings prove that the method works.', 'The method is clearly the best available.', 'Everyone should now use this method.'], answer: 0, explain: 'Suggest + may = hedged claim matching limited evidence.', criteria: 'Recognises academic hedging' });
const C1P2 = 'The museum\'s decision to replace its printed labels with a smartphone app was presented as a triumph of accessibility: visitors could now read about each object in twelve languages, zoom into details and listen to curators\' commentaries. Yet within months, attendance among older visitors had dipped noticeably, and staff reported people wandering the galleries with phones held aloft, looking at screens rather than at the paintings. The museum has since reinstated brief printed labels, while keeping the app for those who want more. It is a modest climb-down, but an instructive one: innovations designed to include some visitors can quietly exclude others.';
add({ id: 'p-C1-r4', level: 'C1', skill: 'reading', sub: 'writer\'s view', difficulty: 3, type: 'mcq', passage: C1P2, group: 'C1P2', q: 'What is the writer\'s main point?', options: ['A change intended to widen access can disadvantage some groups.', 'Museums should stop using technology altogether.', 'Printed labels are always better than apps.', 'Older visitors refuse to use smartphones.'], answer: 0, explain: '"innovations designed to include some visitors can quietly exclude others."', criteria: 'Identifies the writer\'s conclusion' });
add({ id: 'p-C1-r5', level: 'C1', skill: 'reading', sub: 'connotation', difficulty: 3, type: 'mcq', passage: C1P2, group: 'C1P2', q: 'The phrase "a modest climb-down" suggests that the museum…', options: ['partly reversed its decision without admitting complete failure', 'proudly expanded the app', 'closed several galleries', 'refused to listen to visitors'], answer: 0, explain: 'A climb-down is a retreat from a position; "modest" — only partly.', criteria: 'Interprets connotation' });
add({ id: 'p-C2-g4', level: 'C2', skill: 'grammar', sub: 'fronting with as', difficulty: 3, type: 'gap', q: 'Type one word: Talented ___ she was, she never managed to win a major prize.', answer: ['as', 'though'], explain: 'Concessive fronting: adjective + as/though + subject + verb.', criteria: 'Produces concessive inversion' });
add({ id: 'p-C2-g5', level: 'C2', skill: 'grammar', sub: 'mandative subjunctive', difficulty: 2, type: 'mcq', q: 'The board has insisted that the chief executive ___ before the inquiry.', options: ['appear', 'appears', 'will appear', 'is appearing'], answer: 0, explain: 'Mandative subjunctive after insist that: base form.', criteria: 'Formal subjunctive' });
add({ id: 'p-C2-v4', level: 'C2', skill: 'vocab', sub: 'idiom in context', difficulty: 3, type: 'mcq', q: 'The minister\'s promises were dismissed by critics as nothing but ___.', options: ['hot air', 'cold feet', 'a dark horse', 'small fry'], answer: 0, explain: 'Hot air = empty talk.', criteria: 'Understands idiomatic meaning' });
add({ id: 'p-C2-v5', level: 'C2', skill: 'vocab', sub: 'collocation (typed)', difficulty: 3, type: 'gap', q: 'Type one word: The proposal has ___ a heated debate among economists. (s _ _ _ _ _ d)', answer: ['sparked'], explain: 'spark a debate.', criteria: 'Produces a C2 collocation' });
const C2P2 = 'There is a peculiar modesty to the way scientists describe their most consequential findings. A paper that overturns decades of consensus will typically conclude that its results "may warrant further investigation", a phrase that, to the uninitiated, sounds almost apologetic. This understatement is not false modesty so much as a professional code: claims are expected to be smaller than the evidence, so that the evidence can be trusted. The difficulty arises when such prose reaches a public accustomed to the opposite convention — the confident headline, the decisive verdict. Read in that light, careful hedging can look like evasion, and the most reliable voices may seem the least sure of themselves.';
add({ id: 'p-C2-r4', level: 'C2', skill: 'reading', sub: 'implicit meaning', difficulty: 3, type: 'mcq', passage: C2P2, group: 'C2P2', q: 'What problem does the writer identify?', options: ['Scientific caution can be misread by the public as uncertainty or evasion.', 'Scientists deliberately exaggerate their results.', 'Newspapers refuse to report scientific findings.', 'Scientific papers are too short to be useful.'], answer: 0, explain: '"careful hedging can look like evasion, and the most reliable voices may seem the least sure."', criteria: 'Grasps implicit argument' });
add({ id: 'p-C2-r5', level: 'C2', skill: 'reading', sub: 'precise interpretation', difficulty: 3, type: 'mcq', passage: C2P2, group: 'C2P2', q: 'The writer describes scientific understatement as "not false modesty so much as a professional code". This means it is…', options: ['a shared convention that protects credibility', 'a sign that scientists lack confidence', 'a trick to avoid criticism', 'a rule imposed by newspapers'], answer: 0, explain: '"claims are expected to be smaller than the evidence, so that the evidence can be trusted."', criteria: 'Interprets a nuanced distinction' });


// ------------------------------------------------------------------ batch 3 (2026-12-07): A1/A2 were the smallest levels and C1/C2
// ran out before a decision; each gains typed and multiple-choice grammar/vocabulary and (A1/A2) a short reading text.
add({ id: 'p-A1-g5', level: 'A1', skill: 'grammar', sub: 'can for ability', difficulty: 1, type: 'mcq', q: 'My brother ___ swim. He is only two.', options: ["can't", "doesn't", "isn't", "don't"], answer: 0, explain: 'No ability → can\'t + verb.', criteria: 'Can / can\'t for ability' });
add({ id: 'p-A1-g6', level: 'A1', skill: 'grammar', sub: 'past simple of be', difficulty: 3, type: 'gap', q: 'Type one word: Yesterday I ___ at home all day. (be)', answer: ['was'], explain: 'Past of be with I → was.', criteria: 'Produces was/were' });
add({ id: 'p-A1-v5', level: 'A1', skill: 'vocab', sub: 'jobs', difficulty: 2, type: 'mcq', q: 'A ___ works in a hospital and helps sick people.', options: ['nurse', 'waiter', 'driver', 'teacher'], answer: 0, explain: 'Nurses work in hospitals.', criteria: 'Common jobs' });
add({ id: 'p-A1-v6', level: 'A1', skill: 'vocab', sub: 'time', difficulty: 3, type: 'gap', q: 'Type one word: There are seven days in a ___.', answer: ['week'], explain: 'Seven days = one week.', criteria: 'Produces basic time words' });
const A1P2 = 'This is my friend Tom. He is twenty-five and he lives in a small flat in the city centre. He works in a shop from Monday to Friday. At the weekend he plays football with his brother. He doesn\'t have a car; he goes to work by bus.';
add({ id: 'p-A1-r3', level: 'A1', skill: 'reading', sub: 'specific information', difficulty: 1, type: 'mcq', passage: A1P2, group: 'A1P2', q: 'Where does Tom work?', options: ['In a shop', 'In a school', 'In a bank', 'At home'], answer: 0, explain: 'He works in a shop.', criteria: 'Finds a detail in a short description' });
add({ id: 'p-A1-r4', level: 'A1', skill: 'reading', sub: 'detail', difficulty: 2, type: 'mcq', passage: A1P2, group: 'A1P2', q: 'How does Tom go to work?', options: ['By bus', 'By car', 'On foot', 'By bike'], answer: 0, explain: 'He doesn\'t have a car; he goes to work by bus.', criteria: 'Understands a simple negative and a detail' });
add({ id: 'p-A2-g5', level: 'A2', skill: 'grammar', sub: 'comparatives', difficulty: 1, type: 'gap', q: 'Type the correct form: My new phone is ___ than my old one. (good)', answer: ['better'], explain: 'Irregular comparative: good → better.', criteria: 'Irregular comparatives' });
add({ id: 'p-A2-g6', level: 'A2', skill: 'grammar', sub: 'present perfect + ever', difficulty: 3, type: 'mcq', q: '___ you ever been to London?', options: ['Have', 'Did', 'Were', 'Do'], answer: 0, explain: 'Life experience → present perfect: Have you ever been…?', criteria: 'Present perfect for experience' });
add({ id: 'p-A2-v5', level: 'A2', skill: 'vocab', sub: 'travel', difficulty: 2, type: 'mcq', q: 'Our flight was ___, so we waited at the airport for three hours.', options: ['delayed', 'missed', 'booked', 'landed'], answer: 0, explain: 'A late flight is delayed.', criteria: 'Travel vocabulary' });
add({ id: 'p-A2-v6', level: 'A2', skill: 'vocab', sub: 'collocations', difficulty: 3, type: 'gap', q: 'Type one word: Can you ___ me a favour and close the window?', answer: ['do'], explain: 'Collocation: do someone a favour.', criteria: 'Common verb + noun collocations' });
const A2P2 = 'Dear Ms Lee, I am sorry, but I cannot come to the English class on Thursday. My grandmother is coming to visit us and I have to meet her at the station at six. Could you send me the homework by email? I will finish it before next Tuesday. Best wishes, Daniyar';
add({ id: 'p-A2-r3', level: 'A2', skill: 'reading', sub: 'purpose', difficulty: 2, type: 'mcq', passage: A2P2, group: 'A2P2', q: 'Why is Daniyar writing?', options: ['To say he will miss a class', 'To ask for a new teacher', 'To invite Ms Lee to the station', 'To send his homework'], answer: 0, explain: 'I cannot come to the English class on Thursday.', criteria: 'Understands the purpose of a short email' });
add({ id: 'p-A2-r4', level: 'A2', skill: 'reading', sub: 'detail', difficulty: 3, type: 'mcq', passage: A2P2, group: 'A2P2', q: 'What does Daniyar promise?', options: ['To do the homework before Tuesday', 'To come on Thursday', 'To call Ms Lee at six', 'To bring his grandmother'], answer: 0, explain: 'I will finish it before next Tuesday.', criteria: 'Identifies a promise' });
add({ id: 'p-C1-g6', level: 'C1', skill: 'grammar', sub: 'mixed conditional', difficulty: 2, type: 'gap', q: 'Type the missing words: If I had taken that job in Berlin, I ___ in Germany now. (live)', answer: ['would be living', "'d be living", 'would live', "'d live"], explain: 'Past condition → present result: would (be) + verb.', criteria: 'Produces a mixed conditional' });
add({ id: 'p-C1-g7', level: 'C1', skill: 'grammar', sub: 'cleft sentences', difficulty: 3, type: 'mcq', q: '___ really annoys me is the way he interrupts everyone.', options: ['What', 'That', 'Which', 'It'], answer: 0, explain: 'Pseudo-cleft: What + clause + is …', criteria: 'Pseudo-cleft for emphasis' });
add({ id: 'p-C1-v5', level: 'C1', skill: 'vocab', sub: 'collocations', difficulty: 2, type: 'mcq', q: 'The new policy has come in for ___ criticism from teachers.', options: ['fierce', 'tough', 'loud', 'hard'], answer: 0, explain: 'Fixed collocation: fierce criticism.', criteria: 'Adjective + noun collocations' });
add({ id: 'p-C1-v6', level: 'C1', skill: 'vocab', sub: 'word formation', difficulty: 3, type: 'gap', q: 'Type the correct form: The results were ___ ; nobody expected such a large rise. (precedent)', answer: ['unprecedented'], explain: 'Never seen before → unprecedented.', criteria: 'Prefix + suffix word formation' });
add({ id: 'p-C2-g6', level: 'C2', skill: 'grammar', sub: 'subjunctive', difficulty: 2, type: 'mcq', q: 'The committee insisted that the report ___ published before the vote.', options: ['be', 'is', 'was', 'will be'], answer: 0, explain: 'Mandative subjunctive after insist that: bare infinitive be.', criteria: 'Mandative subjunctive' });
add({ id: 'p-C2-g7', level: 'C2', skill: 'grammar', sub: 'inversion with conditionals', difficulty: 3, type: 'gap', q: 'Type one word: ___ the minister resign, the coalition would almost certainly collapse.', answer: ['should'], explain: 'Inverted conditional: Should the minister resign … (= If the minister resigned …). "Were" would need "to": Were the minister to resign …, so it does not fit this gap.', criteria: 'Inverted first/second conditional' });
add({ id: 'p-C2-v6', level: 'C2', skill: 'vocab', sub: 'idiom', difficulty: 2, type: 'mcq', q: 'After months of talks, the two sides finally agreed to ___ and start afresh.', options: ['bury the hatchet', 'cut corners', 'break the ice', 'pull strings'], answer: 0, explain: 'Bury the hatchet = end a quarrel.', criteria: 'Idiomatic expressions' });
add({ id: 'p-C2-v7', level: 'C2', skill: 'vocab', sub: 'precise vocabulary', difficulty: 3, type: 'mcq', q: 'Her account of events was so ___ that even sceptical listeners found it hard to doubt.', options: ['cogent', 'tenuous', 'cursory', 'facetious'], answer: 0, explain: 'Cogent = clear, logical and convincing.', criteria: 'Low-frequency evaluative adjectives' });
add({ id: 'p-C2-v8', level: 'C2', skill: 'vocab', sub: 'word formation', difficulty: 3, type: 'gap', q: 'Type the correct form: The scandal did ___ damage to the firm\'s reputation. (repair)', answer: ['irreparable'], explain: 'Cannot be repaired → irreparable (note the stress shift and spelling).', criteria: 'Irregular word formation' });
add({ id: 'p-C2-v9', level: 'C2', skill: 'vocab', sub: 'register', difficulty: 2, type: 'mcq', q: 'Which word best replaces "get rid of" in a formal report? "The council plans to ___ the outdated regulations."', options: ['rescind', 'ditch', 'scrap', 'dump'], answer: 0, explain: 'Rescind is the formal legal word for cancelling rules; the others are informal.', criteria: 'Selects formal register' });

// ------------------------------------------------------------------ answers
export function norm(s: string) {
  return s.toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:"()]/g, ' ').replace(/\s+/g, ' ').trim();
}
// British spelling is the standard taught, but a valid American spelling of the right word is never marked wrong
// in a typed answer (colour/color, organise/organize, centre/center, travelled/traveled ...).
const US_OR = /\b(col|fav|hon|hum|lab|neighb|behavi|flav|rum|harb|vap|od|arm|endeav|vig|rig|savi|sav|glam|clam|splend|tum|val|parl|ard|cand|rance)or(s|ed|ing|ite|ites|able|ful|hood|ly)?\b/g;
const US_ER = /\b(cent|theat|met|lit|fib|somb|spect|calib|lust|sab|manoeuv|manoeu|meag|reconnoit)er(s|ed)?\b/g;
const US_LL = /\b(trave|cance|labe|mode|fue|signa|tota|quarre|marve|dia|channe|counse|equa|jewe|leve|pane|pedd|shove|tunne|grove|duel|libe|rive)l(ed|ing|er|ers)\b/g;
const US_WORDS: Record<string, string> = { gray: 'grey', defense: 'defence', offense: 'offence', mom: 'mum', aluminum: 'aluminium', pajamas: 'pyjamas', plow: 'plough', mustache: 'moustache', skeptical: 'sceptical', catalog: 'catalogue', dialog: 'dialogue', enroll: 'enrol', fulfill: 'fulfil', skillful: 'skilful', judgment: 'judgement', analog: 'analogue' };
export function ukSpelling(s: string) {
  return s.replace(US_OR, (_m, a, b) => a + 'our' + (b || ''))
    .replace(US_ER, (_m, a, b) => a + 're' + (b ? (b === 'ed' ? 'd' : b) : ''))
    .replace(US_LL, (_m, a, b) => a + 'll' + b)
    .replace(/\b(\w{3,}?)(iz|yz)(e|es|ed|ing|ation|ations|er|ers)\b/g, (m, a, z, e) => /^(s|pr|se|cap|bapt)$/.test(a) || /(^|[^a-z])(size|prize|seize|capsize|baptize)/.test(m) ? m : a + (z === 'iz' ? 'is' : 'ys') + e)
    .replace(/\b[a-z]+\b/g, w => US_WORDS[w] || w);
}
export function isCorrect(item: { type: string; answer: number | string[] }, value: number | string | null): boolean {
  if (value === null || value === undefined || value === '') return false;
  if (typeof item.answer === 'number') return value === item.answer;
  const v = norm(String(value)), vUk = ukSpelling(v);
  return item.answer.some(a => { const n = norm(a); return n === v || ukSpelling(n) === vUk; });
}

// ------------------------------------------------------------------ adaptive engine
// Each level is decided with a sequential probability ratio test (SPRT): every answer
// adds evidence for "this level is mastered" (about 75% of non-guessed items right)
// versus "not mastered" (about 25%). Guessing is built in: a correct multiple-choice
// answer is weaker evidence than a correct typed answer. A level passes when the
// evidence crosses +A and fails at -A. Passing also needs non-negative evidence from
// vocabulary, reading or listening, so grammar alone cannot lift the level.
export interface PAns { qid: string; value: number | string | null; correct: boolean; skipped?: boolean; ms?: number }
export interface LevelEvidence { n: number; c: number; llr: number; llrOther: number; nOther: number; skills: Record<string, number>; correctSkills: Record<string, number> }
export type LevelStatus = 'pass' | 'fail' | 'open';
export const RULES = {
  start: 1,          // begin with A2 questions
  minItems: 18,      // keep collecting boundary evidence until at least this many answers
  maxItems: 35,      // hard stop for most learners (simulated: ~23 answers on average)
  maxItemsHigh: 40,  // once B2 is confirmed, up to 40: separating C1 from C2 needs more evidence
  mastered: 0.75,    // P(correct, not guessed) for a learner who has mastered the level
  notMastered: 0.25, // P(correct, not guessed) for a learner who has not
  threshold: 2.0,    // SPRT decision threshold (about 12% nominal error each way)
  margin: 0.8,       // extra evidence beyond the threshold for "high" confidence
  minPerLevel: 4     // no pass/fail on fewer answers at a level: two unlucky misses must not sink a strong learner
};
function guessRate(it: AItem) { return it.type === 'gap' ? 0 : 1 / ((it.options || []).length || 4); }
export function itemLlr(it: AItem, correct: boolean) {
  const g = guessRate(it);
  const p1 = g + (1 - g) * RULES.mastered, p0 = g + (1 - g) * RULES.notMastered;
  return correct ? Math.log(p1 / p0) : Math.log((1 - p1) / (1 - p0));
}
export function evidence(answers: PAns[]) {
  const ev: Record<Cefr, LevelEvidence> = {} as any;
  CEFR.forEach(l => ev[l] = { n: 0, c: 0, llr: 0, llrOther: 0, nOther: 0, skills: {}, correctSkills: {} });
  answers.forEach(a => {
    if (a.skipped) return;
    const it = BANK_BY_ID[a.qid]; if (!it) return;
    const e = ev[it.level], w = itemLlr(it, a.correct);
    e.n++; e.llr += w; e.skills[it.skill] = (e.skills[it.skill] || 0) + 1;
    if (it.skill !== 'grammar') { e.llrOther += w; e.nOther++; }
    if (a.correct) { e.c++; e.correctSkills[it.skill] = (e.correctSkills[it.skill] || 0) + 1; }
  });
  return ev;
}
export function levelStatus(e: LevelEvidence): LevelStatus {
  if (e.n < RULES.minPerLevel) return 'open';
  if (e.llr <= -RULES.threshold) return 'fail';
  if (e.llr >= RULES.threshold) {
    // grammar-only success is not enough: other skills must agree
    // at least three answers from reading, listening or vocabulary must agree
    if (e.nOther >= 3 && e.llrOther > 0) return 'pass';
    // other skills disagree: not a fail on its own (a few unlucky reading/listening misses), keep collecting
    return 'open';
  }
  return 'open';
}
export function bounds(answers: PAns[]) {
  const ev = evidence(answers);
  const st = CEFR.map(l => levelStatus(ev[l]));
  let floor = -1; st.forEach((s, i) => { if (s === 'pass') floor = Math.max(floor, i); });
  let ceil = 6; for (let i = 5; i > floor; i--) if (st[i] === 'fail') ceil = i;
  const contradictions = st.filter((s, i) => s === 'fail' && i < floor).length;
  return { ev, st, floor, ceil, contradictions };
}
export function maxItemsFor(answers: PAns[]) { return bounds(answers).floor >= 3 ? RULES.maxItemsHigh : RULES.maxItems; }
function scored(answers: PAns[]) { return answers.filter(a => !a.skipped).length; }
function available(level: number, used: Set<string>, hasAudio: boolean) {
  return BANK.some(i => i.level === CEFR[level] && !used.has(i.id) && (hasAudio || i.skill !== 'listening'));
}
// Level to probe next: one above the highest confirmed level; downwards when the
// starting level fails; at a found boundary, the side with weaker evidence.
export function targetLevel(answers: PAns[], hasAudio = true): number | null {
  const used = new Set(answers.map(a => a.qid));
  const { ev, st, floor, ceil } = bounds(answers);
  let t: number;
  if (floor === -1) {
    if (st[RULES.start] !== 'fail') t = RULES.start;
    else { t = -1; for (let i = RULES.start - 1; i >= 0; i--) if (st[i] !== 'fail') { t = i; break; } if (t === -1) return null; }
  } else if (floor === 5) {
    if (ev.C2.llr >= RULES.threshold + RULES.margin || !available(5, used, hasAudio)) return null;
    t = 5;
  } else if (floor + 1 < ceil) {
    t = floor + 1;
  } else {
    const lowM = ev[CEFR[floor]].llr - RULES.threshold, highM = -ev[CEFR[ceil]].llr - RULES.threshold;
    t = lowM <= highM ? floor : ceil;
    if (Math.min(lowM, highM) >= RULES.margin) return null;
  }
  if (available(t, used, hasAudio)) return t;
  // the level ran out of questions: try the neighbours that still matter
  for (const alt of [t + 1, t - 1]) if (alt >= 0 && alt <= 5 && alt > floor - 1 && alt < ceil + 1 && available(alt, used, hasAudio)) return alt;
  return null;
}
// Levels nearest the current boundary, closest first: where extra answers add the most evidence.
function boundaryLevels(answers: PAns[]): number[] {
  const { floor, ceil } = bounds(answers);
  const out: number[] = [];
  for (const l of [floor, ceil, ceil + 1, floor - 1, ceil + 2, floor - 2, ceil + 3, floor - 3, ceil + 4, floor - 4, ceil + 5]) if (l >= 0 && l <= 5 && !out.includes(l)) out.push(l);
  return out;
}
export function pickNextId(answers: PAns[], hasAudio = true): string | null {
  const used = new Set(answers.map(a => a.qid));
  let t = targetLevel(answers, hasAudio);
  // A decision reached on very few answers is not enough evidence (e.g. 2 misses at A2 + 2 at A1):
  // until RULES.minItems answers are in, keep asking questions at the boundary levels.
  // New answers update the evidence, so the adaptive search resumes if the picture changes.
  if (t === null && scored(answers) < RULES.minItems) {
    const alt = boundaryLevels(answers).find(l => available(l, used, hasAudio));
    t = alt === undefined ? null : alt;
  }
  if (t === null) return null;
  const last = answers.length ? BANK_BY_ID[answers[answers.length - 1].qid] : null;
  let pool = BANK.filter(i => i.level === CEFR[t] && !used.has(i.id) && (hasAudio || i.skill !== 'listening'));
  if (!pool.length) return null;
  // keep questions on the same passage or recording together
  if (last && last.group) { const same = pool.filter(i => i.group === last.group); if (same.length) return same[0].id; }
  const atLevel: Record<string, number> = {};
  answers.forEach(a => { const it = BANK_BY_ID[a.qid]; if (it && it.level === CEFR[t]) atLevel[it.skill] = (atLevel[it.skill] || 0) + 1; });
  // vary skills inside a level (grammar never twice in a row), middle difficulty first
  pool = pool.slice().sort((a, b) =>
    ((atLevel[a.skill] || 0) - (atLevel[b.skill] || 0)) * 10 +
    ((last && a.skill === last.skill ? 1 : 0) - (last && b.skill === last.skill ? 1 : 0)) * 6 +
    (Math.abs(a.difficulty - 2) - Math.abs(b.difficulty - 2)));
  return pool[0].id;
}
export function isDone(answers: PAns[], hasAudio = true): boolean {
  const n = scored(answers);
  const max = maxItemsFor(answers);
  if (n >= max || answers.length >= max + 8) return true;
  const next = pickNextId(answers, hasAudio);
  if (next === null) return true;
  if (n < RULES.minItems) return false;
  const { floor, ceil } = bounds(answers);
  const decided = floor === 5 || (floor === -1 && ceil === 0) || ceil === floor + 1;
  return decided && n >= RULES.minItems && targetLevel(answers, hasAudio) === null;
}

// ------------------------------------------------------------------ writing analysis (automatic estimate)
import { findErrors, findStyle, type Finding } from './grammar';
export interface WritingTask { id: string; band: [Cefr, Cefr]; title: string; prompt: string; minWords: number; maxWords: number; keywords: string[]; genre: 'message' | 'opinion' | 'essay' | 'letter' | 'report'; minutes: number }
export const PLACEMENT_WRITING: WritingTask[] = [
  { id: 'pw-low', band: ['A1', 'A2'], title: 'A short message', genre: 'message', minutes: 8, minWords: 30, maxWords: 60, keywords: ['party', 'birthday', 'saturday', 'sunday', 'time', 'come', 'at', 'house', 'flat', 'café', 'food', 'music'],
    prompt: 'Write a message (30–60 words) to a friend. Invite them to your birthday party. Say when and where it is, and what you will do there.' },
  { id: 'pw-mid', band: ['B1', 'B2'], title: 'An opinion paragraph', genre: 'opinion', minutes: 15, minWords: 100, maxWords: 160, keywords: ['online', 'classroom', 'teacher', 'students', 'prefer', 'because', 'learn', 'time', 'questions', 'home'],
    prompt: 'Some people prefer to study online, others in a classroom. Which do you prefer, and why? Give reasons and an example. Write 100–160 words.' },
  { id: 'pw-high', band: ['C1', 'C2'], title: 'A short argumentative essay', genre: 'essay', minutes: 25, minWords: 180, maxWords: 260, keywords: ['cars', 'city', 'centre', 'ban', 'traffic', 'pollution', 'business', 'transport', 'residents', 'access'],
    prompt: '"Cities should ban private cars from their centres." Discuss the advantages and disadvantages of this idea and give your own reasoned opinion. Write 180–260 words.' }
];
export function writingTaskFor(level: Cefr) {
  const i = CI(level);
  return PLACEMENT_WRITING[i <= 1 ? 0 : i <= 3 ? 1 : 2];
}
const LINKERS = ['however', 'therefore', 'although', 'though', 'moreover', 'furthermore', 'in addition', 'on the other hand', 'whereas', 'despite', 'nevertheless', 'consequently', 'as a result', 'for example', 'for instance', 'firstly', 'secondly', 'finally', 'in conclusion', 'because', 'since', 'so that', 'while', 'unless', 'even though', 'in contrast', 'similarly', 'overall', 'to sum up', 'besides', 'then', 'also', 'but', 'and', 'so'];
const ADVANCED_LINKERS = ['however', 'therefore', 'moreover', 'furthermore', 'whereas', 'nevertheless', 'consequently', 'in contrast', 'on the other hand', 'even though', 'despite', 'notwithstanding', 'admittedly', 'conversely'];
const COMPLEX = [/\b(which|who|whom|whose)\b/g, /\b(if|unless|provided that|as long as)\b/g, /\b(would|could|might|should) have\b/g, /\b(is|are|was|were|been|being|be) \w+(ed|en)\b/g, /\b(not only|rarely|seldom|hardly|no sooner)\b/g, /\b(although|even though|whereas|while)\b/g];
export interface Criterion { key: string; label: string; level: 'Limited' | 'Developing' | 'Adequate' | 'Strong'; note: string }
export interface WritingEval {
  taskId: string; words: number; sentences: number; paragraphs: number;
  criteria: Criterion[]; estimate: Cefr | null; range: string; confidence: 'low'; notes: string[];
  /** found by the rules in grammar.ts; results saved before December 2026 do not have them */
  errors: Finding[]; style: Finding[];
}
export function analyseWriting(text: string, task: WritingTask): WritingEval {
  const clean = text.trim();
  const words = (clean.match(/[A-Za-z’']+/g) || []).map(w => w.toLowerCase());
  const n = words.length;
  const sentences = Math.max(1, (clean.match(/[.!?]+(\s|$)/g) || []).length || (n ? 1 : 0));
  const paragraphs = clean ? clean.split(/\n\s*\n|\n/).filter(p => p.trim().length > 0).length : 0;
  const lower = ' ' + clean.toLowerCase().replace(/\s+/g, ' ') + ' ';
  const sample = words.slice(0, 150), uniq = new Set(sample).size;
  const ttr = sample.length ? uniq / sample.length : 0;
  const longRatio = n ? words.filter(w => w.length >= 8).length / n : 0;
  const linkers = LINKERS.filter(l => lower.includes(' ' + l + ' ') || lower.includes(' ' + l + ','));
  const adv = ADVANCED_LINKERS.filter(l => lower.includes(' ' + l));
  const complex = COMPLEX.reduce((k, re) => k + ((clean.toLowerCase().match(re) || []).length), 0);
  const avgLen = n / sentences;
  const kw = task.keywords.filter(k => lower.includes(k)).length;
  const errors = findErrors(clean), style = findStyle(clean, task.genre === 'essay' || task.genre === 'report');
  const errRate = n ? errors.length / n : 0;
  const notes: string[] = [];
  // Repeated sentences add no evidence: count only the words of distinct sentences for length rules.
  const sentList = clean.split(/(?<=[.!?])\s+|\n+/).map(s => s.toLowerCase().replace(/[^a-z0-9’' ]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(s => s.split(' ').length >= 3);
  const distinct = [...new Set(sentList)];
  const repeated = sentList.length - distinct.length;
  const nUnique = repeated > 0 ? distinct.reduce((k, s) => k + s.split(' ').length, 0) : n;
  if (repeated > 0) notes.push(`${repeated} sentence${repeated === 1 ? ' is' : 's are'} repeated. Repeated text is counted only once.`);
  const lvl = (x: number): Criterion['level'] => x >= 3 ? 'Strong' : x >= 2 ? 'Adequate' : x >= 1 ? 'Developing' : 'Limited';
  // Task response
  let tr = 0; if (nUnique >= task.minWords * 0.6) tr++; if (nUnique >= task.minWords) tr++; if (kw >= 3) tr++;
  if (task.genre !== 'message' && /\b(i think|i believe|in my (view|opinion)|i prefer|personally)\b/.test(lower)) tr = Math.min(3, tr + (tr >= 2 ? 0 : 1));
  if (n > task.maxWords * 1.4) { tr = Math.max(0, tr - 1); notes.push('The answer is much longer than required.'); }
  if (nUnique < task.minWords) notes.push(`Below the required length (${nUnique} of at least ${task.minWords} words). Short answers cannot show the full range of a level.`);
  // Coherence and cohesion
  let cc = 0; if (linkers.length >= 2) cc++; if (linkers.length >= 4 || adv.length >= 1) cc++; if ((task.genre === 'message' && sentences >= 3) || paragraphs >= 3 || (adv.length >= 2 && paragraphs >= 2)) cc++;
  // Lexical resource
  let lr = 0; if (ttr >= 0.45) lr++; if (ttr >= 0.55 && longRatio >= 0.08) lr++; if (ttr >= 0.6 && longRatio >= 0.14) lr++;
  // Grammatical range and accuracy
  let ga = 0; if (avgLen >= 7) ga++; if (complex >= 2 && avgLen >= 10) ga++; if (complex >= 5 && errRate < 0.02) ga++;
  if (errRate >= 0.04) { ga = Math.max(0, ga - 1); notes.push('Several basic mistakes were found. Correct them and check the text again.'); }
  const criteria: Criterion[] = [
    { key: 'task', label: 'Task Response', level: lvl(tr), note: nUnique >= task.minWords ? `${n} words; ${kw} of the key ideas from the task are mentioned.` : `Only ${nUnique} words${repeated ? ' once repeated sentences are counted once' : ''}; the task asks for at least ${task.minWords}.` },
    { key: 'coherence', label: 'Coherence and Cohesion', level: lvl(cc), note: `${linkers.length} linking words${adv.length ? ` (including ${adv.slice(0, 3).join(', ')})` : ''}; ${paragraphs} paragraph${paragraphs === 1 ? '' : 's'}.` },
    { key: 'lexis', label: 'Lexical Resource', level: lvl(lr), note: `Word variety ${Math.round(ttr * 100)}%; ${Math.round(longRatio * 100)}% longer words.` },
    { key: 'grammar', label: 'Grammatical Range and Accuracy', level: lvl(ga), note: `Average ${avgLen.toFixed(1)} words per sentence; ${complex} complex structures; ${errors.length ? `${errors.length} possible mistake${errors.length === 1 ? '' : 's'} found by the rules` : 'the rules found no common mistakes'}.` }
  ];
  // Map to a CEFR estimate inside the task's band. The task itself caps the estimate:
  // a 40-word message cannot demonstrate C1, and a weak essay can fall below the band.
  const total = tr + cc + lr + ga; // 0..12
  const lo = CI(task.band[0]), hi = CI(task.band[1]);
  // short everyday messages cannot show many complex features, so they need fewer points
  const hiNeed = task.genre === 'message' ? 6 : 9, loNeed = task.genre === 'message' ? 3 : 5;
  let est = nUnique < 15 ? -1 : total >= hiNeed ? hi : total >= loNeed ? lo : Math.max(0, lo - 1);
  if (est >= 0 && nUnique < task.minWords) est = Math.min(est, nUnique < task.minWords * 0.6 ? Math.max(0, lo - 1) : lo);
  // Far too short, or almost no measurable features, at B1 and above: give no level rather than a generous guess.
  if (est >= 0 && lo >= CI('B1') && (nUnique < task.minWords * 0.6 || total <= 2)) { est = -1; notes.push('Not enough evidence for a level yet. Write a complete answer of the required length; your teacher gives the final grade.'); }
  // counting features cannot separate C1 from C2: the automatic estimate stops at C1
  if (est > CI('C1')) { est = CI('C1'); notes.push('Automatic analysis cannot confirm C2; a teacher review is needed for the highest level.'); }
  const estimate = est >= 0 ? CEFR[est] : null;
  notes.push('Automatic estimate from countable features (length, linking words, word variety, sentence structure). The mistakes are found by fixed rules for common cases: this is not AI and not a complete grammar check, so a text without marks can still contain mistakes. A teacher judges meaning, accuracy and style.');
  return { taskId: task.id, words: n, sentences, paragraphs, criteria, estimate, range: estimate ? `around ${estimate}` : 'not enough evidence', confidence: 'low', notes, errors: errors.slice(0, 30), style: style.slice(0, 6) };
}

// ------------------------------------------------------------------ result
export interface SkillResult { level: Cefr | null; n: number; c: number; note: string }
export interface PlacementResult {
  v: 2; cefr: Cefr; belowA1: boolean;
  confidence: 'high' | 'medium' | 'low'; confidenceNote: string;
  nearNext: boolean;
  skills: Record<ASkill, SkillResult>;
  writing: WritingEval | null;
  byLevel: Record<Cefr, [number, number]>;
  strengths: string[]; weaknesses: string[];
  recommendations: string[]; limitations: string[];
  items: number; skippedListening: number;
}
export function skillLevel(answers: PAns[], skill: ASkill): SkillResult {
  const rel = answers.filter(a => !a.skipped && BANK_BY_ID[a.qid] && BANK_BY_ID[a.qid].skill === skill);
  const n = rel.length, c = rel.filter(a => a.correct).length;
  const name = ASKILL_LABEL[skill].toLowerCase();
  if (n < 3) return { level: null, n, c, note: n ? `Only ${n} ${name} question${n === 1 ? '' : 's'}: not enough evidence for a separate level.` : 'Not assessed in this attempt.' };
  // highest level where this skill was answered correctly at least once, with no
  // wrong answers at or below that level outweighing the correct ones
  let best = -1;
  for (let i = 0; i < 6; i++) {
    const at = rel.filter(a => CI(BANK_BY_ID[a.qid].level) === i);
    if (!at.length) continue;
    const okAt = at.filter(a => a.correct).length;
    const upTo = rel.filter(a => CI(BANK_BY_ID[a.qid].level) <= i), okUpTo = upTo.filter(a => a.correct).length;
    if (okAt / at.length >= 0.5 && okUpTo / upTo.length >= 0.6) best = i;
  }
  const level = best >= 0 ? CEFR[best] : 'A1';
  return { level, n, c, note: `${c} of ${n} correct${n < 5 ? '; limited evidence' : ''}.` };
}
export function computePlacement(answers: PAns[], writing: WritingEval | null): PlacementResult {
  const b = bounds(answers);
  const { ev, ceil, contradictions } = b;
  const n = scored(answers);
  // The test can stop (question limit or bank) while the next level is still open but clearly going well.
  // Then the next level is the better estimate, reported with low confidence.
  const up = b.floor + 1 <= 5 ? ev[CEFR[b.floor + 1]] : null;
  const leaning = !!up && b.floor + 1 < ceil && up.n >= 6 && up.llr > 0 && up.c / up.n >= 0.7;
  const floor = leaning ? b.floor + 1 : b.floor;
  const belowA1 = floor === -1;
  const cefr = CEFR[Math.max(0, floor)];
  const byLevel = Object.fromEntries(CEFR.map(l => [l, [ev[l].c, ev[l].n]])) as Record<Cefr, [number, number]>;
  const boundary = ceil === floor + 1 || floor === 5 || (floor === -1 && ceil === 0);
  const lowM = floor >= 0 ? ev[CEFR[floor]].llr - RULES.threshold : RULES.margin;
  const highM = ceil <= 5 ? -ev[CEFR[ceil]].llr - RULES.threshold : RULES.margin;
  let confidence: PlacementResult['confidence'] = 'low';
  let confidenceNote = '';
  if (boundary && !contradictions && Math.min(lowM, highM) >= RULES.margin) { confidence = 'high'; confidenceNote = ceil <= 5 ? `Your answers clearly separate ${floor >= 0 ? CEFR[floor] : 'pre-A1'} from ${CEFR[ceil]}.` : `Your answers clearly place you at ${CEFR[floor]}, the highest level this test measures.`; }
  else if (boundary && !contradictions) { confidence = 'medium'; confidenceNote = `The boundary between ${floor >= 0 ? CEFR[floor] : 'pre-A1'} and ${ceil <= 5 ? CEFR[ceil] : 'C2'} was found, but the evidence on one side is thin.`; }
  else { confidenceNote = contradictions ? 'Some answers contradict each other (a higher level passed, a lower level failed). A retake or a teacher check is advised.' : 'The test ended before the boundary between two levels was confirmed.'; }
  if (leaning) { confidence = 'low'; confidenceNote = `Most of your ${cefr} answers were correct, but the test ended before ${cefr} was fully confirmed.`; }
  if (belowA1) confidenceNote = `${confidence === 'low' ? '' : 'The test is fairly sure that '}A1 is not yet secure, so A1 is your starting point rather than a confirmed level.`.replace(/^A1/, 'A1');
  // Too few answers (the question bank ran out) can never give more than a rough estimate.
  const shortTest = n < RULES.minItems;
  if (shortTest) { confidence = 'low'; confidenceNote = `The test ended after only ${n} answers (at least ${RULES.minItems} are needed for a reliable estimate), so treat this level as a rough starting point and retake the test later.`; }
  const nextE = floor + 1 <= 5 ? ev[CEFR[floor + 1]] : null;
  const nearNext = !!nextE && nextE.n > 0 && nextE.c / nextE.n >= 0.5 && levelStatus(nextE) !== 'pass';
  const skills = Object.fromEntries((['grammar', 'vocab', 'reading', 'listening'] as ASkill[]).map(k => [k, skillLevel(answers, k)])) as Record<ASkill, SkillResult>;
  const skippedListening = answers.filter(a => a.skipped).length;
  if (skippedListening && skills.listening.n < 3) skills.listening = { ...skills.listening, note: 'Audio was not available or was skipped, so Listening was not assessed.' };
  // strengths and weaknesses by sub-skill, relative to the estimated level
  const subs: Record<string, [number, number, number]> = {};   // correct, total, highest level index
  answers.forEach(a => { if (a.skipped) return; const it = BANK_BY_ID[a.qid]; if (!it) return; const k = `${ASKILL_LABEL[it.skill]}: ${it.sub} (${it.level})`; subs[k] = subs[k] || [0, 0, 0]; subs[k][1]++; subs[k][2] = Math.max(subs[k][2], CI(it.level)); if (a.correct) subs[k][0]++; });
  // strengths: the hardest things answered correctly; weaknesses: misses at or below the estimated level first
  const strengths = Object.entries(subs).filter(([, [c, t]]) => c === t).sort((x, y) => y[1][2] - x[1][2]).map(([k]) => k).slice(0, 4);
  const lvl = Math.max(0, floor);
  const weaknesses = Object.entries(subs).filter(([, [c, t]]) => c / t < 0.5).sort((x, y) => (x[1][2] <= lvl + 1 ? 0 : 1) - (y[1][2] <= lvl + 1 ? 0 : 1) || x[1][2] - y[1][2]).map(([k]) => k).slice(0, 4);
  const rec: string[] = [];
  const order = (['reading', 'listening', 'grammar', 'vocab'] as ASkill[]).filter(k => skills[k].level && CI(skills[k].level as Cefr) < CI(cefr));
  if (order.includes('reading')) rec.push('Reading is below your overall level: practise Words in context in Learn → Reading.');
  if (order.includes('grammar')) rec.push('Grammar is below your overall level: work through the Writing (grammar) lessons in Learn.');
  if (order.includes('vocab')) rec.push('Vocabulary is holding you back: use Review daily to revisit the words you missed.');
  if (order.includes('listening')) rec.push('Listening is below your overall level: listen to short recordings daily and try the Listening mock exam.');
  if (writing && writing.estimate && CI(writing.estimate) < CI(cefr)) rec.push(`Your writing sample looks closer to ${writing.estimate}: practise the writing mock tasks and ask a teacher for feedback.`);
  rec.push(`Start with the ${cefr === 'C2' ? 'C1' : cefr} lessons in Learn, then take a mock exam to practise exam-style tasks.`);
  rec.push('Send a Speaking task to a teacher: speaking is not scored automatically.');
  const limitations = [
    'This is an estimate. LEVEL UP questions have expert-assigned difficulty but have not been statistically calibrated with real candidates.',
    'The overall level is based on grammar, vocabulary, reading and listening questions. Writing and Speaking are reported separately.',
    'Speaking is not assessed automatically. Only a teacher can give a Speaking score.'
  ];
  if (belowA1) limitations.unshift('Fewer than the required A1 answers were correct, so A1 is shown as a starting point rather than a confirmed level.');
  if (shortTest) limitations.unshift(`Only ${n} questions were answered; the estimate needs at least ${RULES.minItems}.`);
  return { v: 2, cefr, belowA1, confidence, confidenceNote, nearNext, skills, writing, byLevel, strengths, weaknesses, recommendations: rec, limitations, items: n, skippedListening };
}

// ------------------------------------------------------------------ vocabulary profile
// Which LEVEL UP topic words the learner used, grouped by the level where each word is first taught.
// It describes the words in this text only; it is not a measure of the learner's overall level.
export interface VocabProfile { found: Record<Cefr, string[]>; estimate: Cefr | null; suggest: string[]; unclear: string[] }
const IRREG: Record<string, string[]> = {
  go: ['went', 'gone', 'goes'], do: ['did', 'done', 'does'], have: ['had', 'has'], get: ['got', 'gotten'], take: ['took', 'taken'],
  make: ['made'], give: ['gave', 'given'], come: ['came'], bring: ['brought'], catch: ['caught'], fall: ['fell', 'fallen'],
  keep: ['kept'], feed: ['fed'], lose: ['lost'], win: ['won'], hold: ['held'], lend: ['lent'], draw: ['drew', 'drawn'],
  overcome: ['overcame'], run: ['ran'], set: ['set'], put: ['put'], cut: ['cut'], read: ['read'], spell: ['spelt'], drive: ['drove', 'driven'],
  ride: ['rode', 'ridden'], swim: ['swam', 'swum'], pay: ['paid'], buy: ['bought'], find: ['found'], begin: ['began', 'begun'],
  stick: ['stuck'], sleep: ['slept'], leave: ['left'], fly: ['flew', 'flown'], choose: ['chose', 'chosen'], speak: ['spoke', 'spoken'],
  undermine: ['undermined'], underpin: ['underpinned'], outweigh: ['outweighed'], split: ['split'], lay: ['laid'], sell: ['sold']
};
const VOWEL = /[aeiou]/;
// British spelling is taught; the common American spelling is also recognised.
function spellings(w: string): string[] {
  const out = new Set([w]);
  if (/our/.test(w) && !/^(our|four|hour|pour|tour|your|sour)/.test(w)) out.add(w.replace(/our/g, 'or'));
  if (/is(e|ed|es|ing|ation|ations)$/.test(w) && w.length > 5) out.add(w.replace(/is(e|ed|es|ing|ation|ations)$/, 'iz$1'));
  if (/yse$/.test(w)) out.add(w.replace(/yse$/, 'yze'));
  if (/[^aeiou]tre$/.test(w)) out.add(w.replace(/tre$/, 'ter'));
  if (w === 'practise') out.add('practice');
  if (w === 'grey') out.add('gray');
  if (w.includes('ageing')) out.add(w.replace('ageing', 'aging'));
  return [...out];
}
// Regular and common irregular forms of one word: plural, -s, -ed, -ing, comparative-free.
function forms(w: string): string[] {
  const out = new Set<string>();
  for (const b of spellings(w)) {
    out.add(b); out.add(b + 's'); (IRREG[b] || []).forEach(x => out.add(x));
    if (/(s|x|z|ch|sh|o)$/.test(b)) out.add(b + 'es');
    if (/[^aeiou]y$/.test(b)) { const st = b.slice(0, -1); out.add(st + 'ies'); out.add(st + 'ied'); out.add(b + 'ing'); }
    else if (/e$/.test(b)) { out.add(b + 'd'); out.add(b.slice(0, -1) + 'ing'); }
    else {
      out.add(b + 'ed'); out.add(b + 'ing');
      // travel → travelled / travelling (British) and traveled / traveling (American); stop → stopped
      if (/[^aeiou][aeiou][bdgklmnprt]$/.test(b) && VOWEL.test(b)) { const d = b + b.slice(-1); out.add(d + 'ed'); out.add(d + 'ing'); }
    }
  }
  return [...out];
}
const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// A phrase counts with any form of its first word (the verb in "give up") or its last word (the noun in "bus stop").
function phraseRe(p: string): RegExp {
  const t = p.split(' ');
  const alt = t.length === 1 ? forms(t[0]).map(esc)
    : [...forms(t[0]).map(f => [f, ...t.slice(1)].map(esc).join('\\s+')), [...t.slice(0, -1), ''].map(esc).join('\\s+') + '(?:' + forms(t[t.length - 1]).map(esc).join('|') + ')'];
  return new RegExp("(?:^|[^a-z'-])(?:" + alt.join('|') + ")(?![a-z'-])", 'i');
}
const VOCAB_RE: [Cefr, string, string, RegExp][] = CEFR.flatMap(l => Object.entries(VOCAB_BY_LEVEL[l]).flatMap(([topic, ws]) =>
  ws.map(w => [l, topic, w, phraseRe(w)] as [Cefr, string, string, RegExp])));
const SENSE_RE = SENSE_WORDS.map(sw => ({ ...sw, re: phraseRe(sw.word) }));
export function vocabProfile(text: string, level: Cefr, context = ''): VocabProfile {
  const t = ' ' + text.toLowerCase().replace(/[’]/g, "'") + ' ';
  const found = Object.fromEntries(CEFR.map(l => [l, [] as string[]])) as Record<Cefr, string[]>;
  const all = new Set<string>();
  // words with several meanings are handled below, sentence by sentence
  for (const [l, , w, re] of VOCAB_RE) if (!SENSE_SET.has(w) && re.test(t)) { found[l].push(w); all.add(w); }
  const unclear: string[] = [];
  const sentences = text.replace(/[’]/g, "'").split(/[.!?;:]+\s+|\n+/).filter(x => x.trim());
  for (const sw of SENSE_RE) {
    for (const sent of sentences) {
      if (!sw.re.test(' ' + sent + ' ')) continue;
      all.add(sw.word);
      const hits = sw.senses.filter(se => se.cues.some(c => c.test(sent)));
      if (hits.length === 1) { const label = `${sw.word} (${hits[0].meaning})`; if (!found[hits[0].level].includes(label)) found[hits[0].level].push(label); }
      else if (!unclear.includes(sw.word)) unclear.push(sw.word);
    }
  }
  // a word whose meaning was clear in one sentence is not also listed as unclear
  const clear = new Set(CEFR.flatMap(l => found[l]).map(x => x.split(' (')[0]));
  for (let i = unclear.length - 1; i >= 0; i--) if (clear.has(unclear[i])) unclear.splice(i, 1);
  // Only a level with at least two different words counts: one advanced word can be luck or copied from the task.
  let est = -1;
  for (let i = CEFR.length - 1; i >= 0 && est < 0; i--) if (found[CEFR[i]].length >= 2) est = i;
  // Suggestions: words of the learner's own level from the topic closest to this task and text.
  const STOP = new Set(['about', 'your', 'with', 'that', 'this', 'have', 'from', 'what', 'they', 'there', 'their', 'would', 'write', 'words', 'which', 'some', 'more', 'will', 'when', 'were', 'been', 'also', 'into', 'like',
    'friend', 'friends', 'time', 'make', 'think', 'online', 'people', 'good', 'other', 'english', 'level', 'example', 'give', 'reasons', 'should']);
  const cut = (w: string) => w.slice(0, 5);
  const ctxText = ' ' + (context + ' ' + text).toLowerCase() + ' ';
  const ctxWords = new Set(((context + ' ' + text).toLowerCase().match(/[a-z']{4,}/g) || []).filter(w => !STOP.has(w)).map(cut));
  const topics = Object.entries(VOCAB_BY_LEVEL[level]);
  const score = (id: string) => {
    const [title, words] = (TOPIC_KEYS[id] || '|').split('|');
    const set = (x: string) => new Set(x.split(' ').filter(w => w.length >= 4 && !STOP.has(w)).map(cut));
    const ti = set(title), wo = set(words); let n = 0;
    ctxWords.forEach(w => { n += ti.has(w) ? 3 : wo.has(w) ? 1 : 0; });
    // whole phrases from the topic that appear in the task ("get up", "have breakfast") are strong evidence
    for (const w of (VOCAB_BY_LEVEL[level][id] || [])) if (w.includes(' ') && ctxText.includes(w)) n += 2;
    return n;
  };
  // Opinion and argument topics are useful for any writing task: use them when no topic clearly matches.
  const general = (id: string) => /opinion|argument|debate|critical|discussion|essay/.test(id) ? 1 : 0;
  const ranked = topics.map(([id, ws]) => ({ id, ws, sc: score(id) })).sort((a, b) => b.sc - a.sc || general(b.id) - general(a.id) || a.id.localeCompare(b.id));
  if (ranked.length && ranked[0].sc < 2) ranked.sort((a, b) => general(b.id) - general(a.id) || b.sc - a.sc);
  const usable = (w: string) => !all.has(w) && w.split(' ').length <= 3;
  const suggest: string[] = [];
  const pick = (ws: string[], max = 6) => { for (const w of ws) if (suggest.length < max && usable(w) && !suggest.includes(w)) suggest.push(w); };
  // up to three words from each of the two closest topics, so one wrong guess does not fill the list
  if (ranked.length) pick(ranked[0].ws, 3);
  if (ranked.length > 1 && ranked[1].sc > 0) pick(ranked[1].ws, 6);
  if (ranked.length) pick(ranked[0].ws, 6);
  if (suggest.length < 6) { const flat = topics.flatMap(([, ws]) => ws); const k = text.length % Math.max(1, flat.length); pick([...flat.slice(k), ...flat.slice(0, k)]); }
  return { found, estimate: est >= 0 ? CEFR[est] : null, suggest: suggest.slice(0, 6), unclear };
}
