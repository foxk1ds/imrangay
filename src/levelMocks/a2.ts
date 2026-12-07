// LEVEL UP · A2 Level Mock Test. Original LEVEL UP material, not an official Cambridge or CEFR exam.
import type { LevelMock, TQ, TSkill } from '../topics/types';

type D = 1 | 2 | 3;
const mcq = (id: string, skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D): TQ => ({ id, skill, type: 'mcq', q, options, answer, explain, difficulty });
const gap = (id: string, skill: TSkill, q: string, answer: string[], explain: string, difficulty: D): TQ => ({ id, skill, type: 'gap', q, answer, explain, difficulty });
const ord = (id: string, skill: TSkill, q: string, words: string[], answer: string[], explain: string, difficulty: D): TQ => ({ id, skill, type: 'order', q, words, answer, explain, difficulty });
const err = (id: string, skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D): TQ => ({ id, skill, type: 'error', q, options, answer, explain, difficulty });

export const MOCK: LevelMock = {
  id: 'mock-a2',
  level: 'A2',
  title: 'A2 Level Mock Test · Everyday English',
  format: 'Practical everyday English: Use of English in short dialogues, real-world reading (notices, a ferry timetable, a short article), listening at a shop, station, hotel and restaurant plus public announcements, a 40–60 word email and a short everyday speaking test.',
  minutes: 50,
  parts: [
    {
      id: 'p1', skill: 'use',
      title: 'Part 1 · Use of English: short everyday dialogues',
      instructions: 'Read each short dialogue. Choose or type the word or words that best complete it.',
      questions: [
        mcq('mock-a2-p1-1', 'grammar', 'A: Where did you go last weekend? B: We ___ to the seaside.', ['went', 'go', 'goed', 'have gone'], 0, 'Last weekend = finished past → past simple went.', 1),
        mcq('mock-a2-p1-2', 'use', 'A: Could I have a glass of water, please? B: ___', ['Of course. Here you are.', 'Yes, you could have.', "No, I couldn't.", 'Yes, please.'], 0, 'The natural reply to a polite request is Of course / Here you are.', 1),
        mcq('mock-a2-p1-3', 'grammar', "A: Is the soup hot ___? B: Yes, it's perfect, thanks.", ['enough', 'too', 'very', 'much'], 0, 'adjective + enough = the right amount.', 2),
        mcq('mock-a2-p1-4', 'vocab', 'A: How much is a ___ ticket to Bath? B: £14 one way, or £22 if you want to come back today.', ['single', 'return', 'double', 'fare'], 0, 'One way = a single ticket.', 2),
        mcq('mock-a2-p1-5', 'grammar', 'A: How ___ money have we got left? B: About thirty euros.', ['much', 'many', 'any', 'lot'], 0, 'Money is uncountable → How much?', 1),
        gap('mock-a2-p1-6', 'grammar', "A: I've got a terrible toothache. B: You ___ see a dentist.", ['should', 'must', 'ought to', 'have to', 'need to'], 'Advice: should + base verb (must / have to are also possible).', 1),
        gap('mock-a2-p1-7', 'grammar', "A: The phone's ringing. B: Don't get up – I ___ answer it.", ["'ll", 'will', 'll'], "A decision made at the moment of speaking: I'll.", 2),
        mcq('mock-a2-p1-8', 'grammar', "A: Is Paris bigger than Lyon? B: Yes, it's the ___ city in France.", ['biggest', 'bigger', 'most big', 'more big'], 0, 'Superlative of big: the biggest.', 1),
        mcq('mock-a2-p1-9', 'grammar', 'A: Did you enjoy the film? B: Not really. It was ___ long – nearly three hours!', ['too', 'enough', 'so much', 'very much'], 0, 'too + adjective = more than you want.', 2),
        mcq('mock-a2-p1-10', 'vocab', 'A: Excuse me, which ___ does the Glasgow train leave from? B: Number 4.', ['platform', 'gate', 'stop', 'station'], 0, 'Trains leave from a platform.', 1),
        gap('mock-a2-p1-11', 'grammar', 'A: Have you ___ been to Ireland? B: No, never.', ['ever'], 'Have you ever + past participle? asks about experience.', 2),
        mcq('mock-a2-p1-12', 'grammar', 'A: What are you doing on Saturday? B: I ___ my cousins in Leeds.', ['am visiting', 'visits', 'visited', 'has visited'], 0, 'A fixed future arrangement → present continuous.', 3),
        err('mock-a2-p1-13', 'grammar', 'She speaks English very good because she lived in Canada.', ['She speaks', 'English', 'very good', 'because she lived'], 2, 'After a verb use the adverb: very well.', 2),
        ord('mock-a2-p1-14', 'grammar', 'Make a sentence.', ['We', 'have to', 'wear', 'a helmet', 'on the bike'], ['We have to wear a helmet on the bike'], 'have to + base verb = necessary.', 2),
      ],
    },
    {
      id: 'p2', skill: 'reading',
      title: 'Part 2A · Reading: notices and signs',
      instructions: 'Read the five notices (A–E). Answer the questions.',
      passage: 'A – SWIMMING POOL\nChildren under 8 must have an adult with them in the water.\n\nB – CAFÉ\nCard payments only. Sorry, we do not accept cash.\n\nC – STATION CAR PARK\nFree for the first hour. After that, £2 per hour. Pay at the machine before you return to your car.\n\nD – LIBRARY\nBooks are due back in three weeks. You can renew them online or by phone.\n\nE – PHARMACY\nClosed for lunch 1–2 p.m. If you need medicine urgently at this time, please go to the Bridge Street Pharmacy in the High Street.',
      questions: [
        mcq('mock-a2-p2-1', 'reading', 'A 6-year-old boy wants to swim. What does the pool notice say?', ["He can't swim here.", 'An adult must go in the water with him.', 'He must pay for a lesson.', 'He must wear a swimming hat.'], 1, 'Children under 8 must have an adult with them in the water.', 1),
        mcq('mock-a2-p2-2', 'reading', 'You only have coins and notes. Where is there a problem?', ['the café', 'the library', 'the swimming pool', 'the pharmacy'], 0, 'The café takes card payments only.', 1),
        mcq('mock-a2-p2-3', 'reading', 'You park at the station for three hours. How much do you pay?', ['£2', '£4', '£6', 'nothing'], 1, 'The first hour is free, then 2 hours × £2 = £4.', 3),
        mcq('mock-a2-p2-4', 'reading', 'You need your library books for longer. What can you do?', ['pay £2', 'renew them online or by phone', 'buy them', 'bring them back after one week'], 1, 'You can renew them online or by phone.', 1),
        mcq('mock-a2-p2-5', 'reading', 'It is 1.30 p.m. and you need medicine urgently. What should you do?', ['Wait inside the pharmacy.', 'Go to another pharmacy in the High Street.', 'Phone the library.', 'Come back at 1 p.m.'], 1, 'Between 1 and 2 p.m. go to the Bridge Street Pharmacy in the High Street.', 2),
      ],
    },
    {
      id: 'p3', skill: 'reading',
      title: 'Part 2B · Reading: a timetable',
      instructions: 'Read the ferry timetable. Answer the questions.',
      passage: 'ISLAND FERRY – Summer timetable (1 June – 30 September)\n\nKelby Harbour → Seal Island: 8.00, 10.30, 13.00, 15.30, 18.00\nSeal Island → Kelby Harbour: 9.15, 11.45, 14.15, 16.45, 19.15\n\nThe journey takes 45 minutes. There is no 8.00 ferry on Sundays.\n\nTickets: adults £12 return, children (5–15) £6 return, under-5s free. Bicycles £3. Dogs travel free but must stay on a lead.\n\nBuy tickets at the harbour office (opens 7.30) or on board. If the sea is too rough, ferries may be cancelled – please check our website before you travel.',
      questions: [
        mcq('mock-a2-p3-1', 'reading', 'What time is the first ferry to Seal Island on a Sunday?', ['8.00', '10.30', '9.15', '13.00'], 1, 'There is no 8.00 ferry on Sundays, so the first is 10.30.', 2),
        mcq('mock-a2-p3-2', 'reading', 'You catch the 13.00 ferry from Kelby Harbour. When do you arrive on Seal Island?', ['13.30', '13.45', '14.15', '14.00'], 1, 'The journey takes 45 minutes: 13.00 + 45 minutes = 13.45.', 2),
        mcq('mock-a2-p3-3', 'reading', 'Two adults and one 10-year-old child buy return tickets. How much do they pay?', ['£24', '£30', '£36', '£18'], 1, '£12 + £12 + £6 = £30.', 3),
        gap('mock-a2-p3-4', 'reading', 'Taking a bicycle on the ferry costs £___.', ['3', 'three'], 'Bicycles £3.', 1),
        mcq('mock-a2-p3-5', 'reading', 'Why might a ferry not sail?', ['bad weather at sea', 'not enough passengers', 'the captain is ill', 'the office is closed'], 0, 'If the sea is too rough, ferries may be cancelled.', 1),
      ],
    },
    {
      id: 'p4', skill: 'reading',
      title: 'Part 2C · Reading: a short article',
      instructions: 'Read the article from a local newspaper. Answer the questions.',
      passage: 'Don’t throw it away – fix it!\n\nOn the second Saturday of every month, the community centre in Fernley becomes a Repair Café. People bring broken things – lamps, toasters, bikes, clothes, even toys – and volunteers help them fix them for free.\n\nThe idea started three years ago, when Pat Holloway, a retired engineer, saw a neighbour throw a radio in the bin. “It only needed a new wire,” she says. “It took me five minutes to repair it.”\n\nNow there are about fifteen volunteers. Some are good with electrical things, and others can sew or fix bicycles. Visitors don’t have to pay, but many leave a little money for tea and cake, which local teenagers make.\n\nNot everything can be saved. “About seven out of ten things leave here working,” Pat says. “And people learn how to do it themselves next time.”\n\nThe café is open from 10 a.m. to 1 p.m. You don’t need to book, but come early – it’s very popular.',
      questions: [
        mcq('mock-a2-p4-1', 'reading', 'How often is the Repair Café open?', ['every Saturday', 'once a month', 'twice a month', 'every day'], 1, 'On the second Saturday of every month = once a month.', 2),
        mcq('mock-a2-p4-2', 'reading', 'Why did Pat start the Repair Café?', ['She lost her job.', 'A neighbour threw away something that was easy to fix.', 'Her own radio broke.', 'She wanted to sell old things.'], 1, 'Her neighbour threw away a radio that only needed a new wire.', 2),
        mcq('mock-a2-p4-3', 'reading', 'What do the volunteers do?', ['sell new things', 'help people repair broken things', 'teach at the local school', 'collect old radios'], 1, 'Volunteers help people fix their broken things.', 1),
        mcq('mock-a2-p4-4', 'reading', 'Who makes the cakes?', ['Pat', 'the volunteers', 'young people from the town', 'the visitors'], 2, 'Local teenagers make the cake.', 2),
        mcq('mock-a2-p4-5', 'reading', 'How many things are repaired successfully?', ['all of them', 'about 70%', 'about half', 'about fifteen'], 1, 'About seven out of ten = about 70%.', 3),
        gap('mock-a2-p4-6', 'reading', 'The Repair Café closes at ___.', ['1 p.m.', '1pm', '1', 'one', '1 pm', "one o'clock", '13.00'], 'It is open from 10 a.m. to 1 p.m.', 1),
      ],
    },
    {
      id: 'p5', skill: 'listening',
      title: 'Part 3A · Listening: four short conversations',
      instructions: 'Listen to four short conversations: at a shop, a station, a hotel and a restaurant. Answer the questions.',
      script: [
        { speaker: 'Narrator', accent: 'en-GB', text: 'Conversation one. At a clothes shop.' },
        { speaker: 'Assistant', accent: 'en-GB', text: 'Can I help you?' },
        { speaker: 'Customer', accent: 'en-GB', text: 'Yes, do you have these jeans in a smaller size? These are too big.' },
        { speaker: 'Assistant', accent: 'en-GB', text: "Sorry, that's the smallest we have in blue. We've got a size 10 in black." },
        { speaker: 'Customer', accent: 'en-GB', text: "OK, I'll try the black ones." },
        { speaker: 'Narrator', accent: 'en-GB', text: 'Conversation two. At a train station.' },
        { speaker: 'Traveller', accent: 'en-GB', text: 'Excuse me, is this the train to Cambridge?' },
        { speaker: 'Guard', accent: 'en-GB', text: 'No, this one goes to Norwich. The Cambridge train is on platform 9, and it leaves in five minutes.' },
        { speaker: 'Traveller', accent: 'en-GB', text: "Oh, thanks! I'd better run." },
        { speaker: 'Narrator', accent: 'en-GB', text: 'Conversation three. At a hotel reception.' },
        { speaker: 'Guest', accent: 'en-GB', text: "Hi, I'm in room 214. The shower isn't working." },
        { speaker: 'Receptionist', accent: 'en-GB', text: "I'm very sorry. I'll send someone up now. Or would you like to move to a different room?" },
        { speaker: 'Guest', accent: 'en-GB', text: "I'd prefer to move, please. I want to have a shower before dinner." },
        { speaker: 'Narrator', accent: 'en-GB', text: 'Conversation four. At a restaurant.' },
        { speaker: 'Waiter', accent: 'en-GB', text: 'Are you ready to order?' },
        { speaker: 'Diner', accent: 'en-GB', text: "Yes. I'd like the chicken salad, but without onions, please. And could we have some more bread?" },
        { speaker: 'Waiter', accent: 'en-GB', text: 'Of course. Anything to drink?' },
        { speaker: 'Diner', accent: 'en-GB', text: 'Just water for now, thanks.' },
      ],
      questions: [
        mcq('mock-a2-p5-1', 'listening', 'Conversation 1: What was wrong with the first jeans?', ['the colour', 'the size', 'the price', 'the length'], 1, 'They were too big.', 1),
        mcq('mock-a2-p5-2', 'listening', 'Conversation 1: What does the customer decide to do?', ['buy the blue jeans', 'try on a black pair', 'look for a bigger size', 'leave the shop'], 1, "I'll try the black ones.", 2),
        gap('mock-a2-p5-3', 'listening', 'Conversation 2: The Cambridge train leaves from platform ___.', ['9', 'nine'], 'The guard says platform 9.', 1),
        mcq('mock-a2-p5-4', 'listening', 'Conversation 3: What does the hotel guest choose?', ['someone to fix the shower now', 'a different room', 'dinner in the room', 'a refund'], 1, "I'd prefer to move, please.", 2),
        mcq('mock-a2-p5-5', 'listening', 'Conversation 4: What extra thing does the diner ask for?', ['more bread', 'onions', 'the menu', 'a coffee'], 0, 'Could we have some more bread?', 1),
        mcq('mock-a2-p5-6', 'listening', "Conversation 4: What doesn't the diner want in the salad?", ['chicken', 'onions', 'tomatoes', 'cheese'], 1, 'The chicken salad without onions.', 2),
      ],
    },
    {
      id: 'p6', skill: 'listening',
      title: 'Part 3B · Listening: announcements',
      instructions: 'Listen to two public announcements: one at a station and one in a supermarket. Answer the questions.',
      script: [
        { speaker: 'Station announcer', accent: 'en-GB', text: 'Good afternoon. This is an announcement for passengers on the 14.25 service to Bristol. This train is delayed by about twenty minutes because of a problem with the signals. It will now leave from platform 3, not platform 5. The café on platform 1 is open until 6 p.m.' },
        { speaker: 'Store announcer', accent: 'en-GB', text: 'Attention, shoppers. The store will close in fifteen minutes, at 8 p.m. Please take your items to the checkouts now. Today only, all fruit and vegetables are half price. Thank you for shopping with us.' },
      ],
      questions: [
        mcq('mock-a2-p6-1', 'listening', 'Why is the Bristol train late?', ['bad weather', 'a signal problem', 'there is no driver', 'the platform is busy'], 1, 'Because of a problem with the signals.', 1),
        gap('mock-a2-p6-2', 'listening', 'The Bristol train will now leave from platform ___.', ['3', 'three'], 'Platform 3, not platform 5.', 1),
        mcq('mock-a2-p6-3', 'listening', 'At about what time will the Bristol train leave?', ['14.05', '14.25', '14.45', '15.25'], 2, '14.25 + about 20 minutes = about 14.45.', 3),
        mcq('mock-a2-p6-4', 'listening', 'What time does the supermarket close?', ['7.45 p.m.', '8 p.m.', '8.15 p.m.', '6 p.m.'], 1, 'The store will close at 8 p.m.', 1),
        mcq('mock-a2-p6-5', 'listening', 'What is cheaper in the supermarket today?', ['bread', 'fruit and vegetables', 'drinks', 'everything'], 1, 'All fruit and vegetables are half price.', 2),
      ],
    },
  ],
  writing: [
    {
      id: 'mock-a2-w1',
      title: 'Writing · An email to a friend',
      prompt: 'Your friend Alex lives in another town. You are visiting Alex next weekend. Write an email to Alex (40–60 words). In your email:\n• say when you are arriving and how you are travelling\n• ask Alex to recommend a good place to eat\n• suggest one thing you can do together.',
      minWords: 40, maxWords: 60, minutes: 15,
      genre: 'message',
      keywords: ['arrive', 'arriving', 'train', 'bus', 'weekend', 'Saturday', 'Friday', 'restaurant', 'eat', 'café', 'together', 'meet', 'visit'],
      criteria: [
        'Content: all three points are covered (arrival time and transport, a question about a place to eat, a suggestion).',
        'Communicative achievement: friendly email to a friend, with a greeting and a closing (Hi Alex … See you soon).',
        'Organisation: ideas are linked with simple words such as and, but, because, so, then.',
        "Language: future forms (I'm arriving, I'm going to, I'll) and a question are mostly correct; common everyday words are spelled correctly; mistakes do not stop the reader understanding.",
      ],
    },
  ],
  speaking: [
    {
      id: 'mock-a2-s1',
      title: 'Speaking Part 1 · Everyday conversation',
      instructions: 'Answer each question in two or three sentences. Give a reason or an example where you can.',
      prepSeconds: 5, speakSeconds: 30,
      prompts: [
        'Where do you live, and what do you like about it?',
        'How do you usually travel to work or school?',
        'What did you do last weekend?',
        'What are you going to do this evening?',
        'What kind of food do you like to order in a restaurant?',
      ],
    },
    {
      id: 'mock-a2-s2',
      title: 'Speaking Part 2 · Describe a recent trip',
      instructions: 'Talk about a trip you took recently (a holiday, a day out or a visit to family). Use the points to help you. Speak for about one and a half minutes.',
      prepSeconds: 60, speakSeconds: 90,
      prompts: [
        'Where did you go, and how did you travel there?',
        'Where did you stay, and who did you go with?',
        'What did you do and see?',
        'What was the best part of the trip, and why?',
      ],
    },
    {
      id: 'mock-a2-s3',
      title: 'Speaking Part 3 · Describe a place',
      instructions: 'Describe a place you like in your town (a café, park, shop or market). Speak for about one minute.',
      prepSeconds: 45, speakSeconds: 60,
      prompts: [
        'What does the place look like?',
        'What can you do there, and how often do you go?',
        'Why do you like it? Is it better than other places near you?',
      ],
    },
  ],
};
