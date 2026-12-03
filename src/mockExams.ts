// =============================================================================
// LEVEL UP · Mock exams (IELTS-inspired practice, not official IELTS material).
// All passages, recordings (scripts read by the browser's speech engine), prompts
// and questions are original LEVEL UP content written in 2026.
// =============================================================================
import type { Cefr, Line, WritingTask } from './assessment';
import { seededShuffle } from './assessment';

export type MQType = 'mcq' | 'tfng' | 'heading' | 'match' | 'gap';
export interface MQ {
  id: string; type: MQType; q: string; options?: string[]; answer: number | string[];
  explain: string; sub: string; words?: number; // max words for gap answers
}
export interface MSection { id: string; title: string; instructions: string; passage?: string; paragraphs?: { label: string; text: string }[]; script?: Line[]; questions: MQ[] }
export interface MockExam {
  id: string; skill: 'reading' | 'listening' | 'writing' | 'speaking'; module: 'Academic' | 'General Training' | 'Both';
  title: string; target: [Cefr, Cefr]; minutes: number; summary: string;
  sections?: MSection[]; writing?: WritingTask[]; speaking?: SpeakingPart[];
  // raw-score bands → estimated CEFR for this exam (expert judgement, not calibrated)
  bands?: { min: number; level: Cefr | 'below' }[];
}
export interface SpeakingPart { id: string; title: string; instructions: string; prepSeconds: number; speakSeconds: number; prompts: { q: string; followUps: string[] }[]; cueCard?: { topic: string; points: string[] } }
const TFNG = ['True', 'False', 'Not Given'];
const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'];

