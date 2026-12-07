// LEVEL UP · B1 topics (independent user, everyday English). Original LEVEL UP material, written 2026.
// It is not official CEFR, Cambridge or IELTS material.
import type { Topic, TQ } from './types';

type K = TQ['skill'];
type D = 1 | 2 | 3;
const mcq = (id: string, skill: K, difficulty: D, q: string, options: string[], answer: number, explain: string): TQ => ({ id, skill, type: 'mcq', q, options, answer, explain, difficulty });
const gap = (id: string, skill: K, difficulty: D, q: string, answer: string[], explain: string): TQ => ({ id, skill, type: 'gap', q, answer, explain, difficulty });
const ord = (id: string, skill: K, difficulty: D, q: string, words: string[], answer: string[], explain: string): TQ => ({ id, skill, type: 'order', q, words, answer, explain, difficulty });
const err = (id: string, skill: K, difficulty: D, q: string, options: string[], answer: number, explain: string): TQ => ({ id, skill, type: 'error', q, options, answer, explain, difficulty });

export const TOPICS: Topic[] = [
  // ───────────────────────── 1. Travel Experiences ─────────────────────────
  {
    id: 'b1-travel', level: 'B1', n: 1, title: 'Travel Experiences',
    objective: 'By the end you can describe trips you have taken, talk about travel experiences in your life so far, and explain what went well or badly.',
    vocab: [
      { w: 'destination', m: 'the place you are travelling to: Our final destination was Lisbon.' },
      { w: 'journey', m: 'the act of travelling from one place to another: The train journey took six hours.' },
      { w: 'delay', m: 'a time when something happens later than planned: There was a two-hour delay.' },
      { w: 'accommodation', m: 'a place to stay, e.g. a hotel or hostel' },
      { w: 'book in advance', m: 'reserve something before you need it: Book your tickets in advance.' },
      { w: 'set off', m: 'start a journey: We set off at six in the morning.' },
      { w: 'guided tour', m: 'a visit where a guide shows you a place and explains it' },
      { w: 'sightseeing', m: 'visiting famous or interesting places as a tourist' },
      { w: 'local cuisine', m: 'the typical food of a place' },
      { w: 'souvenir', m: 'something you buy to remember a place' },
      { w: 'get lost', m: 'not know where you are or how to get somewhere' },
      { w: 'pack light', m: 'travel with very little luggage' }
    ],
    grammar: {
      title: 'Present perfect vs past simple',
      text: 'Use the present perfect (have/has + past participle) for experiences in your life up to now when you do not say when they happened: I have been to Spain. Use the past simple for finished events at a stated or understood time: I went there in 2023. A common pattern is a present perfect question followed by past simple details. Words like ever, never, already and yet go with the present perfect; yesterday, last year and ago go with the past simple.',
      ex: ['Have you ever travelled alone? – Yes, I have. I went to Prague last spring.', "I've never been on a cruise.", 'We stayed in a hostel two years ago.', "She's already booked her flight."]
    },
    examples: [
      "I've visited five countries, but I've never been to Asia.",
      'Last summer we set off early to avoid the traffic, but there was still a long delay.',
      'Have you ever got lost in a foreign city?',
      'We booked our accommodation in advance, which saved us a lot of money.',
      'The best part of the trip was trying the local cuisine.'
    ],
    practice: [
      mcq('b1-travel-p1', 'grammar', 1, '___ you ever travelled alone?', ['Did', 'Have', 'Were', 'Has'], 1, 'Have you ever …? asks about life experience, so we use the present perfect with you: Have you …'),
      gap('b1-travel-p2', 'grammar', 1, 'We ___ (visit) Rome two years ago.', ['visited'], 'Two years ago is a finished time, so we use the past simple: visited.'),
      mcq('b1-travel-p3', 'vocab', 1, 'Our flight had a two-hour ___, so we waited in the airport café.', ['journey', 'souvenir', 'delay', 'destination'], 2, 'A delay is when something happens later than planned.'),
      ord('b1-travel-p4', 'grammar', 1, 'Put the words in order.', ["I've", 'never', 'been', 'to', 'Asia'], ["I've never been to Asia"], 'Never goes between have and the past participle: I have never been …'),
      err('b1-travel-p5', 'grammar', 2, 'Last summer we have stayed in a small hotel near the beach.', ['Last summer', 'we have stayed', 'in a small hotel', 'near the beach'], 1, 'Last summer is a finished time, so use the past simple: we stayed.'),
      mcq('b1-travel-p6', 'vocab', 2, 'We only took one small bag each because we wanted to ___.', ['pack light', 'set off', 'get lost', 'book in advance'], 0, 'To pack light means to travel with very little luggage.')
    ],
    test: {
      reading: {
        title: 'My first solo trip',
        text: "Last spring I finally did something I had wanted to do for years: I travelled on my own. I chose Ljubljana, the capital of Slovenia, because it is small, safe and easy to explore on foot. I booked a room in a family-run guesthouse in advance, which was a good decision because the city was much busier than I expected.\n\nOn my first day I got lost twice, but people were very friendly and one woman even walked with me to the old bridge. In the afternoon I joined a free guided tour and learned more in two hours than I had learned from all my guidebooks. The best part, though, was the food. I tried the local cuisine at a market stall, and I still think about that mushroom soup.\n\nSince then I've been on two more solo trips, and I've become much more confident. I've also learned to pack light: one backpack is enough. If you have never travelled alone, I really recommend it, but start with a short trip somewhere close to home."
      },
      listening: {
        title: 'Back from Canada',
        script: [
          { speaker: 'Maya', accent: 'en-GB', text: "Tom! I haven't seen you for ages. Where have you been?" },
          { speaker: 'Tom', accent: 'en-GB', text: "I've just come back from Canada. I spent ten days in Vancouver and then took the train up into the mountains." },
          { speaker: 'Maya', accent: 'en-GB', text: 'Lucky you! Did everything go smoothly?' },
          { speaker: 'Tom', accent: 'en-GB', text: "Not at the start. My flight left five hours late, so I lost my first night at the hotel. I'd already paid for it, too." },
          { speaker: 'Maya', accent: 'en-GB', text: 'Oh, that is annoying. And the train?' },
          { speaker: 'Tom', accent: 'en-GB', text: "The train was the highlight. I didn't read my book once, because I couldn't stop looking out of the window. Lakes, forests, snow on the mountains…" },
          { speaker: 'Maya', accent: 'en-GB', text: 'Had you been to Canada before?' },
          { speaker: 'Tom', accent: 'en-GB', text: "No, never. I'd love to go back when it's cold, though, and try skiing." },
          { speaker: 'Maya', accent: 'en-GB', text: 'Did you bring me a present?' },
          { speaker: 'Tom', accent: 'en-GB', text: "Sorry! I only bought some maple syrup for my mum. There was no room left in my bag." }
        ]
      },
      questions: [
        mcq('b1-travel-t1', 'reading', 1, 'Why did the writer choose Ljubljana for a first solo trip?', ["A friend lived there.","It was safe and easy to walk around.","The flights there were cheaper than to other cities.","It was quiet in the spring."], 1, 'The writer says it is small, safe and easy to explore on foot.'),
        mcq('b1-travel-t2', 'reading', 2, 'Why was booking the guesthouse early a good idea?', ["It was cheaper online.","It was next to the old bridge.","The city was more crowded than expected.","The writer wanted a room in a family-run guesthouse."], 2, 'The city was much busier than I expected.'),
        mcq('b1-travel-t3', 'reading', 2, 'What did the writer enjoy most about the trip?', ['the free guided tour', 'the guidebooks', 'meeting the woman at the bridge', 'the food'], 3, 'The best part, though, was the food.'),
        mcq('b1-travel-t4', 'reading', 3, 'What advice does the writer give to people who have never travelled alone?', ["Begin with a short trip that is not far away.","Join a free guided tour on the first day.","Book a room in a big hotel in advance.","Choose a large capital city with lots to do."], 0, 'Start with a short trip somewhere close to home.'),
        mcq('b1-travel-t5', 'listening', 2, 'What problem did Tom have at the beginning of his holiday?', ["His luggage went missing on the way to Vancouver.","His late flight meant he lost a night he had paid for.","The hotel had given his room to another guest.","The train to the mountains was five hours late."], 1, 'His flight left five hours late, so he lost his first night at the hotel, which he had already paid for.'),
        mcq('b1-travel-t6', 'listening', 2, 'Why did Tom not read his book on the train?', ["He was too tired after his long flight.","He had left it at the hotel in Vancouver.","He was busy watching the scenery.","He was talking to people on the train."], 2, 'He could not stop looking out of the window at the lakes, forests and mountains.'),
        gap('b1-travel-t7', 'listening', 2, 'Tom would like to return to Canada in the ___ to go skiing.', ['winter', 'wintertime'], 'He says he would love to go back when it is cold and try skiing, so in winter.'),
        mcq('b1-travel-t8', 'listening', 1, "Why didn't Tom buy Maya a present?", ["He had no space in his luggage.","Everything in the shops was far too expensive.","He forgot about her.","The shops were closed."], 0, 'There was no room left in my bag.'),
        gap('b1-travel-t9', 'grammar', 1, 'I ___ (never / try) Japanese food. Is it good?', ["have never tried", "'ve never tried"], 'Life experience with never: present perfect, have never tried.'),
        gap('b1-travel-t10', 'grammar', 2, 'When ___ you get back from Greece? – On Tuesday.', ['did'], 'A question about a specific finished time (when) uses the past simple: When did you get back?'),
        ord('b1-travel-t11', 'grammar', 2, 'Put the words in order to make a question.', ['Have', 'you', 'ever', 'got lost', 'abroad'], ['Have you ever got lost abroad'], 'Present perfect question: Have + subject + ever + past participle.'),
        err('b1-travel-t12', 'grammar', 3, "I've been to Paris three times, and I've gone there again last month.", ["I've been to Paris", 'three times', "and I've gone there again", 'last month'], 2, 'Last month is a finished time, so use the past simple: and I went there again last month.'),
        mcq('b1-travel-t13', 'vocab', 1, 'We spent the whole day ___: the castle, the cathedral and the old market.', ['sightseeing', 'packing', 'setting off', 'booking'], 0, 'Sightseeing means visiting famous or interesting places.'),
        gap('b1-travel-t14', 'vocab', 2, 'We had to ___ off at 5 a.m. to catch the first ferry.', ['set'], 'Set off means start a journey.'),
        mcq('b1-travel-t15', 'vocab', 2, 'The hotel was full, so we had to find other ___ in the next town.', ['souvenirs', 'accommodation', 'cuisine', 'destinations'], 1, 'Accommodation is a place to stay.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Write an email to a friend (100–140 words) about the most memorable trip you have taken. Say where you went and when, what happened, and whether you would recommend the place.',
      checklist: ['I used the present perfect for general experience (e.g. I have been …).', 'I used the past simple for the details of the trip (went, stayed, saw).', 'I used at least four words from this topic.', 'I gave a clear recommendation with a reason.']
    }
  },

  // ───────────────────────── 2. Education and Learning ─────────────────────────
  {
    id: 'b1-education', level: 'B1', n: 2, title: 'Education and Learning',
    objective: 'By the end you can talk about your studies and learning habits, explain rules and requirements, and give simple advice about how to learn.',
    vocab: [
      { w: 'assignment', m: 'a piece of work a student must do: a history assignment' },
      { w: 'deadline', m: 'the latest time you can finish something: The deadline is Friday.' },
      { w: 'revise', m: 'study again before an exam: I revised all weekend.' },
      { w: 'take notes', m: 'write down important points while you listen or read' },
      { w: 'pass / fail an exam', m: 'get a good enough result / not get a good enough result' },
      { w: 'attend', m: 'go to (a class, a school, a meeting)' },
      { w: 'subject', m: 'something you study, e.g. maths or biology' },
      { w: 'degree', m: 'a qualification from a university' },
      { w: 'online course', m: 'a course you follow on the internet' },
      { w: 'timetable', m: 'a list showing when classes happen' },
      { w: 'hand in', m: 'give your work to a teacher: Hand in your essays on Monday.' },
      { w: 'give up', m: 'stop trying to do something' }
    ],
    grammar: {
      title: "Obligation and advice: must, have to, don't have to, mustn't, should",
      text: "Use have to or must when something is necessary. Have to is common for rules that come from outside (the school, the law); must often shows what the speaker personally thinks is necessary. Don't have to means it is not necessary – you can choose. Mustn't means it is not allowed. Should gives advice. For the past, use had to (must has no past form).",
      ex: ['We have to wear a uniform at my school.', "You don't have to come to the extra class – it's optional.", "You mustn't use your phone during the exam.", 'You should take notes in every lesson.', 'I had to retake the test last year.']
    },
    examples: [
      'The deadline for the assignment is Friday, so I have to finish it this week.',
      "You don't have to attend every lecture, but it really helps.",
      'I failed my driving theory test the first time, so I had to revise much more.',
      "Students mustn't eat in the library.",
      "If you're finding the course hard, you should talk to your tutor instead of giving up."
    ],
    practice: [
      mcq('b1-education-p1', 'grammar', 1, 'You ___ use a dictionary in the exam. It is against the rules.', ["mustn't", "don't have to", 'should', 'have to'], 0, "Mustn't means it is not allowed."),
      mcq('b1-education-p2', 'grammar', 2, 'Tomorrow is a holiday, so we ___ go to school.', ["mustn't", "don't have to", 'have to', 'must'], 1, "Don't have to means it is not necessary."),
      gap('b1-education-p3', 'vocab', 1, 'Please ___ in your homework before the end of the lesson.', ['hand'], 'Hand in means give your work to the teacher.'),
      ord('b1-education-p4', 'grammar', 2, 'Put the words in order.', ['You', 'should', 'revise', 'a little', 'every day'], ['You should revise a little every day', 'Every day you should revise a little'], 'Should + infinitive without to gives advice.'),
      err('b1-education-p5', 'grammar', 2, 'Last year I must study at weekends because I had exams.', ['Last year', 'I must study', 'at weekends', 'because I had exams'], 1, 'Must has no past form. Use had to: Last year I had to study at weekends.')
    ],
    test: {
      reading: {
        title: 'What I wish I had known about online learning',
        text: "When I signed up for an online photography course last year, I thought it would be easy. There were no classes to attend and no timetable, so I could study whenever I wanted. That freedom turned out to be the problem.\n\nFor the first month I watched the videos in bed and didn't take notes. Then the first assignment arrived, and I realised I had forgotten almost everything. I handed it in two days after the deadline and lost marks.\n\nAfter that I changed my habits. I chose two fixed evenings a week for studying, I sat at a desk, and I wrote short notes after every video. I also joined the course forum, where other students shared tips and answered each other's questions. Suddenly I didn't feel alone.\n\nIn the end I passed the course with a good grade. My advice to anyone starting an online course is simple: you don't have to study every day, but you must have a routine. And don't be afraid to ask for help. Other learners are often the best teachers."
      },
      listening: {
        title: 'Asking for more time',
        script: [
          { speaker: 'Lena', accent: 'en-GB', text: "Excuse me, have you got a minute? It's about the history essay." },
          { speaker: 'Tutor', accent: 'en-GB', text: "Of course, Lena. What's the problem?" },
          { speaker: 'Lena', accent: 'en-GB', text: "I've had a bad flu this week, and I don't think I can finish it by Friday. Could I possibly have a bit longer?" },
          { speaker: 'Tutor', accent: 'en-GB', text: "Normally essays have to be in on time, but if you've been ill, I can give you until next Wednesday. You'll need to bring me a note from your doctor, though." },
          { speaker: 'Lena', accent: 'en-GB', text: "That's fine, I've got one. Do I have to include a list of the books I used?" },
          { speaker: 'Tutor', accent: 'en-GB', text: "Yes, you must list all your sources. But it doesn't have to be typed. A neat handwritten page is OK." },
          { speaker: 'Lena', accent: 'en-GB', text: 'Great. And should I keep it under two thousand words?' },
          { speaker: 'Tutor', accent: 'en-GB', text: "Yes, try not to go over. A longer essay isn't always a better one." }
        ]
      },
      questions: [
        mcq('b1-education-t1', 'reading', 1, 'What did the writer expect the online course to be like at first?', ["difficult and stressful","easy, because the schedule was flexible","boring, because there were no teachers or classes to attend","expensive but useful"], 1, 'The writer thought it would be easy because there were no classes and no timetable.'),
        mcq('b1-education-t2', 'reading', 2, 'What happened with the first assignment?', ["The writer handed it in late and lost marks.","The writer forgot about it completely and never handed it in.","The writer got a very good grade.","The tutor gave the writer more time."], 0, 'I handed it in two days after the deadline and lost marks.'),
        mcq('b1-education-t3', 'reading', 2, 'Which change helped the writer stop feeling lonely?', ['studying at a desk', 'watching the videos twice', 'joining the course forum', 'studying every evening'], 2, 'After joining the forum, the writer says: Suddenly I didn\'t feel alone.'),
        mcq('b1-education-t4', 'reading', 3, "What is the writer's main message?", ["Online courses are not as good as classes.","You should study every single day, even for a short time.","Photography is hard to learn online.","A regular routine matters more than studying daily."], 3, "You don't have to study every day, but you must have a routine."),
        mcq('b1-education-t5', 'listening', 1, 'Why does Lena need more time for her essay?', ['She has been ill.', 'She lost her notes.', 'She has too many other essays.', 'She was on holiday.'], 0, 'She has had a bad flu this week.'),
        gap('b1-education-t6', 'listening', 1, 'Lena can now hand in the essay next ___.', ['Wednesday', 'Wed'], 'The tutor gives her until next Wednesday.'),
        mcq('b1-education-t7', 'listening', 2, 'What does Lena need to give the tutor?', ['a typed list of sources', 'a letter from her parents', 'a medical note', 'a first draft'], 2, 'You will need to bring me a note from your doctor.'),
        mcq('b1-education-t8', 'listening', 3, 'What does the tutor say about the list of sources?', ['It is optional.', 'It must be typed.', 'It can be written by hand.', 'It counts towards the word limit.'], 2, "It doesn't have to be typed. A neat handwritten page is OK."),
        gap('b1-education-t9', 'grammar', 2, "In my last job I ___ (have to) wear a suit every day. Now I can wear what I like.", ['had to'], 'Past obligation: had to.'),
        mcq('b1-education-t10', 'grammar', 2, 'It\'s a good idea to check your answers. You ___ always check them before you hand in a test.', ['mustn\'t', 'should', "don't have to", 'had to'], 1, 'Should gives advice.'),
        ord('b1-education-t11', 'grammar', 2, 'Put the words in order.', ['Students', "don't have to", 'buy', 'the books'], ["Students don't have to buy the books"], "Don't have to + infinitive = it is not necessary."),
        err('b1-education-t12', 'grammar', 3, "You don't have to talk during the exam, or the teacher will take your paper.", ["You don't have to talk", 'during the exam', 'or the teacher', 'will take your paper'], 0, "Talking is not allowed, so use mustn't: You mustn't talk during the exam."),
        mcq('b1-education-t13', 'vocab', 1, 'I always ___ notes during lectures so I can revise later.', ['make', 'take', 'do', 'have'], 1, 'The collocation is take notes.'),
        gap('b1-education-t14', 'vocab', 2, "Maths is really hard for me, but I won't ___ up. I'll keep trying.", ['give'], 'Give up means stop trying.'),
        mcq('b1-education-t15', 'vocab', 2, "I didn't get enough points, so I ___ the exam. I'll take it again in June.", ['passed', 'failed', 'attended', 'revised'], 1, 'Fail an exam means not get a good enough result.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'A friend is starting a new course next month. Write an email (100–140 words) giving them advice: explain the rules they will have to follow, what they don\'t have to worry about, and three things they should do to succeed.',
      checklist: ["I used have to / must, don't have to and should correctly.", 'I gave at least three pieces of advice with reasons.', 'I used at least four words from this topic (deadline, revise, take notes …).', 'I started and ended the email in a friendly way.']
    }
  },

  // ───────────────────────── 3. Careers and Future Plans ─────────────────────────
  {
    id: 'b1-careers', level: 'B1', n: 3, title: 'Careers and Future Plans',
    objective: 'By the end you can talk about jobs, describe your plans and arrangements for the future, and make simple predictions about your career.',
    vocab: [
      { w: 'apply for', m: 'formally ask for a job or a place: I applied for a job at the bank.' },
      { w: 'CV', m: 'a document listing your education, skills and work experience' },
      { w: 'job interview', m: 'a meeting where an employer asks you questions about a job' },
      { w: 'part-time / full-time', m: 'working some of the week / the whole working week' },
      { w: 'salary', m: 'the money you earn from a job, usually per year' },
      { w: 'career', m: 'the jobs you do during your working life' },
      { w: 'promotion', m: 'a move to a higher, more important job in the same company' },
      { w: 'work experience', m: 'time spent working, often to learn about a job' },
      { w: 'qualification', m: 'an exam or course you have passed, e.g. a degree or certificate' },
      { w: 'colleague', m: 'a person you work with' },
      { w: 'be good at', m: 'have a skill: She is good at solving problems.' },
      { w: 'reference', m: 'a letter or statement from someone who knows your work' }
    ],
    grammar: {
      title: 'Future forms: will, going to and the present continuous',
      text: 'Use going to for plans and intentions you have already decided, and for predictions based on what you can see now. Use will for decisions made at the moment of speaking, offers and promises, and predictions based on opinion (I think …). Use the present continuous for fixed arrangements with a time and often other people (meetings, appointments).',
      ex: ["I'm going to apply for a job in marketing.", "The phone's ringing. – I'll answer it!", "I think you'll get the job.", "I'm meeting the manager at ten tomorrow.", "Look at those clouds. It's going to rain."]
    },
    examples: [
      "After university I'm going to look for a full-time job in design.",
      "I'm having a job interview on Thursday morning.",
      "I don't think I'll stay in this company for ever.",
      'She has the right qualifications, so she will probably get a promotion soon.',
      "Don't worry, I'll check your CV for you."
    ],
    practice: [
      mcq('b1-careers-p1', 'grammar', 1, "I've decided. I ___ study nursing next year.", ["'m going to", "'ll", 'am', 'going'], 0, 'A plan already decided: going to.'),
      mcq('b1-careers-p2', 'grammar', 2, "A: This box is really heavy. B: Wait, I ___ help you.", ["'m going to", "'ll", "'m helping", 'help'], 1, 'A decision or offer made at the moment of speaking: will.'),
      gap('b1-careers-p3', 'grammar', 2, 'I ___ (meet) my new boss at 9 a.m. on Monday. It is in my calendar.', ["am meeting", "'m meeting"], 'A fixed arrangement with a time: present continuous.'),
      mcq('b1-careers-p4', 'vocab', 1, 'He works three mornings a week, so his job is ___.', ['full-time', 'part-time', 'promotion', 'salary'], 1, 'Part-time means working only some of the week.'),
      ord('b1-careers-p5', 'grammar', 2, 'Put the words in order.', ['I', 'think', "you'll", 'be', 'a great teacher'], ["I think you'll be a great teacher"], 'A prediction based on opinion uses I think + will.')
    ],
    test: {
      listening: {
        title: 'At the careers office',
        script: [
          { speaker: 'Adviser', accent: 'en-GB', text: 'So, Sam, what are you going to do after you finish school this summer?' },
          { speaker: 'Sam', accent: 'en-GB', text: "I'm not sure yet. Numbers have always been my thing, so I might study engineering, but my parents want me to get a job first and save some money." },
          { speaker: 'Adviser', accent: 'en-GB', text: 'Have you got any work experience?' },
          { speaker: 'Sam', accent: 'en-GB', text: 'A bit. Last year I worked on Saturdays in a bicycle shop. Mostly repairs. I loved working out why something was broken.' },
          { speaker: 'Adviser', accent: 'en-GB', text: "That's useful. Actually, an engineering company in town is offering paid summer placements. I think you'd have a good chance." },
          { speaker: 'Sam', accent: 'en-GB', text: 'Paid? Then my parents will be happy too! How do I apply?' },
          { speaker: 'Adviser', accent: 'en-GB', text: 'Send them a CV and a short letter. The closing date is the fifteenth of May, so there are three weeks left.' },
          { speaker: 'Sam', accent: 'en-GB', text: "OK, I'll do my CV this weekend. And I'm seeing my maths teacher on Monday, so I'll ask her to write me a reference." }
        ]
      },
      questions: [
        mcq('b1-careers-t1', 'listening', 1, 'Which school subject is Sam best at?', ['science', 'maths', 'design', 'English'], 1, 'He says numbers have always been his thing, and he is getting a reference from his maths teacher.'),
        mcq('b1-careers-t2', 'listening', 2, 'What did Sam enjoy most about his Saturday job?', ["selling bikes to the customers","riding the bikes he had repaired","finding out what was wrong with things","doing the maths for the shop's accounts"], 2, 'He loved working out why something was broken.'),
        mcq('b1-careers-t3', 'listening', 2, 'Why will the placement please Sam\'s parents?', ['It is close to home.', 'Sam will earn money.', 'It leads to a degree.', 'It is only in the mornings.'], 1, 'The placements are paid, and his parents want him to save money.'),
        gap('b1-careers-t4', 'listening', 1, 'Applications must arrive by the fifteenth of ___.', ['May'], 'The closing date is the fifteenth of May.'),
        mcq('b1-careers-t5', 'listening', 3, 'What has Sam already arranged?', ["a meeting with his maths teacher","an interview at the engineering company","a visit to a university","a weekend job"], 0, "I'm seeing my maths teacher on Monday – a fixed arrangement (present continuous)."),
        gap('b1-careers-t6', 'grammar', 2, "We ___ (have) a team meeting at three o'clock this afternoon.", ["are having", "'re having"], 'A fixed arrangement at a fixed time: present continuous.'),
        mcq('b1-careers-t7', 'grammar', 2, "She's sent her CV to twenty companies. She ___ find a job soon, I'm sure.", ['is finding', 'will', 'finds', 'is going'], 1, 'A prediction based on opinion (I\'m sure): will.'),
        mcq('b1-careers-t8', 'grammar', 3, "Look at the queue outside the office! We ___ be late for the interview.", ["'re going to", "'ll", "'re being", 'are'], 0, 'A prediction based on evidence you can see now: going to.'),
        ord('b1-careers-t9', 'grammar', 2, 'Put the words in order.', ['What', 'are', 'you', 'going to', 'do', 'next year'], ['What are you going to do next year'], 'Question about plans: What + are + you + going to + verb.'),
        err('b1-careers-t10', 'grammar', 3, "The phone's ringing. Don't move, I'm going to answer it.", ["The phone's ringing", "Don't move", "I'm going to answer it"], 2, "A decision made at the moment of speaking: I'll answer it."),
        mcq('b1-careers-t11', 'vocab', 1, 'If you want a job, you need to ___ it before the closing date.', ['apply for', 'look for', 'good at', 'work on'], 0, 'Apply for a job = formally ask for it.'),
        gap('b1-careers-t12', 'vocab', 2, "After five years in the company she got a ___ and is now the team manager.", ['promotion'], 'A promotion is a move to a higher job in the same company.'),
        mcq('b1-careers-t13', 'vocab', 2, 'The ___ is good – about £32,000 a year – but the hours are long.', ['career', 'colleague', 'salary', 'reference'], 2, 'Salary = the money you earn, usually per year.'),
        mcq('b1-careers-t14', 'vocab', 3, 'I get on really well with my ___. We often have lunch together.', ['qualifications', 'colleagues', 'interviews', 'careers'], 1, 'Colleagues are the people you work with.'),
        err('b1-careers-t15', 'vocab', 2, 'She is very good in explaining difficult ideas, so she wants to be a teacher.', ['She is very good in', 'explaining difficult ideas', 'so she wants', 'to be a teacher'], 0, 'The phrase is good at: She is very good at explaining …')
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Talk for 1–2 minutes about your plans for the next five years. Say what you are going to do, any arrangements you already have, and make two predictions about your future career.',
      checklist: ['I used going to for my plans.', 'I used the present continuous for at least one arrangement.', 'I used will (I think … will …) for predictions.', 'I used at least four career words (apply for, salary, promotion …).']
    }
  },

  // ───────────────────────── 4. Technology in Everyday Life ─────────────────────────
  {
    id: 'b1-technology', level: 'B1', n: 4, title: 'Technology in Everyday Life',
    objective: 'By the end you can describe how you use technology every day, explain how things are made or done using the passive, and give simple opinions about screen time.',
    vocab: [
      { w: 'device', m: 'a piece of equipment such as a phone, tablet or laptop' },
      { w: 'app', m: 'a program you use on a phone or tablet' },
      { w: 'download', m: 'copy something from the internet onto your device' },
      { w: 'update', m: 'a newer version of software: Install the latest update.' },
      { w: 'charge', m: 'put electricity into a battery: I need to charge my phone.' },
      { w: 'battery', m: 'the part of a device that stores electricity' },
      { w: 'screen time', m: 'the time you spend looking at phones, computers or TV' },
      { w: 'password', m: 'a secret word you use to enter an account' },
      { w: 'rely on', m: 'need something or someone and depend on it: We rely on our phones for everything.' },
      { w: 'switch off', m: 'stop a machine working by pressing a button' },
      { w: 'social media', m: 'websites and apps where people share messages and photos' },
      { w: 'keep in touch', m: 'continue to communicate with someone' }
    ],
    grammar: {
      title: 'The passive: present simple and past simple',
      text: 'Use the passive when the action is more important than the person who does it, or when we do not know who does it. Present simple passive: am/is/are + past participle. Past simple passive: was/were + past participle. Use by to say who did the action, only when this is important.',
      ex: ['Millions of photos are uploaded every day.', 'The first text message was sent in 1992.', 'These phones are made in Korea.', 'The app was designed by two students.']
    },
    examples: [
      'Most of my music is downloaded from one app.',
      'All phones are put in a box at the start of the meeting.',
      'My password was stolen, so I had to change it.',
      "I rely on my phone too much – I can't find my way anywhere without it.",
      "Video calls help me keep in touch with my cousins in Canada."
    ],
    practice: [
      mcq('b1-technology-p1', 'grammar', 1, 'English ___ in many countries around the world.', ['speaks', 'is spoken', 'is speaking', 'was speak'], 1, 'Present simple passive: is + past participle (spoken).'),
      gap('b1-technology-p2', 'grammar', 2, 'The telephone ___ (invent) in the 19th century.', ['was invented'], 'Finished past time: past simple passive, was invented.'),
      mcq('b1-technology-p3', 'vocab', 1, 'My phone is almost dead. I need to ___ it.', ['charge', 'download', 'update', 'switch'], 0, 'Charge a phone = put electricity into its battery.'),
      ord('b1-technology-p4', 'grammar', 2, 'Put the words in order.', ['These laptops', 'are', 'made', 'in', 'China'], ['These laptops are made in China'], 'Present simple passive: are + made.'),
      err('b1-technology-p5', 'grammar', 2, 'The new app was download by over a million people last week.', ['The new app', 'was download', 'by over a million people', 'last week'], 1, 'The passive needs the past participle: was downloaded.'),
      gap('b1-technology-p6', 'vocab', 2, 'Please ___ off your phones before the film starts.', ['switch', 'turn'], 'Switch off (or turn off) = stop a machine working.')
    ],
    test: {
      reading: {
        title: 'Our phone-free Sundays',
        text: "Six months ago, my family made a decision: no phones on Sundays. It started after my daughter's teacher told us that children's screen time had doubled in two years. We realised that we all relied on our devices far too much. Even at dinner, someone was always checking an app.\n\nThe rules are simple. On Saturday night, all phones are put in a basket in the kitchen, and they are not taken out until Monday morning. The laptop can be used for homework, but games and social media are not allowed.\n\nThe first few Sundays were hard. My son kept asking what time it was, because he never wears a watch. My husband was worried that he would miss important emails from work. But slowly things changed. We started cooking together, going for long walks and playing board games that hadn't been opened for years.\n\nOf course, it isn't perfect. Last month my sister's car broke down and she couldn't reach us for hours, so now we check messages once, at lunchtime. Still, I think it is the best rule we have ever made."
      },
      questions: [
        mcq('b1-technology-t1', 'reading', 2, 'What made the family start phone-free Sundays?', ["a report on the news about children and phones","something the daughter's teacher said","a problem at the husband's work","a very high phone bill"], 1, "The teacher told them children's screen time had doubled in two years."),
        mcq('b1-technology-t2', 'reading', 1, 'What can the children use on Sundays?', ["social media","video games","the laptop for schoolwork","their phones for one hour in the evening"], 2, 'The laptop can be used for homework.'),
        mcq('b1-technology-t3', 'reading', 2, 'What did the family change after the problem with the writer\'s sister?', ['They stopped the phone-free days.', 'They now check messages once a day.', 'They bought the son a watch.', 'They keep one phone switched on all day.'], 1, 'Now we check messages once, at lunchtime.'),
        mcq('b1-technology-t4', 'reading', 3, 'How does the writer feel about the rule overall?', ["It is very positive, even with some problems.","It was a good idea but it has now stopped.","It has helped the children more than the adults.","It is too strict and they will change it soon."], 0, 'It isn\'t perfect, but the writer thinks it is the best rule they have ever made.'),
        mcq('b1-technology-t5', 'reading', 3, 'The board games "hadn\'t been opened for years". This shows that before the rule, the family …', ["did not have time for games because of work.","rarely did things together without screens.","preferred cooking and walking to board games.","had forgotten that they owned the games."], 1, 'The games were unused because the family spent their time on devices.'),
        gap('b1-technology-t6', 'grammar', 1, 'Thousands of emails ___ (send) every second.', ['are sent'], 'Present simple passive with a plural subject: are sent.'),
        gap('b1-technology-t7', 'grammar', 2, 'My bag ___ (steal) on the train yesterday, with my laptop in it.', ['was stolen'], 'Past simple passive: was + stolen.'),
        mcq('b1-technology-t8', 'grammar', 2, 'The first smartphones ___ in the 1990s.', ['were sold', 'sold', 'are sold', 'was sold'], 0, 'Plural subject, finished past time: were sold.'),
        ord('b1-technology-t9', 'grammar', 3, 'Put the words in order.', ['The website', 'was', 'designed', 'by', 'a local company'], ['The website was designed by a local company'], 'Past passive + by + the person/company who did the action.'),
        err('b1-technology-t10', 'grammar', 3, 'Our school computers are update every summer by the IT team.', ['Our school computers', 'are update', 'every summer', 'by the IT team'], 1, 'Use the past participle: are updated.'),
        mcq('b1-technology-t11', 'vocab', 1, "I forgot my ___, so I couldn't log in to my account.", ['battery', 'password', 'device', 'update'], 1, 'A password is the secret word for an account.'),
        gap('b1-technology-t12', 'vocab', 2, "Since my best friend moved away, we keep in ___ by video call every week.", ['touch'], 'Keep in touch = continue to communicate.'),
        mcq('b1-technology-t13', 'vocab', 2, 'Many people ___ on their phones to find their way around a city.', ['rely', 'charge', 'switch', 'download'], 0, 'Rely on = depend on.'),
        mcq('b1-technology-t14', 'vocab', 2, 'I spend about four hours a day on my phone. I really need to reduce my ___.', ['social media', 'screen time', 'battery', 'device'], 1, 'Screen time = the time you spend looking at screens.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Write a short article (100–140 words) for a school website: "Could you live without your phone for a week?" Describe how you use technology every day and give your opinion with reasons.',
      checklist: ['I described at least three ways I use technology.', 'I used at least two passive sentences (e.g. Photos are shared …, It was invented …).', 'I gave a clear opinion with reasons.', 'I used at least four words from this topic.']
    }
  },

  // ───────────────────────── 5. Communication and Relationships ─────────────────────────
  {
    id: 'b1-relationships', level: 'B1', n: 5, title: 'Communication and Relationships',
    objective: 'By the end you can talk about friends and family, describe disagreements and how they were solved, and use common phrasal verbs about relationships.',
    vocab: [
      { w: 'get on (well) with', m: 'have a good, friendly relationship with: I get on well with my brother.' },
      { w: 'fall out with', m: 'stop being friends after an argument' },
      { w: 'make up', m: 'become friends again after an argument' },
      { w: 'catch up (with)', m: 'talk to someone to hear their news after some time' },
      { w: 'look up to', m: 'admire and respect someone' },
      { w: 'turn down', m: 'say no to an offer or invitation' },
      { w: 'put up with', m: 'accept something annoying without complaining' },
      { w: 'count on', m: 'trust someone to help you: You can always count on me.' },
      { w: 'argument', m: 'an angry discussion between people who disagree' },
      { w: 'apologise', m: 'say you are sorry' },
      { w: 'close friend', m: 'a friend you know very well and trust' },
      { w: 'trust', m: 'believe that someone is honest and will not hurt you' }
    ],
    grammar: {
      title: 'Phrasal verbs in context',
      text: 'A phrasal verb is a verb + one or two small words (up, out, on, down…). The meaning is often different from the main verb. Some phrasal verbs are separable: the object can go before or after the particle (turn the invitation down / turn down the invitation), but a pronoun must go in the middle (turn it down). Others cannot be separated (look after her, get on with him, put up with it).',
      ex: ['They fell out last year, but they made up at the wedding.', 'She invited me, but I turned her invitation down. / I turned it down.', 'I really look up to my grandfather.', "I can't put up with his jokes any more."]
    },
    examples: [
      'My sister and I get on really well, but we sometimes have silly arguments.',
      "We met for coffee to catch up – we hadn't seen each other for months.",
      'He offered to drive me home, but I turned him down.',
      'After the argument, she apologised and we made up.',
      "You can count on Ana. She's a really close friend."
    ],
    practice: [
      mcq('b1-relationships-p1', 'vocab', 1, 'Tom and Ben had a big argument and ___. They do not speak now.', ['made up', 'fell out', 'caught up', 'got on'], 1, 'Fall out = stop being friends after an argument.'),
      gap('b1-relationships-p2', 'vocab', 1, "I really ___ up to my mum. She's strong and kind.", ['look'], 'Look up to = admire.'),
      mcq('b1-relationships-p3', 'grammar', 2, 'They offered me the job, but I ___.', ['turned down it', 'turned it down', 'turned down', 'down turned it'], 1, 'With a pronoun, a separable phrasal verb splits: turned it down.'),
      ord('b1-relationships-p4', 'grammar', 2, 'Put the words in order.', ['I', 'get on', 'well', 'with', 'my neighbours'], ['I get on well with my neighbours'], 'Get on well with + person.'),
      err('b1-relationships-p5', 'grammar', 3, "My friend invited me to her party, but I had to turn down it because of work.", ['My friend invited me', 'to her party', 'but I had to turn down it', 'because of work'], 2, 'A pronoun goes between the verb and the particle: turn it down.')
    ],
    test: {
      listening: {
        title: 'Falling out and making up',
        script: [
          { speaker: 'Jack', accent: 'en-GB', text: 'You look a bit down, Priya. Is everything OK?' },
          { speaker: 'Priya', accent: 'en-GB', text: "Not really. I fell out with my sister on Saturday. She borrowed my laptop without asking and broke the charger." },
          { speaker: 'Jack', accent: 'en-GB', text: 'Oh no. Have you spoken to her since then?' },
          { speaker: 'Priya', accent: 'en-GB', text: "No. She sent me a message saying sorry, but I haven't answered. I'm still annoyed." },
          { speaker: 'Jack', accent: 'en-GB', text: 'I understand, but you two are usually so close. My brother and I had a big argument last year, and we didn\'t speak for a month. I really regret that.' },
          { speaker: 'Priya', accent: 'en-GB', text: 'How did you make up in the end?' },
          { speaker: 'Jack', accent: 'en-GB', text: 'I just rang him and suggested a coffee. We sat there for three hours and caught up on everything.' },
          { speaker: 'Priya', accent: 'en-GB', text: "Maybe you're right. I'll call her tonight. And she can buy me a new charger!" }
        ]
      },
      questions: [
        mcq('b1-relationships-t1', 'listening', 1, "Why is Priya angry with her sister?", ["Her sister forgot her birthday on Saturday.","Her sister borrowed her laptop and broke the charger.","Her sister did not say sorry for an argument.","Her sister did not answer her messages."], 1, 'Her sister borrowed her laptop without asking and broke the charger.'),
        mcq('b1-relationships-t2', 'listening', 2, 'What has Priya\'s sister already done?', ['She has apologised in a message.', 'She has bought a new charger.', 'She has phoned Priya several times.', 'She has done nothing.'], 0, 'She sent a message saying sorry.'),
        gap('b1-relationships-t3', 'listening', 2, 'Jack and his brother did not talk to each other for a ___.', ['month'], 'They did not speak for a month.'),
        mcq('b1-relationships-t4', 'listening', 2, 'How does Jack feel now about the time he did not speak to his brother?', ['He thinks it was his brother\'s fault.', 'He is sorry it happened.', 'He thinks it was a good thing.', 'He has forgotten about it.'], 1, 'I really regret that.'),
        mcq('b1-relationships-t5', 'listening', 3, 'What does Priya decide to do at the end?', ['wait for her sister to call', 'send her sister a message', 'phone her sister this evening', 'ask Jack to talk to her sister'], 2, "I'll call her tonight."),
        mcq('b1-relationships-t6', 'vocab', 1, 'We had an argument, but we ___ the next day and now we are fine.', ['made up', 'fell out', 'turned down', 'looked up'], 0, 'Make up = become friends again.'),
        gap('b1-relationships-t7', 'vocab', 2, "Let's meet for lunch and catch ___. I want to hear all your news!", ['up'], 'Catch up = talk to hear someone\'s news.'),
        mcq('b1-relationships-t8', 'vocab', 2, 'My flatmate plays loud music every night. I can\'t ___ it any longer.', ['count on', 'put up with', 'get on with', 'look up to'], 1, 'Put up with = accept something annoying.'),
        mcq('b1-relationships-t9', 'vocab', 3, "If you ever need help, you can ___ me. I'll always be there.", ['count on', 'fall out with', 'turn down', 'catch up'], 0, 'Count on = trust someone to help you.'),
        gap('b1-relationships-t10', 'vocab', 2, 'He knew he was wrong, so he ___ to his friend the next morning.', ['apologised', 'apologized'], 'Apologise = say you are sorry (past: apologised).'),
        mcq('b1-relationships-t11', 'grammar', 2, 'I asked Sara to the cinema, but she ___.', ['turned down me', 'turned me down', 'turned me', 'down turned me'], 1, 'Pronoun object goes in the middle: turned me down.'),
        ord('b1-relationships-t12', 'grammar', 2, 'Put the words in order.', ['She', 'fell out', 'with', 'her best friend', 'last year'], ['She fell out with her best friend last year', 'Last year she fell out with her best friend'], 'Fall out with + person.'),
        err('b1-relationships-t13', 'grammar', 3, 'I get on with well my cousins, so we often go on holiday together.', ['I get on with well', 'my cousins', 'so we often go', 'on holiday together'], 0, 'Well goes after get on: I get on well with my cousins.'),
        err('b1-relationships-t14', 'grammar', 3, "My grandparents looked me after when my parents were working, and I look up to them.", ['My grandparents looked me after', 'when my parents', 'were working', 'and I look up to them'], 0, 'Look after cannot be separated: My grandparents looked after me.')
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Talk for 1–2 minutes about a person you get on well with. Explain how you met, why you get on, and describe a time you disagreed and how you solved it.',
      checklist: ['I used at least four phrasal verbs (get on with, fall out, make up, catch up …).', 'I described a disagreement and how it ended.', 'I gave reasons why the relationship is important.', 'I used linking words (because, but, so, in the end).']
    }
  },

  // ───────────────────────── 6. Culture and Traditions ─────────────────────────
  {
    id: 'b1-culture', level: 'B1', n: 6, title: 'Culture and Traditions',
    objective: 'By the end you can describe festivals and customs, compare how traditions were in the past with today, and explain why traditions matter to people.',
    vocab: [
      { w: 'celebrate', m: 'do something special for an important day: We celebrate New Year with fireworks.' },
      { w: 'festival', m: 'a special day or period when people celebrate something' },
      { w: 'custom', m: 'a usual way of doing something in a society' },
      { w: 'tradition', m: 'a belief or custom that has existed for a long time' },
      { w: 'take place', m: 'happen (an event): The festival takes place in June.' },
      { w: 'pass down', m: 'give knowledge or customs to younger people' },
      { w: 'decorate', m: 'make something look nicer with objects such as flowers or lights' },
      { w: 'gather', m: 'come together in a group' },
      { w: 'feast', m: 'a large special meal for many people' },
      { w: 'fireworks', m: 'objects that explode into coloured lights in the sky' },
      { w: 'costume', m: 'special clothes worn for a festival or performance' },
      { w: 'generation', m: 'all the people born at about the same time: my parents\' generation' }
    ],
    grammar: {
      title: 'used to for past habits and states',
      text: 'Use used to + infinitive for habits or states in the past that are not true now. Negative: didn\'t use to. Question: Did you use to …? Do not use used to for a single action at one time (say We went, not We used to go, for one trip). You can also use the past simple for past habits.',
      ex: ['We used to visit my grandparents every Christmas.', "People didn't use to buy so many presents.", 'Did you use to wear a costume at the carnival?', 'There used to be a market in the square.']
    },
    examples: [
      'In my town, the spring festival takes place on the first weekend of May.',
      'My grandmother used to make all our costumes by hand.',
      "We didn't use to have fireworks, but now there is a big display every year.",
      'Families gather for a big feast on the last night.',
      'It is important to pass these customs down to the next generation.'
    ],
    practice: [
      mcq('b1-culture-p1', 'grammar', 1, 'When I was a child, we ___ go to the beach every summer.', ['use to', 'used to', 'were used to', 'using to'], 1, 'Past habit: used to + infinitive.'),
      gap('b1-culture-p2', 'grammar', 2, "My parents didn't ___ to celebrate Halloween, but now they love it.", ['use'], "Negative: didn't use to (not didn't used to)."),
      mcq('b1-culture-p3', 'vocab', 1, 'The carnival ___ every February in the city centre.', ['takes place', 'passes down', 'gathers', 'decorates'], 0, 'Take place = happen.'),
      ord('b1-culture-p4', 'grammar', 2, 'Make a question.', ['Did', 'you', 'use to', 'wear', 'a costume'], ['Did you use to wear a costume'], 'Question form: Did + subject + use to + verb.'),
      err('b1-culture-p5', 'grammar', 3, 'Last year we used to go to a wonderful music festival in Spain.', ['Last year', 'we used to go', 'to a wonderful music festival', 'in Spain'], 1, 'One single event at one time: use the past simple, we went.')
    ],
    test: {
      reading: {
        title: 'How my grandmother celebrated',
        text: "My grandmother grew up in a small village in the north of Portugal in the 1950s. When I asked her about festivals, her eyes lit up. 'Everything used to be different,' she said.\n\nIn her village, the biggest celebration took place in June, on the local saint's day. Families used to spend weeks getting ready. The women baked bread and the men decorated the streets with paper flowers. On the night itself, everyone gathered in the square for a huge feast, and the young people danced until sunrise. There were no fireworks then, because they cost too much, but there was always music.\n\n'We didn't use to buy presents,' she told me. 'People gave food, or they helped each other with work in the fields.'\n\nToday the festival still happens, but it has changed. Most young people have moved to the cities, so it is smaller, and the decorations come from shops. My grandmother is a little sad about this, but she is happy that some customs have been passed down. Every June she still bakes the same bread, and now I help her."
      },
      listening: {
        title: 'The Winter Lantern Festival',
        script: [
          { speaker: 'Presenter', accent: 'en-GB', text: "This weekend the town's Winter Lantern Festival takes place for the twentieth time. I'm here with the organiser, Kate Morris. Kate, how did it all start?" },
          { speaker: 'Kate', accent: 'en-GB', text: 'Well, a group of parents started it, because there used to be nothing for families to do in the dark winter months. The first year, about fifty people walked round the park with paper lanterns.' },
          { speaker: 'Presenter', accent: 'en-GB', text: 'And now?' },
          { speaker: 'Kate', accent: 'en-GB', text: 'Now we get around eight thousand visitors. We used to make all the lanterns ourselves, but these days children make most of them in art lessons at the local schools.' },
          { speaker: 'Presenter', accent: 'en-GB', text: "What's new this year?" },
          { speaker: 'Kate', accent: 'en-GB', text: "For the first time there'll be a food market, with dishes from all the different communities who live here now. We think it shows how the town has changed." },
          { speaker: 'Presenter', accent: 'en-GB', text: 'Any advice for visitors?' },
          { speaker: 'Kate', accent: 'en-GB', text: 'Come early! The parade starts at six, and the best places by the river are gone by half past five. And wear good boots. The park gets very muddy.' }
        ]
      },
      questions: [
        mcq('b1-culture-t1', 'reading', 1, "When was the main festival in the grandmother's village?", ['at New Year', 'in the spring', 'in June', 'at harvest time in autumn'], 2, "It took place in June, on the local saint's day."),
        mcq('b1-culture-t2', 'reading', 2, 'Why were there no fireworks at the festival?', ['They were too expensive.', 'They were not allowed.', 'People preferred music.', 'They frightened the animals.'], 0, 'There were no fireworks because they cost too much.'),
        mcq('b1-culture-t3', 'reading', 2, 'What did people use to give each other instead of presents?', ["paper flowers they had made","food or help with work","bread baked for the saint's day","money for the festival"], 1, 'People gave food, or they helped each other with work in the fields.'),
        mcq('b1-culture-t4', 'reading', 3, 'How does the grandmother feel about the festival today?', ["She is upset that young people no longer come.","She thinks it is better now that it is smaller.","She is not interested in it any more.","She is a bit sad, but glad some customs continue."], 3, 'She is a little sad, but happy that some customs have been passed down.'),
        mcq('b1-culture-t5', 'listening', 2, 'Why was the lantern festival started?', ["to give children at local schools a reason to make lanterns","because families had little to do in winter","to raise money for the local schools","to bring more visitors to the town"], 1, 'There used to be nothing for families to do in the dark winter months.'),
        mcq('b1-culture-t6', 'listening', 2, 'Who makes most of the lanterns now?', ['the organisers', 'local artists', 'schoolchildren', 'the visitors'], 2, 'Children make most of them in art lessons at local schools.'),
        mcq('b1-culture-t7', 'listening', 2, 'What is happening at the festival for the first time this year?', ["a parade along the river","a market with food from different cultures","lanterns made by children in art lessons at school","a competition for the best lantern"], 1, 'For the first time there will be a food market with dishes from different communities.'),
        gap('b1-culture-t8', 'listening', 1, 'The parade begins at ___.', ['six', '6', 'six o\'clock', '6 pm', '6pm', '6:00', '18:00', 'six pm'], 'The parade starts at six.'),
        mcq('b1-culture-t9', 'listening', 3, 'Why does Kate tell visitors to arrive early?', ["The park gets very muddy later on.","The food market sells out quickly.","The best places fill up before the start.","The parade starts at half past five."], 2, 'The best places by the river are gone by half past five.'),
        gap('b1-culture-t10', 'grammar', 1, 'There ___ to be a cinema here, but now it is a supermarket.', ['used'], 'Past state that is not true now: There used to be …'),
        err('b1-culture-t11', 'grammar', 3, "Did you used to celebrate your name day when you were a child?", ['Did you used to', 'celebrate your name day', 'when you were', 'a child'], 0, 'After did, use use to (no -d): Did you use to …?'),
        ord('b1-culture-t12', 'grammar', 2, 'Put the words in order.', ['People', "didn't", 'use to', 'travel', 'so much'], ["People didn't use to travel so much"], "Negative: didn't use to + verb."),
        mcq('b1-culture-t13', 'vocab', 1, 'On New Year\'s Eve we watch the ___ light up the sky at midnight.', ['costumes', 'fireworks', 'feasts', 'customs'], 1, 'Fireworks explode into coloured lights in the sky.'),
        gap('b1-culture-t14', 'vocab', 2, 'These recipes were passed ___ from my great-grandmother to my mother.', ['down'], 'Pass down = give customs or knowledge to younger people.'),
        mcq('b1-culture-t15', 'vocab', 3, "Shaking hands when you meet someone is a common ___ in many countries.", ['feast', 'custom', 'generation', 'festival'], 1, 'A custom is a usual way of doing something in a society.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Write an article (100–140 words) for an international student magazine about a festival or tradition from your country. Explain what people do, how it used to be in the past, and why it is important to you.',
      checklist: ["I used used to / didn't use to to compare past and present.", 'I described what people do (decorate, gather, celebrate …).', 'I explained why the tradition matters.', 'I organised my article into clear paragraphs.']
    }
  },

  // ───────────────────────── 7. Entertainment and Media ─────────────────────────
  {
    id: 'b1-media', level: 'B1', n: 7, title: 'Entertainment and Media',
    objective: 'By the end you can talk about films, series, music and podcasts, understand and write short reviews, and add information using relative clauses.',
    vocab: [
      { w: 'series', m: 'a set of TV programmes with the same characters or subject' },
      { w: 'episode', m: 'one programme in a series' },
      { w: 'streaming service', m: 'a website or app where you watch films and series online' },
      { w: 'plot', m: 'the story of a film, book or play' },
      { w: 'character', m: 'a person in a film, book or play' },
      { w: 'review', m: 'an article giving an opinion about a film, book, etc.' },
      { w: 'documentary', m: 'a film or programme that gives facts about real life' },
      { w: 'soundtrack', m: 'the music used in a film' },
      { w: 'audience', m: 'the people who watch or listen to something' },
      { w: 'binge-watch', m: 'watch many episodes one after another' },
      { w: 'be based on', m: 'use something as the starting point: The film is based on a true story.' },
      { w: 'recommend', m: 'tell someone that something is good: I recommend this podcast.' }
    ],
    grammar: {
      title: 'Relative clauses: who, which, that, where',
      text: 'Relative clauses give more information about a noun. Use who for people, which for things, and that for people or things. Use where for places. When who/which/that is the object of the clause, you can leave it out: The film (that) I saw was great.',
      ex: ['She is the actor who won the award.', 'It is a podcast which explains science in a fun way.', 'This is the cinema where we had our first date.', 'The series (that) you recommended was brilliant.']
    },
    examples: [
      "It's a documentary which follows a family of elephants for a year.",
      'The main character is a teacher who becomes a detective.',
      'The film is based on a book that I read at school.',
      "I binge-watched the whole series in two days – I couldn't stop!",
      "That's the theatre where my sister works."
    ],
    practice: [
      mcq('b1-media-p1', 'grammar', 1, 'He is the singer ___ wrote the soundtrack for the film.', ['which', 'who', 'where', 'what'], 1, 'Who is for people.'),
      mcq('b1-media-p2', 'grammar', 1, 'This is the café ___ they filmed the last scene.', ['which', 'who', 'where', 'that'], 2, 'Where is for places (= in which).'),
      gap('b1-media-p3', 'vocab', 1, 'I missed the last ___ of the series, so I don\'t know how it ends.', ['episode'], 'An episode is one programme in a series.'),
      ord('b1-media-p4', 'grammar', 2, 'Put the words in order.', ['It is', 'a film', 'which', 'makes', 'everyone laugh'], ['It is a film which makes everyone laugh'], 'Which + verb gives information about the film.'),
      err('b1-media-p5', 'grammar', 2, 'The documentary who I watched last night was about climate change.', ['The documentary', 'who I watched', 'last night', 'was about climate change'], 1, 'A documentary is a thing, so use which or that (or nothing): The documentary (which) I watched …')
    ],
    test: {
      reading: {
        title: "Weekend picks: three readers' reviews",
        text: "The Lighthouse Keeper (TV series, 8 episodes) – Marta, 34\nThis is a quiet drama about a woman who moves to a tiny Scottish island after losing her job. Not much happens in the first two episodes, and I nearly stopped watching. I'm glad I didn't. The characters feel so real, and the final episode made me cry. 4/5\n\nDeep Blue (documentary) – Kofi, 19\nI usually find documentaries boring, but this one, about the volunteers who clean up the world's beaches, kept me interested from start to finish. The filming is beautiful, although the music is far too loud in places. Watch it on a big screen if you can. 4/5\n\nLaugh Track (podcast) – Dan, 52\nTwo comedians who used to work together talk about the worst shows they ever did. Some episodes are brilliant, but in others they just laugh at their own jokes for an hour. Start with episode 12, which is the funniest. 3/5"
      },
      listening: {
        title: 'What shall we watch?',
        script: [
          { speaker: 'Ella', accent: 'en-GB', text: "Shall we watch something tonight? I'm too tired to go out." },
          { speaker: 'Ravi', accent: 'en-GB', text: "Sure. What about that new science fiction film, the one everyone's talking about?" },
          { speaker: 'Ella', accent: 'en-GB', text: "Hmm, I read a review that said you can't follow the story unless you've seen the first two films. I'd prefer something lighter." },
          { speaker: 'Ravi', accent: 'en-GB', text: "OK, how about Kitchen Wars? It's a comedy series about two chefs who open restaurants on the same street and try to destroy each other's business." },
          { speaker: 'Ella', accent: 'en-GB', text: 'Oh, my sister told me about that! She watched the whole thing in one weekend.' },
          { speaker: 'Ravi', accent: 'en-GB', text: "There are only six episodes, and they're short, so we could watch three tonight." },
          { speaker: 'Ella', accent: 'en-GB', text: "Perfect. Is it on the streaming service we've already got, or do we have to pay extra?" },
          { speaker: 'Ravi', accent: 'en-GB', text: "Let me check… it's on ours. Great. I'll make some popcorn." }
        ]
      },
      questions: [
        mcq('b1-media-t1', 'reading', 1, 'Which reviewer almost stopped watching?', ['Kofi', 'Dan', 'Marta', 'none of them'], 2, 'Marta: I nearly stopped watching.'),
        mcq('b1-media-t2', 'reading', 2, 'What does Kofi criticise?', ['the filming', 'the length', 'the music', 'the volunteers'], 2, 'The music is far too loud in places.'),
        mcq('b1-media-t3', 'reading', 2, 'Which reviewer says the quality changes a lot from one episode to another?', ['Marta', 'Kofi', 'Dan', 'Marta and Kofi'], 2, 'Dan: some episodes are brilliant, but in others they just laugh at their own jokes.'),
        mcq('b1-media-t4', 'reading', 3, "What does Marta like most about The Lighthouse Keeper?", ["the exciting plot","the realistic characters","the beautiful Scottish island","the short episodes"], 1, 'The characters feel so real. She also says not much happens at the start.'),
        mcq('b1-media-t5', 'listening', 2, "Why doesn't Ella want to watch the science fiction film?", ["It is too long to watch in one evening.","She has already seen it with her sister.","It is hard to follow without the earlier films.","They would have to pay extra to watch it."], 2, "The review said you can't follow the story unless you've seen the first two films."),
        mcq('b1-media-t6', 'listening', 2, 'What is Kitchen Wars about?', ["two chefs who compete against each other","a famous cooking competition on TV","a family who run a restaurant together","a chef who opens a second restaurant"], 0, 'Two chefs open restaurants on the same street and try to destroy each other\'s business.'),
        mcq('b1-media-t7', 'listening', 1, 'Who told Ella about Kitchen Wars?', ['Ravi', 'a friend from work', 'her sister', 'a newspaper review'], 2, 'My sister told me about that!'),
        gap('b1-media-t8', 'listening', 2, 'Ravi suggests watching ___ episodes tonight.', ['three', '3'], 'He says they could watch three tonight.'),
        gap('b1-media-t9', 'grammar', 1, 'My brother is the person ___ introduced me to jazz.', ['who', 'that'], 'Who (or that) for people.'),
        mcq('b1-media-t10', 'grammar', 2, 'The podcast ___ I listen to every morning is about history.', ['who', 'where', 'what', 'that'], 3, 'That (or which) for things. You could also leave it out.'),
        ord('b1-media-t11', 'grammar', 3, 'Put the words in order.', ['That is', 'the studio', 'where', 'they recorded', 'the album'], ['That is the studio where they recorded the album'], 'Where introduces information about a place.'),
        err('b1-media-t12', 'grammar', 3, 'I loved the actor which played the father, and the soundtrack was amazing.', ['I loved the actor', 'which played the father', 'and the soundtrack', 'was amazing'], 1, 'For a person use who or that: who played the father.'),
        mcq('b1-media-t13', 'vocab', 1, 'The film is ___ a true story about a famous climber.', ['recommended', 'based on', 'reviewed by', 'binge-watched'], 1, 'Be based on = use something as the starting point.'),
        gap('b1-media-t14', 'vocab', 2, 'I didn\'t like the story, but the ___ was fantastic – I downloaded all the songs.', ['soundtrack', 'music'], 'The soundtrack is the music used in a film.'),
        mcq('b1-media-t15', 'vocab', 2, 'The ___ clapped for five minutes at the end of the show.', ['audience', 'character', 'plot', 'series'], 0, 'The audience = the people who watch.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Write a review (100–140 words) of a film, series or podcast you enjoyed for a website for young people. Describe what it is about, the characters or presenters, what was good and bad, and who you would recommend it to.',
      checklist: ['I used at least three relative clauses (who, which, that, where).', 'I described the plot or content without telling the ending.', 'I gave one positive and one negative point.', 'I said who I would recommend it to and gave a score.']
    }
  },

  // ───────────────────────── 8. Environment ─────────────────────────
  {
    id: 'b1-environment', level: 'B1', n: 8, title: 'Environment',
    objective: 'By the end you can talk about environmental problems in your area, explain the results of everyday actions using the first conditional, and suggest simple solutions.',
    vocab: [
      { w: 'pollution', m: 'damage to air, water or land by harmful substances' },
      { w: 'recycle', m: 'treat used objects so they can be used again: We recycle glass and paper.' },
      { w: 'waste', m: 'things that are thrown away; also: use something badly (waste water)' },
      { w: 'single-use plastic', m: 'plastic made to be used once and thrown away, e.g. straws' },
      { w: 'climate change', m: 'changes in the world\'s weather, especially getting warmer' },
      { w: 'public transport', m: 'buses, trains and trams that everyone can use' },
      { w: 'save energy', m: 'use less electricity or gas' },
      { w: 'reduce', m: 'make smaller or less' },
      { w: 'protect', m: 'keep safe from harm' },
      { w: 'rubbish', m: 'things you throw away (US: trash)' },
      { w: 'litter', m: 'rubbish left on the ground in public places' },
      { w: 'environmentally friendly', m: 'not harmful to nature' }
    ],
    grammar: {
      title: 'The first conditional (and unless)',
      text: 'Use the first conditional for real or likely situations in the future: If + present simple, will + infinitive. The if-clause can come first (with a comma) or second (no comma). Unless means if … not. Do not use will in the if-clause.',
      ex: ['If we recycle more, we will reduce waste.', "You'll save money if you cycle to work.", "Unless we act now, the problem will get worse.", "If it doesn't rain soon, the plants will die."]
    },
    examples: [
      'If everyone brings their own bag, shops will use much less plastic.',
      "We won't protect the forests unless governments work together.",
      'Public transport is cheap here, so I rarely use the car.',
      "If you switch off lights when you leave a room, you'll save energy.",
      'There is so much litter on the beach after summer weekends.'
    ],
    practice: [
      mcq('b1-environment-p1', 'grammar', 1, 'If we ___ the bus, we will reduce pollution.', ['will take', 'take', 'took', 'taking'], 1, 'If + present simple: If we take …'),
      gap('b1-environment-p2', 'grammar', 2, 'If you leave the tap running, you ___ (waste) a lot of water.', ["will waste", "'ll waste"], 'Main clause: will + infinitive.'),
      mcq('b1-environment-p3', 'vocab', 1, 'Please put your ___ in the bin, not on the street.', ['pollution', 'litter', 'energy', 'climate'], 1, 'Litter is rubbish left in public places.'),
      ord('b1-environment-p4', 'grammar', 2, 'Put the words in order.', ['Unless', 'we', 'act now', 'it', 'will be', 'too late'], ['Unless we act now it will be too late', 'It will be too late unless we act now'], 'Unless = if not; present simple after unless, will in the other clause.'),
      err('b1-environment-p5', 'grammar', 2, 'If the city will build more cycle lanes, more people will cycle.', ['If the city', 'will build', 'more cycle lanes', 'more people will cycle'], 1, 'Do not use will in the if-clause: If the city builds …')
    ],
    test: {
      reading: {
        title: 'One café, three hundred cups a day',
        text: "Two years ago, Lucy Harris opened a small café near the train station. Within a month she was shocked by how much rubbish it produced. 'We were throwing away about three hundred paper cups every day,' she says. 'Most of them can't be recycled, because they have a thin layer of plastic inside.'\n\nSo Lucy started a scheme. Customers who bring their own cup get twenty pence off their drink. People who forget can borrow a reusable cup if they leave a small deposit. 'If you bring it back within a week, you get your money back,' she explains.\n\nAt first, only a few regular customers joined in. Then the local newspaper wrote about the café, and other businesses on the street asked how they could do the same. Now eleven cafés take part, and together they have saved more than 150,000 cups.\n\nLucy knows the scheme won't stop climate change. 'But if every café does something small, the difference will be huge,' she says. Her next aim is to stop using single-use plastic completely by the end of the year."
      },
      questions: [
        mcq('b1-environment-t1', 'reading', 1, 'What surprised Lucy soon after she opened the café?', ["how many customers came","how much waste the café made","how expensive the paper cups were","how few people recycled"], 1, 'She was shocked by how much rubbish it produced.'),
        mcq('b1-environment-t2', 'reading', 2, 'Why can most of the paper cups not be recycled?', ['They are too small.', 'They contain plastic.', 'They are dirty.', 'The town has no recycling centre.'], 1, 'They have a thin layer of plastic inside.'),
        mcq('b1-environment-t3', 'reading', 2, 'What happens if you return a borrowed cup within a week?', ["You get a free drink.","You get twenty pence off your next drink.","You get your deposit back.","You can keep the cup."], 2, 'If you bring it back within a week, you get your money back.'),
        mcq('b1-environment-t4', 'reading', 2, 'How did the scheme spread to other cafés?', ["Lucy visited them and explained it.","A newspaper article made others interested.","The council made it a rule for all cafés.","Customers asked the other cafés to join."], 1, 'After the local newspaper wrote about it, other businesses asked how to do the same.'),
        mcq('b1-environment-t5', 'reading', 3, "What is Lucy's opinion about the scheme?", ["It will solve climate change if every café joins in.","It was not worth the effort.","Small actions matter when many people do them.","Only big companies can make a difference."], 2, "If every café does something small, the difference will be huge."),
        gap('b1-environment-t6', 'grammar', 1, 'If it ___ (be) sunny tomorrow, we will clean up the beach.', ['is'], 'If + present simple: If it is sunny …'),
        mcq('b1-environment-t7', 'grammar', 2, "The river will stay dirty ___ factories stop dumping waste in it.", ['if', 'unless', 'when', 'so'], 1, 'Unless = if not: it will stay dirty if factories do not stop.'),
        gap('b1-environment-t8', 'grammar', 2, "If we don't protect the forest, many animals ___ (lose) their homes.", ["will lose", "'ll lose"], 'Main clause of the first conditional: will + infinitive.'),
        ord('b1-environment-t9', 'grammar', 2, 'Put the words in order.', ["You'll", 'save', 'energy', 'if', 'you', 'switch off', 'the lights'], ["You'll save energy if you switch off the lights", "If you switch off the lights you'll save energy"], 'The if-clause can come first or second.'),
        err('b1-environment-t10', 'grammar', 3, "Unless we don't reduce car use, air pollution will continue to rise.", ["Unless we don't reduce", 'car use', 'air pollution', 'will continue to rise'], 0, "Unless already means if not: Unless we reduce car use … (or If we don't reduce …)."),
        mcq('b1-environment-t11', 'vocab', 1, 'Glass bottles can be ___ and made into new bottles.', ['wasted', 'recycled', 'polluted', 'reduced'], 1, 'Recycle = treat used objects so they can be used again.'),
        mcq('b1-environment-t12', 'vocab', 2, 'Many supermarkets have stopped selling ___ such as straws and plastic forks.', ['public transport', 'climate change', 'single-use plastic', 'environmentally friendly'], 2, 'Single-use plastic is made to be used once and thrown away.'),
        gap('b1-environment-t13', 'vocab', 2, 'Taking the train instead of flying will ___ your carbon emissions a lot.', ['reduce', 'cut', 'lower'], 'Reduce = make less.'),
        mcq('b1-environment-t14', 'vocab', 3, 'Rising temperatures and stronger storms are effects of ___.', ['litter', 'climate change', 'recycling', 'public transport'], 1, 'Climate change = changes in the world\'s weather.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Your town wants ideas to make it greener. Write an email to the local council (100–140 words) describing one environmental problem in your area and suggesting two solutions. Explain what will happen if they do (or do not) act.',
      checklist: ['I described a real problem clearly.', 'I suggested two solutions.', 'I used the first conditional and unless correctly at least twice.', 'I used a polite, semi-formal style (Dear …, I am writing to …).']
    }
  },

  // ───────────────────────── 9. City Life ─────────────────────────
  {
    id: 'b1-city', level: 'B1', n: 9, title: 'City Life',
    objective: 'By the end you can describe life in a town or city, compare its advantages and disadvantages, and talk about likes, dislikes and plans with gerunds and infinitives.',
    vocab: [
      { w: 'crowded', m: 'full of people' },
      { w: 'rush hour', m: 'the busy time when people travel to and from work' },
      { w: 'commute', m: 'travel regularly between home and work' },
      { w: 'neighbourhood', m: 'the area around where you live' },
      { w: 'nightlife', m: 'places to go in the evening, e.g. bars, clubs, concerts' },
      { w: 'rent', m: 'money you pay every month to live in a flat or house' },
      { w: 'traffic jam', m: 'a long line of cars that cannot move' },
      { w: 'suburbs', m: 'areas where people live, outside the centre of a city' },
      { w: 'facilities', m: 'buildings and services for people to use, e.g. parks, gyms, libraries' },
      { w: 'convenient', m: 'easy and useful, saving time: The flat is convenient for the station.' },
      { w: 'on your doorstep', m: 'very near to where you live' },
      { w: 'pedestrian', m: 'a person who is walking, not driving' }
    ],
    grammar: {
      title: 'Gerunds and infinitives',
      text: 'Some verbs are followed by -ing: enjoy, mind, avoid, finish, suggest, keep, can\'t stand. Others are followed by to + infinitive: want, decide, hope, plan, afford, manage, need. After a preposition, always use -ing (interested in moving, good at finding). Like, love and start can be followed by either form with little change in meaning.',
      ex: ['I enjoy living near the river.', "We decided to move to the suburbs.", "I can't afford to live in the centre.", "She's thinking about changing jobs.", 'He avoids driving at rush hour.']
    },
    examples: [
      "I can't stand sitting in traffic jams every morning.",
      'We managed to find a flat with a lower rent in the suburbs.',
      'I love having cafés and cinemas on my doorstep.',
      'My neighbourhood is very convenient – everything is within walking distance.',
      'Have you ever thought about moving to the countryside?'
    ],
    practice: [
      mcq('b1-city-p1', 'grammar', 1, 'I really enjoy ___ around the old town at the weekend.', ['to walk', 'walking', 'walk', 'walked'], 1, 'Enjoy is followed by -ing.'),
      mcq('b1-city-p2', 'grammar', 1, 'We hope ___ a bigger flat next year.', ['finding', 'find', 'to find', 'found'], 2, 'Hope is followed by to + infinitive.'),
      gap('b1-city-p3', 'vocab', 1, 'The trains are very ___ at 8 a.m. – there are no free seats.', ['crowded', 'full', 'busy'], 'Crowded = full of people.'),
      ord('b1-city-p4', 'grammar', 2, 'Put the words in order.', ['I', 'avoid', 'driving', 'during', 'rush hour'], ['I avoid driving during rush hour', 'During rush hour I avoid driving'], 'Avoid + -ing.'),
      err('b1-city-p5', 'grammar', 2, "I'm interested in move to a city with better nightlife.", ["I'm interested", 'in move', 'to a city', 'with better nightlife'], 1, 'After a preposition use -ing: interested in moving.')
    ],
    test: {
      listening: {
        title: 'City or countryside?',
        script: [
          { speaker: 'Zoe', accent: 'en-GB', text: 'So how is life in the countryside, Mark? Do you miss the city?' },
          { speaker: 'Mark', accent: 'en-GB', text: "Honestly, not much. I used to spend nearly two hours a day commuting, and I couldn't stand being pressed against strangers on the underground at rush hour. Now I cycle to work in ten minutes." },
          { speaker: 'Zoe', accent: 'en-GB', text: "But isn't it a bit boring? There's no nightlife." },
          { speaker: 'Mark', accent: 'en-GB', text: "That's true. If I want to see a concert, I have to drive for an hour. But I've started going to a climbing club, and I've made some good friends there." },
          { speaker: 'Zoe', accent: 'en-GB', text: 'And what about money?' },
          { speaker: 'Mark', accent: 'en-GB', text: "That's the best part. I pay half the rent I paid in London, so I've managed to save quite a lot. I'm hoping to buy a little place of my own next year." },
          { speaker: 'Zoe', accent: 'en-GB', text: "Well, I still love living in the city. I enjoy having everything on my doorstep – cafés, museums, cinemas." },
          { speaker: 'Mark', accent: 'en-GB', text: "Each to their own! Come and visit, though. Just don't forget to bring walking boots." }
        ]
      },
      questions: [
        mcq('b1-city-t1', 'listening', 2, 'What did Mark dislike most about living in London?', ["paying a lot to go to concerts","travelling on packed trains at rush hour","the noise in the streets at night","the cost of renting a flat"], 1, "He couldn't stand being pressed against strangers on the underground at rush hour."),
        mcq('b1-city-t2', 'listening', 1, 'How does Mark travel to work now?', ['by car', 'on foot', 'by bike', 'by bus'], 2, 'Now I cycle to work in ten minutes.'),
        mcq('b1-city-t3', 'listening', 2, 'What disadvantage of the countryside does Mark accept?', ["He has not made any friends there since he moved.","He has to travel far to see live music.","He has to cycle to work every day.","He cannot afford to buy a home yet."], 1, 'If he wants to see a concert, he has to drive for an hour.'),
        mcq('b1-city-t4', 'listening', 3, 'What has the lower rent allowed Mark to do?', ['buy a car', 'travel abroad', 'save money', 'work fewer hours'], 2, "I've managed to save quite a lot."),
        gap('b1-city-t5', 'listening', 2, 'Mark hopes to buy his own home next ___.', ['year'], "I'm hoping to buy a little place of my own next year."),
        mcq('b1-city-t6', 'listening', 2, 'Why does Zoe prefer the city?', ["Everything she wants is close to her home.","She can earn much more money there.","She enjoys travelling on the underground.","She thinks the countryside is boring."], 0, 'She enjoys having everything on her doorstep.'),
        gap('b1-city-t7', 'grammar', 1, "Would you mind ___ (open) the window? It's really hot.", ['opening'], 'Mind is followed by -ing.'),
        gap('b1-city-t8', 'grammar', 2, "We can't afford ___ (live) in the city centre, so we live in the suburbs.", ['to live'], 'Afford is followed by to + infinitive.'),
        mcq('b1-city-t9', 'grammar', 2, 'My friend suggested ___ the tram instead of a taxi.', ['to take', 'taking', 'take', 'took'], 1, 'Suggest is followed by -ing.'),
        ord('b1-city-t10', 'grammar', 2, 'Put the words in order.', ['They', 'decided', 'to move', 'closer to', 'the city centre'], ['They decided to move closer to the city centre'], 'Decide + to + infinitive.'),
        err('b1-city-t11', 'grammar', 3, "I'm looking forward to visit you in your new flat next month.", ["I'm looking forward", 'to visit you', 'in your new flat', 'next month'], 1, 'In look forward to, to is a preposition, so use -ing: to visiting you.'),
        mcq('b1-city-t12', 'vocab', 1, 'There was a terrible ___ on the motorway, and we didn\'t move for an hour.', ['rush hour', 'traffic jam', 'suburb', 'commute'], 1, 'A traffic jam is a long line of cars that cannot move.'),
        mcq('b1-city-t13', 'vocab', 2, 'Our town has excellent ___: two parks, a sports centre and a new library.', ['facilities', 'rents', 'pedestrians', 'neighbourhoods'], 0, 'Facilities = buildings and services for people to use.'),
        gap('b1-city-t14', 'vocab', 2, 'I ___ to work by train every day. It takes forty minutes each way.', ['commute', 'travel'], 'Commute = travel regularly between home and work.'),
        mcq('b1-city-t15', 'vocab', 3, 'The flat is small, but it is very ___ for the shops and the station.', ['crowded', 'convenient', 'pedestrian', 'noisy'], 1, 'Convenient = easy and useful, saving time.')
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Talk for 1–2 minutes: would you prefer to live in a big city or a small town? Describe two advantages and one disadvantage, and say what you plan to do in the future.',
      checklist: ['I used at least three verb + -ing patterns (enjoy, can\'t stand, avoid …).', 'I used at least two verb + to-infinitive patterns (want, hope, decide …).', 'I gave advantages and a disadvantage with reasons.', 'I used at least four city words (commute, rent, rush hour …).']
    }
  },

  // ───────────────────────── 10. Health and Lifestyle ─────────────────────────
  {
    id: 'b1-health', level: 'B1', n: 10, title: 'Health and Lifestyle',
    objective: 'By the end you can talk about healthy and unhealthy habits, describe imaginary situations with the second conditional, and give and understand simple health advice.',
    vocab: [
      { w: 'balanced diet', m: 'eating the right amounts of different kinds of food' },
      { w: 'work out', m: 'do physical exercise, e.g. in a gym' },
      { w: 'get enough sleep', m: 'sleep as many hours as your body needs' },
      { w: 'stressed', m: 'worried and nervous because of problems or too much work' },
      { w: 'junk food', m: 'unhealthy food, e.g. crisps, burgers, sweets' },
      { w: 'cut down on', m: 'eat, drink or do less of something: cut down on sugar' },
      { w: 'take up', m: 'start a new hobby or activity: I took up yoga last year.' },
      { w: 'fit', m: 'healthy and strong, especially from exercise' },
      { w: 'healthy habit', m: 'something good for you that you do regularly' },
      { w: 'skip a meal', m: 'not eat a meal you usually eat' },
      { w: 'injury', m: 'damage to the body, e.g. a broken leg' },
      { w: 'energy', m: 'the power to be active without feeling tired' }
    ],
    grammar: {
      title: 'The second conditional',
      text: 'Use the second conditional for imaginary, unlikely or unreal situations in the present or future: If + past simple, would + infinitive. The past simple here does not mean past time. We often say If I were you, I\'d … to give advice. Compare: If I get a job, I\'ll join a gym (real possibility) and If I won the lottery, I\'d hire a personal trainer (imaginary).',
      ex: ['If I had more time, I would cook healthier meals.', "If I were you, I'd go to bed earlier.", "She'd feel better if she didn't drink so much coffee.", 'What would you do if you lived next to a gym?']
    },
    examples: [
      "If I didn't work so late, I'd get enough sleep.",
      "I'm trying to cut down on junk food, but it's hard when I'm stressed.",
      'My doctor told me to take up a sport to get fitter.',
      "If I were you, I wouldn't skip breakfast.",
      'A balanced diet gives you more energy during the day.'
    ],
    practice: [
      mcq('b1-health-p1', 'grammar', 1, 'If I ___ a bike, I would cycle to work.', ['have', 'had', 'would have', 'will have'], 1, 'Second conditional: If + past simple.'),
      gap('b1-health-p2', 'grammar', 2, 'If I were you, I ___ (see) a doctor about that pain.', ["would see", "'d see"], 'Advice: If I were you, I would + infinitive.'),
      mcq('b1-health-p3', 'vocab', 1, 'I eat too many sweets. I need to ___ sugar.', ['cut down on', 'take up', 'work out', 'skip'], 0, 'Cut down on = have less of something.'),
      ord('b1-health-p4', 'grammar', 2, 'Put the words in order.', ['What', 'would', 'you', 'do', 'if', 'you', 'had', 'more free time'], ['What would you do if you had more free time'], 'Question: What would you do if + past simple?'),
      err('b1-health-p5', 'grammar', 3, 'If I would live near the sea, I would swim every morning.', ['If I would live', 'near the sea', 'I would swim', 'every morning'], 0, 'Do not use would in the if-clause: If I lived near the sea …')
    ],
    test: {
      listening: {
        title: 'Ask the health coach',
        script: [
          { speaker: 'Host', accent: 'en-GB', text: "Our next caller is Daniel. Hi, Daniel. What's your question for our health coach, Nina?" },
          { speaker: 'Daniel', accent: 'en-GB', text: "Hi. I work in an office, and I'm tired all the time. I only sleep about five hours a night, because I watch series on my laptop until really late. And I often skip breakfast." },
          { speaker: 'Nina', accent: 'en-GB', text: "OK, Daniel, let's start with sleep. If you got seven or eight hours, you'd notice a difference within a week. If I were you, I'd keep the laptop out of the bedroom completely." },
          { speaker: 'Daniel', accent: 'en-GB', text: "That sounds hard, but I'll try. What about exercise? I'd love to take up running, but I just haven't got time." },
          { speaker: 'Nina', accent: 'en-GB', text: "You don't need a whole hour. A twenty-minute walk at lunchtime is a great start. And how do you get to the station in the mornings?" },
          { speaker: 'Daniel', accent: 'en-GB', text: "I drive. It's only fifteen minutes on foot, to be honest." },
          { speaker: 'Nina', accent: 'en-GB', text: "There you go. If you walked there, you'd exercise every day without even thinking about it. And please don't skip breakfast. Even some fruit and a yoghurt would give you more energy for the morning." }
        ]
      },
      questions: [
        mcq('b1-health-t1', 'listening', 1, 'Why does Daniel sleep so little?', ["He works night shifts.","He stays up late watching programmes.","His neighbours are noisy.","He feels stressed about his work in the office."], 1, 'He watches series on his laptop until really late.'),
        mcq('b1-health-t2', 'listening', 2, 'What does Nina advise Daniel to do with his laptop?', ["use it only at weekends","switch it off at ten o'clock every night","not have it in his bedroom","use it to plan his meals"], 2, "If I were you, I'd keep the laptop out of the bedroom completely."),
        gap('b1-health-t3', 'listening', 2, 'Instead of running, Nina suggests a twenty-minute ___ at lunchtime.', ['walk'], 'A twenty-minute walk at lunchtime is a great start.'),
        mcq('b1-health-t4', 'listening', 3, 'How could Daniel exercise every day without needing extra time?', ["by going to the gym after work","by walking to the station, not driving","by running for an hour at lunchtime","by cycling to the office each day"], 1, "If you walked there, you'd exercise every day without thinking about it."),
        mcq('b1-health-t5', 'listening', 2, 'What does Nina say about breakfast?', ['A small, simple breakfast is better than nothing.', 'Daniel should eat a big cooked breakfast.', 'Breakfast is not important.', 'Daniel should drink more coffee.'], 0, 'Even some fruit and a yoghurt would give you more energy.'),
        gap('b1-health-t6', 'grammar', 1, 'If I ___ (be) you, I would drink more water.', ['were', 'was'], 'If I were you is the usual form for advice (was is also used informally).'),
        mcq('b1-health-t7', 'grammar', 2, "He ___ so tired if he went to bed earlier.", ["won't be", "wouldn't be", "isn't", "wasn't"], 1, "Second conditional main clause: would(n't) + infinitive."),
        mcq('b1-health-t8', 'grammar', 3, 'Which sentence describes an imaginary situation, not a real possibility?', ["If I win the race, I'll celebrate.", "If it rains, we'll exercise indoors.", "If I lived in Hawaii, I'd surf every day.", "If you're tired, you should rest."], 2, 'If + past simple, would = imaginary or unlikely situation.'),
        ord('b1-health-t9', 'grammar', 2, 'Put the words in order.', ["I'd", 'feel', 'healthier', 'if', 'I', 'ate', 'less junk food'], ["I'd feel healthier if I ate less junk food", "If I ate less junk food I'd feel healthier"], 'Would + infinitive, if + past simple; either clause can come first.'),
        err('b1-health-t10', 'grammar', 3, "If she doesn't work so hard, she wouldn't be so stressed.", ["If she doesn't work", 'so hard', "she wouldn't be", 'so stressed'], 0, "With would in the main clause, use the past simple: If she didn't work so hard …"),
        mcq('b1-health-t11', 'vocab', 1, 'I go to the gym three times a week to ___.', ['work out', 'cut down', 'skip', 'take up'], 0, 'Work out = do physical exercise.'),
        gap('b1-health-t12', 'vocab', 2, 'Last year I took ___ swimming, and now I swim twice a week.', ['up'], 'Take up = start a new activity.'),
        mcq('b1-health-t13', 'vocab', 2, 'He hurt his knee playing football, and the ___ kept him out of the team for a month.', ['energy', 'habit', 'injury', 'diet'], 2, 'An injury is damage to the body.'),
        mcq('b1-health-t14', 'vocab', 3, 'Eating vegetables, fruit, protein and some carbohydrates every day is part of a ___.', ['junk food', 'balanced diet', 'healthy injury', 'fit habit'], 1, 'A balanced diet = the right amounts of different foods.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'A friend has written to you saying they feel tired and stressed all the time. Write a reply (100–140 words) asking about their habits and giving advice. Include at least one imaginary situation (If I were you …, If you …, you would …).',
      checklist: ['I used the second conditional correctly at least twice.', 'I gave three practical pieces of advice.', 'I used at least four health words (balanced diet, work out, cut down on …).', 'My tone was friendly and supportive.']
    }
  },

  // ───────────────────────── 11. Personal Achievements ─────────────────────────
  {
    id: 'b1-achievements', level: 'B1', n: 11, title: 'Personal Achievements',
    objective: 'By the end you can describe something you are proud of, explain the challenges you faced, and talk about past ability and success with could, was able to and managed to.',
    vocab: [
      { w: 'achieve', m: 'succeed in doing something after effort: She achieved her goal.' },
      { w: 'achievement', m: 'something good you succeeded in doing' },
      { w: 'goal', m: 'something you want to do or get in the future' },
      { w: 'set a goal', m: 'decide on something you want to achieve' },
      { w: 'challenge', m: 'something difficult that tests your ability' },
      { w: 'effort', m: 'the hard work you put into something' },
      { w: 'proud of', m: 'pleased about something you or someone else did' },
      { w: 'overcome', m: 'successfully deal with a problem or fear' },
      { w: 'determined', m: 'wanting to do something very much and not letting anything stop you' },
      { w: 'make progress', m: 'get better at something over time' },
      { w: 'confidence', m: 'the feeling that you can do things well' },
      { w: 'succeed in', m: 'manage to do something: He succeeded in passing the test.' }
    ],
    grammar: {
      title: 'Past ability: could, was able to, managed to',
      text: 'Use could for a general ability in the past: I could swim when I was five. For success on one particular occasion, especially when it was difficult, use was/were able to or managed to (not could): After three hours, we managed to reach the top. In the negative, couldn\'t is fine for both general and particular situations.',
      ex: ['My grandfather could speak four languages.', 'The exam was hard, but I was able to answer every question.', 'We managed to finish the project just before the deadline.', "I couldn't sleep the night before the race."]
    },
    examples: [
      "At first I couldn't run for more than five minutes, but I kept going.",
      'After six months of practice, I was able to play the whole song.',
      'She was determined to pass, and in the end she managed to get the top mark.',
      'Overcoming my fear of public speaking is my biggest achievement.',
      "I'm really proud of the progress I've made this year."
    ],
    practice: [
      mcq('b1-achievements-p1', 'grammar', 1, 'When I was six, I ___ ride a bike without help.', ['could', 'managed', 'was able', 'can'], 0, 'General ability in the past: could.'),
      mcq('b1-achievements-p2', 'grammar', 2, 'The door was stuck, but we finally ___ open it.', ['could', 'managed to', 'can', 'were able'], 1, 'Success on one difficult occasion: managed to.'),
      gap('b1-achievements-p3', 'vocab', 1, 'I\'m very ___ of my sister. She finished her first marathon!', ['proud'], 'Proud of = pleased about what someone did.'),
      ord('b1-achievements-p4', 'grammar', 2, 'Put the words in order.', ['I', 'was able to', 'finish', 'the race', 'in under an hour'], ['I was able to finish the race in under an hour', 'In under an hour I was able to finish the race'], 'Was able to + infinitive for one successful occasion.'),
      err('b1-achievements-p5', 'grammar', 3, 'The test was really difficult, but in the end I could pass it with a good mark.', ['The test was really difficult', 'but in the end', 'I could pass it', 'with a good mark'], 2, 'For success on one occasion, use managed to or was able to: I managed to pass it.')
    ],
    test: {
      reading: {
        title: 'Learning to swim at forty',
        text: "For most of my life, I was embarrassed by one simple fact: I couldn't swim. As a child I was scared of water, and as an adult I always found an excuse. On beach holidays I sat on the sand while my children played in the sea.\n\nTwo years ago, on my fortieth birthday, my daughter gave me a card with a voucher for ten swimming lessons inside. I was nervous, but I decided to accept the challenge. The first lesson was terrible. I couldn't even put my face in the water, and I went home feeling stupid.\n\nMy teacher, Paulo, was very patient. He told me to set small goals: first, float for five seconds; next, swim one width of the pool. Week by week I made progress, and by the eighth lesson I was able to swim a whole length without stopping.\n\nLast summer, for the first time, I managed to swim out to a rock in the sea with my children. It was only fifty metres, but I have never felt so proud. The biggest achievement wasn't learning to swim, though. It was overcoming my fear, and now I feel more confident about trying other new things too."
      },
      questions: [
        mcq('b1-achievements-t1', 'reading', 1, 'How did the writer come to start swimming lessons?', ['A doctor recommended them.', 'They were a birthday present.', 'The writer joined a club with friends.', 'The children needed lessons too.'], 1, 'The daughter gave a voucher for ten lessons on the writer\'s fortieth birthday.'),
        mcq('b1-achievements-t2', 'reading', 2, 'How did the writer feel after the first lesson?', ['excited', 'relaxed', 'foolish', 'tired but happy'], 2, 'I went home feeling stupid.'),
        mcq('b1-achievements-t3', 'reading', 2, 'What was Paulo\'s main advice?', ["to practise in the sea","to take more lessons with a different teacher","to break the task into small steps","to swim with the children"], 2, 'He told the writer to set small goals.'),
        gap('b1-achievements-t4', 'reading', 2, 'By lesson number ___, the writer could swim a full length of the pool.', ['eight', '8', 'eighth', '8th'], 'By the eighth lesson I was able to swim a whole length.'),
        mcq('b1-achievements-t5', 'reading', 3, 'What does the writer consider the most important result?', ["swimming fifty metres out to a rock in the sea","conquering a fear and gaining confidence","making the daughter happy","being able to swim a length"], 1, 'The biggest achievement was overcoming my fear.'),
        gap('b1-achievements-t6', 'grammar', 1, "I ___ (not / sleep) last night because I was so excited about the results.", ["couldn't sleep", 'could not sleep', "wasn't able to sleep", 'was not able to sleep'], "In the negative, couldn't is fine for one occasion."),
        mcq('b1-achievements-t7', 'grammar', 2, 'There was a lot of traffic, but we ___ get to the airport on time.', ['could', 'were able to', 'can', 'succeeded'], 1, 'One successful occasion: were able to (or managed to).'),
        mcq('b1-achievements-t8', 'grammar', 2, 'My grandmother ___ make beautiful dresses when she was young.', ['managed to', 'could', 'succeeded in', 'can'], 1, 'General ability over a period in the past: could.'),
        ord('b1-achievements-t9', 'grammar', 3, 'Put the words in order.', ['After', 'three attempts', 'she', 'managed to', 'pass', 'her driving test'], ['After three attempts she managed to pass her driving test', 'She managed to pass her driving test after three attempts'], 'Managed to + infinitive shows success after difficulty.'),
        err('b1-achievements-t10', 'grammar', 3, 'He succeeded to win the competition after months of hard training.', ['He succeeded to win', 'the competition', 'after months', 'of hard training'], 0, 'Succeed is followed by in + -ing: He succeeded in winning …'),
        mcq('b1-achievements-t11', 'vocab', 1, 'My ___ for this year is to read twenty books.', ['effort', 'goal', 'confidence', 'progress'], 1, 'A goal is something you want to achieve.'),
        gap('b1-achievements-t12', 'vocab', 2, "My English isn't perfect yet, but I'm making good ___.", ['progress'], 'Make progress = get better over time.'),
        mcq('b1-achievements-t13', 'vocab', 2, 'Nothing could stop her. She was ___ to finish the course.', ['proud', 'determined', 'overcome', 'achieved'], 1, 'Determined = not letting anything stop you.'),
        mcq('b1-achievements-t14', 'vocab', 3, 'Speaking in front of 200 people was a huge ___ for me, because I am very shy.', ['challenge', 'goal', 'confidence', 'effort'], 0, 'A challenge is something difficult that tests you.')
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Talk for 1–2 minutes about an achievement you are proud of. Describe what you wanted to do, the difficulties you had, how you overcame them, and how you felt afterwards.',
      checklist: ["I used could / couldn't for general ability.", 'I used managed to or was able to for a specific success.', 'I explained the challenges and how I overcame them.', 'I used at least four words from this topic (goal, effort, proud of …).']
    }
  },

  // ───────────────────────── 12. Society and Everyday Challenges ─────────────────────────
  {
    id: 'b1-society', level: 'B1', n: 12, title: 'Society and Everyday Challenges',
    objective: 'By the end you can discuss everyday problems in your community, such as costs and loneliness, and use modal verbs to say how sure you are about something.',
    vocab: [
      { w: 'cost of living', m: 'how much money people need for basic things like food and rent' },
      { w: 'afford', m: 'have enough money to pay for something' },
      { w: 'bill', m: 'a paper or message showing how much money you must pay: an electricity bill' },
      { w: 'struggle to', m: 'try very hard but find it difficult: Many families struggle to pay their bills.' },
      { w: 'community', m: 'the people who live in an area' },
      { w: 'community centre', m: 'a building where local people meet for activities' },
      { w: 'volunteer', m: 'work without being paid to help others; a person who does this' },
      { w: 'loneliness', m: 'the sad feeling of being alone' },
      { w: 'support', m: 'help someone, especially when they have problems' },
      { w: 'council', m: 'the group of people who run a town or city' },
      { w: 'unemployed', m: 'without a job' },
      { w: 'raise money', m: 'collect money for a purpose' }
    ],
    grammar: {
      title: 'Modals of possibility and deduction: might, may, could, must, can\'t',
      text: 'Use might, may or could + infinitive when something is possibly true (about 50%). Use must when you are almost sure something is true, because you have evidence. Use can\'t when you are almost sure something is not true. Do not use mustn\'t for deduction – the opposite of must here is can\'t.',
      ex: ['The shop might close next year.', "She's lost her job. She must be worried.", "That can't be right – the bill is usually much lower.", 'Volunteers could make a big difference.']
    },
    examples: [
      'With the cost of living so high, many young people can\'t afford to rent a flat.',
      "He's volunteered at the food bank every week for ten years. He must really care about the community.",
      'The council might find the money, but it may take months.',
      "Loneliness can be a serious problem for older people who live alone.",
      "This electricity bill can't be correct – it's three times higher than last month."
    ],
    practice: [
      mcq('b1-society-p1', 'grammar', 1, "Their lights are all off. They ___ be on holiday, but I'm not sure.", ['must', 'might', "can't", 'mustn\'t'], 1, 'Possibility, not certain: might.'),
      mcq('b1-society-p2', 'grammar', 2, "He's been looking for a job for a year. He ___ feel very frustrated.", ['must', "can't", 'mustn\'t', 'could not'], 0, 'Almost sure from evidence: must.'),
      gap('b1-society-p3', 'vocab', 1, "Prices have gone up so much that we can't ___ a holiday this year.", ['afford'], 'Afford = have enough money for.'),
      ord('b1-society-p4', 'grammar', 2, 'Put the words in order.', ['That', "can't", 'be', 'true'], ["That can't be true"], "Can't + be = almost sure something is not true."),
      err('b1-society-p5', 'grammar', 3, "She's lived here for only a week, so she mustn't know many people yet.", ["She's lived here", 'for only a week', "so she mustn't know", 'many people yet'], 2, "For deduction, the negative of must is can't: so she can't know many people yet.")
    ],
    test: {
      listening: {
        title: 'Bad news at the bus stop',
        script: [
          { speaker: 'Bill', accent: 'en-GB', text: "Morning, Carmen. Have you seen the notice on the community centre door? It's closing at the end of the month." },
          { speaker: 'Carmen', accent: 'en-GB', text: "Closing? That can't be right. They only repainted it last year." },
          { speaker: 'Bill', accent: 'en-GB', text: "I'm afraid it's true. The council says it can't pay the heating bills any more." },
          { speaker: 'Carmen', accent: 'en-GB', text: 'That\'s awful. Lots of older people go there for lunch on Tuesdays. For some of them, it might be the only conversation they have all week.' },
          { speaker: 'Bill', accent: 'en-GB', text: 'I know. Mrs Green from number twelve never misses it. She must be really upset.' },
          { speaker: 'Carmen', accent: 'en-GB', text: 'Maybe we could do something. If enough people helped for free, we might be able to keep it open ourselves.' },
          { speaker: 'Bill', accent: 'en-GB', text: "There's a meeting about it on Thursday evening at the school. I'm going to go." },
          { speaker: 'Carmen', accent: 'en-GB', text: "Count me in. I'll post a message in the street's group chat too, so more people know." }
        ]
      },
      questions: [
        mcq('b1-society-t1', 'listening', 1, 'Why is the community centre closing?', ["The building is in very bad condition.","Nobody uses it any more.","Heating it has become too expensive.","The council wants to sell it."], 2, "The council says it can't pay the heating bills any more."),
        mcq('b1-society-t2', 'listening', 2, "What is Carmen's first reaction to the news?", ["She is not surprised.","She finds it hard to believe.","She thinks it is a good idea to close it.","She is angry with Bill."], 1, "That can't be right – she is almost sure it is not true."),
        mcq('b1-society-t3', 'listening', 2, 'Why is the Tuesday lunch so important for some older people?', ["The lunch is free for older people.","It may be their only conversation all week.","It is the only warm place they can go.","Their families work at the centre."], 1, 'It might be the only conversation they have all week.'),
        mcq('b1-society-t4', 'listening', 3, 'What does Carmen suggest?', ["asking the council to pay the heating bills","local people running the centre as volunteers","moving the Tuesday lunch to the school","posting a notice on the centre's door"], 1, 'If enough people helped for free, we might be able to keep it open ourselves.'),
        gap('b1-society-t5', 'listening', 1, 'The meeting about the centre is on ___ evening.', ['Thursday'], 'There is a meeting on Thursday evening at the school.'),
        mcq('b1-society-t6', 'grammar', 2, "You've worked twelve hours today. You ___ be exhausted!", ['must', 'might', "can't", 'mustn\'t'], 0, 'Almost sure from evidence: must.'),
        mcq('b1-society-t7', 'grammar', 2, "That ___ be Anna at the door. She's in Australia this month.", ['must', 'might', "can't", 'may'], 2, "Almost sure it is not true: can't."),
        gap('b1-society-t8', 'grammar', 2, "I'm not sure why the bus is late. There ___ be a lot of traffic.", ['might', 'may', 'could'], 'Possibility: might / may / could.'),
        ord('b1-society-t9', 'grammar', 3, 'Put the words in order.', ['The council', 'may', 'close', 'the library', 'next year'], ['The council may close the library next year', 'Next year the council may close the library'], 'May + infinitive for possibility.'),
        err('b1-society-t10', 'grammar', 3, 'Many families might to struggle this winter if energy prices keep rising.', ['Many families', 'might to struggle', 'this winter', 'if energy prices keep rising'], 1, 'Modal verbs are followed by the infinitive without to: might struggle.'),
        mcq('b1-society-t11', 'vocab', 1, 'She works as a ___ at the hospital every Saturday. She does not get paid.', ['council', 'volunteer', 'bill', 'community'], 1, 'A volunteer works without being paid.'),
        gap('b1-society-t12', 'vocab', 2, 'The school is selling cakes to ___ money for new computers.', ['raise'], 'Raise money = collect money for a purpose.'),
        mcq('b1-society-t13', 'vocab', 2, 'Since the factory closed, many people in the town have been ___.', ['unemployed', 'volunteered', 'supported', 'afforded'], 0, 'Unemployed = without a job.'),
        mcq('b1-society-t14', 'vocab', 3, 'Rent, food and transport are all more expensive. The ___ has risen sharply this year.', ["standard of living","quality of life","cost of living","council tax"], 2, 'The cost of living = how much money people need for basic things.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Write a short article (100–140 words) for your local newsletter about one everyday challenge in your community (e.g. high prices, loneliness, lack of facilities). Explain the problem, say what might happen in the future, and suggest how people could help.',
      checklist: ['I explained the problem clearly with an example.', 'I used might / may / could for possibilities.', "I used must or can't for something I am almost sure about.", 'I suggested at least one practical solution.']
    }
  },

  // ───────────────────────── 13. News and Information ─────────────────────────
  {
    id: 'b1-news', level: 'B1', n: 13, title: 'News and Information',
    objective: 'By the end you can talk about where you get news, judge whether information is reliable, and report what other people said using reported speech.',
    vocab: [
      { w: 'headline', m: 'the title of a news story, in large letters' },
      { w: 'article', m: 'a piece of writing in a newspaper, magazine or website' },
      { w: 'journalist', m: 'a person who writes or reports the news' },
      { w: 'source', m: 'where information comes from' },
      { w: 'reliable', m: 'that you can trust: a reliable news website' },
      { w: 'fake news', m: 'false stories that look like real news' },
      { w: 'breaking news', m: 'news about something that is happening now' },
      { w: 'current affairs', m: 'important political and social events happening now' },
      { w: 'according to', m: 'as said or reported by: According to the report, prices will rise.' },
      { w: 'share', m: 'send something on social media so others can see it' },
      { w: 'interview', m: 'a meeting where a journalist asks someone questions' },
      { w: 'the latest', m: 'the newest: Have you heard the latest news?' }
    ],
    grammar: {
      title: 'Reported speech: statements',
      text: 'When we report what someone said, we usually move the verb one step back in time: present → past, present perfect → past perfect, will → would, can → could. Pronouns and time words often change too (today → that day, tomorrow → the next day). Use say (that) without a person, and tell + person (that).',
      ex: ['"I am tired." → She said (that) she was tired.', '"We will open a new station." → The mayor said they would open a new station.', '"I have seen the report." → He told me he had seen the report.', '"I can\'t come tomorrow." → She said she couldn\'t come the next day.']
    },
    examples: [
      'The journalist said that the factory had closed the day before.',
      'My brother told me he had read the article twice.',
      'According to the headline, the city will ban cars – but the article says something different.',
      'She said she would check the source before she shared it.',
      "I always watch the breaking news on my phone, but I don't trust every website."
    ],
    practice: [
      mcq('b1-news-p1', 'grammar', 1, '"I like this newspaper." → Tom said he ___ that newspaper.', ['likes', 'liked', 'has liked', 'will like'], 1, 'Present simple → past simple in reported speech.'),
      mcq('b1-news-p2', 'grammar', 2, 'She ___ me that the story was not true.', ['said', 'told', 'says', 'spoke'], 1, 'Tell needs a person after it: told me.'),
      gap('b1-news-p3', 'grammar', 2, '"I will call you later." → He said he ___ call me later.', ['would'], 'Will → would.'),
      mcq('b1-news-p4', 'vocab', 1, 'I only read the ___, not the whole article, so I missed the details.', ['source', 'headline', 'journalist', 'interview'], 1, 'The headline is the title of a news story.'),
      ord('b1-news-p5', 'grammar', 2, 'Put the words in order.', ['The minister', 'said', 'that', 'prices', 'would', 'fall'], ['The minister said that prices would fall'], 'Say + that + reported clause with would.'),
      err('b1-news-p6', 'grammar', 3, 'The reporter said us that the road would be closed for a week.', ['The reporter said us', 'that the road', 'would be closed', 'for a week'], 0, 'Say does not take a person directly. Use told us (or said to us).')
    ],
    test: {
      reading: {
        title: 'Before you share it, check it',
        text: "Last month a photo of a shark swimming down a flooded motorway appeared on social media. Within hours, thousands of people had shared it. One user wrote that she had seen the shark with her own eyes. The problem? The photo was ten years old, and someone had changed it with editing software.\n\nStories like this spread quickly because they are surprising, and we love sharing surprising things with our friends. But according to a recent survey, more than half of young people say they have shared a story which later turned out to be false.\n\nSo how can you tell if a story is reliable? First, look at the source. Is it a well-known news organisation, or a website you have never heard of? Second, read more than the headline. Headlines are written to grab your attention, and the article often tells a more complicated story. Third, check whether other news sites are reporting the same thing. If a story is true and important, journalists everywhere will be writing about it.\n\nFinally, remember that a photo is not always proof. Search for the image online. You may discover that it comes from a completely different place or time."
      },
      listening: {
        title: 'A new tram line?',
        script: [
          { speaker: 'Leo', accent: 'en-GB', text: "Did you hear the news this morning? They're finally building the new tram line." },
          { speaker: 'Grace', accent: 'en-GB', text: 'Really? Where did you hear that?' },
          { speaker: 'Leo', accent: 'en-GB', text: 'On the local radio. They interviewed the mayor. She said the work would start in March and would take about two years.' },
          { speaker: 'Grace', accent: 'en-GB', text: "Two years? I bet it takes longer. What about the roads?" },
          { speaker: 'Leo', accent: 'en-GB', text: 'She told the reporter that the main street would be closed for six months, but the buses would keep running on other roads.' },
          { speaker: 'Grace', accent: 'en-GB', text: "That'll be terrible for the shops." },
          { speaker: 'Leo', accent: 'en-GB', text: 'Actually, they spoke to a shop owner too. He said he was worried, but he thought the tram would bring more customers in the long run.' },
          { speaker: 'Grace', accent: 'en-GB', text: "Well, I'll believe it when I see it. They promised us a tram line ten years ago as well." }
        ]
      },
      questions: [
        mcq('b1-news-t1', 'reading', 1, 'What was wrong with the shark photo?', ['It was taken in another country.', 'It was old and had been changed.', 'It showed a different animal.', 'It was a drawing.'], 1, 'The photo was ten years old and had been edited.'),
        mcq('b1-news-t2', 'reading', 2, 'Why, according to the writer, do stories like this spread so fast?', ["People enjoy passing on surprising things.","Journalists usually share them first on their websites.","They are usually true.","Social media companies promote them."], 0, 'They are surprising, and we love sharing surprising things with our friends.'),
        gap('b1-news-t3', 'reading', 2, 'In the survey, more than ___ of young people said they had shared a false story.', ['half', '50%', '50 percent', 'fifty percent'], 'More than half of young people say they have shared a story which later turned out to be false.'),
        mcq('b1-news-t4', 'reading', 3, 'What does the writer suggest about headlines?', ["They are usually false and should be ignored.","They are the most reliable part of a story.","They grab attention and may not tell the full story.","They are written to match the photos."], 2, 'Headlines are written to grab your attention, and the article often tells a more complicated story.'),
        mcq('b1-news-t5', 'reading', 3, 'Why should you check other news sites?', ["An important true story will appear in many places.","Other sites usually have better and newer photos.","Social media stories are almost always false.","Big news sites report stories faster."], 0, 'If a story is true and important, journalists everywhere will be writing about it.'),
        mcq('b1-news-t6', 'listening', 1, 'Where did Leo hear about the tram line?', ["on the TV news","on the local radio","in a newspaper","from a shop owner"], 1, 'On the local radio. They interviewed the mayor.'),
        gap('b1-news-t7', 'listening', 1, 'According to the mayor, the work will begin in ___.', ['March'], 'She said the work would start in March.'),
        mcq('b1-news-t8', 'listening', 2, 'What will happen to the main street?', ['It will close for two years.', 'Buses will use it instead of cars.', 'It will be closed for half a year.', 'It will stay open at weekends.'], 2, 'The main street would be closed for six months.'),
        mcq('b1-news-t9', 'listening', 3, "What was the shop owner's view?", ["He was only worried about losing customers.","He was angry with the mayor about the roads.","He was worried now but hopeful for the future.","He thought the tram would never be built."], 2, 'He said he was worried, but thought the tram would bring more customers in the long run.'),
        mcq('b1-news-t10', 'listening', 2, 'How does Grace feel about the news?', ['excited', 'doubtful', 'angry', 'uninterested'], 1, "I'll believe it when I see it – a promise was broken ten years ago."),
        gap('b1-news-t11', 'grammar', 2, '"I have finished the article." → She said she ___ finished the article.', ['had'], 'Present perfect → past perfect: had finished.'),
        gap('b1-news-t12', 'grammar', 2, '"We can\'t confirm the story." → The police said they ___ confirm the story.', ["couldn't", 'could not'], "Can't → couldn't."),
        err('b1-news-t13', 'grammar', 3, 'Yesterday my friend told me that she will start a new job the next week.', ['Yesterday my friend', 'told me', 'that she will start', 'a new job the next week'], 2, 'Will → would in reported speech: that she would start …'),
        mcq('b1-news-t14', 'vocab', 2, 'I never trust that website. It is not a ___ source of information.', ['reliable', 'breaking', 'latest', 'current'], 0, 'Reliable = that you can trust.'),
        gap('b1-news-t15', 'vocab', 2, '___ to the weather forecast, it will snow tonight.', ['According'], 'According to = as reported by.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Write an email to a friend (100–140 words) telling them about a news story you heard or read recently. Report what people in the story said, and give your opinion about whether the source was reliable.',
      checklist: ['I used at least three reported statements (said that …, told me that …).', 'I changed tenses correctly (is → was, will → would …).', 'I commented on how reliable the source was.', 'I used at least four news words (headline, source, journalist …).']
    }
  },

  // ───────────────────────── 14. Experiences and Storytelling ─────────────────────────
  {
    id: 'b1-stories', level: 'B1', n: 14, title: 'Experiences and Storytelling',
    objective: 'By the end you can tell a story about something that happened to you, set the scene, put events in order, and say how you felt.',
    vocab: [
      { w: 'suddenly', m: 'quickly and unexpectedly' },
      { w: 'at first', m: 'at the beginning (often before a change)' },
      { w: 'in the end', m: 'finally, after a lot of time or problems' },
      { w: 'eventually', m: 'after a long time or a lot of effort' },
      { w: 'it turned out (that)', m: 'used to say what the true situation was: It turned out that he was my cousin!' },
      { w: 'realise', m: 'suddenly understand or notice something' },
      { w: 'by accident', m: 'without planning or wanting to' },
      { w: 'luckily', m: 'used to say something good happened by chance' },
      { w: 'afterwards', m: 'later, after the event' },
      { w: 'embarrassing', m: 'making you feel silly in front of other people' },
      { w: 'terrifying', m: 'very frightening' },
      { w: 'unexpected', m: 'surprising because you did not think it would happen' }
    ],
    grammar: {
      title: 'Past continuous and past simple',
      text: 'Use the past continuous (was/were + -ing) for an action in progress at a time in the past, or to describe the background of a story. Use the past simple for completed actions, especially a short action that interrupts a longer one. When usually goes with the past simple; while usually goes with the past continuous.',
      ex: ['I was walking home when it started to rain.', 'While we were having dinner, the lights went out.', 'It was a cold night and the wind was blowing.', 'When the phone rang, I was taking a shower.']
    },
    examples: [
      'I was waiting for the bus when I suddenly realised I had left my wallet at home.',
      'While we were climbing the hill, the fog came down.',
      'At first I was terrified, but in the end it was a great experience.',
      'I met my best friend by accident – I sat in her seat on the train!',
      'It turned out that the strange noise was just the cat.'
    ],
    practice: [
      mcq('b1-stories-p1', 'grammar', 1, 'I ___ TV when my friend called.', ['watched', 'was watching', 'am watching', 'were watching'], 1, 'Longer action in progress, interrupted: was watching.'),
      gap('b1-stories-p2', 'grammar', 2, 'While they were walking in the park, they ___ (find) a wallet.', ['found'], 'The short completed action: past simple, found.'),
      mcq('b1-stories-p3', 'vocab', 1, "I didn't plan to meet him. It happened ___.", ['by accident', 'at first', 'afterwards', 'luckily'], 0, 'By accident = without planning.'),
      ord('b1-stories-p4', 'grammar', 2, 'Put the words in order.', ['I', 'was', 'cooking', 'when', 'the fire alarm', 'went off'], ['I was cooking when the fire alarm went off', 'When the fire alarm went off I was cooking'], 'Past continuous (background) + when + past simple (interruption).'),
      err('b1-stories-p5', 'grammar', 3, 'When I was arriving at the station, the train had already left.', ['When I was arriving', 'at the station', 'the train', 'had already left'], 0, 'Arriving is a short, complete action here: When I arrived …')
    ],
    test: {
      reading: {
        title: 'The wrong wedding',
        text: "A few years ago I was working as a waiter at a hotel in Edinburgh. One Saturday, while I was setting the tables for a big wedding lunch, my manager called. He asked me to drive a wedding cake to another hotel across the city.\n\nIt was raining heavily when I set off, and the traffic was terrible. When I finally arrived, the guests were already sitting down to eat. I carried the cake into the room and everyone started clapping. I was feeling quite proud of myself until the bride looked at the cake and went pale. The names on it were wrong.\n\nAt first I thought the bakery had made a mistake. Then I realised what had happened: I was at the wrong hotel. There were two hotels in the city with almost the same name, and I had gone to the wrong one.\n\nLuckily, the bride saw the funny side. While I was apologising, she was already laughing. In the end I delivered the cake to the right wedding, only forty minutes late. Afterwards, the first couple sent a card to my hotel. It said: 'Thank you for the best story of our wedding day.'"
      },
      listening: {
        title: 'Locked out',
        script: [
          { speaker: 'Lily', accent: 'en-GB', text: "You'll never guess what happened to me last night." },
          { speaker: 'Owen', accent: 'en-GB', text: 'Go on.' },
          { speaker: 'Lily', accent: 'en-GB', text: "I was walking home from the gym at about ten when I realised my keys weren't in my bag. I'd left them in the changing room." },
          { speaker: 'Owen', accent: 'en-GB', text: 'Oh no. Was anyone at home to let you in?' },
          { speaker: 'Lily', accent: 'en-GB', text: 'No, my flatmate was staying at her parents\' place. So I went back to the gym, but while I was walking there, it started pouring with rain. And when I got there, the doors were locked.' },
          { speaker: 'Owen', accent: 'en-GB', text: 'What did you do?' },
          { speaker: 'Lily', accent: 'en-GB', text: 'I was standing outside, completely soaked, when a cleaner came out with the rubbish. She let me in, and my keys were exactly where I\'d left them, on the bench.' },
          { speaker: 'Owen', accent: 'en-GB', text: 'That was lucky!' },
          { speaker: 'Lily', accent: 'en-GB', text: "I know. And it turned out she lives on my street, so we walked home together. Now we're friends!" }
        ]
      },
      questions: [
        mcq('b1-stories-t1', 'reading', 1, 'What was the writer doing when the manager phoned?', ['driving to another hotel', 'preparing tables for a meal', 'serving the wedding guests', 'collecting a cake from the bakery'], 1, 'While I was setting the tables for a big wedding lunch, my manager called.'),
        mcq('b1-stories-t2', 'reading', 2, 'Why did the bride go pale?', ['The cake was damaged.', 'The writer was very late.', 'The cake had the wrong names on it.', 'The guests were laughing at her.'], 2, 'The names on it were wrong.'),
        mcq('b1-stories-t3', 'reading', 2, 'What caused the mistake?', ['The bakery wrote the wrong names.', 'The manager gave the wrong address.', 'Two hotels had very similar names.', 'The rain made the writer take a different road.'], 2, 'There were two hotels with almost the same name, and the writer went to the wrong one.'),
        mcq('b1-stories-t4', 'reading', 3, 'How did the first couple feel about what happened, in the end?', ["They were angry with the hotel for the mistake.","They thought it was funny and memorable.","They wanted a new cake.","They complained to the manager."], 1, 'The bride laughed, and the couple thanked the writer for the best story of their wedding day.'),
        gap('b1-stories-t5', 'reading', 2, 'The cake reached the right wedding ___ minutes late.', ['forty', '40'], 'Only forty minutes late.'),
        mcq('b1-stories-t6', 'listening', 1, "Where had Lily left her keys?", ["at home","in the gym changing room","at her flatmate's parents' house","in a café"], 1, "I'd left them in the changing room."),
        mcq('b1-stories-t7', 'listening', 2, "Why couldn't Lily's flatmate help her?", ['She was asleep.', 'She was away from home.', 'She had also lost her keys.', 'She was at the gym.'], 1, "Her flatmate was staying at her parents' place."),
        mcq('b1-stories-t8', 'listening', 2, 'What happened while Lily was going back to the gym?', ['She lost her phone.', 'It began to rain heavily.', 'She met her flatmate.', 'The gym phoned her.'], 1, 'While I was walking there, it started pouring with rain.'),
        mcq('b1-stories-t9', 'listening', 3, 'What did Lily find out about the cleaner?', ['She worked at Lily\'s office.', 'She was Lily\'s flatmate\'s sister.', 'She was Lily\'s neighbour.', 'She had found the keys and taken them home.'], 2, 'It turned out she lives on my street.'),
        gap('b1-stories-t10', 'grammar', 1, 'We ___ (drive) to the coast when the car broke down.', ['were driving'], 'Action in progress when another action interrupted it: were driving.'),
        mcq('b1-stories-t11', 'grammar', 2, '___ I was waiting for the doctor, I read a whole magazine.', ['When', 'While', 'During', 'Suddenly'], 1, 'While + past continuous for the longer action.'),
        err('b1-stories-t12', 'grammar', 3, 'It was a beautiful morning, the birds were singing and I walking along the beach.', ['It was a beautiful morning', 'the birds were singing', 'and I walking', 'along the beach'], 2, 'The past continuous needs "was": and I was walking.'),
        ord('b1-stories-t13', 'grammar', 2, 'Put the words in order.', ['While', 'I', 'was', 'sleeping', 'someone', 'knocked', 'on the door'], ['While I was sleeping someone knocked on the door', 'Someone knocked on the door while I was sleeping'], 'While + past continuous, past simple for the interruption.'),
        mcq('b1-stories-t14', 'vocab', 2, 'I waited for two hours, and ___ the bus came.', ['suddenly', 'eventually', 'by accident', 'at first'], 1, 'Eventually = after a long time.'),
        mcq('b1-stories-t15', 'vocab', 2, 'I called my teacher "Mum" in front of the whole class. It was so ___!', ['terrifying', 'unexpected', 'embarrassing', 'lucky'], 2, 'Embarrassing = making you feel silly in front of others.')
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Tell a story (1–2 minutes) about a time something unexpected happened to you. Set the scene, describe what happened in order, and explain how it ended and how you felt.',
      checklist: ['I used the past continuous to set the scene (I was … -ing).', 'I used the past simple for the main events.', 'I used sequencing words (at first, suddenly, in the end, afterwards).', 'I said how I felt and what I learned.']
    }
  },

  // ───────────────────────── 15. Opinions and Arguments ─────────────────────────
  {
    id: 'b1-opinions', level: 'B1', n: 15, title: 'Opinions and Arguments',
    objective: 'By the end you can give your opinion on familiar issues, support it with reasons and examples, and connect contrasting ideas with although, however and because of.',
    vocab: [
      { w: 'in my opinion', m: 'used to introduce what you think' },
      { w: 'as far as I\'m concerned', m: 'in my opinion (a little stronger)' },
      { w: 'point of view', m: 'a way of thinking about something' },
      { w: 'agree with', m: 'have the same opinion as someone' },
      { w: 'disagree', m: 'have a different opinion' },
      { w: 'advantage', m: 'a good point about something' },
      { w: 'disadvantage', m: 'a bad point about something' },
      { w: 'on the one hand … on the other hand', m: 'used to compare two different points' },
      { w: 'reason', m: 'why something happens or why you think something' },
      { w: 'convince', m: 'make someone believe something is true' },
      { w: 'compromise', m: 'an agreement where each side accepts less than it wanted' },
      { w: 'ban', m: 'officially stop something: The school banned phones in class.' }
    ],
    grammar: {
      title: 'Linking contrast and reason: although, however, because, because of',
      text: 'Although joins two clauses in one sentence: Although it was cheap, I didn\'t buy it. However usually starts a new sentence and is followed by a comma: It was cheap. However, I didn\'t buy it. Because is followed by a clause (subject + verb); because of is followed by a noun or noun phrase: because it rained / because of the rain.',
      ex: ['Although homework can be useful, too much is stressful.', 'Uniforms are practical. However, many students dislike them.', 'I stayed at home because I felt ill.', 'The match was cancelled because of the storm.']
    },
    examples: [
      'In my opinion, school should start later because teenagers need more sleep.',
      "Although I see your point of view, I don't agree with you.",
      'Cars are convenient. However, they cause a lot of pollution.',
      'Many people support the ban because of the noise at night.',
      'On the one hand, it saves money; on the other hand, it takes more time.'
    ],
    practice: [
      mcq('b1-opinions-p1', 'grammar', 1, 'The flight was delayed ___ the fog.', ['because', 'because of', 'although', 'however'], 1, 'Because of + noun (the fog).'),
      mcq('b1-opinions-p2', 'grammar', 2, '___ the film was long, nobody felt bored.', ['However', 'Because of', 'Although', 'But'], 2, 'Although joins two clauses and shows contrast.'),
      gap('b1-opinions-p3', 'vocab', 1, 'I ___ with you. Exams are not the only way to test students.', ['agree'], 'Agree with = have the same opinion as.'),
      ord('b1-opinions-p4', 'grammar', 2, 'Put the words in order.', ['It', 'is', 'expensive', 'However', 'it', 'is', 'worth it'], ['It is expensive However it is worth it'], 'However starts the second sentence and shows contrast.'),
      err('b1-opinions-p5', 'grammar', 3, 'Many people use bikes because of they are cheap and healthy.', ['Many people use bikes', 'because of', 'they are cheap', 'and healthy'], 1, 'Before a clause (they are …), use because, not because of.')
    ],
    test: {
      reading: {
        title: 'Forum: Should shops close on Sundays?',
        text: "Anna, Vienna\nWhere I live, most shops close on Sundays, and I love it. Although it's annoying when I forget to buy milk, Sunday feels like a real day of rest. Families spend time together, and the streets are quiet. In my opinion, we simply don't need to shop seven days a week.\n\nRaj, Manchester\nI disagree. Lots of people work Monday to Friday and spend Saturday doing housework, so Sunday is the only day they have time to shop. Also, many students depend on weekend jobs. If shops closed, they would lose that money. However, I do think staff should get extra pay for working on Sundays.\n\nLucy, Sydney\nI can see both sides. On the one hand, shopping centres give people somewhere to go, especially when the weather is bad. On the other hand, small shops can't afford to open every day, so the big supermarkets win. Because of this, I'd support a compromise: big stores closed, small family shops open."
      },
      listening: {
        title: 'Radio debate: homework for young children',
        script: [
          { speaker: 'Presenter', accent: 'en-GB', text: "Today's question: should primary schools stop giving homework? Ms Carter, you're a teacher. What's your view?" },
          { speaker: 'Ms Carter', accent: 'en-GB', text: "I think a small amount is useful. Although children work hard all day, ten or fifteen minutes of reading at home makes a real difference. However, I'm against long worksheets for young children. Mostly they just create stress." },
          { speaker: 'Presenter', accent: 'en-GB', text: "Dev, you're a parent of two. Do you agree?" },
          { speaker: 'Dev', accent: 'en-GB', text: "Partly. My kids are exhausted when they get home because of the long school day, and every evening turns into an argument about maths. I'd stop all homework for under-elevens, apart from reading." },
          { speaker: 'Presenter', accent: 'en-GB', text: "But isn't there a risk that children fall behind?" },
          { speaker: 'Dev', accent: 'en-GB', text: "I don't think so. As far as I'm concerned, playing outside and spending time with family teach them just as much as a worksheet." },
          { speaker: 'Ms Carter', accent: 'en-GB', text: "That's a fair point. On the other hand, some children don't have anyone to read with at home. Reading clubs at school after lessons could help them." }
        ]
      },
      questions: [
        mcq('b1-opinions-t1', 'reading', 1, 'What does Anna like about Sundays?', ['She can go shopping with her family.', 'The day is calm and restful.', 'She works fewer hours.', 'The shops have special offers.'], 1, 'Sunday feels like a real day of rest, and the streets are quiet.'),
        mcq('b1-opinions-t2', 'reading', 2, 'Why does Raj mention students?', ["Many of them depend on weekend jobs.","They only have time to shop on Sundays.","They should get extra pay on Sundays.","They prefer to shop in big supermarkets."], 0, 'Many students depend on weekend jobs.'),
        mcq('b1-opinions-t3', 'reading', 2, 'What does Raj think should happen?', ['Shops should close on Saturdays.', 'Sunday workers should be paid more.', 'Only small shops should open.', 'Students should not work.'], 1, 'Staff should get extra pay for working on Sundays.'),
        mcq('b1-opinions-t4', 'reading', 3, 'Which writer admits a small disadvantage of their own opinion?', ['Anna', 'Raj', 'Lucy', 'none of them'], 0, "Anna: Although it's annoying when I forget to buy milk …"),
        mcq('b1-opinions-t5', 'reading', 3, "What is Lucy's final position?", ["All shops should open every day of the week.","All shops should close on Sundays to give rest.","Only big supermarkets should open on Sundays.","Small shops should open, but big stores should close."], 3, 'Big stores closed, small family shops open.'),
        mcq('b1-opinions-t6', 'listening', 1, 'What kind of homework does Ms Carter support?', ["long worksheets at the weekend","a short amount of reading","maths practice every evening","no homework for under-elevens"], 1, 'Ten or fifteen minutes of reading at home makes a real difference.'),
        mcq('b1-opinions-t7', 'listening', 2, "Why are Dev's children tired after school?", ['They go to bed late.', 'They do sports after school.', 'The school day is long.', 'They have too much reading.'], 2, 'They are exhausted because of the long school day.'),
        mcq('b1-opinions-t8', 'listening', 3, 'What do Ms Carter and Dev agree about?', ['Homework should be banned completely.', 'Reading at home is acceptable.', 'Maths homework is important.', 'Children should do worksheets.'], 1, 'Ms Carter supports reading; Dev would stop all homework apart from reading.'),
        mcq('b1-opinions-t9', 'listening', 2, 'What does Ms Carter suggest at the end?', ["after-school reading clubs","longer school days","more maths homework","more reading at home with parents only"], 0, 'Reading clubs at school after lessons could help them.'),
        gap('b1-opinions-t10', 'grammar', 1, 'Many people moved away ___ of the high rents.', ['because'], 'Because of + noun phrase (the high rents).'),
        mcq('b1-opinions-t11', 'grammar', 2, 'Public transport is cheap. ___, it is often late.', ['Although', 'Because', 'However', 'Because of'], 2, 'However starts a new sentence to show contrast and is followed by a comma.'),
        ord('b1-opinions-t12', 'grammar', 3, 'Put the words in order.', ['Although', 'I', 'understand', 'your point', 'I', 'still', 'disagree'], ['Although I understand your point I still disagree', 'I still disagree although I understand your point'], 'Although + clause, main clause (or the other way round).'),
        err('b1-opinions-t13', 'grammar', 3, 'Although the plan has some advantages, but I think it is too expensive.', ['Although the plan', 'has some advantages', 'but I think', 'it is too expensive'], 2, 'Do not use although and but together: Although the plan has some advantages, I think it is too expensive.'),
        mcq('b1-opinions-t14', 'vocab', 2, 'They wanted different things, so in the end they reached a ___.', ['compromise', 'ban', 'disadvantage', 'reason'], 0, 'A compromise = an agreement where each side accepts less.'),
        gap('b1-opinions-t15', 'vocab', 2, 'He gave me lots of good reasons, and in the end he ___ me to join the club.', ['convinced', 'persuaded'], 'Convince = make someone believe or agree.')
      ]
    },
    task: {
      kind: 'writing', minWords: 100,
      prompt: 'Write an opinion article (100–140 words) for a student magazine: "Should students be allowed to use phones at school?" Give your opinion, two reasons with examples, and one point from the other side.',
      checklist: ['I stated my opinion clearly at the start and the end.', 'I gave two reasons with examples.', 'I used although, however and because / because of correctly.', 'I mentioned the other point of view.']
    }
  }
];
