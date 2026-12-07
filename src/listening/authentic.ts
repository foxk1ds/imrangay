// LEVEL UP · authentic listening: real recordings by human speakers, one per CEFR level.
// Media is NOT copied into LEVEL UP. VOA files are public-domain and played from VOA's own servers; BBC and TED videos
// are played only through YouTube's official embedded player. Every question below is original LEVEL UP material,
// written from the publisher's own transcript (linked in `transcriptUrl`). Checked for availability: 2026-12-07.
import type { Cefr } from '../assessment';
import type { TQ } from '../topics/types';

export interface AuthenticListening {
  id: string;
  level: Cefr;
  title: string;
  series: string;
  publisher: 'VOA Learning English' | 'BBC Learning English' | 'TED';
  speakers: string;          // who speaks, with accent
  minutes: number;           // approximate length
  kind: 'audio' | 'youtube';
  src?: string;              // kind 'audio': direct public-domain MP3
  youtubeId?: string;        // kind 'youtube': official channel upload (embedding allowed, checked with YouTube oEmbed)
  sourceUrl: string;         // the publisher's page for this recording
  transcriptUrl: string;
  licence: string;           // short statement of why LEVEL UP may use it this way
  before: string;            // what to listen for
  questions: TQ[];
}

const L = (id: string, level: Cefr) => (k: number, q: Omit<TQ, 'id' | 'skill'>): TQ => ({ id: `real-${id}-${k}`, skill: 'listening', ...q } as TQ);

const a1 = L('a1', 'A1'), a2 = L('a2', 'A2'), b1 = L('b1', 'B1'), b2 = L('b2', 'B2'), c1 = L('c1', 'C1'), c2 = L('c2', 'C2');

