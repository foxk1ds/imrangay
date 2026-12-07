// LEVEL UP · B1 Mock Test. Original LEVEL UP material, written 2026.
// A practice test in an everyday-English format. It is not an official Cambridge, IELTS or CEFR exam.
import type { LevelMock, TQ } from '../topics/types';

type K = TQ['skill'];
type D = 1 | 2 | 3;
const mcq = (id: string, skill: K, difficulty: D, q: string, options: string[], answer: number, explain: string): TQ => ({ id, skill, type: 'mcq', q, options, answer, explain, difficulty });
const gap = (id: string, skill: K, difficulty: D, q: string, answer: string[], explain: string): TQ => ({ id, skill, type: 'gap', q, answer, explain, difficulty });

const PLACES = ['Riverside Cooking School', 'Café Lumo', 'Hillside Walking Club', 'The Green Room', 'City Language Exchange', 'Bike & Go'];

export const MOCK: LevelMock = {
  id: 'mock-b1',
  level: 'B1',
  title: 'B1 Mock Test · Everyday independent English',
  format: 'Six auto-marked parts on everyday topics – Use of English (multiple-choice cloze and open gaps), Reading (an informal article and matching short ads and reviews), Listening (a radio interview and a longer conversation, focusing on opinions and reasons) – plus a 100–140-word email and a two-part speaking test.',
  minutes: 60,
  parts: [
    {
      id: 'p1', skill: 'use',
      title: 'Part 1 · Use of English: multiple-choice cloze',
      instructions: 'Sofia has written an email to her friend Jo. Read each sentence from the email and choose the word or phrase that best fills the gap.',
      passage: "Hi Jo,\n\nI'm sorry I (1) ___ written for so long! We moved here in March, and at first I (2) ___ know anyone. Luckily, my neighbour, (3) ___ is also from Spain, invited me to a party, and now I have a few friends.\n\nThe rent is very expensive. (4) ___, the city is full of free things to do. I've (5) ___ up yoga at a studio near my flat, and I go every Monday.\n\nIf you (6) ___ here by train, I'll meet you at the station. You (7) ___ bring a coat – it's warm in August. I'm really looking (8) ___ to seeing you!\n\nLove,\nSofia",
      questions: [
        mcq('mock-b1-p1-1', 'grammar', 1, "Gap 1: I'm sorry I ___ written for so long!", ["didn't", "haven't", "wasn't", "hadn't"], 1, 'For so long connects the past to now: present perfect, haven\'t written.'),
        mcq('mock-b1-p1-2', 'grammar', 1, 'Gap 2: We moved here in March, and at first I ___ know anyone.', ["haven't", "don't", "didn't", "wasn't"], 2, 'A finished past situation (at first, in March): past simple, didn\'t know.'),
        mcq('mock-b1-p1-3', 'grammar', 1, 'Gap 3: Luckily, my neighbour, ___ is also from Spain, invited me to a party.', ['which', 'who', 'where', 'what'], 1, 'Who is used for people.'),
        mcq('mock-b1-p1-4', 'grammar', 2, 'Gap 4: The rent is very expensive. ___, the city is full of free things to do.', ['Although', 'Because', 'However', 'So'], 2, 'However starts a new sentence and shows contrast, followed by a comma.'),
        mcq('mock-b1-p1-5', 'vocab', 2, "Gap 5: I've ___ up yoga at a studio near my flat.", ['made', 'taken', 'got', 'put'], 1, 'Take up = start a new hobby.'),
        mcq('mock-b1-p1-6', 'grammar', 2, "Gap 6: If you ___ here by train, I'll meet you at the station.", ['will come', 'came', 'come', 'coming'], 2, "First conditional: If + present simple, will …"),
        mcq('mock-b1-p1-7', 'grammar', 3, "Gap 7: You ___ bring a coat – it's warm in August.", ["mustn't", "don't have to", 'have to', "can't"], 1, "It is not necessary (because it is warm): don't have to."),
        mcq('mock-b1-p1-8', 'vocab', 2, "Gap 8: I'm really looking ___ to seeing you!", ['after', 'up', 'forward', 'out'], 2, 'Look forward to + -ing = feel happy about something that will happen.')
      ]
    },
    {
      id: 'p2', skill: 'use',
      title: 'Part 2 · Use of English: open gaps',
      instructions: 'Write ONE word in each gap.',
      questions: [
        gap('mock-b1-p2-1', 'grammar', 1, 'I have lived in this town ___ 2019.', ['since'], 'Since + a point in time with the present perfect.'),
        gap('mock-b1-p2-2', 'grammar', 2, 'The old bridge ___ built over a hundred years ago.', ['was'], 'Past simple passive: was built.'),
        gap('mock-b1-p2-3', 'vocab', 2, 'She asked me to help with the party, but I was too busy, so I turned her ___.', ['down'], 'Turn someone down = say no to them.'),
        gap('mock-b1-p2-4', 'grammar', 2, "I'm not very good ___ remembering people's names.", ['at'], 'Good at + -ing.'),
        gap('mock-b1-p2-5', 'grammar', 2, 'When I arrived, my friends ___ waiting for me outside the cinema.', ['were'], 'Past continuous for an action in progress: were waiting.'),
        gap('mock-b1-p2-6', 'grammar', 3, 'If I ___ more money, I would travel around the world.', ['had'], 'Second conditional: If + past simple, would …')
      ]
    },
    {
      id: 'p3', skill: 'reading',
      title: 'Part 3 · Reading: an informal article',
      instructions: 'Read the article and answer the questions. Think about the main idea, the details and the writer\'s opinion.',
      passage: "The year I said yes\n\nTwo years ago I was stuck in a routine. I went to work, came home, ate dinner in front of the TV and went to bed. My weekends were the same. When friends invited me anywhere, I usually made an excuse. Then, on New Year's Eve, my sister challenged me: for twelve months, I had to say yes to every invitation, unless it was dangerous or too expensive.\n\nThe first few weeks were uncomfortable. A colleague asked me to join her salsa class, and I spent the whole evening stepping on people's feet. A neighbour invited me to help at the community garden on Saturday mornings, which meant getting up at seven. I nearly gave up in February, when I agreed to give a short talk at a local book club and was so nervous that I couldn't sleep the night before.\n\nBut slowly, things changed. I discovered that I actually enjoy gardening, and I now grow most of my own vegetables. Through the book club I met Hana, who has become one of my closest friends. And although I'm still a terrible dancer, I go to salsa every Thursday because the people are so friendly.\n\nNot everything was positive. By the summer I was exhausted, because I had no free evenings at all. I learned that saying yes to everything isn't healthy either; sometimes you need a quiet night at home.\n\nWould I recommend it? Yes, but with a small change. Instead of saying yes to everything, try saying yes to one new thing every month. You'll be surprised how much your life can change when you stop making excuses.",
      questions: [
        mcq('mock-b1-p3-1', 'reading', 2, 'What is the article mainly about?', ["how the writer learnt to dance salsa and grow vegetables","how accepting more invitations changed the writer's life","why the writer decided to spend more quiet nights at home","how the writer's sister helped them make new friends"], 1, 'The whole article describes a year of saying yes and its effects.'),
        mcq('mock-b1-p3-2', 'reading', 1, 'Why did the writer start the challenge?', ['A doctor suggested it.', 'The writer lost a job.', 'The writer\'s sister dared them to.', 'A friend was doing the same thing.'], 2, 'My sister challenged me.'),
        mcq('mock-b1-p3-3', 'reading', 2, 'What happened in February?', ['The writer almost stopped after a stressful experience.', 'The writer met Hana.', 'The writer started gardening.', 'The writer gave up salsa.'], 0, 'I nearly gave up in February, when I agreed to give a short talk … and was so nervous I couldn\'t sleep.'),
        mcq('mock-b1-p3-4', 'reading', 2, 'Why does the writer still go to salsa classes?', ["The writer has become a good dancer.","The other people there are very nice.","The classes are free.","Hana, who became a close friend, goes to the classes too."], 1, 'Although I\'m still a terrible dancer, I go … because the people are so friendly.'),
        mcq('mock-b1-p3-5', 'reading', 3, 'What problem did the challenge cause?', ['The writer spent too much money.', 'The writer lost old friends.', 'The writer had no time to rest.', 'The writer had to work at weekends.'], 2, 'By the summer I was exhausted, because I had no free evenings at all.'),
        mcq('mock-b1-p3-6', 'reading', 3, 'What is the writer\'s final advice?', ['Say yes to everything for a whole year.', 'Avoid invitations if you are tired.', 'Try one new activity each month.', 'Join a book club.'], 2, 'Try saying yes to one new thing every month.')
      ]
    },
    {
      id: 'p4', skill: 'reading',
      title: 'Part 4 · Reading: short ads and reviews',
      instructions: 'Read the six short texts. Then decide which place or service would be best for each person.',
      passage: "Riverside Cooking School\nEvening classes for complete beginners. Learn to make five simple, healthy dinners in five weeks. Small groups (max. 8). Tuesdays 7–9 pm. All ingredients included.\n\nCafé Lumo (review)\nGreat coffee and the best cakes in town, but it's tiny and always packed at weekends. Come on a weekday morning if you want a seat, peace and quiet and fast wi-fi.\n\nHillside Walking Club\nA friendly group for all ages. Easy 8 km walks every Sunday, followed by lunch at a country pub. Bring boots and a waterproof jacket. Your first walk is free.\n\nThe Green Room (review)\nThis vegetarian restaurant isn't cheap, but it's perfect for a special occasion. If you mention a birthday when you book, the staff will even make a cake.\n\nCity Language Exchange\nWant to practise a language without paying? Meet native speakers every Friday evening in the library café. Half the time in English, half in your language.\n\nBike & Go (review)\nThe bikes are in good condition, and you can book online and pay by the hour. Child seats are available, but only if you reserve them at least a day before.",
      questions: [
        mcq('mock-b1-p4-1', 'reading', 1, 'Marco wants to improve his Spanish but cannot afford lessons.', PLACES, 4, 'City Language Exchange is free and has native speakers.'),
        mcq('mock-b1-p4-2', 'reading', 2, 'Ines needs a calm place where she can work on her laptop on a Wednesday morning.', PLACES, 1, 'Café Lumo is quiet with fast wi-fi on weekday mornings.'),
        mcq('mock-b1-p4-3', 'reading', 2, 'The Tanaka family want to go cycling with their four-year-old son next Saturday.', PLACES, 5, 'Bike & Go has child seats if you book a day before.'),
        mcq('mock-b1-p4-4', 'reading', 1, "Oliver has never cooked anything and wants to learn to make healthy meals after work.", PLACES, 0, 'Riverside Cooking School: evening classes for complete beginners, healthy dinners.'),
        mcq('mock-b1-p4-5', 'reading', 2, "Ruth, who doesn't eat meat, is planning a special meal for her mother's seventieth birthday.", PLACES, 3, 'The Green Room is vegetarian, good for special occasions, and makes birthday cakes.'),
        mcq('mock-b1-p4-6', 'reading', 3, 'Sam has just moved to the area and wants to meet new people and keep fit at weekends.', PLACES, 2, 'Hillside Walking Club: a friendly group, exercise every Sunday.')
      ]
    },
    {
      id: 'p5', skill: 'listening',
      title: 'Part 5 · Listening: a radio interview',
      instructions: 'Listen to an interview with a woman who runs a food van. Answer the questions. You can listen twice.',
      script: [
        { speaker: 'Interviewer', accent: 'en-GB', text: 'My guest today is Jess Owens, who left her job in banking three years ago to start a food van. Jess, why did you make such a big change?' },
        { speaker: 'Jess', accent: 'en-GB', text: "Honestly, I was bored. The money was good, but I was sitting in front of a screen for ten hours a day. Cooking was the only thing that really made me happy, so I thought, why not do it for a living?" },
        { speaker: 'Interviewer', accent: 'en-GB', text: 'Was it difficult at the beginning?' },
        { speaker: 'Jess', accent: 'en-GB', text: "Very. I'd never run a business before. In the first winter I nearly closed, because hardly anyone wants to stand outside eating noodles when it's freezing. What saved me was offices. I started delivering lunches to companies on cold days, and that's still about forty per cent of my income." },
        { speaker: 'Interviewer', accent: 'en-GB', text: 'Why a van and not a restaurant?' },
        { speaker: 'Jess', accent: 'en-GB', text: "A restaurant costs a fortune to rent, and if the location's wrong, you're stuck. With a van, if a place doesn't work, I just drive somewhere else. And I love going to festivals in the summer." },
        { speaker: 'Interviewer', accent: 'en-GB', text: 'What advice would you give someone thinking of doing the same?' },
        { speaker: 'Jess', accent: 'en-GB', text: "Keep your old job part-time for the first year, if you can. I didn't, and I lost a lot of sleep worrying about money. And test your recipes on real customers, not just your friends. Friends are far too polite!" }
      ],
      questions: [
        mcq('mock-b1-p5-1', 'listening', 1, 'Why did Jess leave her job in banking?', ['The pay was too low.', 'She did not find it interesting.', 'She lost her job.', 'She wanted to travel.'], 1, 'I was bored … sitting in front of a screen for ten hours a day.'),
        mcq('mock-b1-p5-2', 'listening', 2, 'Why did Jess almost close the business in the first winter?', ["Her van broke down on a freezing day.","Offices stopped ordering lunches from her.","Few people wanted to eat outside in the cold.","She was worrying about money so much that she could not sleep."], 2, "Hardly anyone wants to stand outside eating noodles when it's freezing."),
        mcq('mock-b1-p5-3', 'listening', 2, 'What helped the business to survive?', ['taking food to offices', 'opening a small restaurant', 'cooking at festivals', 'selling cheaper food'], 0, 'She started delivering lunches to companies on cold days.'),
        gap('mock-b1-p5-4', 'listening', 2, 'Office deliveries now bring in about ___ per cent of her income.', ['forty', '40'], "That's still about forty per cent of my income."),
        mcq('mock-b1-p5-5', 'listening', 3, 'What is the main reason Jess prefers a van to a restaurant?', ["She can change location if business is bad.","Vans are easier to clean.","She does not enjoy working indoors and prefers being at festivals.","Customers prefer vans."], 0, "If a place doesn't work, I just drive somewhere else – and a restaurant costs a fortune to rent."),
        mcq('mock-b1-p5-6', 'listening', 3, 'Why does Jess say people should not test recipes only on friends?', ["Friends do not usually like trying new food.","Friends will not give honest opinions.","Friends expect to get the food for free.","Friends usually live too far away to help."], 1, 'Friends are far too polite – they will not tell you the truth.')
      ]
    },
    {
      id: 'p6', skill: 'listening',
      title: 'Part 6 · Listening: a longer conversation',
      instructions: 'Listen to two friends planning a birthday weekend for another friend. Answer the questions. You can listen twice.',
      script: [
        { speaker: 'Chloe', accent: 'en-GB', text: "So, have you thought about Mia's birthday weekend? We need to decide soon." },
        { speaker: 'Ben', accent: 'en-GB', text: "I have. I think we should go camping in the national park. It hardly costs anything, and Mia loves being outdoors." },
        { speaker: 'Chloe', accent: 'en-GB', text: "She does, but it'll be October. If it rains all weekend, we'll be miserable in a tent." },
        { speaker: 'Ben', accent: 'en-GB', text: "Fair point. What's your idea, then?" },
        { speaker: 'Chloe', accent: 'en-GB', text: "A city break. We could take the train to Edinburgh. There's a food festival on that weekend, and Mia's always saying she'd love to go." },
        { speaker: 'Ben', accent: 'en-GB', text: 'Hotels there are really expensive during festivals, though. Last time I looked, a room was over two hundred pounds a night.' },
        { speaker: 'Chloe', accent: 'en-GB', text: "We don't have to stay in a hotel. My cousin has a flat there, and she's away that weekend. She said we could use it." },
        { speaker: 'Ben', accent: 'en-GB', text: 'Really? That changes everything. How many people can sleep there?' },
        { speaker: 'Chloe', accent: 'en-GB', text: "Four, if two people don't mind sharing the sofa bed." },
        { speaker: 'Ben', accent: 'en-GB', text: "Perfect, that's exactly us. I'll book the train tickets tonight, before the prices go up. Can you check with your cousin which dates are OK?" },
        { speaker: 'Chloe', accent: 'en-GB', text: "Sure. And let's keep it a surprise. Not a word to Mia!" }
      ],
      questions: [
        mcq('mock-b1-p6-1', 'listening', 1, 'Why does Ben first suggest camping?', ['It is cheap and Mia enjoys nature.', 'He has a new tent.', 'The national park is near Edinburgh.', 'Chloe loves camping.'], 0, 'It hardly costs anything, and Mia loves being outdoors.'),
        mcq('mock-b1-p6-2', 'listening', 2, 'What worries Chloe about camping?', ['the cost', 'the weather', 'the long journey', 'wild animals'], 1, "If it rains all weekend, we'll be miserable in a tent."),
        mcq('mock-b1-p6-3', 'listening', 2, 'Why does Chloe think Mia would like Edinburgh?', ["Mia has a cousin with a flat there.","Mia loves travelling by train.","Mia often says she wants to go to the festival.","Mia prefers cities to being outdoors."], 2, "Mia's always saying she'd love to go."),
        mcq('mock-b1-p6-4', 'listening', 2, 'What is Ben\'s worry about the city break?', ["There is nothing to do.","The train is too slow.","Accommodation costs a lot.","The festival tickets will probably be sold out by October."], 2, 'Hotels are really expensive during festivals.'),
        mcq('mock-b1-p6-5', 'listening', 2, 'Where will the friends stay?', ['in a cheap hotel', 'in a tent', "in Chloe's cousin's flat", "at Mia's parents' house"], 2, 'My cousin has a flat there … She said we could use it.'),
        gap('mock-b1-p6-6', 'listening', 1, 'The flat has space for ___ people to sleep.', ['four', '4'], "Four, if two people don't mind sharing the sofa bed."),
        mcq('mock-b1-p6-7', 'listening', 3, 'What has Ben agreed to do this evening?', ["call Mia","buy the train tickets","phone Chloe's cousin to ask about the dates","book a hotel"], 1, "I'll book the train tickets tonight, before the prices go up.")
      ]
    }
  ],
  writing: [
    {
      id: 'mock-b1-w1', title: 'Writing A · Email to a friend', genre: 'letter',
      prompt: "Your English-speaking friend Alex has written to you: 'I'm coming to stay in your town for a weekend next month! What should we do? What's the best way to get around? And is there any food I really must try?' Write an email to Alex (100–140 words). Answer all three questions and give reasons for your suggestions.",
      minWords: 100, maxWords: 140, minutes: 25,
      keywords: ['weekend', 'visit', 'town', 'bus', 'train', 'walk', 'food', 'try', 'recommend', 'museum', 'restaurant', 'market'],
      criteria: [
        'Content: answers all three of Alex\'s questions with suggestions and reasons.',
        'Communicative achievement: friendly, informal email (greeting, chatty tone, suitable ending).',
        'Organisation: clear paragraphs or sections, connected with linkers such as because, so, also, however.',
        'Language: a range of everyday vocabulary and tenses (e.g. future forms, can/should, present perfect); errors do not stop the reader understanding.'
      ]
    },
    {
      id: 'mock-b1-w2', title: 'Writing B · Article', genre: 'opinion',
      prompt: "You have seen this notice in an English-language magazine: 'Articles wanted! Is it better to have a few close friends or lots of friends? Tell us what you think and why.' Write your article (100–140 words). Give your opinion, at least two reasons, and an example from your own life.",
      minWords: 100, maxWords: 140, minutes: 25,
      keywords: ['friends', 'close', 'friendship', 'trust', 'opinion', 'because', 'although', 'however', 'example', 'together'],
      criteria: [
        'Content: gives a clear opinion, at least two reasons and a personal example.',
        'Communicative achievement: engages the magazine reader (e.g. a title, a question to the reader, a lively style).',
        'Organisation: an introduction, connected middle and a short conclusion; uses although / however / because correctly.',
        'Language: relevant vocabulary about relationships and some variety of structures (e.g. conditionals, relative clauses); errors do not stop the reader understanding.'
      ]
    }
  ],
  speaking: [
    {
      id: 'mock-b1-s1', title: 'Speaking Part 1 · Interview',
      instructions: 'Answer each question in two or three sentences. Give a reason or an example each time.',
      prepSeconds: 0, speakSeconds: 120,
      prompts: [
        'Where do you live, and what do you like about the area?',
        'How do you usually spend your weekends?',
        'Tell me about something new you have learned recently.',
        'What are you going to do next summer?'
      ]
    },
    {
      id: 'mock-b1-s2', title: 'Speaking Part 2 · Describe a situation',
      instructions: 'Read the situation. Imagine you are there and describe what is happening, how the people probably feel, and what you would do.',
      prepSeconds: 30, speakSeconds: 75,
      prompts: [
        'You are at a busy train station on a Friday evening. A big screen says that your train is cancelled. There are long queues at the ticket office, a family with small children is looking worried, and it is starting to rain outside.',
        'Describe the scene, say how people might be feeling, and explain what you would do next and why.'
      ]
    },
    {
      id: 'mock-b1-s3', title: 'Speaking Part 3 · Give your opinion',
      instructions: 'Talk about the question for up to two minutes. Give your opinion, support it with reasons and examples, and mention one point from the other side.',
      prepSeconds: 60, speakSeconds: 120,
      prompts: [
        'Some people say young people today spend too much time online. Do you agree?',
        'Think about: friendships, learning, health, and free time.'
      ]
    }
  ]
};