// ------------------------------------------------------------------ Academic Reading
const NIGHT_HEADINGS = [
  'A measurable change in what people can see',
  'Why darkness matters for living things',
  'The surprising cost of wasted light',
  'Practical fixes that do not mean switching off',
  'A history of street lighting',
  'Objections from residents and businesses',
  'Why progress remains uneven'
];
export const ACADEMIC_READING: MockExam = {
  id: 'ar1', skill: 'reading', module: 'Academic', title: 'Academic Reading · The return of the night sky', target: ['B2', 'C1'], minutes: 20,
  summary: 'One long academic passage with matching headings, True / False / Not Given, sentence completion and multiple choice. 13 questions.',
  bands: [{ min: 11, level: 'C1' }, { min: 8, level: 'B2' }, { min: 5, level: 'B1' }, { min: 0, level: 'below' }],
  sections: [{
    id: 'ar1-s1', title: 'Reading passage', instructions: 'Read the passage and answer questions 1–13. Paragraphs are labelled A–F.',
    paragraphs: [
      { label: 'A', text: 'Two generations ago, most people living in towns could see the band of the Milky Way on a clear night. Today, according to satellite surveys, roughly a third of the world\'s population — and the large majority of people in Europe and North America — live under skies too bright for it to be visible at all. Volunteer counts of visible stars suggest that the problem is growing faster than satellite instruments can detect, partly because many sensors are blind to the blue-rich light emitted by modern LED lamps.' },
      { label: 'B', text: 'The loss is not merely aesthetic. Around half of all insect species are active at night, and many navigate by natural light sources. Artificial lighting draws them away from feeding and breeding grounds, often to their deaths, with knock-on effects for the birds and bats that feed on them. Migrating birds, too, are disoriented by brightly lit buildings, and young sea turtles may crawl inland towards illuminated roads instead of towards the sea. Even humans are affected: exposure to light late in the evening suppresses melatonin, a hormone that helps regulate sleep.' },
      { label: 'C', text: 'There is also an economic argument. Engineers estimate that between a fifth and a third of outdoor lighting is wasted, shining sideways or upwards rather than onto the ground where it is needed. The energy used to produce that light is paid for by taxpayers and businesses, and generating it adds to carbon emissions. Ironically, the switch to efficient LEDs has sometimes increased total light output: because lighting became cheaper to run, many authorities simply installed more of it.' },
      { label: 'D', text: 'Yet campaigners rarely call for darkness. Their proposals are modest: fully shielded fixtures that direct light downwards, warmer colours with less blue light, and timers or motion sensors that dim streets when they are empty. A small number of towns that have adopted such measures report energy savings of around forty per cent without any measurable rise in crime or road accidents, although researchers caution that such studies are still few and difficult to compare.' },
      { label: 'E', text: 'Not everyone is convinced. Some residents associate bright streets with safety and resist any reduction, whatever the statistics say. Shop owners worry that dimmer town centres will discourage evening visitors, and some sports clubs depend on floodlights. Local politicians, aware that a single accident on a darkened road could end a career, often prefer to leave existing lighting unchanged.' },
      { label: 'F', text: 'As a result, progress is patchy. A few regions have passed laws limiting light that escapes upwards, and a growing number of protected "dark sky" areas attract visitors keen to see the stars. Elsewhere, however, new developments continue to install lighting that ignores the guidance entirely. For now, whether a child grows up able to see the Milky Way depends less on the weather than on decisions made in planning offices.' }
    ],
    questions: [
      ...(['B', 'C', 'D', 'E'].map((p, k) => ({ id: `ar1-h${p}`, type: 'heading' as const, q: `Choose the correct heading for paragraph ${p}.`, options: NIGHT_HEADINGS.map((h, i) => `${ROMAN[i]}. ${h}`), answer: [1, 2, 3, 5][k], explain: ['Paragraph B describes effects on insects, birds, turtles and human sleep.', 'Paragraph C is about wasted energy and money.', 'Paragraph D lists shielding, warmer colours and timers.', 'Paragraph E describes resistance from residents, shops and politicians.'][k], sub: 'matching headings' }))),
      { id: 'ar1-t1', type: 'tfng', q: 'Satellite surveys may underestimate the growth of light pollution.', options: TFNG, answer: 0, explain: 'Paragraph A: the problem is growing faster than satellite instruments can detect.', sub: 'true / false / not given' },
      { id: 'ar1-t2', type: 'tfng', q: 'Switching to LED lamps has always reduced the total amount of outdoor light.', options: TFNG, answer: 1, explain: 'Paragraph C: it has sometimes increased total light output.', sub: 'true / false / not given' },
      { id: 'ar1-t3', type: 'tfng', q: 'Towns that dimmed their lighting saw crime rates fall.', options: TFNG, answer: 2, explain: 'Paragraph D reports no measurable rise in crime. It does not say whether crime fell, so the information is not given.', sub: 'true / false / not given' },
      { id: 'ar1-t4', type: 'tfng', q: 'Dark sky areas are mainly located in mountainous regions.', options: TFNG, answer: 2, explain: 'The passage does not say where dark sky areas are located.', sub: 'true / false / not given' },
      { id: 'ar1-g1', type: 'gap', q: 'Light late in the evening reduces the body\'s production of ______. (ONE WORD)', answer: ['melatonin'], explain: 'Paragraph B: light suppresses melatonin.', sub: 'sentence completion', words: 1 },
      { id: 'ar1-g2', type: 'gap', q: 'Campaigners recommend fixtures that are fully ______ so that light points downwards. (ONE WORD)', answer: ['shielded'], explain: 'Paragraph D: fully shielded fixtures.', sub: 'sentence completion', words: 1 },
      { id: 'ar1-g3', type: 'gap', q: 'Some politicians avoid change because one ______ on a dark road could harm their career. (ONE WORD)', answer: ['accident'], explain: 'Paragraph E: a single accident on a darkened road.', sub: 'sentence completion', words: 1 },
      { id: 'ar1-m1', type: 'mcq', q: 'What is the writer\'s main point in paragraph F?', options: ['The visibility of the night sky now depends largely on planning decisions.', 'Dark sky areas have solved the problem in most regions.', 'Weather is the main reason people cannot see the stars.', 'New developments always follow lighting guidance.'], answer: 0, explain: '"…depends less on the weather than on decisions made in planning offices."', sub: 'main idea' },
      { id: 'ar1-m2', type: 'mcq', q: 'Why does the writer describe the effect of LEDs as "ironic"?', options: ['A more efficient technology led to more light being used.', 'LEDs are more expensive than older lamps.', 'LEDs cannot be dimmed.', 'Satellites cannot detect LED light.'], answer: 0, explain: 'Efficiency made lighting cheaper, so authorities installed more of it.', sub: 'inference' }
    ]
  }]
};

