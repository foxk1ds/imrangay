// LEVEL UP · A1 Mock Test. Original LEVEL UP material (not an official Cambridge/IELTS/CEFR exam).
import type { LevelMock, TQ, TSkill } from '../topics/types';

type D = 1 | 2 | 3;
type Q = Omit<TQ, 'id'>;
const mc = (skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D = 1): Q => ({ skill, type: 'mcq', q, options, answer, explain, difficulty });
const gp = (skill: TSkill, q: string, answer: string[], explain: string, difficulty: D = 1): Q => ({ skill, type: 'gap', q, answer, explain, difficulty });
const ids = (part: string, qs: Q[]): TQ[] => qs.map((q, k) => ({ id: `mock-a1-${part}-${k + 1}`, ...q }));

export const MOCK: LevelMock = {
  id: 'mock-a1',
  level: 'A1',
  title: 'A1 Mock Test · Beginner',
  format: 'Very short practical tasks: everyday grammar and words, signs, a note and a short personal email, short slow dialogues about names, numbers, times and prices, a 25–40-word message, and personal questions to answer aloud.',
  minutes: 40,
  parts: [
    {
      id: 'p1', skill: 'use',
      title: 'Part 1 · Use of English: everyday words and grammar',
      instructions: 'Choose the correct answer or write one word in the gap.',
      questions: ids('p1', [
        mc('grammar', 'Hello, my name ___ Carlos.', ['am', 'is', 'are', 'be'], 1, 'My name = it → is.'),
        mc('grammar', 'My parents ___ teachers at a big school.', ['is', 'am', 'are', 'be'], 2, 'My parents = they → are.'),
        mc('grammar', 'Excuse me, is this ___ umbrella?', ['you', 'your', "you're", 'yours'], 1, 'Before a noun: your umbrella.'),
        mc('grammar', 'There ___ three windows in our kitchen.', ['is', 'are', 'has', 'have'], 1, 'Three windows → there are.'),
        mc('grammar', 'My sister ___ got a new bike for her birthday.', ['have', 'has', 'is', 'are'], 1, 'She → has got.', 2),
        mc('grammar', 'Sam ___ to work by train every day.', ['go', 'goes', 'going', 'is go'], 1, 'He → goes.'),
        mc('grammar', "We ___ have breakfast at home. We eat at a café near the office.", ["don't", "doesn't", "aren't", 'not'], 0, "We → don't have.", 2),
        gp('grammar', "I'm hungry. Is there ___ bread in the kitchen?", ['any'], 'Question → any.', 2),
        mc('vocab', 'Which word is the name of a room in a house?', ['sofa', 'kitchen', 'table', 'wardrobe'], 1, 'A kitchen is a room. The others are furniture.'),
        mc('vocab', 'You buy stamps and send parcels at the ___.', ['post office', 'library', 'cinema', 'park'], 0, 'Stamps and parcels → post office.'),
        mc('vocab', "It's 9 p.m. and you arrive at a party. You say: 'Good ___!'", ['morning', 'afternoon', 'evening', 'night'], 2, 'Arriving after 6 p.m. → good evening. Good night is for leaving.', 2),
        gp('grammar', 'A: Can you swim? B: No, I ___. I want to learn.', ["can't", 'cannot'], "Short answer: No, I can't."),
        mc('use', 'A: How much are the tickets for the museum? B: ___', ["They're £6 each.", "It's half past six.", 'On Monday.', 'By bus.'], 0, 'How much asks about price.'),
        mc('grammar', 'I play tennis every Sunday. I ___ play on Sundays.', ['never', 'always', "don't", "isn't"], 1, 'Every Sunday = always.', 3)
      ])
    },
    {
      id: 'p2', skill: 'reading',
      title: 'Part 2 · Reading: signs and a note',
      instructions: 'Read the four short texts (A–D). Choose the correct answer.',
      passage: 'A) SWIMMING POOL – Open Monday to Saturday, 7 a.m. to 9 p.m. Closed on Sundays.\n\nB) PARK CAFÉ – Coffee £2.20 · Tea £1.80 · Sandwiches £4.50\n\nC) PLEASE DO NOT PARK HERE. Ambulances only.\n\nD) Note on the fridge: Hi Tom! I\'m at the supermarket. I\'m back at 4 o\'clock. Your lunch is in the fridge. Love, Dad',
      questions: ids('p2', [
        mc('reading', 'When is the swimming pool closed?', ['on Mondays', 'on Saturdays', 'on Sundays', 'every evening'], 2, 'Sign A: Closed on Sundays.'),
        mc('reading', 'What time does the swimming pool open?', ['7 a.m.', '9 a.m.', '7 p.m.', '9 p.m.'], 0, 'Sign A: 7 a.m. to 9 p.m.'),
        mc('reading', 'How much is a cup of tea at the café?', ['£1.80', '£2.20', '£4.50', '£2.80'], 0, 'Sign B: Tea £1.80.'),
        mc('reading', 'Which sign tells you not to leave your car?', ['Sign A', 'Sign B', 'Sign C', 'Sign D'], 2, 'Sign C: Please do not park here.', 2),
        mc('reading', "Where is Tom's dad now?", ['at home', 'at the supermarket', 'at the swimming pool', 'at work'], 1, "Note D: I'm at the supermarket."),
        mc('reading', "Where is Tom's lunch?", ['on the table', 'in the fridge', 'at the café', 'in his bag'], 1, 'Note D: Your lunch is in the fridge.')
      ])
    },
    {
      id: 'p3', skill: 'reading',
      title: 'Part 3 · Reading: a personal email',
      instructions: 'Read the email from Nadia to her friend Sara. Answer the questions.',
      passage: "Hi Sara,\n\nHow are you? I'm in Edinburgh with my cousin Beth. Her flat is small but nice – there are two bedrooms and a big kitchen. We get up late every morning! In the afternoon we walk in the city and go to museums. Beth works in a bookshop on Saturdays, so on Saturday I go shopping alone. The food here is great, but it's very cold – I always wear my jumper and my hat!\n\nI'm back home on 18th March. Can we meet on Sunday the 20th for coffee?\n\nLove,\nNadia",
      questions: ids('p3', [
        mc('reading', 'Who is Nadia with in Edinburgh?', ['her sister', 'her cousin', 'her friend Sara', 'her mother'], 1, "I'm in Edinburgh with my cousin Beth."),
        mc('reading', "How many bedrooms are there in Beth's flat?", ['one', 'two', 'three', 'four'], 1, 'There are two bedrooms.'),
        mc('reading', 'What do Nadia and Beth do in the afternoon?', ['They sleep.', 'They go to museums.', 'They work in a bookshop.', 'They cook.'], 1, 'In the afternoon we walk in the city and go to museums.'),
        mc('reading', 'Why does Nadia go shopping alone on Saturday?', ['Beth is ill.', 'Beth is at work.', 'Beth hates shopping.', 'Beth is at home.'], 1, 'Beth works in a bookshop on Saturdays.', 2),
        mc('reading', 'What is the weather like in Edinburgh?', ['hot', 'cold', 'warm', 'sunny'], 1, "It's very cold."),
        mc('reading', 'When does Nadia go back home?', ['on 8th March', 'on 18th March', 'on 20th March', 'on Saturday'], 1, "I'm back home on 18th March.", 2),
        gp('reading', 'Nadia wants to meet Sara for ___ on Sunday.', ['coffee', 'a coffee'], 'Can we meet on Sunday the 20th for coffee?', 3)
      ])
    },
    {
      id: 'p4', skill: 'listening',
      title: 'Part 4 · Listening: names and numbers',
      instructions: 'Listen to a phone call to a language school. Choose or write the correct answer.',
      script: [
        { speaker: 'Receptionist', accent: 'en-GB', text: 'Hello, City Language School. Can I help you?' },
        { speaker: 'Man', accent: 'en-GB', text: "Yes, I'd like to join an English class. My name's Karl Jensen." },
        { speaker: 'Receptionist', accent: 'en-GB', text: 'How do you spell your surname?' },
        { speaker: 'Man', accent: 'en-GB', text: 'J-E-N-S-E-N.' },
        { speaker: 'Receptionist', accent: 'en-GB', text: 'And your phone number?' },
        { speaker: 'Man', accent: 'en-GB', text: "It's oh seven seven, four six two, eight nine one." },
        { speaker: 'Receptionist', accent: 'en-GB', text: 'Thank you. The classes are on Tuesday and Thursday evenings.' }
      ],
      questions: ids('p4', [
        mc('listening', 'How does the man spell his surname?', ['JANSEN', 'JENSON', 'JENSEN', 'JENSSEN'], 2, 'He spells J-E-N-S-E-N.'),
        mc('listening', "What is the man's phone number?", ['077 462 891', '077 426 891', '077 462 819', '070 462 891'], 0, 'Oh seven seven, four six two, eight nine one.', 2),
        mc('listening', 'Why does the man call the school?', ['to book a table', 'to join a class', 'to buy a ticket', 'to talk to a teacher'], 1, "I'd like to join an English class."),
        mc('listening', 'When are the classes?', ['Monday and Wednesday', 'Tuesday and Thursday', 'Tuesday and Friday', 'at the weekend'], 1, 'The classes are on Tuesday and Thursday evenings.', 2),
        gp('listening', "The man's first name is ___.", ['Karl', 'Carl'], "He says: My name's Karl Jensen.")
      ])
    },
    {
      id: 'p5', skill: 'listening',
      title: 'Part 5 · Listening: times and prices',
      instructions: 'Listen to two short conversations. Choose the correct answer.',
      script: [
        { speaker: 'Woman', accent: 'en-GB', text: 'Excuse me, what time is the next train to Brighton?' },
        { speaker: 'Man', accent: 'en-GB', text: 'At twenty to eleven, from platform three.' },
        { speaker: 'Woman', accent: 'en-GB', text: 'And how much is a ticket?' },
        { speaker: 'Man', accent: 'en-GB', text: 'Twelve pounds forty, one way.' },
        { speaker: 'Girl', accent: 'en-GB', text: 'What time does the film start tonight?' },
        { speaker: 'Friend', accent: 'en-GB', text: 'At quarter past eight. The tickets are seven pounds each.' },
        { speaker: 'Girl', accent: 'en-GB', text: "Great. Let's meet at the cinema at eight." }
      ],
      questions: ids('p5', [
        mc('listening', 'What time is the next train to Brighton?', ['10:20', '10:40', '11:20', '11:40'], 1, 'Twenty to eleven = 10:40.', 2),
        mc('listening', 'Which platform does the Brighton train leave from?', ['one', 'two', 'three', 'four'], 2, 'From platform three.'),
        mc('listening', 'How much is the train ticket?', ['£12.04', '£12.40', '£14.20', '£20.40'], 1, 'Twelve pounds forty = £12.40.', 2),
        mc('listening', 'What time does the film start?', ['8:00', '8:15', '8:45', '7:15'], 1, 'Quarter past eight = 8:15.'),
        mc('listening', 'How much is one cinema ticket?', ['£7', '£8', '£11', '£17'], 0, 'Seven pounds each.'),
        mc('listening', 'Where do the two friends meet?', ['at the station', 'at the cinema', 'at home', 'at a café'], 1, "Let's meet at the cinema."),
        mc('listening', 'What time do the two friends meet?', ['7:45', '8:00', '8:15', '8:30'], 1, 'They meet at eight, before the film starts at 8:15.', 3)
      ])
    }
  ],
  writing: [
    {
      id: 'mock-a1-w1', title: 'Writing 1 · Join a club',
      prompt: 'You want to join a sports club. Write a short message to the club. Give your name, your age and where you live. Say what sport you like and which days you are free.',
      minWords: 25, maxWords: 40, minutes: 10, genre: 'message',
      keywords: ['name', 'years', 'old', 'live', 'like', 'sport', 'free', 'club', 'Saturday', 'Monday', 'football', 'swimming'],
      criteria: [
        'Content: gives name, age, where you live, a sport you like and free days.',
        'Communication: the message is clear for the club to read; it opens and closes simply (Hello / Thanks).',
        'Organisation: short sentences in a sensible order, joined with and or but.',
        'Language: be, have got, like + noun or -ing and present simple used mostly correctly; spelling of everyday words is correct.'
      ]
    },
    {
      id: 'mock-a1-w2', title: 'Writing 2 · A note to a friend',
      prompt: 'A friend is coming to your home for dinner. Write a note. Say what time to come, give one or two directions to find your home, and say what food you have.',
      minWords: 25, maxWords: 40, minutes: 10, genre: 'message',
      keywords: ['come', "o'clock", 'turn', 'left', 'right', 'street', 'dinner', 'food', 'some', 'pasta', 'chicken', 'home'],
      criteria: [
        'Content: gives a time, at least one direction and the food.',
        'Communication: friendly and clear for the reader; starts with Hi and ends with a name or See you.',
        'Organisation: ideas are in a sensible order.',
        'Language: imperatives (Turn left), at + time and some/any used mostly correctly.'
      ]
    }
  ],
  speaking: [
    {
      id: 'mock-a1-s1', title: 'Speaking 1 · About you',
      instructions: 'Answer each question with one or two short sentences. Speak slowly and clearly.',
      prepSeconds: 5, speakSeconds: 60,
      prompts: ["What's your name? How do you spell your surname?", 'Where are you from, and where do you live now?', 'What do you do every morning?', 'What do you like doing at the weekend?']
    },
    {
      id: 'mock-a1-s2', title: 'Speaking 2 · Your family or your room',
      instructions: 'Choose one topic. Say four or five simple sentences about it.',
      prepSeconds: 30, speakSeconds: 60,
      prompts: ['Describe your family: who is in it, their names and ages, and their jobs.', 'Or describe your bedroom: what furniture there is and where things are.']
    }
  ]
};