export const AUTHENTIC: AuthenticListening[] = [
  {
    id: 'real-a1', level: 'A1', title: 'Hello, I’m Anna!', series: 'Let’s Learn English · Level 1, Lesson 2', publisher: 'VOA Learning English',
    speakers: 'Anna, Pete and Jonathan · American English, slow and clear', minutes: 1, kind: 'audio',
    src: 'https://voa-audio.voanews.eu/vle/2016/02/10/56246d7b-5fa4-42d2-90b0-d403e6b46227_hq.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello/3113733.html',
    transcriptUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello/3113733.html',
    licence: 'Public domain (VOA Learning English: “texts, MP3s, photos and videos are in the public domain”). Credit: learningenglish.voanews.com.',
    before: 'Anna meets a neighbour in her new building. Listen for names, apartment numbers and what Anna must do.',
    questions: [
      a1(1, { type: 'mcq', q: 'Where is Anna from?', options: ['a small town', 'a big city', 'Washington, D.C.'], answer: 0, explain: 'Anna says she is from a small town; she is new to D.C.', difficulty: 1 }),
      a1(2, { type: 'mcq', q: 'Which apartment is Jonathan in?', options: ['B4', 'C2', 'D7'], answer: 0, explain: 'Jonathan: “I am in apartment B4.”', difficulty: 1 }),
      a1(3, { type: 'gap', q: 'Anna lives in apartment ___.', answer: ['C2', 'C 2', 'C-2'], explain: 'Anna: “I am in apartment C2.”', difficulty: 2 }),
      a1(4, { type: 'gap', q: 'Anna’s roommate is called ___.', answer: ['Marsha'], explain: 'Anna says Marsha is her roommate.', difficulty: 2 }),
      a1(5, { type: 'mcq', q: 'What does Jonathan say about Marsha?', options: ['She is nice.', 'She is new to D.C.', 'She is at home.'], answer: 0, explain: 'Jonathan knows Marsha and says she is nice.', difficulty: 1 }),
      a1(6, { type: 'mcq', q: 'What does Pete tell Anna to do?', options: ['call Marsha at work', 'meet Jonathan later', 'wait in apartment D7'], answer: 0, explain: 'Pete: remember to call Marsha at work and tell her you are here.', difficulty: 2 })
    ]
  },
  {
    id: 'real-a2', level: 'A2', title: 'The Interview', series: 'Let’s Learn English · Level 2, Lesson 2', publisher: 'VOA Learning English',
    speakers: 'Anna, Pete, Ms. Weaver and Professor Bot · American English, clear', minutes: 4, kind: 'audio',
    src: 'https://voa-audio.voanews.eu/vle/2017/09/05/676d9800-cee0-4a59-9e79-b9378e0061ad_hq.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-2/3960471.html',
    transcriptUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-2/3960471.html',
    licence: 'Public domain (VOA Learning English). Credit: learningenglish.voanews.com.',
    before: 'Anna’s boss gives her a new job, and Anna finds someone for a job interview. Listen for reasons, times and results.',
    questions: [
      a2(1, { type: 'mcq', q: 'What is Anna’s new assignment?', options: ['to go back to hosting and reporting', 'to report traffic from a helicopter', 'to find new office workers'], answer: 0, explain: 'Ms. Weaver wants Anna to go back to hosting and reporting (Anna jokes that she does not want the helicopter).', difficulty: 1 }),
      a2(2, { type: 'mcq', q: 'What kind of partner does Ms. Weaver want for Anna?', options: ['someone very different from her', 'someone cheerful like her', 'someone with a lot of experience'], answer: 0, explain: 'Anna is a cheerful “people person”, so her partner should be someone who isn’t.', difficulty: 2 }),
      a2(3, { type: 'mcq', q: 'Why doesn’t Pete have much time when he meets Anna?', options: ['He is looking for work.', 'He is writing a book.', 'He has an interview that day.'], answer: 0, explain: 'Pete: “I’m busy looking for work.”', difficulty: 1 }),
      a2(4, { type: 'gap', q: 'Pete’s interview is tomorrow morning at ___ a.m.', answer: ['10', 'ten', '10:00', '10.00'], explain: 'Anna: “Your interview is tomorrow morning at 10 am.”', difficulty: 2 }),
      a2(5, { type: 'mcq', q: 'Which work is Pete most proud of?', options: ['a book he wrote alone in a cabin', 'a talk show he hosted', 'a crossword puzzle he made'], answer: 0, explain: 'He spent two months alone in a cabin writing a book — “the best two months of my life”.', difficulty: 2 }),
      a2(6, { type: 'mcq', q: 'What is the result of the interview?', options: ['Pete gets the job.', 'Pete does not get the job.', 'Ms. Weaver will decide next week.'], answer: 0, explain: 'She calls him grumpy and not good with people — and he gets the job.', difficulty: 3 })
    ]
  },
  {
    id: 'real-b1', level: 'B1', title: 'Why sitting is bad for health', series: '6 Minute English · 4 April 2024', publisher: 'BBC Learning English',
    speakers: 'Phil and Georgie (presenters) with Professor Charlotte Edwardson · British English, natural pace', minutes: 6, kind: 'youtube',
    youtubeId: 'DsQMLrPdLf8',
    sourceUrl: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240404',
    transcriptUrl: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240404',
    licence: 'BBC copyright. Played only through YouTube’s official embedded player from the BBC Learning English channel (embedding enabled by the BBC). Nothing is downloaded or re-hosted.',
    before: 'Two presenters discuss how much time we spend sitting and what it does to the body. Listen for numbers, reasons and advice.',
    questions: [
      b1(1, { type: 'mcq', q: 'How does Phil get exercise?', options: ['He rides his bike at the weekend.', 'He goes to the gym after work.', 'He walks to the office every day.'], answer: 0, explain: 'Phil rides his bike at the weekend but admits he sits a lot.', difficulty: 1 }),
      b1(2, { type: 'mcq', q: 'According to Professor Edwardson, why does sitting reduce blood circulation?', options: ['We stop using the largest muscles, in our legs.', 'Chairs press on our blood vessels.', 'We breathe more slowly when we sit.'], answer: 0, explain: 'The large leg muscles are not used, muscle activity goes down, and circulation reduces.', difficulty: 2 }),
      b1(3, { type: 'gap', q: 'The body uses ___% more energy when standing than when sitting.', answer: ['20', 'twenty'], explain: 'Standing uses 20% more energy than sitting; walking uses 92% more.', difficulty: 2 }),
      b1(4, { type: 'mcq', q: 'What does “swimming against the tide” mean in the programme?', options: ['doing the opposite of what most people do', 'exercising in difficult conditions', 'giving up when something is hard'], answer: 0, explain: 'If you swim against the tide, you do the opposite of what most people are doing.', difficulty: 2 }),
      b1(5, { type: 'mcq', q: 'What simple advice does Phil give?', options: ['Break up 30 minutes or more of sitting with a few minutes of movement.', 'Stand for at least half of every meeting.', 'Exercise for one hour after work.'], answer: 0, explain: 'Break up periods of sitting of 30 minutes or more, and sit for less than half of your waking hours.', difficulty: 2 }),
      b1(6, { type: 'gap', q: 'On average, British adults spend ___ hours a day sitting down.', answer: ['9', 'nine'], explain: 'Phil guessed 7, but the answer is 9 hours — about 60% of waking life.', difficulty: 3 })
    ]
  },
  {
    id: 'real-b2', level: 'B2', title: 'Call centres: Are you talking to AI?', series: '6 Minute English · 19 December 2024', publisher: 'BBC Learning English',
    speakers: 'Phil and Pippa (presenters) with Mylene Cabalona, call-centre union leader · British and Filipino English', minutes: 6, kind: 'youtube',
    youtubeId: 'KB4Mn5XHdMc',
    sourceUrl: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241219',
    transcriptUrl: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241219',
    licence: 'BBC copyright. Played only through YouTube’s official embedded player from the BBC Learning English channel (embedding enabled by the BBC). Nothing is downloaded or re-hosted.',
    before: 'A programme about artificial intelligence in call centres, with an interview recorded by the BBC World Service. Listen for opinions, evidence and attitudes.',
    questions: [
      b2(1, { type: 'mcq', q: 'Why is AI a particular worry in countries like India and the Philippines?', options: ['Call-centre jobs are a big part of their economies.', 'Their call centres use older technology.', 'Customers there prefer to speak to machines.'], answer: 0, explain: 'Pippa explains that call-centre jobs make up a big part of the economy there.', difficulty: 1 }),
      b2(2, { type: 'mcq', q: 'Who is Mylene Cabalona?', options: ['the president of a call-centre workers’ union', 'a researcher who studies AI', 'a manager at a technology company'], answer: 0, explain: 'She is president of the call-centre workers’ union, BIEN.', difficulty: 1 }),
      b2(3, { type: 'mcq', q: 'What makes Mylene’s difficult calls even more stressful?', options: ['An AI system monitors her conversations.', 'She has to answer in several languages.', 'Each call has a strict time limit.'], answer: 0, explain: 'While she calms angry customers, she is being monitored by an AI.', difficulty: 2 }),
      b2(4, { type: 'gap', q: 'The study Mylene mentions says about ___% of workers could be displaced by AI.', answer: ['27', 'twenty-seven', 'twenty seven'], explain: 'About 300,000 workers, or around 27%.', difficulty: 2 }),
      b2(5, { type: 'mcq', q: 'Why does Mylene think AI will never fully replace humans?', options: ['It cannot show empathy.', 'It makes too many mistakes.', 'Customers cannot understand it.'], answer: 0, explain: 'She says AI is not empathetic; people are more compassionate.', difficulty: 2 }),
      b2(6, { type: 'mcq', q: 'Why, according to Pippa, does Mylene often say “you know”?', options: ['It is a filler that gives her time to think.', 'She wants the listener to agree with her.', 'She is quoting the AI system.'], answer: 0, explain: 'Filler words like “you know”, “um” and “ah” give the speaker time to think or show uncertainty.', difficulty: 3 })
    ]
  },
  {
    id: 'real-c1', level: 'C1', title: 'How to speak so that people want to listen', series: 'TED Talk · Julian Treasure (2013)', publisher: 'TED',
    speakers: 'Julian Treasure, sound and communication expert · British English, conference talk', minutes: 10, kind: 'youtube',
    youtubeId: 'eIho2S0ZahI',
    sourceUrl: 'https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen',
    transcriptUrl: 'https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen/transcript',
    licence: 'TED Talks are released under CC BY-NC-ND 4.0. Played unchanged through YouTube’s official embedded player from the TED channel, with credit. Nothing is downloaded or re-hosted.',
    before: 'A public talk with humour and audience participation. Listen for the speaker’s argument, the meaning of new terms and his attitude.',
    questions: [
      c1(1, { type: 'mcq', q: 'When Treasure calls complaining “the national art of the U.K.”, he is…', options: ['criticising a common habit with humour', 'praising British honesty', 'describing a serious national problem'], answer: 0, explain: 'He jokes that complaining is a national sport, then calls it “viral misery”.', difficulty: 1 }),
      c1(2, { type: 'mcq', q: 'What does he mean by “dogmatism”?', options: ['confusing facts with opinions', 'refusing to listen to others', 'repeating the same story'], answer: 0, explain: 'He defines dogmatism as the confusion of facts with opinions.', difficulty: 2 }),
      c1(3, { type: 'mcq', q: 'What is his view of absolute honesty?', options: ['It should be tempered with love.', 'It is the most important cornerstone.', 'It makes people stop listening.'], answer: 0, explain: '“Absolute honesty may not be what we want … Tempered with love, honesty is a great thing.”', difficulty: 2 }),
      c1(4, { type: 'mcq', q: 'Why, according to Treasure, do we vote for politicians with lower voices?', options: ['We associate depth with power and authority.', 'Low voices are easier to hear in a crowd.', 'Lower voices sound more honest.'], answer: 0, explain: 'We associate depth with power and with authority.', difficulty: 2 }),
      c1(5, { type: 'mcq', q: 'What is “sodcasting”?', options: ['imposing your sound on people around you carelessly', 'speaking in a monotone', 'ending statements as if they were questions'], answer: 0, explain: 'Broadcasting your sound carelessly and inconsiderately to everyone nearby.', difficulty: 3 }),
      c1(6, { type: 'mcq', q: 'Why does he object to “repetitive prosody”?', options: ['It limits how much meaning you can communicate.', 'It makes the speaker sound too excited.', 'It is difficult to learn.'], answer: 0, explain: 'Ending every statement like a question restricts your ability to communicate through prosody.', difficulty: 3 }),
      c1(7, { type: 'gap', q: 'If he could do only one vocal warm-up, he would choose “the ___”.', answer: ['siren'], explain: 'The pros call it the siren: from a high “we” to a low “aw”.', difficulty: 2 })
    ]
  },
  {
    id: 'real-c2', level: 'C2', title: 'The happy secret to better work', series: 'TED Talk · Shawn Achor (2011)', publisher: 'TED',
    speakers: 'Shawn Achor, psychologist · American English, fast and full of irony', minutes: 12, kind: 'youtube',
    youtubeId: 'fLJsdqxnZb0',
    sourceUrl: 'https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work',
    transcriptUrl: 'https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work/transcript',
    licence: 'TED Talks are released under CC BY-NC-ND 4.0. Played unchanged through YouTube’s official embedded player from the TED channel, with credit. Nothing is downloaded or re-hosted.',
    before: 'A fast, humorous talk built on irony and understatement. Listen for what the speaker really means, not only what he says.',
    questions: [
      c2(1, { type: 'mcq', q: 'Why did seven-year-old Shawn tell his sister she was a unicorn?', options: ['to stop her crying and waking their parents', 'to make her feel proud of her fall', 'to start a new game'], answer: 0, explain: 'He wanted to avert a cry that would wake his parents — and get him into trouble.', difficulty: 1 }),
      c2(2, { type: 'mcq', q: 'When he says he can “just delete that dot” because it is “messing up my data”, he is…', options: ['mocking researchers who remove inconvenient results', 'explaining a correct statistical method', 'admitting a mistake in his own study'], answer: 0, explain: 'Irony: he criticises the habit of eliminating outliers to fit a line.', difficulty: 2 }),
      c2(3, { type: 'mcq', q: 'What does he mean by “the cult of the average”?', options: ['science designs answers around the average person', 'people try too hard to be different', 'schools reward only the best students'], answer: 0, explain: 'Studying only the average tailors classes and answers to the average, so we remain average.', difficulty: 2 }),
      c2(4, { type: 'gap', q: 'Knowing everything about your external world predicts only ___% of your long-term happiness.', answer: ['10', 'ten'], explain: '10% — the other 90% depends on how your brain processes the world.', difficulty: 2 }),
      c2(5, { type: 'mcq', q: 'Why does he call the school’s wellness week a “sickness week”?', options: ['It focused only on problems, not on positive factors.', 'Many students were ill that week.', 'The talks were too long and tiring.'], answer: 0, explain: 'Every evening was about a problem; “the absence of disease is not health”.', difficulty: 3 }),
      c2(6, { type: 'mcq', q: 'What is wrong with the formula “work harder → success → happiness”?', options: ['Each success moves the goalposts, so happiness is never reached.', 'Hard work does not lead to success.', 'Happiness makes people lazy.'], answer: 0, explain: 'After each success the target changes, pushing happiness “over the cognitive horizon”.', difficulty: 3 }),
      c2(7, { type: 'gap', q: 'A brain at positive is ___% more productive than at negative, neutral or stressed.', answer: ['31', 'thirty-one', 'thirty one'], explain: '31% more productive; 37% better at sales; doctors 19% faster and more accurate.', difficulty: 2 })
    ]
  }
];