// ------------------------------------------------------------------ General Training Reading
export const GT_READING: MockExam = {
  id: 'gr1', skill: 'reading', module: 'General Training', title: 'General Training Reading · Community centre and workplace', target: ['B1', 'B2'], minutes: 20,
  summary: 'Two everyday texts: matching information and True / False / Not Given, then summary completion. 11 questions.',
  bands: [{ min: 10, level: 'B2' }, { min: 7, level: 'B1' }, { min: 4, level: 'A2' }, { min: 0, level: 'below' }],
  sections: [
    {
      id: 'gr1-s1', title: 'Text 1 · Riverside Community Centre: spring courses', instructions: 'Read the course descriptions A–D. Which course is the right choice for each person? (Questions 1–4)',
      paragraphs: [
        { label: 'A', text: 'Digital Photography for Beginners. Six Tuesday evenings. Bring your own camera or smartphone. No experience needed; the final session is a walk through the old town to practise.' },
        { label: 'B', text: 'Conversational Spanish. Ten Saturday mornings. For people who already know basic phrases and want to speak more confidently. A free placement chat is held in the first week.' },
        { label: 'C', text: 'Healthy Cooking on a Budget. Four Thursday afternoons. All ingredients are provided, and the fee includes a printed recipe book. Suitable for vegetarians.' },
        { label: 'D', text: 'Small Business Bookkeeping. Eight Wednesday evenings. Learn to keep accounts and prepare simple tax returns. Participants need a laptop with spreadsheet software.' }
      ],
      questions: [
        { id: 'gr1-1', type: 'match', q: 'Mira wants to improve a language she has already started learning.', options: ['A', 'B', 'C', 'D'], answer: 1, explain: 'B is for people who already know basic phrases.', sub: 'matching information' },
        { id: 'gr1-2', type: 'match', q: 'Daniyar does not want to buy any materials for the course.', options: ['A', 'B', 'C', 'D'], answer: 2, explain: 'C: all ingredients are provided and the recipe book is included.', sub: 'matching information' },
        { id: 'gr1-3', type: 'match', q: 'Leila is only free in the afternoons on weekdays.', options: ['A', 'B', 'C', 'D'], answer: 2, explain: 'Only C runs on weekday afternoons (Thursday).', sub: 'matching information' },
        { id: 'gr1-4', type: 'match', q: 'Sam runs a café and needs help with financial records.', options: ['A', 'B', 'C', 'D'], answer: 3, explain: 'D teaches accounts and tax returns.', sub: 'matching information' }
      ]
    },
    {
      id: 'gr1-s2', title: 'Text 2 · Hybrid working policy', instructions: 'Read the policy and answer questions 5–11.',
      passage: 'From 1 September, staff may work from home for up to two days a week, provided their manager agrees and their role does not require them to be on site. Days at home must be agreed at least one week in advance and recorded in the shared calendar. Tuesdays are "team days", when everyone is expected in the office unless they are on leave.\n\nEmployees working from home must be available during core hours, 10:00 to 15:00, and must use the company VPN when accessing client files. The company will provide a laptop and, on request, a monitor; other equipment, such as desks and chairs, is the employee\'s responsibility. Staff who need specialist equipment for health reasons should speak to Human Resources, who will arrange an assessment.\n\nThe policy will be reviewed after six months, taking into account feedback from a staff survey.',
      questions: [
        { id: 'gr1-5', type: 'tfng', q: 'Any employee can work from home two days a week without asking.', options: TFNG, answer: 1, explain: 'It requires the manager\'s agreement and a suitable role.', sub: 'true / false / not given' },
        { id: 'gr1-6', type: 'tfng', q: 'Staff must come to the office on Tuesdays unless they are on leave.', options: TFNG, answer: 0, explain: 'Tuesdays are team days when everyone is expected in the office unless on leave.', sub: 'true / false / not given' },
        { id: 'gr1-7', type: 'tfng', q: 'The company will pay for employees\' home internet.', options: TFNG, answer: 2, explain: 'Internet costs are not mentioned.', sub: 'true / false / not given' },
        { id: 'gr1-8', type: 'tfng', q: 'Employees must buy their own office chairs for home.', options: TFNG, answer: 0, explain: 'Desks and chairs are the employee\'s responsibility.', sub: 'true / false / not given' },
        { id: 'gr1-9', type: 'gap', q: 'Summary: Days at home must be booked at least one ______ ahead. (ONE WORD)', answer: ['week'], explain: 'At least one week in advance.', sub: 'summary completion', words: 1 },
        { id: 'gr1-10', type: 'gap', q: 'Summary: When opening client files, staff must use the company ______. (ONE WORD)', answer: ['vpn'], explain: 'Must use the company VPN.', sub: 'summary completion', words: 1 },
        { id: 'gr1-11', type: 'gap', q: 'Summary: The policy will be checked after six months, using results from a staff ______. (ONE WORD)', answer: ['survey'], explain: 'Feedback from a staff survey.', sub: 'summary completion', words: 1 }
      ]
    }
  ]
};

// ------------------------------------------------------------------ Listening
export const LISTENING_TEST: MockExam = {
  id: 'li1', skill: 'listening', module: 'Both', title: 'Listening · Three recordings', target: ['B1', 'C1'], minutes: 25,
  summary: 'A phone booking (form completion), a short talk (multiple choice) and a discussion between two students (matching and multiple choice). British, American and Australian voices. 12 questions.',
  bands: [{ min: 11, level: 'C1' }, { min: 8, level: 'B2' }, { min: 5, level: 'B1' }, { min: 0, level: 'below' }],
  sections: [
    {
      id: 'li1-s1', title: 'Part 1 · Booking a course', instructions: 'Listen to a phone call and complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
      script: [
        { speaker: 'Receptionist', accent: 'en-GB', text: 'Good morning, Northgate Language School. How can I help?' },
        { speaker: 'Caller', accent: 'en-AU', text: "Hi. I'd like to book a place on the evening English course, the intermediate one." },
        { speaker: 'Receptionist', accent: 'en-GB', text: 'Of course. Can I take your surname, please?' },
        { speaker: 'Caller', accent: 'en-AU', text: "It's Kaliyeva. That's K, A, L, I, Y, E, V, A." },
        { speaker: 'Receptionist', accent: 'en-GB', text: 'Thank you. The intermediate group meets on Mondays and Wednesdays. The next course starts on the fourteenth of October.' },
        { speaker: 'Caller', accent: 'en-AU', text: "Great. And the price? The website said two hundred and twenty pounds, but that was last year's page, I think." },
        { speaker: 'Receptionist', accent: 'en-GB', text: "That's right, it's now two hundred and forty, including all books." },
        { speaker: 'Caller', accent: 'en-AU', text: "Fine. Oh, and I'd prefer to be contacted by text message rather than email, if that's possible." },
        { speaker: 'Receptionist', accent: 'en-GB', text: "No problem. We'll send the confirmation by text. And finally, how did you hear about us?" },
        { speaker: 'Caller', accent: 'en-AU', text: 'A colleague recommended you.' }
      ],
      questions: [
        { id: 'li1-1', type: 'gap', q: 'Surname: ______', answer: ['kaliyeva'], explain: 'Spelled K-A-L-I-Y-E-V-A.', sub: 'form completion (spelling)', words: 1 },
        { id: 'li1-2', type: 'gap', q: 'Classes on: Mondays and ______', answer: ['wednesdays', 'wednesday'], explain: 'Mondays and Wednesdays.', sub: 'form completion', words: 1 },
        { id: 'li1-3', type: 'gap', q: 'Start date: ______ October', answer: ['14', '14th', 'fourteenth', 'the fourteenth', 'the 14th'], explain: 'The fourteenth of October.', sub: 'form completion (date)', words: 2 },
        { id: 'li1-4', type: 'gap', q: 'Course fee: £______', answer: ['240', 'two hundred and forty', 'two hundred forty'], explain: 'It is now £240 — £220 was last year\'s price (a distractor).', sub: 'form completion (number, distractor)', words: 3 },
        { id: 'li1-5', type: 'gap', q: 'Preferred contact: ______', answer: ['text message', 'text', 'text messages', 'sms'], explain: 'By text message rather than email.', sub: 'form completion', words: 2 }
      ]
    },
    {
      id: 'li1-s2', title: 'Part 2 · A talk about a community garden', instructions: 'Listen to a talk and choose the correct answer.',
      script: [
        { speaker: 'Coordinator', accent: 'en-US', text: "Thanks for coming to the first volunteers' meeting for the Eastside Community Garden. Let me explain how things work." },
        { speaker: 'Coordinator', accent: 'en-US', text: 'The garden started three years ago on land that used to be a car park. The city still owns the land, but we have a ten-year agreement to use it, so the project is secure for now.' },
        { speaker: 'Coordinator', accent: 'en-US', text: "Volunteers usually work on Saturday mornings. You don't need any gardening experience. What we really need this season is people who can help with carpentry, because the raised beds built in the first year are starting to rot." },
        { speaker: 'Coordinator', accent: 'en-US', text: 'Most of the vegetables go to the food bank on Hill Street, although volunteers can take some home at the end of each session. And please, no pesticides of any kind. If you see pests, report them to me rather than dealing with them yourself.' }
      ],
      questions: [
        { id: 'li1-6', type: 'mcq', q: 'What does the speaker say about the land?', options: ['The garden can use it under a long-term agreement.', 'The volunteers bought it three years ago.', 'It will become a car park again next year.', 'Its future is uncertain.'], answer: 0, explain: 'The city owns it; there is a ten-year agreement.', sub: 'specific information' },
        { id: 'li1-7', type: 'mcq', q: 'What kind of help is most needed this season?', options: ['Repairing wooden structures', 'Planting vegetables', 'Teaching beginners', 'Working on weekday evenings'], answer: 0, explain: 'Carpentry, because the raised beds are starting to rot.', sub: 'main need (paraphrase)' },
        { id: 'li1-8', type: 'mcq', q: 'What should volunteers do if they find pests?', options: ['Tell the coordinator', 'Use a natural pesticide', 'Remove them by hand', 'Contact the food bank'], answer: 0, explain: '"Report them to me rather than dealing with them yourself."', sub: 'instructions' }
      ]
    },
    {
      id: 'li1-s3', title: 'Part 3 · Two students plan a presentation', instructions: 'Listen to two students discussing their project and answer the questions.',
      script: [
        { speaker: 'Aruzhan', accent: 'en-GB', text: "So, for the presentation on urban heat, I think we should start with the satellite maps. They're really striking." },
        { speaker: 'Ben', accent: 'en-US', text: "They are, but if we open with them, people won't know what they're looking at. I'd rather begin with a simple question — why is the city centre three degrees warmer than the suburbs?" },
        { speaker: 'Aruzhan', accent: 'en-GB', text: "Fair enough. Then the maps can answer it. What about the survey data? I'm not sure it adds much." },
        { speaker: 'Ben', accent: 'en-US', text: "I disagree. The survey shows that people in the hottest areas are the least able to afford air conditioning. That's the social angle the tutor asked for." },
        { speaker: 'Aruzhan', accent: 'en-GB', text: "Hmm, you're right, I'd forgotten that. OK, it stays. And the tree-planting case study?" },
        { speaker: 'Ben', accent: 'en-US', text: "That's our strongest evidence, so let's save it for the end, as the solution." },
        { speaker: 'Aruzhan', accent: 'en-GB', text: "Agreed. Although we should admit the trees take about fifteen years to make a real difference." }
      ],
      questions: [
        { id: 'li1-9', type: 'mcq', q: 'Why does Ben not want to start with the satellite maps?', options: ['The audience would not understand them without context.', 'They are not accurate enough.', 'They are too dull.', 'The tutor did not approve them.'], answer: 0, explain: '"People won\'t know what they\'re looking at."', sub: 'speaker reasoning' },
        { id: 'li1-10', type: 'mcq', q: 'How does Aruzhan feel about the survey data by the end of the discussion?', options: ['She agrees it should be included.', 'She still thinks it adds little.', 'She wants to replace it with the maps.', 'She thinks it should come first.'], answer: 0, explain: '"You\'re right… OK, it stays."', sub: 'change of opinion' },
        { id: 'li1-11', type: 'mcq', q: 'Where will the tree-planting case study appear?', options: ['At the end, as a solution', 'At the beginning', 'Straight after the maps', 'It will be left out'], answer: 0, explain: '"Let\'s save it for the end, as the solution."', sub: 'organisation' },
        { id: 'li1-12', type: 'mcq', q: 'What limitation of tree planting does Aruzhan mention?', options: ['It takes many years to have a real effect.', 'It is too expensive for the city.', 'Trees increase humidity.', 'Residents oppose it.'], answer: 0, explain: 'About fifteen years to make a real difference.', sub: 'detail / qualification' }
      ]
    }
  ]
};

// ------------------------------------------------------------------ Writing
export const WRITING_ACADEMIC: MockExam = {
  id: 'wa2', skill: 'writing', module: 'Academic', title: 'Writing · Academic essay (Task 2 style)', target: ['B2', 'C2'], minutes: 40,
  summary: 'An argumentative essay of at least 250 words, assessed on four criteria. Automatic estimate only.',
  writing: [{ id: 'wa2-1', band: ['B2', 'C1'], title: 'Essay', genre: 'essay', minutes: 40, minWords: 250, maxWords: 360,
    keywords: ['university', 'free', 'education', 'government', 'students', 'tax', 'cost', 'society', 'access', 'debt', 'quality', 'fees'],
    prompt: 'Some people believe that university education should be free for all students and paid for by the government. Others think that students should pay at least part of the cost themselves.\n\nDiscuss both views and give your own opinion. Give reasons for your answer and include relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.' }]
};
export const WRITING_GENERAL: MockExam = {
  id: 'wg1', skill: 'writing', module: 'General Training', title: 'Writing · Letter (General Training Task 1 style)', target: ['B1', 'B2'], minutes: 20,
  summary: 'A semi-formal letter of at least 150 words with three points to cover. Automatic estimate only.',
  writing: [{ id: 'wg1-1', band: ['B1', 'B2'], title: 'Letter', genre: 'letter', minutes: 20, minWords: 150, maxWords: 220,
    keywords: ['dear', 'neighbour', 'noise', 'night', 'work', 'suggest', 'weekend', 'hours', 'sleep', 'regards', 'thank'],
    prompt: 'Your new neighbour often plays loud music late at night, and this is affecting your sleep and your work.\n\nWrite a letter to your neighbour. In your letter:\n• introduce yourself\n• explain how the noise is affecting you\n• suggest a solution\n\nWrite at least 150 words. Begin your letter: Dear neighbour,' }]
};

// ------------------------------------------------------------------ Speaking
export const SPEAKING_TEST: MockExam = {
  id: 'sp1', skill: 'speaking', module: 'Both', title: 'Speaking · Structured interview', target: ['A2', 'C2'], minutes: 14,
  summary: 'Three parts: personal questions, a long turn with one minute to prepare, and a discussion. Practise aloud; a teacher gives the score.',
  speaking: [
    { id: 'sp1-p1', title: 'Part 1 · Introduction and interview', instructions: 'Answer each question in two to four sentences. Give a reason or an example.', prepSeconds: 0, speakSeconds: 30, prompts: [
      { q: 'Where do you live, and what do you like about the area?', followUps: ['Has it changed in recent years?'] },
      { q: 'How do you usually spend your weekends?', followUps: ['Did you spend them differently as a child?'] },
      { q: 'What kind of music do you enjoy?', followUps: ['Do you prefer listening alone or with other people? Why?'] },
      { q: 'How often do you use public transport?', followUps: ['What would make it more convenient for you?'] }
    ] },
    { id: 'sp1-p2', title: 'Part 2 · Long turn', instructions: 'You have one minute to prepare. Then speak for up to two minutes. You may make notes.', prepSeconds: 60, speakSeconds: 120, prompts: [
      { q: 'Describe a skill you learned outside school.', followUps: ['Do you still use this skill today?'] }
    ], cueCard: { topic: 'Describe a skill you learned outside school.', points: ['what the skill is', 'who or what helped you learn it', 'how long it took', 'and explain why this skill is important to you'] } },
    { id: 'sp1-p3', title: 'Part 3 · Discussion', instructions: 'Give extended answers: state a view, explain it, give an example and consider another side.', prepSeconds: 0, speakSeconds: 60, prompts: [
      { q: 'Which skills do you think schools should teach that they do not teach today?', followUps: ['Who should decide what is taught — teachers, parents or governments?'] },
      { q: 'Is it easier to learn new skills now than it was for your parents\' generation?', followUps: ['What are the risks of learning only from online videos?'] },
      { q: 'Some people say practical skills are becoming less valuable because of automation. Do you agree?', followUps: ['Which jobs do you think will be hardest to automate, and why?'] }
    ] }
  ]
};

export const MOCK_EXAMS: MockExam[] = [ACADEMIC_READING, GT_READING, LISTENING_TEST, WRITING_ACADEMIC, WRITING_GENERAL, SPEAKING_TEST];
// shuffle multiple-choice options (headings, matching and True/False/Not Given keep their order)
MOCK_EXAMS.forEach(e => (e.sections || []).forEach(sec => sec.questions.forEach(q => {
  if (q.type !== 'mcq' || !q.options || typeof q.answer !== 'number') return;
  const { items, order } = seededShuffle(q.options, q.id);
  q.answer = order.indexOf(q.answer); q.options = items;
})));
export const SPEAKING_CRITERIA = ['Fluency and Coherence', 'Lexical Resource', 'Grammatical Range and Accuracy', 'Pronunciation'];
export function questionsOf(e: MockExam) { return (e.sections || []).flatMap(s => s.questions); }
export function bandFor(e: MockExam, score: number): Cefr | 'below' | null {
  if (!e.bands) return null;
  for (const b of e.bands) if (score >= b.min) return b.level;
  return 'below';
}
