// LEVEL UP · A1 (Beginner) topic lessons and tests. Original LEVEL UP material (not official CEFR/Cambridge/IELTS content).
import type { Topic, TQ, TSkill, Line } from './types';

type D = 1 | 2 | 3;
type Q = Omit<TQ, 'id'>;
interface Draft {
  id: string; title: string; objective: string;
  vocab: { w: string; m: string }[];
  grammar: Topic['grammar'];
  examples: string[];
  practice: Q[];
  test: { reading?: { title: string; text: string }; listening?: { title: string; script: Line[] }; questions: Q[] };
  task?: Topic['task'];
}

const mc = (skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D = 1): Q => ({ skill, type: 'mcq', q, options, answer, explain, difficulty });
const gp = (skill: TSkill, q: string, answer: string[], explain: string, difficulty: D = 1): Q => ({ skill, type: 'gap', q, answer, explain, difficulty });
const od = (skill: TSkill, words: string[], answer: string[], explain: string, difficulty: D = 1): Q => ({ skill, type: 'order', q: 'Put the words in the correct order.', words, answer, explain, difficulty });
const er = (skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D = 2): Q => ({ skill, type: 'error', q, options, answer, explain, difficulty });
const V = (...items: string[]) => items.map(s => { const [w, m] = s.split('|'); return { w, m }; });
const L = (speaker: string, accent: Line['accent'], text: string): Line => ({ speaker, accent, text });
const GB = 'en-GB', US = 'en-GB', AU = 'en-GB';

const DRAFTS: Draft[] = [
  // 1 ─────────────────────────────────────────────
  {
    id: 'a1-alphabet', title: 'Alphabet and Spelling',
    objective: 'By the end you can say the English alphabet, spell your name and email address, and ask someone to spell or repeat a word.',
    vocab: V(
      'letter|A, B and C are letters.',
      'alphabet|All the letters from A to Z (26 letters).',
      'spell|Say the letters of a word: N-A-M-E.',
      'vowel|The letters A, E, I, O, U.',
      'consonant|Letters that are not vowels: B, C, D, F …',
      'capital letter|A big letter: A, B, C. Names start with one.',
      'small letter|A little letter: a, b, c.',
      'double|Two of the same letter: BOOK = B, double O, K.',
      'word|"Cat" is a word with three letters.',
      'How do you spell it?|A question to ask for the letters of a word.',
      'Can you repeat that, please?|Please say it again.',
      'at / dot|In email addresses: @ = at, . = dot.'
    ),
    grammar: {
      title: 'a and an',
      text: 'Use a before a word that starts with a consonant sound: a book, a pen. Use an before a word that starts with a vowel sound (a, e, i, o, u): an apple, an email. Use a or an with one thing only.',
      ex: ['This is a letter.', 'I have an email from my teacher.', 'It is an orange, not a lemon.', 'She has an umbrella and a bag.']
    },
    examples: [
      "A: What's your name? B: Anna Brook.",
      'A: How do you spell your surname? B: B-R-O-O-K. Brook, with double O.',
      'A: Sorry, can you repeat that, please? B: Yes. B-R-O-O-K.',
      'There are five vowels in English: A, E, I, O and U.',
      'My email address is tom.lee@mail.com: tom dot lee at mail dot com.'
    ],
    practice: [
      mc('vocab', 'Which letter is a vowel?', ['B', 'E', 'K', 'T'], 1, 'E is a vowel. The vowels are A, E, I, O and U.'),
      gp('grammar', 'I have ___ apple in my bag.', ['an'], 'Apple starts with a vowel sound, so we use an.'),
      mc('grammar', 'Complete: This is ___ umbrella and that is ___ pen.', ['a / a', 'an / a', 'an / an', 'a / an'], 1, 'An umbrella (vowel sound), a pen (consonant sound).', 2),
      od('use', ['How', 'do', 'you', 'spell', 'your name'], ['How do you spell your name'], 'We ask: How do you spell your name?'),
      mc('vocab', "We spell BOOK like this: 'B, ___ O, K'.", ['double', 'two', 'capital', 'small'], 0, 'Two of the same letter together = double: B, double O, K.')
    ],
    test: {
      reading: {
        title: 'A note from a new student',
        text: 'Hello! My name is Sam Okafor. My surname is O-K-A-F-O-R. My email address is sam.okafor@mail.com. Please write my name with a capital S and a capital O. Thank you!'
      },
      listening: {
        title: 'At a hotel desk',
        script: [
          L('Receptionist', GB, "Good morning. What's your surname, please?"),
          L('Guest', US, "It's Wright."),
          L('Receptionist', GB, 'How do you spell that?'),
          L('Guest', US, 'W-R-I-G-H-T.'),
          L('Receptionist', GB, 'And your first name?'),
          L('Guest', US, 'Ella. E, double L, A.')
        ]
      },
      questions: [
        mc('vocab', 'How many letters are in the English alphabet?', ['24', '25', '26', '28'], 2, 'The English alphabet has 26 letters, from A to Z.'),
        mc('vocab', 'A, E, I, O and U are ___.', ['consonants', 'vowels', 'numbers', 'words'], 1, 'These five letters are the vowels.'),
        gp('vocab', 'B, C and D are ___. They are not vowels.', ['consonants', 'consonant'], 'Letters that are not vowels are consonants.', 2),
        mc('vocab', "In an email address, we say '@' as ___.", ['dot', 'at', 'and', 'line'], 1, '@ is "at". The full stop (.) is "dot".'),
        mc('grammar', 'Choose the correct words.', ['a orange', 'an orange', 'orange an'], 1, 'Orange starts with a vowel sound, so: an orange.'),
        gp('grammar', "It's ___ book about animals.", ['a'], 'Book starts with a consonant sound, so we use a.'),
        er('grammar', 'This is a apple and that is a banana.', ['This is', 'a apple', 'that is', 'a banana'], 1, 'Correct: an apple (apple starts with a vowel sound).'),
        mc('grammar', 'Which phrase is correct English?', ['an egg', 'a egg', 'an pen'], 0, 'Egg starts with a vowel sound: an egg. We say a pen.'),
        od('use', ['Can', 'you', 'repeat', 'that', 'please'], ['Can you repeat that please'], 'A polite question: Can you repeat that, please?'),
        mc('use', "You don't hear a name well. What do you say?", ['Can you repeat that, please?', 'How old are you?', 'Goodbye!', "It's a pen."], 0, 'We ask the person to say it again: Can you repeat that, please?', 2),
        mc('listening', 'How does the guest spell her surname?', ['RIGHT', 'WRITE', 'WRIGHT', 'WRIGTH'], 2, 'She says W-R-I-G-H-T.'),
        gp('listening', 'The guest\'s first name is ___.', ['Ella'], 'She says: Ella. E, double L, A.'),
        mc('listening', 'Which letter is double in the guest\'s first name?', ['E', 'L', 'A', 'R'], 1, 'E, double L, A: the L is double.', 3),
        mc('reading', "How many letters are in Sam's surname?", ['5', '6', '7', '8'], 1, 'O-K-A-F-O-R has six letters.', 2),
        mc('reading', 'Which letters must be capital letters?', ['S and O', 'S and M', 'A and K', 'O and R'], 0, 'Sam asks for a capital S (Sam) and a capital O (Okafor).')
      ]
    },
    task: {
      kind: 'writing', minWords: 20,
      prompt: 'Write a short note to a new teacher. Write your first name and surname, spell them letter by letter, and write your email address.',
      checklist: ['I wrote my first name and my surname.', 'I spelled my names letter by letter.', 'I used capital letters for names.', 'I wrote my email address and know how to say "at" and "dot".']
    }
  },
  // 2 ─────────────────────────────────────────────
  {
    id: 'a1-greetings', title: 'Greetings and Introductions',
    objective: 'By the end you can greet people at different times of day, introduce yourself and others, ask how someone is, and say goodbye.',
    vocab: V(
      'hello / hi|Words to greet someone. Hi is more informal.',
      'good morning|A greeting before 12 o\'clock.',
      'good afternoon|A greeting from 12 o\'clock to about 6 p.m.',
      'good evening|A greeting after about 6 p.m.',
      'goodbye / bye|Words you say when you leave.',
      'How are you?|A question about how someone feels.',
      "I'm fine, thanks.|An answer to How are you?",
      'Nice to meet you.|What you say when you meet someone for the first time.',
      'See you later.|Goodbye, I will see you again soon.',
      'This is …|Use it to introduce another person: This is my friend, Ana.',
      'Mr / Ms|Mr Smith (a man), Ms Smith (a woman).',
      'friend|A person you like and know well.'
    ),
    grammar: {
      title: 'be (am, is, are) with subject pronouns',
      text: 'Use am with I, is with he, she and it, and are with you, we and they. In speaking we usually use short forms: I\'m, you\'re, he\'s, she\'s, it\'s, we\'re, they\'re.',
      ex: ["I am Maria. = I'm Maria.", 'She is my friend.', 'We are students.', "They're in my class."]
    },
    examples: [
      "A: Hi, I'm Leo. B: Hello, Leo. I'm Sara. Nice to meet you.",
      'A: Good morning, Mr Patel. How are you? B: I\'m fine, thanks. And you?',
      "This is my friend, Ana. She's a student.",
      'Bye! See you later.'
    ],
    practice: [
      mc('grammar', 'We ___ friends.', ['am', 'is', 'are'], 2, 'We goes with are: we are (we\'re).'),
      gp('grammar', 'She ___ my teacher.', ['is', "'s"], 'She goes with is: she is (she\'s).'),
      mc('vocab', 'It is 7 p.m. You meet a friend. What do you say?', ['Good morning', 'Good evening', 'Good night', 'Goodbye'], 1, 'After about 6 p.m. we say good evening. Good night is for when you leave or go to bed.', 2),
      od('use', ['Nice', 'to', 'meet', 'you'], ['Nice to meet you'], 'We say Nice to meet you when we meet someone for the first time.'),
      mc('use', 'A: How are you? B: ___', ["I'm fine, thanks.", "I'm Leo.", 'Nice to meet you.', 'Goodbye.'], 0, "The answer to How are you? is about how you feel: I'm fine, thanks.")
    ],
    test: {
      listening: {
        title: 'A new teacher',
        script: [
          L('Tom', GB, "Good afternoon! I'm Tom. I'm the new English teacher."),
          L('Mia', AU, "Hi, Tom. I'm Mia. Nice to meet you."),
          L('Tom', GB, 'Nice to meet you too. Are you a student here?'),
          L('Mia', AU, "No, I'm not. I'm the school secretary.")
        ]
      },
      questions: [
        mc('vocab', "You meet someone for the first time. You say: '___'", ['Nice to meet you.', 'See you later.', 'Good night.', "I'm fine."], 0, 'For a first meeting we say Nice to meet you.'),
        mc('vocab', 'At 9 a.m. at work you say ___ to your boss.', ['Good evening', 'Good morning', 'Good night', 'Bye'], 1, 'Before 12 o\'clock we say good morning.'),
        gp('vocab', 'A: Goodbye! B: Bye! See you ___.', ['later', 'soon', 'tomorrow'], 'See you later / soon / tomorrow are all ways to say goodbye.', 2),
        mc('grammar', 'I ___ a new student.', ['is', 'are', 'am'], 2, 'I goes with am: I am (I\'m).'),
        mc('grammar', 'They ___ in my class.', ['is', 'am', 'are'], 2, 'They goes with are.'),
        gp('grammar', 'You ___ very kind.', ['are', "'re"], 'You goes with are: you are (you\'re).'),
        er('grammar', 'My friend Tom are from London.', ['My friend', 'Tom are', 'from London'], 1, 'Tom is one person (he), so: Tom is from London.'),
        er('grammar', 'Hello, I is Kate and this is my brother.', ['Hello,', 'I is Kate', 'this is', 'my brother'], 1, 'Correct: I am Kate / I\'m Kate.', 1),
        od('grammar', ['She', 'is', 'my', 'best', 'friend'], ['She is my best friend'], 'Subject + be + the rest: She is my best friend.'),
        od('use', ['How', 'are', 'you', 'today'], ['How are you today', 'Today how are you'], 'Question: How are you today?'),
        mc('grammar', "What is the short form of 'we are'?", ["we's", "we're", "we'are", 'wer'], 1, "We are = we're."),
        mc('listening', "What is Tom's job?", ['student', 'secretary', 'teacher', 'doctor'], 2, 'Tom says he is the new English teacher.'),
        mc('listening', 'What time of day is it in the conversation?', ['morning', 'afternoon', 'evening', 'night'], 1, 'Tom says good afternoon.', 2),
        mc('listening', 'What is Mia\'s job?', ['She is a student.', 'She is the school secretary.', 'She is a teacher.', 'She is a doctor.'], 1, 'Mia says she is not a student; she is the school secretary.', 2),
        gp('listening', 'Mia says she is not a ___.', ['student'], 'Tom asks if she is a student. She says: No, I\'m not.', 3)
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Imagine you meet a new classmate. Say hello, say your name, ask how they are, introduce a friend, and say goodbye.',
      checklist: ['I used a greeting for the right time of day.', 'I said my name with I\'m …', 'I asked How are you? and answered it.', 'I introduced a friend with This is … and said goodbye.']
    }
  },
  // 3 ─────────────────────────────────────────────
  {
    id: 'a1-personal', title: 'Personal Information',
    objective: 'By the end you can ask and answer simple questions about name, age, address, phone number and job, and complete a simple form.',
    vocab: V(
      'first name|Your name before your family name: Anna.',
      'surname|Your family name: Anna Smith.',
      'age|How old you are: I\'m 25.',
      'address|Where you live: 12 Park Road, Leeds.',
      'phone number|The number people call: 07700 900 123.',
      'email address|For example: anna@mail.com.',
      'job|The work you do: teacher, doctor, cook.',
      'married|With a husband or wife.',
      'single|Not married.',
      'live|I live in Rome. = My home is in Rome.',
      'postcode|Letters and numbers in an address: LS1 4AB.',
      'form|A paper or web page with questions to complete.'
    ),
    grammar: {
      title: 'Possessive adjectives: my, your, his, her …',
      text: 'Possessive adjectives show who something belongs to: I → my, you → your, he → his, she → her, it → its, we → our, they → their. They go before a noun and never change: my name, my names.',
      ex: ["What's your name? My name is Omar.", 'This is Lucy. Her phone number is 0791 234 567.', "He's a teacher. His school is in Paris.", 'We live in Leeds. Our address is 12 Park Road.']
    },
    examples: [
      "A: What's your address? B: It's 24 King Street, Bristol.",
      "A: How old are you? B: I'm thirty-two.",
      "A: What's your job? B: I'm a nurse.",
      'My brother is single, but my sister is married.'
    ],
    practice: [
      mc('grammar', 'This is Paul. ___ surname is Green.', ['Her', 'His', 'Their', 'Its'], 1, 'Paul is a man (he), so: his.'),
      gp('grammar', 'We are from Spain. ___ city is Valencia.', ['our'], 'We → our.'),
      mc('vocab', "'BS1 4DJ' is a ___.", ['phone number', 'postcode', 'surname', 'job'], 1, 'Letters and numbers like this at the end of an address are a postcode.', 2),
      od('use', ['What', 'is', 'your', 'phone', 'number'], ['What is your phone number'], 'Question word + be + your + noun: What is your phone number?'),
      mc('use', "A: What's your job? B: ___", ["I'm a cook.", "I'm 30.", "I'm single.", "I'm from Italy."], 0, 'A job is the work you do: I\'m a cook.')
    ],
    test: {
      reading: {
        title: 'New member form',
        text: 'CITY SPORTS CLUB – NEW MEMBER FORM\nFirst name: Diego\nSurname: Alvarez\nAge: 27\nAddress: 8 River Street, Oxford\nPhone number: 07700 900 418\nJob: Taxi driver\nMarried or single: Married'
      },
      listening: {
        title: 'At the doctor\'s reception',
        script: [
          L('Receptionist', US, "OK. What's your surname, please?"),
          L('Woman', GB, 'Chen. C-H-E-N.'),
          L('Receptionist', US, 'And how old are you?'),
          L('Woman', GB, "I'm forty-one."),
          L('Receptionist', US, "What's your phone number?"),
          L('Woman', GB, "It's oh two oh eight, seven six five, three three nine oh.")
        ]
      },
      questions: [
        mc('vocab', "The question 'How old are you?' asks about your ___.", ['address', 'age', 'job', 'name'], 1, 'How old … ? asks about age.'),
        mc('vocab', 'A person with a wife or a husband is ___.', ['single', 'married', 'a student', 'young'], 1, 'Married = with a husband or wife.'),
        gp('vocab', 'Ken has no wife. He is ___.', ['single'], 'Not married = single.', 2),
        mc('vocab', 'Which is an email address?', ['14 Hill Road', '0161 496 000', 'jo.ray@post.com', 'Jo Ray'], 2, 'An email address has @ (at) in it.'),
        mc('grammar', 'Anna and Ben live here. ___ house is big.', ['Our', 'Their', 'His', 'Her'], 1, 'Anna and Ben = they → their.'),
        gp('grammar', "I'm Nina and ___ surname is Park.", ['my'], 'I → my (possessive adjective).'),
        er('grammar', 'Maria is a doctor and his hospital is in Rome.', ['Maria is', 'a doctor', 'his hospital', 'in Rome'], 2, 'Maria is a woman (she), so: her hospital.'),
        mc('grammar', "You're a teacher. What's ___ school called?", ['you', 'your', "you're", 'yours'], 1, 'Before a noun we use the possessive adjective your.', 2),
        od('grammar', ['What', 'is', 'her', 'address'], ['What is her address'], 'What + is + her + address?'),
        er('grammar', 'What is you surname, please?', ['What is', 'you surname', 'please'], 1, 'Correct: your surname (possessive adjective).', 2),
        mc('reading', 'How old is Diego?', ['17', '27', '72', '8'], 1, 'The form says Age: 27.'),
        mc('reading', "What is Diego's job?", ["He's a doctor.", "He's a taxi driver.", "He's a student.", "He's a cook."], 1, 'The form says Job: Taxi driver.'),
        gp('reading', 'Diego lives in ___ Street, Oxford.', ['River', '8 River'], 'His address is 8 River Street, Oxford.', 2),
        mc('listening', 'How old is the woman?', ['14', '40', '41', '44'], 2, 'She says forty-one.', 2),
        mc('listening', "What is the woman's surname?", ['Chan', 'Chen', 'Cheng', 'Shen'], 1, 'She spells it: C-H-E-N.'),
        mc('listening', 'Which is her phone number?', ['0208 765 3390', '0208 756 3390', '0280 765 3390', '0208 765 3309'], 0, 'She says oh two oh eight, seven six five, three three nine oh.', 3)
      ]
    },
    task: {
      kind: 'writing', minWords: 25,
      prompt: 'Write a short message to a new language school about you. Give your name, age, address, job and phone number.',
      checklist: ['I wrote my first name and surname.', 'I wrote my age with I am … / I\'m …', 'I wrote my address and phone number.', 'I wrote my job and used my correctly.']
    }
  },
  // 4 ─────────────────────────────────────────────
  {
    id: 'a1-numbers-time', title: 'Numbers, Dates and Time',
    objective: 'By the end you can say numbers, tell the time, say days, months and dates, and use at, on and in with times.',
    vocab: V(
      "o'clock|7:00 = seven o'clock.",
      'half past|7:30 = half past seven.',
      'quarter past|7:15 = quarter past seven.',
      'quarter to|7:45 = quarter to eight.',
      'days of the week|Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
      'months|January, February, March … December.',
      'first, second, third|1st, 2nd, 3rd: numbers for dates.',
      'date|What\'s the date today? It\'s 3rd May.',
      'birthday|The day you were born, every year.',
      'today|This day.',
      'tomorrow|The day after today.',
      'weekend|Saturday and Sunday.'
    ),
    grammar: {
      title: 'Prepositions of time: at, on, in',
      text: 'Use at with clock times: at six o\'clock, at half past nine. Use on with days and dates: on Monday, on 3rd May. Use in with months, years and parts of the day: in June, in 2025, in the morning (but at night).',
      ex: ["The class is at ten o'clock.", 'My birthday is on 14th July.', 'We go on holiday in August.', 'I read in the evening.']
    },
    examples: [
      "A: What time is it? B: It's half past seven.",
      "A: When is your birthday? B: It's on the twenty-first of March.",
      "The shop opens at nine o'clock on Saturday.",
      'There are seven days in a week and twelve months in a year.',
      'Today is Friday, so tomorrow is Saturday.'
    ],
    practice: [
      mc('vocab', 'The time is 7:30. It is ___.', ['half past seven', 'half past six', 'seven past thirty', 'quarter to eight'], 0, '7:30 = half past seven.'),
      gp('grammar', "The film starts ___ eight o'clock.", ['at'], 'Use at with clock times.'),
      mc('grammar', 'My birthday is ___ 5th June.', ['in', 'at', 'on'], 2, 'Use on with dates.'),
      mc('vocab', "Which number is 'fifteen'?", ['50', '15', '5', '51'], 1, 'Fifteen = 15. Fifty = 50.'),
      od('grammar', ['The', 'lesson', 'is', 'on', 'Tuesday'], ['The lesson is on Tuesday', 'On Tuesday the lesson is'], 'Use on with days: on Tuesday.')
    ],
    test: {
      listening: {
        title: 'Booking a table',
        script: [
          L('Woman', AU, "Hello, I'd like to book a table for Thursday, please."),
          L('Man', GB, 'Thursday the twelfth? What time?'),
          L('Woman', AU, 'At quarter past seven, please. For four people.'),
          L('Man', GB, "Quarter past seven on Thursday. That's fine.")
        ]
      },
      questions: [
        mc('vocab', 'The time is 8:15. It is ___.', ['quarter past eight', 'quarter to eight', 'half past eight', 'eight fifty'], 0, '8:15 = quarter past eight.'),
        mc('vocab', 'The time is 5:45. It is ___.', ['quarter past five', 'quarter to six', 'quarter to five', 'half past five'], 1, '5:45 is fifteen minutes before six: quarter to six.', 2),
        gp('vocab', 'Monday, Tuesday, ___, Thursday', ['Wednesday'], 'The day after Tuesday is Wednesday.', 2),
        mc('vocab', 'Which month comes after April?', ['March', 'June', 'May', 'August'], 2, 'March, April, May, June …'),
        mc('vocab', "1st, 2nd, 3rd: how do you say '3rd'?", ['three', 'third', 'thirty', 'thirteen'], 1, '3rd = third.'),
        gp('vocab', 'Today is Saturday. Tomorrow is ___.', ['Sunday'], 'The day after Saturday is Sunday.'),
        mc('grammar', 'We have English ___ the morning.', ['on', 'at', 'in'], 2, 'Use in with parts of the day: in the morning.'),
        gp('grammar', 'The party is ___ Friday.', ['on'], 'Use on with days.'),
        er('grammar', 'My holiday is on August and it is in Spain.', ['My holiday', 'is on August', 'in Spain'], 1, 'Use in with months: in August.'),
        er('grammar', "The bus leaves in 6 o'clock on Monday.", ['The bus leaves', "in 6 o'clock", 'on Monday'], 1, "Use at with clock times: at 6 o'clock."),
        od('use', ['What', 'time', 'is', 'it'], ['What time is it'], 'The question is: What time is it?'),
        mc('listening', 'Which day is the booking for?', ['Tuesday', 'Thursday', 'Friday', 'Saturday'], 1, 'She wants a table for Thursday.'),
        mc('listening', 'What time is the booking?', ['7:15', '7:45', '6:15', '7:30'], 0, 'Quarter past seven = 7:15.', 2),
        mc('listening', 'What is the date of the booking?', ['the 2nd', 'the 12th', 'the 20th', 'the 22nd'], 1, 'The man says Thursday the twelfth.', 3),
        gp('listening', 'The table is for ___ people.', ['four', '4'], 'She says: For four people.')
      ]
    },
    task: {
      kind: 'writing', minWords: 25,
      prompt: 'Write a note to a friend about your week. Give two days, two times and the date of your birthday. Use at, on and in.',
      checklist: ['I wrote two days of the week.', 'I wrote two clock times.', 'I wrote my birthday date.', 'I used at, on and in correctly.']
    }
  },
  // 5 ─────────────────────────────────────────────
  {
    id: 'a1-family', title: 'Family and People',
    objective: 'By the end you can name family members, say who is in your family, and describe people simply with have got.',
    vocab: V(
      'mother / father|Your mum and your dad.',
      'parents|Your mother and father together.',
      'brother|A boy or man with the same parents as you.',
      'sister|A girl or woman with the same parents as you.',
      'son|A boy child: Sam is their son.',
      'daughter|A girl child: Emma is their daughter.',
      'grandparents|The parents of your mother or father.',
      'husband|The man a woman is married to.',
      'wife|The woman a man is married to.',
      'aunt / uncle|Your parent\'s sister / your parent\'s brother.',
      'tall / short|Tall = big from head to feet; short = not tall.',
      'baby|A very young child.'
    ),
    grammar: {
      title: 'have got / has got',
      text: 'Use have got with I, you, we and they, and has got with he, she and it. Short forms: I\'ve got, she\'s got. Negative: haven\'t got / hasn\'t got. Questions: Have you got …? Has he got …?',
      ex: ["I've got two sisters.", "My brother has got a son.", "We haven't got a dog.", 'Has your mum got blue eyes?']
    },
    examples: [
      "I've got a small family: my mum, my dad and my brother.",
      "My aunt has got three children.",
      "A: Have you got any brothers or sisters? B: Yes, I've got one sister.",
      'My grandfather is tall and my grandmother is short.'
    ],
    practice: [
      mc('grammar', 'My sister ___ two children.', ['have got', 'has got', 'is got'], 1, 'She (my sister) → has got.'),
      gp('grammar', 'I ___ got a brother.', ['have', "'ve"], 'I → have got (I\'ve got).'),
      mc('vocab', "Your mother's mother is your ___.", ['aunt', 'grandmother', 'sister', 'daughter'], 1, 'Your parents\' parents are your grandparents.'),
      od('grammar', ['Have', 'you', 'got', 'any', 'sisters'], ['Have you got any sisters'], 'Question: Have + you + got …?'),
      mc('vocab', 'Your mother and father are your ___.', ['grandparents', 'parents', 'children', 'brothers'], 1, 'Mother + father = parents.')
    ],
    test: {
      reading: {
        title: 'My family',
        text: "Hi! I'm Lucy. I've got a small family. My parents are Mark and Helen. My dad is tall and my mum is short. I've got one brother, Jake. He's twelve. I haven't got a sister. My grandparents live with us. They've got a cat called Tiger."
      },
      listening: {
        title: 'A family photo',
        script: [
          L('Boy', US, 'Is this your family photo?'),
          L('Girl', GB, 'Yes. This is my mum and this is my dad.'),
          L('Boy', US, "Who's the baby?"),
          L('Girl', GB, "That's my sister, Ruby. She's one."),
          L('Boy', US, 'Have you got a brother?'),
          L('Girl', GB, "Yes, but he isn't in the photo. He's at university.")
        ]
      },
      questions: [
        mc('vocab', "My father's brother is my ___.", ['uncle', 'aunt', 'son', 'grandfather'], 0, "Your parent's brother is your uncle."),
        mc('vocab', "Sam is a boy. He is Mr and Mrs Lee's ___.", ['daughter', 'son', 'uncle', 'wife'], 1, 'A boy child is a son.'),
        gp('vocab', "Emma is a girl. I'm her mother, so she is my ___.", ['daughter'], 'A girl child is a daughter.', 2),
        mc('vocab', "Jack is married to Rose. Rose is Jack's ___.", ['sister', 'wife', 'husband', 'mother'], 1, 'The woman a man is married to is his wife.'),
        mc('vocab', 'My brother is 1.95 metres. He is very ___.', ['short', 'tall', 'old', 'young'], 1, '1.95 metres is very tall.'),
        mc('grammar', '___ your grandparents got a dog?', ['Has', 'Have', 'Are', 'Is'], 1, 'Grandparents = they → Have they got …?', 2),
        gp('grammar', "Tom ___ got a sister. He's only got two brothers.", ["hasn't", 'has not'], 'He → hasn\'t got (has not got).', 2),
        er('grammar', 'My uncle have got three cars.', ['My uncle', 'have got', 'three cars'], 1, 'My uncle = he → has got.'),
        er('grammar', "We hasn't got a big family, but we are happy.", ["We hasn't got", 'a big family', 'we are happy'], 0, "We → haven't got.", 3),
        od('grammar', ['She', 'has', 'got', 'blue', 'eyes'], ['She has got blue eyes'], 'She + has got + noun.'),
        mc('reading', 'How many brothers has Lucy got?', ['none', 'one', 'two', 'three'], 1, "Lucy says: I've got one brother, Jake."),
        mc('reading', "Who is short in Lucy's family?", ['Mark', 'Helen', 'Jake', 'Tiger'], 1, 'Lucy\'s mum (Helen) is short.', 2),
        mc('reading', 'Who has got a cat?', ["Lucy's grandparents", 'Jake', "Lucy's aunt", 'Mark'], 0, 'Her grandparents have got a cat called Tiger.', 2),
        mc('listening', 'Who is Ruby?', ["the girl's mum", "the girl's baby sister", "the girl's aunt", "the girl's friend"], 1, 'The girl says the baby is her sister, Ruby.'),
        mc('listening', 'How old is Ruby?', ['one', 'eleven', 'nine', 'three'], 0, "She says: She's one.", 2),
        mc('listening', "Where is the girl's brother?", ['at school', 'at work', 'at university', 'at home'], 2, "She says he's at university.", 3)
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Describe your family. Say who is in your family, their names and ages, and one thing about each person. Use have got.',
      checklist: ['I named at least three family members.', 'I said names and ages.', 'I used have got / has got correctly.', 'I said one thing about each person (for example tall, short).']
    }
  },
  // 6 ─────────────────────────────────────────────
  {
    id: 'a1-countries', title: 'Countries and Nationalities',
    objective: 'By the end you can say where you and other people are from, name nationalities and languages, and say which languages people can speak.',
    vocab: V(
      'country|Spain, Japan and Brazil are countries.',
      'nationality|The country you belong to: I\'m Spanish.',
      'language|English, French and Chinese are languages.',
      'Where are you from?|A question about your country or city.',
      'Spain – Spanish|She\'s from Spain. She\'s Spanish.',
      'France – French|Paris is in France. People speak French.',
      'Japan – Japanese|Tokyo is in Japan.',
      'Brazil – Brazilian|People in Brazil speak Portuguese.',
      'the UK – British|London is in the UK.',
      'the USA – American|New York is in the USA.',
      'China – Chinese|Beijing is in China.',
      'Italy – Italian|Rome is in Italy.'
    ),
    grammar: {
      title: 'can / can\'t for ability',
      text: 'Use can + verb to talk about ability. Do not add to or -s: She can speak French (not can speaks, not can to speak). Negative: can\'t (cannot). Questions: Can you speak Chinese? Short answers: Yes, I can. / No, I can\'t.',
      ex: ['I can speak English and Spanish.', "My dad can't speak Japanese.", 'Can your friend speak Italian? Yes, she can.']
    },
    examples: [
      "A: Where are you from? B: I'm from Brazil. I'm Brazilian.",
      "Marco is Italian. He's from Rome.",
      "I can speak French, but I can't speak German.",
      'A: Can you speak Chinese? B: No, I can\'t.'
    ],
    practice: [
      mc('vocab', 'Marco is from Italy. He is ___.', ['Italy', 'Italian', 'Italish', 'Italien'], 1, 'The nationality is Italian.'),
      gp('grammar', "I ___ speak Japanese. It's very difficult for me.", ["can't", 'cannot', 'can not'], 'No ability → can\'t.'),
      mc('grammar', 'She can ___ three languages.', ['speak', 'speaks', 'to speak', 'speaking'], 0, 'After can, use the verb with no to and no -s.'),
      od('use', ['Where', 'are', 'you', 'from'], ['Where are you from'], 'The question is: Where are you from?'),
      mc('vocab', 'People in Brazil speak ___.', ['Brazilian', 'Spanish', 'Portuguese', 'Italian'], 2, 'The language of Brazil is Portuguese.', 2)
    ],
    test: {
      listening: {
        title: 'Languages',
        script: [
          L('Woman', GB, 'Where are you from, Pedro?'),
          L('Pedro', US, "I'm from Mexico, but I live in Canada now."),
          L('Woman', GB, 'So you can speak Spanish and English?'),
          L('Pedro', US, "Yes, and I can speak a little French. But I can't speak German.")
        ]
      },
      questions: [
        mc('vocab', 'Yuki is from Japan. She is ___.', ['Japan', 'Japanish', 'Japanese', 'Japenese'], 2, 'The nationality is Japanese.'),
        mc('vocab', 'Which word is a nationality?', ['France', 'German', 'China', 'Spain'], 1, 'German is a nationality (and a language). The others are countries.'),
        gp('vocab', 'Lin is from China. His language is ___.', ['Chinese', 'Mandarin'], 'People in China speak Chinese.', 2),
        mc('vocab', 'Emma is from the USA. She is ___.', ['English', 'American', 'British', 'Australian'], 1, 'A person from the USA is American.'),
        gp('vocab', 'Paris is in ___.', ['France'], 'Paris is the capital of France.'),
        mc('grammar', '___ you speak Spanish?', ['Are', 'Can', 'Is', 'Has'], 1, 'Ability question: Can you speak …?'),
        gp('grammar', "A: Can your brother speak German? B: No, he ___.", ["can't", 'cannot'], "Short answer: No, he can't.", 2),
        er('grammar', 'My father can speaks English and French.', ['My father', 'can speaks', 'English and French'], 1, 'After can, no -s: can speak.'),
        er('grammar', 'Sofia is from Spain and she can to speak Italian too.', ['Sofia is', 'from Spain', 'can to speak', 'Italian too'], 2, 'After can, no to: can speak.', 3),
        od('grammar', ['I', 'can', 'speak', 'two', 'languages'], ['I can speak two languages'], 'Subject + can + verb + noun.'),
        mc('grammar', "'Can they speak French?' 'Yes, ___.'", ['they can', "they can't", 'they are', 'they do'], 0, "Short answer with can: Yes, they can."),
        mc('listening', 'Where is Pedro from?', ['Spain', 'Canada', 'Mexico', 'the USA'], 2, 'He says he is from Mexico.'),
        mc('listening', 'Where does Pedro live now?', ['Mexico', 'Canada', 'France', 'Germany'], 1, 'He lives in Canada now.', 2),
        mc('listening', "Which language can't Pedro speak?", ['Spanish', 'English', 'French', 'German'], 3, "He says he can't speak German.", 2),
        mc('listening', "How good is Pedro's French?", ['very good', 'a little', 'not at all', 'perfect'], 1, 'He can speak a little French.', 3)
      ]
    },
    task: {
      kind: 'writing', minWords: 30,
      prompt: 'Write about two friends or famous people. Say where they are from, their nationality, and which languages they can and can\'t speak.',
      checklist: ['I wrote two countries.', 'I wrote two nationalities correctly.', 'I used can and can\'t with a verb (no to, no -s).', 'I started names and countries with capital letters.']
    }
  },
  // 7 ─────────────────────────────────────────────
  {
    id: 'a1-objects', title: 'Everyday Objects',
    objective: 'By the end you can name everyday objects, talk about one or more things, and point to things near and far with this, that, these and those.',
    vocab: V(
      'key|You open a door with it.',
      'phone|You call people and send messages with it.',
      'wallet|You keep money and cards in it.',
      'bag|You carry things in it.',
      'umbrella|You use it when it rains.',
      'glasses|You wear them to see well.',
      'watch|You wear it to know the time.',
      'pen|You write with it.',
      'notebook|A small book to write in.',
      'bottle|Water or juice is in it.',
      'laptop|A small computer you can carry.',
      'pocket|A small bag in your clothes: My phone is in my pocket.'
    ),
    grammar: {
      title: 'this, that, these, those + plurals',
      text: 'Use this (one) and these (more than one) for things near you. Use that (one) and those (more than one) for things far from you. Most plurals add -s: pen → pens. Add -es after s, sh, ch and x: watch → watches, box → boxes. Some plurals are irregular: person → people.',
      ex: ['This is my phone.', 'These keys are in my hand.', 'Is that your bag over there?', 'Those people are my friends.']
    },
    examples: [
      'A: What is this? B: It\'s a notebook.',
      'These pens are new, but that pen is old.',
      'A: Are those your glasses? B: Yes, they are.',
      'I have two watches and three bags.'
    ],
    practice: [
      mc('grammar', '___ are my keys here, in my hand.', ['This', 'That', 'These', 'Those'], 2, 'More than one and near you → these.'),
      gp('grammar', 'One watch, two ___.', ['watches'], 'Add -es after ch: watches.'),
      mc('vocab', 'You use it to open a door: a ___.', ['key', 'wallet', 'bottle', 'pen'], 0, 'A key opens a door.'),
      od('grammar', ['Is', 'that', 'your', 'umbrella'], ['Is that your umbrella'], 'Question with be: Is that your umbrella?'),
      mc('grammar', 'Look at the bags over there. ___ bags are very nice.', ['This', 'These', 'That', 'Those'], 3, 'More than one and far away → those.', 2)
    ],
    test: {
      reading: {
        title: 'Lost property sign',
        text: 'LOST PROPERTY – Station Office\nFound today: 2 umbrellas (one red, one black), 1 brown wallet, 3 phones and a pair of glasses.\nCome to the office between 9 a.m. and 5 p.m. Please bring an ID card.'
      },
      listening: {
        title: 'Ready for school?',
        script: [
          L('Mum', AU, 'Have you got everything for school?'),
          L('Son', GB, "I've got my bag, my books and my pens."),
          L('Mum', AU, 'What about your phone?'),
          L('Son', GB, "It's in my pocket. But where are my keys?"),
          L('Mum', AU, "They're on the table, next to the door.")
        ]
      },
      questions: [
        mc('vocab', 'You put money and cards in a ___.', ['bottle', 'wallet', 'notebook', 'watch'], 1, 'A wallet is for money and cards.'),
        mc('vocab', 'You look at it to see the time: a ___.', ['watch', 'key', 'glasses', 'bag'], 0, 'A watch tells the time.'),
        gp('vocab', "It's raining. Take your ___!", ['umbrella'], 'You use an umbrella in the rain.'),
        mc('vocab', 'You wear them to see well: ___.', ['keys', 'glasses', 'phones', 'pens'], 1, 'Glasses help you see.'),
        mc('vocab', 'You carry water in a ___.', ['wallet', 'bottle', 'laptop', 'key'], 1, 'Water goes in a bottle.'),
        gp('grammar', 'one box, two ___', ['boxes'], 'Add -es after x: boxes.', 2),
        mc('grammar', "What is the plural of 'person'?", ['persons', 'peoples', 'people', 'personies'], 2, 'Person → people (irregular).', 2),
        mc('grammar', 'The pen is in my hand. I say: "___ is my pen."', ['This', 'These', 'Those', 'That'], 0, 'One thing, near you → this.'),
        er('grammar', 'These bag is new and those pens are old.', ['These bag', 'is new', 'those pens', 'are old'], 0, 'One bag → this bag.'),
        er('grammar', 'That are my glasses on the table over there.', ['That are', 'my glasses', 'on the table', 'over there'], 0, 'Glasses is plural and far away → Those are.', 3),
        od('grammar', ['Those', 'are', 'my', 'new', 'books'], ['Those are my new books'], 'Those + are + my + adjective + noun.'),
        mc('listening', "What is in the boy's pocket?", ['his keys', 'his phone', 'his pens', 'his wallet'], 1, "He says his phone is in his pocket."),
        mc('listening', "What can't the boy find?", ['his bag', 'his books', 'his keys', 'his phone'], 2, 'He asks: Where are my keys?', 2),
        mc('listening', 'Where are the keys?', ['in his bag', 'on the table', 'in his pocket', 'on the bed'], 1, 'Mum says they are on the table, next to the door.', 2),
        mc('reading', 'How many phones are in the lost property office?', ['one', 'two', 'three', 'four'], 2, 'The sign says 3 phones.'),
        mc('reading', 'What colour is the wallet?', ['red', 'black', 'brown', 'blue'], 2, 'The sign says 1 brown wallet.', 2)
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Look in your bag or on your desk. Say what objects you can see. Use this, these, that and those, and singular and plural nouns.',
      checklist: ['I named at least five objects.', 'I used this / these for things near me.', 'I used that / those for things far from me.', 'I used plurals correctly (watches, boxes, people).']
    }
  },
  // 8 ─────────────────────────────────────────────
  {
    id: 'a1-home', title: 'Home, Rooms and Furniture',
    objective: 'By the end you can describe your home, name rooms and furniture, and say where things are with there is / there are and prepositions of place.',
    vocab: V(
      'kitchen|The room where you cook.',
      'bedroom|The room where you sleep.',
      'bathroom|The room with a shower or bath.',
      'living room|The room where you sit and watch TV.',
      'garden|The place outside a house with grass and flowers.',
      'bed|You sleep in it.',
      'sofa|A long, soft seat for two or three people.',
      'table|You eat at it.',
      'chair|A seat for one person.',
      'wardrobe|A tall cupboard for clothes.',
      'in / on / under|The book is in the bag / on the table / under the bed.',
      'next to|Very near, at the side: The lamp is next to the bed.'
    ),
    grammar: {
      title: 'there is / there are + prepositions of place',
      text: 'Use there is (there\'s) for one thing and there are for more than one. Negative: there isn\'t / there aren\'t any. Questions: Is there a …? Are there any …? Use in, on, under and next to to say where things are.',
      ex: ["There's a sofa in the living room.", 'There are two bedrooms.', "There aren't any chairs in the garden.", 'Is there a bath in the bathroom?']
    },
    examples: [
      'My flat is small. There is one bedroom and a kitchen.',
      "There's a lamp on the table, next to the sofa.",
      "A: Is there a garden? B: No, there isn't.",
      'My cat sleeps under my bed.'
    ],
    practice: [
      mc('grammar', 'There ___ two bedrooms in my flat.', ['is', 'are', 'am'], 1, 'Two bedrooms = more than one → there are.'),
      gp('grammar', '___ a sofa in the living room.', ['There is', "There's"], 'One sofa → there is (there\'s).'),
      mc('vocab', 'You cook in the ___.', ['bedroom', 'kitchen', 'bathroom', 'garden'], 1, 'The kitchen is for cooking.'),
      mc('grammar', 'The cat is below the bed. The cat is ___ the bed.', ['on', 'under', 'in', 'next to'], 1, 'Below = under.'),
      od('grammar', ['Is', 'there', 'a', 'garden'], ['Is there a garden'], 'Question: Is there a …?')
    ],
    test: {
      reading: {
        title: 'Flat for rent',
        text: "FLAT FOR RENT\nSmall flat in the town centre. There are two bedrooms, a kitchen, a bathroom and a living room. There's a sofa and a TV in the living room. There isn't a garden, but there is a small balcony. £750 a month. Call Jenny: 07700 900 233."
      },
      listening: {
        title: 'Where is my laptop?',
        script: [
          L('Man', US, "Where's my laptop?"),
          L('Woman', AU, 'Is it on your desk?'),
          L('Man', US, "No, it isn't."),
          L('Woman', AU, "Look in the living room. I think it's on the sofa, under your jacket."),
          L('Man', US, 'Yes! Here it is. Thanks.')
        ]
      },
      questions: [
        mc('vocab', 'You sleep in the ___.', ['kitchen', 'bedroom', 'garden', 'living room'], 1, 'The bedroom is for sleeping.'),
        mc('vocab', 'You put your clothes in a ___.', ['wardrobe', 'sofa', 'table', 'bath'], 0, 'A wardrobe is for clothes.'),
        gp('vocab', 'We watch TV and sit on the sofa in the ___ room.', ['living'], 'The living room.', 2),
        mc('vocab', 'You have a shower in the ___.', ['kitchen', 'bathroom', 'garden', 'bedroom'], 1, 'The shower is in the bathroom.'),
        mc('grammar', 'There ___ a big table in the kitchen.', ['are', 'is', 'be'], 1, 'One table → there is.'),
        gp('grammar', 'There ___ any chairs in the garden.', ["aren't", 'are not'], 'Plural negative: there aren\'t any.', 2),
        mc('grammar', '___ there any books in your bedroom?', ['Is', 'Are', 'Have', 'Do'], 1, 'Plural question: Are there any …?', 2),
        er('grammar', 'There is three chairs in the kitchen.', ['There is', 'three chairs', 'in the kitchen'], 0, 'Three chairs → There are.'),
        er('grammar', 'My phone is in the table, next to the lamp.', ['My phone', 'is in the table', 'next to the lamp'], 1, 'On the top of a table → on the table.', 3),
        od('grammar', ['There', 'are', 'two', 'chairs', 'in', 'my', 'bedroom'], ['There are two chairs in my bedroom', 'In my bedroom there are two chairs'], 'There are + noun + place.', 2),
        mc('reading', 'How many bedrooms has the flat got?', ['one', 'two', 'three', 'four'], 1, 'The advert says there are two bedrooms.'),
        mc('reading', 'What is in the living room?', ['a bed and a table', 'a sofa and a TV', 'a wardrobe', 'a shower'], 1, "There's a sofa and a TV in the living room."),
        mc('reading', 'Has the flat got a garden?', ['Yes, a big garden.', 'Yes, a small garden.', 'No, but there is a balcony.', "No, and there isn't a balcony."], 2, "There isn't a garden, but there is a small balcony.", 2),
        mc('listening', 'Where is the laptop?', ['on the desk', 'on the sofa', 'in the kitchen', 'in a bag'], 1, 'The woman says it\'s on the sofa.'),
        mc('listening', 'What is on top of the laptop?', ['a jacket', 'a book', 'a cat', 'a phone'], 0, "It's under the man's jacket.", 3),
        mc('listening', 'Which room is the laptop in?', ['the bedroom', 'the kitchen', 'the living room', 'the bathroom'], 2, 'She says: Look in the living room.', 2)
      ]
    },
    task: {
      kind: 'writing', minWords: 30,
      prompt: 'Describe your home or your bedroom. Say what rooms and furniture there are and where three things are.',
      checklist: ['I used there is and there are correctly.', 'I named at least two rooms or five pieces of furniture.', 'I used in, on, under or next to.', 'I wrote at least 30 words.']
    }
  },
  // 9 ─────────────────────────────────────────────
  {
    id: 'a1-routines', title: 'Daily Routines',
    objective: 'By the end you can describe what you and other people do every day, with times, using the present simple.',
    vocab: V(
      'get up|Get out of bed in the morning.',
      'have a shower|Wash your body under water.',
      'get dressed|Put on your clothes.',
      'have breakfast|Eat in the morning.',
      'go to work|Travel to your job.',
      'start work|Begin your work: I start work at nine.',
      'have lunch|Eat in the middle of the day.',
      'finish work|Stop work at the end of the day.',
      'get home|Arrive at your home.',
      'have dinner|Eat in the evening.',
      'watch TV|Look at programmes on television.',
      'go to bed|Go to sleep at night.'
    ),
    grammar: {
      title: 'Present simple: I work, she works',
      text: 'Use the present simple for things you do every day. With he, she and it, add -s: I get up → she gets up. Add -es after o, sh and ch: go → goes, watch → watches. Have → has.',
      ex: ['I get up at seven.', 'My mum goes to work by bus.', 'He watches TV in the evening.', 'She has lunch at one o\'clock.']
    },
    examples: [
      'I get up at half past six and have a shower.',
      'My brother starts work at eight and finishes at four.',
      'We have dinner at seven o\'clock.',
      'She goes to bed at eleven.'
    ],
    practice: [
      mc('grammar', 'My brother ___ up at six o\'clock.', ['get', 'gets', 'getting'], 1, 'He → gets.'),
      gp('grammar', 'She ___ to work by bus. (go)', ['goes'], 'Go → goes with she.'),
      mc('vocab', 'In the morning I have a ___ and then I get dressed.', ['shower', 'bed', 'dinner', 'home'], 0, 'Have a shower = wash under water.'),
      od('grammar', ['I', 'have', 'breakfast', 'at', 'seven', "o'clock"], ["I have breakfast at seven o'clock", "At seven o'clock I have breakfast"], 'Subject + verb + noun + time.'),
      mc('grammar', 'Which sentence is correct?', ['He watchs TV.', 'He watches TV.', 'He watch TV.'], 1, 'Add -es after ch: watches.')
    ],
    test: {
      reading: {
        title: 'A day in my life',
        text: "I'm Hana and I'm a nurse. I get up at half past five. I have a shower and a cup of coffee, but I don't have breakfast at home. I start work at seven. I have lunch at the hospital at twelve. I finish work at three and I get home at four. In the evening I have dinner with my husband, and I go to bed at ten."
      },
      listening: {
        title: 'Lisa\'s day',
        script: [
          L('Man', GB, 'What time do you start work, Lisa?'),
          L('Lisa', US, 'At nine. I get up at eight and walk to the office.'),
          L('Man', GB, 'And when do you finish?'),
          L('Lisa', US, 'At half past five. Then I go to the gym.')
        ]
      },
      questions: [
        mc('vocab', 'At night you ___.', ['get up', 'go to bed', 'have breakfast', 'start work'], 1, 'At night we go to bed.'),
        mc('vocab', 'You eat this meal in the evening: ___.', ['breakfast', 'lunch', 'dinner', 'a shower'], 2, 'Dinner is the evening meal.'),
        gp('vocab', 'I wake up and I ___ up at 7 a.m.', ['get'], 'Get up = get out of bed.', 2),
        mc('vocab', 'You put on your clothes. You get ___.', ['home', 'dressed', 'up', 'lunch'], 1, 'Get dressed = put on your clothes.', 2),
        gp('grammar', 'My dad ___ work at five o\'clock. (finish)', ['finishes'], 'Add -es after sh: finishes.', 2),
        mc('grammar', 'We ___ lunch at one o\'clock.', ['has', 'have', 'haves'], 1, 'We → have.'),
        mc('grammar', 'Kate ___ a shower in the evening.', ['have', 'has', 'haves', 'having'], 1, 'She → has.'),
        er('grammar', 'My sister get up early and she goes to work at eight.', ['My sister get up', 'early', 'she goes', 'to work at eight'], 0, 'She → gets up.'),
        er('grammar', 'Every evening I watches TV and then I go to bed.', ['Every evening', 'I watches TV', 'I go to bed'], 1, 'I → watch (no -es).'),
        od('grammar', ['He', 'goes', 'to', 'bed', 'at', 'eleven'], ['He goes to bed at eleven', 'At eleven he goes to bed'], 'He + goes + to bed + time.'),
        mc('reading', 'What time does Hana get up?', ['5:00', '5:30', '6:30', '7:00'], 1, 'She gets up at half past five (5:30).', 2),
        mc('reading', 'Where does Hana have lunch?', ['at home', 'at a café', 'at the hospital', 'at school'], 2, 'She has lunch at the hospital.'),
        mc('reading', 'What does Hana do at four o\'clock?', ['She starts work.', 'She gets home.', 'She has lunch.', 'She goes to bed.'], 1, 'She gets home at four.', 3),
        mc('listening', 'What time does Lisa get up?', ['7:00', '8:00', '9:00', '8:30'], 1, 'She gets up at eight.'),
        mc('listening', 'What time does Lisa finish work?', ['5:00', '5:30', '6:30', '9:00'], 1, 'She finishes at half past five.', 2),
        mc('listening', 'What does Lisa do after work?', ['She goes home.', 'She goes to the gym.', 'She has dinner.', 'She watches TV.'], 1, 'She goes to the gym.', 2)
      ]
    },
    task: {
      kind: 'writing', minWords: 35,
      prompt: 'Write about your daily routine from morning to night. Use at least five verbs and give the times.',
      checklist: ['I used at least five routine verbs.', 'I gave times with at.', 'I wrote about one other person with -s (he gets up …).', 'I wrote my day in order: morning, afternoon, evening.']
    }
  },
  // 10 ─────────────────────────────────────────────
  {
    id: 'a1-chores', title: 'Household Chores',
    objective: 'By the end you can name common jobs in the home and say how often you and others do them.',
    vocab: V(
      'do the washing-up|Wash the plates, cups and glasses.',
      'do the washing|Wash clothes in a washing machine.',
      'do the ironing|Make clothes flat with an iron.',
      'make the bed|Put the sheets and covers in order.',
      'cook dinner|Make food for the evening.',
      'clean the kitchen|Make the kitchen clean.',
      'vacuum the floor|Clean the floor with a vacuum cleaner.',
      'tidy my room|Put things in the right place.',
      'take out the rubbish|Put old things and food waste outside in the bin.',
      'water the plants|Give water to the plants.',
      'wash the car|Clean the car with water.',
      'feed the cat|Give food to the cat.'
    ),
    grammar: {
      title: 'Adverbs of frequency',
      text: 'Adverbs of frequency say how often: always (100%), usually, often, sometimes, never (0%). Put them before the main verb: I always make my bed. But put them after be: He is never late.',
      ex: ['I always do the washing-up after dinner.', 'My dad usually cooks on Sundays.', 'We sometimes wash the car.', 'My brother never tidies his room.']
    },
    examples: [
      'I always make my bed in the morning.',
      'My mum often does the washing on Saturday.',
      'We sometimes take out the rubbish together.',
      "My sister never does the ironing. She's always busy!"
    ],
    practice: [
      mc('vocab', 'You wash plates and cups. You do the ___.', ['ironing', 'washing-up', 'rubbish', 'bed'], 1, 'Washing plates and cups = doing the washing-up.'),
      mc('grammar', 'Which sentence has the adverb in the right place?', ['I cook always dinner.', 'I always cook dinner.', 'I always dinner cook.'], 1, 'The adverb goes before the main verb: I always cook dinner.'),
      gp('grammar', 'I ___ do the ironing. I hate it! (0%)', ['never'], '0% = never.'),
      od('grammar', ['She', 'usually', 'makes', 'her', 'bed'], ['She usually makes her bed'], 'Subject + adverb + verb.'),
      mc('vocab', 'You give food to your cat. You ___ the cat.', ['feed', 'water', 'wash', 'tidy'], 0, 'Give food = feed.')
    ],
    test: {
      reading: {
        title: 'House rules',
        text: 'House rules for our flat\nAnna: always do the washing-up after dinner.\nBen: take out the rubbish on Tuesdays and Fridays.\nCarla: vacuum the living room every Saturday.\nEveryone: make your bed every day. Never leave food in your room!'
      },
      listening: {
        title: 'Helping at home',
        script: [
          L('Woman', AU, 'Do you help at home, Jack?'),
          L('Jack', US, 'Yes, I do. I always feed the dog in the morning, and I usually do the washing-up.'),
          L('Woman', AU, 'Do you cook?'),
          L('Jack', US, 'Sometimes. But I never do the ironing. My dad does it.')
        ]
      },
      questions: [
        mc('vocab', 'You give water to flowers. You ___ the plants.', ['feed', 'water', 'cook', 'wash'], 1, 'Water the plants.'),
        mc('vocab', 'After a meal, you wash the plates. You ___.', ['do the washing-up', 'do the ironing', 'make the bed', 'take out the rubbish'], 0, 'Washing plates = doing the washing-up.'),
        gp('vocab', 'My room is untidy. I need to ___ it.', ['tidy', 'clean'], 'Tidy = put things in the right place.', 2),
        mc('vocab', 'You use an iron for ___.', ['the washing-up', 'the ironing', 'the rubbish', 'the plants'], 1, 'An iron makes clothes flat: the ironing.'),
        gp('vocab', 'Every Monday I take out the ___.', ['rubbish', 'trash', 'garbage', 'bins'], 'Take out the rubbish (US: trash/garbage).', 2),
        mc('grammar', 'Which word means 100%?', ['never', 'sometimes', 'always', 'often'], 2, 'Always = 100%.'),
        mc('grammar', "My son ___ cleans the bathroom. He hates it and he doesn't do it.", ['always', 'usually', 'never', 'often'], 2, 'He doesn\'t do it = never.', 2),
        er('grammar', 'My husband cooks usually dinner on Sundays.', ['My husband', 'cooks usually', 'dinner', 'on Sundays'], 1, 'The adverb goes before the verb: usually cooks.'),
        er('grammar', 'Tom always is tired after he vacuums the floor.', ['Tom always is', 'tired', 'after he vacuums', 'the floor'], 0, 'With be, the adverb goes after: Tom is always tired.', 3),
        od('grammar', ['We', 'sometimes', 'wash', 'the', 'car'], ['We sometimes wash the car', 'Sometimes we wash the car', 'We wash the car sometimes'], 'Sometimes usually goes before the verb, but it can also go at the start or end.', 2),
        mc('reading', 'Who takes out the rubbish?', ['Anna', 'Ben', 'Carla', 'everyone'], 1, 'Ben takes out the rubbish on Tuesdays and Fridays.'),
        mc('reading', 'How often does Carla vacuum the living room?', ['every day', 'twice a week', 'once a week', 'never'], 2, 'Every Saturday = once a week.', 2),
        mc('reading', 'What does the note say people must never do?', ['leave food in their room', 'make the bed', 'do the washing-up', 'vacuum'], 0, 'Never leave food in your room!', 2),
        mc('listening', 'What does Jack always do?', ['He does the ironing.', 'He feeds the dog.', 'He cooks dinner.', 'He washes the car.'], 1, 'He always feeds the dog in the morning.'),
        mc('listening', 'How often does Jack cook?', ['always', 'usually', 'sometimes', 'never'], 2, 'He says: Sometimes.', 2),
        mc('listening', "Who does the ironing in Jack's family?", ['Jack', 'his mum', 'his dad', 'his sister'], 2, 'Jack says: My dad does it.', 3)
      ]
    },
    task: {
      kind: 'writing', minWords: 30,
      prompt: 'Write about the chores in your home. Who does them and how often? Use always, usually, sometimes and never.',
      checklist: ['I named at least four chores.', 'I used at least three adverbs of frequency.', 'I put the adverbs before the main verb.', 'I used -s with he/she (my mum cooks).']
    }
  },
  // 11 ─────────────────────────────────────────────
  {
    id: 'a1-food', title: 'Food and Drinks',
    objective: 'By the end you can name common food and drinks, order simply in a café, and talk about what there is with some and any.',
    vocab: V(
      'bread|You make toast and sandwiches with it.',
      'rice|Small white grains you cook in water.',
      'pasta|Spaghetti is a kind of pasta.',
      'cheese|A food made from milk.',
      'egg|Hens give us eggs.',
      'chicken|A bird; also its meat.',
      'fish|An animal that lives in water; also food.',
      'milk|A white drink from cows.',
      'water|The clear drink from the tap.',
      'juice|A drink from fruit: orange juice.',
      'coffee / tea|Hot drinks.',
      'sandwich|Two pieces of bread with food in the middle.'
    ),
    grammar: {
      title: 'Countable and uncountable nouns with some / any',
      text: 'Countable nouns have a plural: an egg, two eggs. Uncountable nouns have no plural and no a/an: milk, rice, bread. Use some in positive sentences and any in negatives and questions: There\'s some milk. We haven\'t got any eggs. Is there any juice?',
      ex: ['There are some eggs in the fridge.', "There isn't any bread.", 'Have we got any rice?', 'Can I have some water, please?']
    },
    examples: [
      'A: What would you like? B: A cheese sandwich and some orange juice, please.',
      "We haven't got any milk. Can you buy some?",
      'I have rice and fish for dinner.',
      'A: Is there any coffee? B: Yes, there is.'
    ],
    practice: [
      mc('grammar', 'Which word is uncountable?', ['egg', 'apple', 'rice', 'sandwich'], 2, 'Rice has no plural. We say some rice.'),
      gp('grammar', "We haven't got ___ bread.", ['any'], 'Negative → any.'),
      mc('grammar', 'There are ___ eggs in the fridge.', ['any', 'some', 'a'], 1, 'Positive sentence, plural → some.'),
      mc('vocab', 'Which is a drink?', ['cheese', 'juice', 'rice', 'chicken'], 1, 'Juice is a drink.'),
      od('grammar', ['Is', 'there', 'any', 'milk'], ['Is there any milk'], 'Question with an uncountable noun: Is there any milk?')
    ],
    test: {
      reading: {
        title: 'A note on the fridge',
        text: "Hi Dan,\nCan you go to the shop after work? We haven't got any milk or bread. Please get some eggs too – six, not twelve. We've got some rice, so don't buy rice.\nThanks!\nMum"
      },
      listening: {
        title: 'In a café',
        script: [
          L('Waiter', GB, 'Hello. What would you like?'),
          L('Customer', US, 'A cheese sandwich and an orange juice, please.'),
          L('Waiter', GB, "Sorry, we haven't got any orange juice today. We've got apple juice."),
          L('Customer', US, 'OK, apple juice, then. And some water, please.')
        ]
      },
      questions: [
        mc('vocab', 'Cows give us ___.', ['juice', 'milk', 'tea', 'rice'], 1, 'Milk comes from cows.'),
        mc('vocab', 'Hens give us ___.', ['eggs', 'cheese', 'bread', 'fish'], 0, 'Hens lay eggs.'),
        mc('vocab', 'You make a sandwich with two pieces of ___.', ['rice', 'bread', 'milk', 'juice'], 1, 'A sandwich is made with bread.'),
        gp('vocab', 'In the morning many people drink a cup of ___ or tea.', ['coffee'], 'Coffee and tea are hot morning drinks.'),
        mc('vocab', 'Spaghetti is a kind of ___.', ['rice', 'pasta', 'cheese', 'fish'], 1, 'Spaghetti is pasta.', 2),
        mc('grammar', 'Can I have ___ water, please?', ['a', 'some', 'any', 'an'], 1, 'Water is uncountable. In requests we use some.', 2),
        gp('grammar', "There isn't ___ cheese in the fridge.", ['any'], 'Negative → any.'),
        mc('grammar', 'Choose the correct sentence about food.', ["I'd like two rices.", "I'd like some rice.", "I'd like a rice."], 1, 'Rice is uncountable: some rice.', 2),
        er('grammar', "We haven't got some milk, so I can't make tea.", ["We haven't got", 'some milk', "so I can't", 'make tea'], 1, 'Negative → any milk.', 3),
        er('grammar', 'There is some eggs on the table.', ['There is', 'some eggs', 'on the table'], 0, 'Eggs is plural → There are some eggs.'),
        od('grammar', ['We', 'need', 'some', 'bread', 'and', 'milk'], ['We need some bread and milk', 'We need some milk and bread'], 'Positive sentence → some.', 2),
        mc('listening', 'What food does the customer order?', ['a chicken sandwich', 'a cheese sandwich', 'some pasta', 'an egg sandwich'], 1, 'The customer asks for a cheese sandwich.'),
        mc('listening', "Why doesn't the customer get orange juice?", ["It's too expensive.", "There isn't any.", "She doesn't like it.", "It's cold."], 1, "The café hasn't got any orange juice today.", 2),
        mc('listening', 'What drinks does the customer have in the end?', ['apple juice and water', 'orange juice and water', 'coffee and water', 'apple juice and tea'], 0, 'Apple juice and some water.', 3),
        mc('reading', 'How many eggs does Dan need to buy?', ['two', 'six', 'ten', 'twelve'], 1, 'Six, not twelve.'),
        mc('reading', 'What does Dan NOT need to buy?', ['milk', 'bread', 'eggs', 'rice'], 3, "We've got some rice, so don't buy rice.", 2)
      ]
    },
    task: {
      kind: 'writing', minWords: 25,
      prompt: 'Write a note to a flatmate about food. Say what food and drinks you have and what you need from the shop. Use some and any.',
      checklist: ['I named at least five food or drink words.', 'I used some in a positive sentence.', 'I used any in a negative or a question.', 'I started and ended my note (Hi …, Thanks!).']
    }
  },
  // 12 ─────────────────────────────────────────────
  {
    id: 'a1-fruit-veg', title: 'Fruits and Vegetables',
    objective: 'By the end you can name common fruits and vegetables, say what you like and don\'t like, and ask other people with Do you like …?',
    vocab: V(
      'apple|A round fruit, red or green.',
      'banana|A long yellow fruit.',
      'orange|A round orange fruit; also a colour.',
      'grapes|Small round fruits that grow together.',
      'strawberry|A small red summer fruit.',
      'lemon|A yellow fruit; it is very sour.',
      'potato|A vegetable; we make chips from it.',
      'tomato|A red fruit we use like a vegetable in salads.',
      'carrot|A long orange vegetable.',
      'onion|A vegetable with a strong taste; it can make you cry.',
      'pepper|A red, green or yellow vegetable.',
      'cucumber|A long green vegetable for salads.'
    ),
    grammar: {
      title: 'Present simple questions and negatives with do / does',
      text: 'Use do and does to make questions and negatives. With I, you, we and they: Do you like carrots? I don\'t like onions. With he, she and it: Does she like grapes? He doesn\'t like tomatoes. After does and doesn\'t, the verb has no -s.',
      ex: ['Do you like bananas? Yes, I do.', "I don't eat onions.", 'Does your son like carrots? No, he doesn\'t.', "My mum doesn't like peppers."]
    },
    examples: [
      'I love strawberries, but I don\'t like lemons.',
      'A: Do you like tomatoes? B: Yes, I do. I eat them every day.',
      "My brother doesn't eat vegetables. He only eats potatoes!",
      'A: Does Kim like grapes? B: Yes, she does.'
    ],
    practice: [
      mc('grammar', '___ you like bananas?', ['Does', 'Do', 'Are'], 1, 'You → Do you …?'),
      gp('grammar', 'My son ___ like onions. (not)', ["doesn't", 'does not'], 'He → doesn\'t.'),
      mc('vocab', 'This fruit is long and yellow: a ___.', ['lemon', 'banana', 'grape', 'orange'], 1, 'A banana is long and yellow. A lemon is yellow but not long.'),
      od('grammar', ['Does', 'she', 'like', 'strawberries'], ['Does she like strawberries'], 'Does + she + verb (no -s)?'),
      mc('grammar', 'A: Do they eat carrots? B: Yes, ___.', ['they do', 'they does', 'they eat', 'do they'], 0, 'Short answer: Yes, they do.')
    ],
    test: {
      listening: {
        title: 'At the market',
        script: [
          L('Seller', AU, 'Good morning! What would you like?'),
          L('Woman', GB, 'A kilo of potatoes and four lemons, please.'),
          L('Seller', AU, 'Anything else? The strawberries are very nice today.'),
          L('Woman', GB, "No thanks, my children don't like strawberries. But I'd like some bananas.")
        ]
      },
      questions: [
        mc('vocab', "It's red and you put it in a salad: a ___.", ['tomato', 'banana', 'potato', 'grape'], 0, 'Tomatoes are red and good in salads.'),
        mc('vocab', 'Which of these is a vegetable?', ['orange', 'carrot', 'apple', 'grapes'], 1, 'A carrot is a vegetable. The others are fruits.'),
        mc('vocab', 'We make chips from ___.', ['onions', 'potatoes', 'carrots', 'peppers'], 1, 'Chips are made from potatoes.', 2),
        gp('vocab', 'This fruit is yellow and very sour: a ___.', ['lemon'], 'A lemon is sour.', 2),
        mc('vocab', 'You sometimes cry when you cut an ___.', ['apple', 'onion', 'orange', 'egg'], 1, 'Onions can make you cry.', 2),
        mc('grammar', 'My grandmother ___ like grapes.', ["don't", "doesn't", "isn't", 'not'], 1, 'She → doesn\'t.'),
        gp('grammar', '___ your sister like cucumber?', ['Does'], 'She → Does …?'),
        mc('grammar', 'Do you like peppers? No, I ___.', ["don't", "doesn't", 'not', 'am not'], 0, 'Short answer: No, I don\'t.'),
        er('grammar', 'Does your brother likes tomatoes?', ['Does', 'your brother', 'likes tomatoes'], 2, 'After does, no -s: like tomatoes.', 2),
        er('grammar', "We doesn't eat potatoes, but we love carrots.", ["We doesn't eat", 'potatoes', 'we love carrots'], 0, "We → don't eat."),
        od('grammar', ['I', "don't", 'like', 'onions'], ["I don't like onions"], "Subject + don't + verb."),
        od('grammar', ['What', 'fruit', 'does', 'he', 'like'], ['What fruit does he like'], 'Question word + noun + does + he + verb.', 3),
        mc('listening', 'How many lemons does the woman want?', ['two', 'three', 'four', 'five'], 2, 'She asks for four lemons.'),
        mc('listening', 'What does the woman NOT buy?', ['potatoes', 'lemons', 'strawberries', 'bananas'], 2, 'She says no to the strawberries.', 2),
        mc('listening', "Why doesn't she buy strawberries?", ["They're expensive.", "Her children don't like them.", "They aren't nice today.", 'She has some at home.'], 1, "She says her children don't like strawberries.", 3)
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Talk about fruits and vegetables you like and don\'t like. Then ask a partner (or imagine) three questions with Do you like …? and answer them.',
      checklist: ['I named at least six fruits or vegetables.', "I used I like / I don't like.", 'I asked questions with Do you like …?', "I gave short answers: Yes, I do. / No, I don't."]
    }
  },
  // 13 ─────────────────────────────────────────────
  {
    id: 'a1-clothes', title: 'Clothes and Colours',
    objective: 'By the end you can name clothes and colours, describe what people wear, and put colour words in the right place.',
    vocab: V(
      'T-shirt|A simple top with short arms.',
      'jumper|A warm top, often made of wool.',
      'jacket|A short coat.',
      'dress|One piece of clothing for a woman, from the top to the legs.',
      'skirt|Clothing for women that hangs from the waist.',
      'trousers|Clothing for both legs (jeans are trousers).',
      'shoes|You wear them on your feet.',
      'socks|You wear them on your feet, inside your shoes.',
      'hat|You wear it on your head.',
      'red / pink|Colours: a red apple, a pink flower.',
      'blue / green / yellow|Colours: the blue sky, green grass, a yellow banana.',
      'black / white / grey|Colours: black and white make grey.'
    ),
    grammar: {
      title: 'Adjectives before nouns',
      text: 'Adjectives, like colours, go before the noun: a red dress (not a dress red). Adjectives never have a plural form: blue shoes (not blues shoes). Ask about colour with What colour is it? / What colour are they?',
      ex: ['I have got a black jacket.', 'She wears white shoes.', 'What colour is your hat? It\'s green.', 'What colour are your socks? They\'re grey.']
    },
    examples: [
      "Today I'm wearing blue jeans and a white T-shirt.",
      'My sister has got a long red dress.',
      'A: What colour are your new shoes? B: They\'re black.',
      'It\'s cold. Wear your warm jumper!'
    ],
    practice: [
      mc('grammar', 'Choose the correct phrase.', ['a jacket black', 'a black jacket', 'a blacks jacket'], 1, 'The colour goes before the noun: a black jacket.'),
      gp('grammar', 'What colour ___ your new shoes?', ['are'], 'Shoes is plural → are.'),
      mc('vocab', 'You wear them on your feet, inside your shoes: ___.', ['socks', 'gloves', 'hats', 'jumpers'], 0, 'Socks go inside shoes.'),
      od('grammar', ['She', 'has', 'got', 'a', 'green', 'dress'], ['She has got a green dress'], 'a + colour + noun.'),
      mc('vocab', 'Mix black and white and you get ___.', ['pink', 'grey', 'green', 'blue'], 1, 'Black + white = grey.', 2)
    ],
    test: {
      reading: {
        title: 'Sale sign',
        text: "SUMMER SALE at Kim's Clothes\nAll T-shirts: £8\nJeans: 2 pairs for £40\nRed and pink dresses: half price!\nSorry, no sale on shoes and jackets.\nOpen every day, 10 a.m. – 6 p.m."
      },
      listening: {
        title: 'What to wear',
        script: [
          L('Girl', US, 'What are you wearing to the party?'),
          L('Friend', GB, 'My black jeans and a white shirt. And you?'),
          L('Girl', US, 'A blue dress and my new red shoes.'),
          L('Friend', GB, "Nice! Take a jacket too. It's cold tonight.")
        ]
      },
      questions: [
        mc('vocab', 'You wear it on your head: a ___.', ['skirt', 'hat', 'sock', 'jumper'], 1, 'A hat goes on your head.'),
        mc('vocab', 'Which clothes are for your legs?', ['trousers', 'jumper', 'T-shirt', 'hat'], 0, 'Trousers cover your legs.'),
        gp('vocab', "It's cold. Put on a warm ___. It's made of wool.", ['jumper', 'sweater'], 'A jumper is a warm wool top.', 2),
        mc('vocab', 'Bananas are ___.', ['blue', 'red', 'yellow', 'black'], 2, 'Bananas are yellow.'),
        mc('vocab', 'Grass is ___.', ['green', 'pink', 'grey', 'white'], 0, 'Grass is green.'),
        mc('vocab', 'Mix red and white and you get ___.', ['pink', 'grey', 'blue', 'green'], 0, 'Red + white = pink.', 2),
        mc('grammar', 'My brother wears ___.', ['shoes brown', 'brown shoes', 'browns shoes', 'shoes browns'], 1, 'Colour before noun, no plural on the colour: brown shoes.'),
        gp('grammar', "A: What colour ___ your bag? B: It's red.", ['is', "'s"], 'One bag → is.'),
        er('grammar', "I've got two blues T-shirts and a white skirt.", ["I've got", 'two blues T-shirts', 'a white skirt'], 1, 'Adjectives have no plural: two blue T-shirts.'),
        er('grammar', 'My sister has got a dress long and red shoes.', ['My sister', 'has got', 'a dress long', 'red shoes'], 2, 'Adjective before noun: a long dress.', 3),
        od('grammar', ['I', 'like', 'your', 'new', 'jacket'], ['I like your new jacket'], 'your + adjective + noun.', 2),
        mc('listening', "What colour are the friend's jeans?", ['blue', 'black', 'white', 'red'], 1, 'The friend says: My black jeans.'),
        mc('listening', 'What is the girl wearing to the party?', ['black jeans and a white shirt', 'a blue dress and red shoes', 'a red dress and blue shoes', 'a skirt and a jumper'], 1, 'A blue dress and new red shoes.', 2),
        mc('listening', "Why does the friend say 'Take a jacket'?", ["It's raining.", "It's cold.", 'The jacket is new.', "It's a party rule."], 1, "It's cold tonight.", 3),
        mc('reading', 'How much is one T-shirt in the sale?', ['£2', '£8', '£20', '£40'], 1, 'All T-shirts: £8.'),
        mc('reading', 'Which clothes are NOT in the sale?', ['T-shirts', 'jeans', 'dresses', 'shoes'], 3, 'No sale on shoes and jackets.', 2)
      ]
    },
    task: {
      kind: 'writing', minWords: 25,
      prompt: 'Describe your favourite clothes. Say what they are, what colour they are and when you wear them.',
      checklist: ['I named at least four clothes.', 'I used at least four colours.', 'I put the colour before the noun (a red hat).', 'I did not add -s to colours (blue shoes).']
    }
  },
  // 14 ─────────────────────────────────────────────
  {
    id: 'a1-shopping', title: 'Shopping and Prices',
    objective: 'By the end you can ask how much things cost, understand and say prices, and buy something in a shop.',
    vocab: V(
      'shop assistant|The person who works in a shop.',
      'customer|The person who buys things.',
      'price|How much money something costs.',
      'cheap|Not much money.',
      'expensive|A lot of money.',
      'pay|Give money for something.',
      'cash|Money in notes and coins.',
      'card|A bank card: Can I pay by card?',
      'change|Money you get back: Here\'s your change.',
      'receipt|The paper you get after you pay.',
      'Can I help you?|What a shop assistant says to a customer.',
      "I'll take it.|I want to buy it."
    ),
    grammar: {
      title: 'How much is … ? / How much are … ?',
      text: 'Ask about prices with How much: How much is this bag? (one thing) / How much are these shoes? (more than one). Answer: It\'s £20. / They\'re £45. Say prices like this: £3.50 = three pounds fifty; €12.99 = twelve euros ninety-nine.',
      ex: ['How much is the blue jumper? It\'s £25.', 'How much are the apples? They\'re £2 a kilo.', 'That\'s nine pounds fifty, please.']
    },
    examples: [
      'A: Can I help you? B: Yes, how much is this hat?',
      "A: It's £12. B: OK, I'll take it.",
      'A: Can I pay by card? B: Yes, of course.',
      "Here's your change and your receipt."
    ],
    practice: [
      mc('grammar', 'How much ___ these socks?', ['is', 'are', 'am'], 1, 'Socks is plural → are.'),
      gp('grammar', 'A: How much is the hat? B: ___ £15.', ["It's", 'It is'], 'One thing → It\'s.'),
      mc('vocab', 'Something with a low price is ___.', ['expensive', 'cheap', 'big', 'new'], 1, 'Low price = cheap.'),
      mc('vocab', 'How do you say £6.50?', ['six pounds fifty', 'six fifty pounds pence', 'sixty-five pounds', 'six pounds fifteen'], 0, '£6.50 = six pounds fifty.'),
      od('use', ['How', 'much', 'is', 'this', 'bag'], ['How much is this bag'], 'How much + is + this + noun?')
    ],
    test: {
      listening: {
        title: 'In a shop',
        script: [
          L('Assistant', GB, 'Hello, can I help you?'),
          L('Customer', AU, 'Yes, how much are these sunglasses?'),
          L('Assistant', GB, "They're twenty-two pounds."),
          L('Customer', AU, 'And this hat?'),
          L('Assistant', GB, "It's nine pounds fifty."),
          L('Customer', AU, "OK, I'll take both. Can I pay by card?"),
          L('Assistant', GB, 'Yes, of course.')
        ]
      },
      questions: [
        mc('vocab', "The price is very high. It's ___.", ['cheap', 'expensive', 'small', 'free'], 1, 'High price = expensive.'),
        mc('vocab', 'You give the shop £10 for a £7 book. You get £3 ___.', ['receipt', 'change', 'card', 'price'], 1, 'Money you get back = change.', 2),
        gp('vocab', 'A: Can I pay by ___? B: Yes, of course. Put it in the machine.', ['card'], 'Pay by card.', 2),
        mc('vocab', 'The person who works in a shop is a ___.', ['customer', 'shop assistant', 'doctor', 'driver'], 1, 'A shop assistant works in a shop.'),
        mc('vocab', 'You get this paper after you pay: a ___.', ['receipt', 'change', 'price', 'card'], 0, 'A receipt shows what you paid.', 2),
        mc('vocab', 'How do you say €24.99?', ['twenty-four euros ninety-nine', 'twenty-four ninety-nine cents', 'forty-two euros ninety-nine', 'twenty-four euros nine'], 0, '€24.99 = twenty-four euros ninety-nine.', 2),
        mc('grammar', 'How much ___ the blue T-shirt?', ['are', 'is', 'does'], 1, 'One T-shirt → is.'),
        gp('grammar', 'A: How much are the apples? B: ___ £2 a kilo.', ["They're", 'They are'], 'Plural → They\'re.', 2),
        er('grammar', 'How much are this jacket, please?', ['How much', 'are', 'this jacket', 'please'], 1, 'One jacket → How much is this jacket?'),
        er('grammar', 'These shoes is very cheap, only £20!', ['These shoes', 'is very cheap', 'only £20'], 1, 'Shoes is plural → are very cheap.'),
        od('use', ['Can', 'I', 'pay', 'by', 'card'], ['Can I pay by card'], 'Can + I + pay by card?'),
        mc('use', 'Shop assistant: "Can I help you?" You: "___"', ['Yes, how much is this bag?', "Here's your change.", "It's £5.", "You're welcome."], 0, 'The customer answers and asks about a price.'),
        mc('listening', 'How much are the sunglasses?', ['£12', '£20', '£22', '£32'], 2, 'They are twenty-two pounds.'),
        mc('listening', 'How much is the hat?', ['£9.15', '£9.50', '£5.90', '£19.50'], 1, 'Nine pounds fifty = £9.50.', 2),
        mc('listening', 'How does the customer pay?', ['in cash', 'by card', 'by phone', "She doesn't pay."], 1, 'She asks: Can I pay by card?', 2),
        mc('listening', 'How much does the customer pay in total?', ['£22.00', '£29.50', '£31.50', '£32.50'], 2, '£22 + £9.50 = £31.50.', 3)
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Role-play buying something in a shop. Ask the price of two things, say the prices, decide what to buy and ask how to pay.',
      checklist: ['I asked How much is …? and How much are …?', 'I said two prices correctly (pounds/euros and pence/cents).', "I said I'll take it.", 'I asked to pay by card or in cash.']
    }
  },
  // 15 ─────────────────────────────────────────────
  {
    id: 'a1-city', title: 'Places in the City',
    objective: 'By the end you can name places in a town, ask if there is a place near you, and say where places are.',
    vocab: V(
      'bank|You get money and keep money there.',
      'post office|You send letters and parcels there.',
      'supermarket|A big shop for food.',
      "chemist's|A shop where you buy medicine.",
      'hospital|Doctors and nurses help sick people there.',
      'station|You catch a train there.',
      'park|A green place with grass and trees.',
      'library|You borrow books there.',
      'cinema|You watch films there.',
      'museum|You see old and interesting things there.',
      'opposite|On the other side of the street: The bank is opposite the park.',
      'between|In the middle of two things: The café is between the bank and the cinema.'
    ),
    grammar: {
      title: 'Is there a … ? / Are there any … ?',
      text: 'Ask about places with Is there a …? (one) and Are there any …? (more than one). Short answers: Yes, there is. / No, there isn\'t. Yes, there are. / No, there aren\'t. Say where with next to, opposite and between … and ….',
      ex: ['Is there a bank near here? Yes, there is.', "Are there any cafés in this street? No, there aren't.", 'The library is opposite the station.', 'The café is between the bank and the cinema.']
    },
    examples: [
      'A: Excuse me, is there a supermarket near here? B: Yes, there is. It\'s next to the station.',
      'There are two parks in my town.',
      'The post office is opposite the museum.',
      "There isn't a cinema in my village."
    ],
    practice: [
      mc('vocab', 'You borrow books from a ___.', ['bank', 'library', 'cinema', "chemist's"], 1, 'A library lends books.'),
      gp('grammar', 'A: Is there a bank near here? B: Yes, there ___.', ['is'], 'Short answer: Yes, there is.'),
      mc('grammar', '___ there any cafés in this street?', ['Is', 'Are', 'Do'], 1, 'Plural → Are there any …?'),
      mc('vocab', 'You watch films at the ___.', ['museum', 'cinema', 'station', 'post office'], 1, 'Films are at the cinema.'),
      od('grammar', ['The', 'bank', 'is', 'next', 'to', 'the', 'park'], ['The bank is next to the park', 'The park is next to the bank'], 'Place + is + next to + place.')
    ],
    test: {
      reading: {
        title: 'Green Street',
        text: "Welcome to Green Street! Green Street is in the centre of town. At number 1 there is a big supermarket. Next to the supermarket there is a small café. The library is opposite the café. Between the library and the cinema there is a chemist's. There isn't a bank in Green Street, but there is one in Hill Road."
      },
      listening: {
        title: 'Asking about places',
        script: [
          L('Tourist', US, 'Excuse me, is there a post office near here?'),
          L('Local', GB, "Yes, there is. It's in Park Lane, opposite the museum."),
          L('Tourist', US, 'Great. And are there any cash machines?'),
          L('Local', GB, 'Yes, there are two at the train station.')
        ]
      },
      questions: [
        mc('vocab', 'You send letters at the ___.', ['post office', 'library', 'park', 'hospital'], 0, 'Letters are sent at the post office.'),
        mc('vocab', 'You buy medicine at the ___.', ["chemist's", 'cinema', 'bank', 'museum'], 0, "Medicine is sold at the chemist's."),
        mc('vocab', 'You catch a train at the ___.', ['park', 'station', 'library', 'supermarket'], 1, 'Trains leave from the station.'),
        gp('vocab', 'Doctors and nurses work in a ___.', ['hospital'], 'A hospital.'),
        mc('vocab', 'You see old and interesting things in a ___.', ['museum', 'bank', "chemist's", 'post office'], 0, 'A museum shows old and interesting things.', 2),
        mc('grammar', 'A: Are there any parks near your flat? B: No, there ___.', ["isn't", "aren't", 'not', "don't"], 1, "Plural short answer: No, there aren't.", 2),
        gp('grammar', '___ there a supermarket in your street?', ['Is'], 'One supermarket → Is there a …?'),
        er('grammar', 'Is there any restaurants near the station?', ['Is there', 'any restaurants', 'near the station'], 0, 'Plural → Are there any restaurants?'),
        er('grammar', 'The café is between the bank or the cinema.', ['The café', 'is between', 'the bank or', 'the cinema'], 2, 'We say between … and …: between the bank and the cinema.', 3),
        od('grammar', ['Are', 'there', 'any', 'banks', 'near', 'here'], ['Are there any banks near here'], 'Are there any + plural noun + place?', 2),
        mc('reading', 'What is next to the supermarket?', ['a library', 'a café', "a chemist's", 'a bank'], 1, 'Next to the supermarket there is a small café.'),
        mc('reading', 'What is opposite the café?', ['the supermarket', 'the cinema', 'the library', 'the bank'], 2, 'The library is opposite the café.', 2),
        mc('reading', "Where is the chemist's?", ['next to the supermarket', 'between the library and the cinema', 'in Hill Road', 'opposite the bank'], 1, "Between the library and the cinema there is a chemist's.", 2),
        mc('reading', 'Where can you find a bank?', ['in Green Street', 'in Hill Road', 'next to the café', 'in the library'], 1, "There isn't a bank in Green Street, but there is one in Hill Road.", 3),
        mc('listening', 'Where is the post office?', ['next to the museum', 'opposite the museum', 'at the station', 'in Station Road'], 1, "It's in Park Lane, opposite the museum.", 2),
        mc('listening', 'How many cash machines are at the station?', ['one', 'two', 'three', 'none'], 1, 'There are two at the train station.')
      ]
    },
    task: {
      kind: 'writing', minWords: 30,
      prompt: 'Write about your town or your street. Say what places there are, what there isn\'t, and where two places are.',
      checklist: ['I named at least five places.', 'I used there is / there are and there isn\'t / there aren\'t.', 'I used next to, opposite or between … and ….', 'I wrote at least 30 words.']
    }
  },
  // 16 ─────────────────────────────────────────────
  {
    id: 'a1-directions', title: 'Basic Directions',
    objective: 'By the end you can ask for and give simple directions in a town using imperatives.',
    vocab: V(
      'turn left|Go to the left.',
      'turn right|Go to the right.',
      'go straight on|Continue; don\'t turn.',
      'go past|Walk by something and continue: Go past the bank.',
      'cross the road|Walk to the other side of the road.',
      'take the first / second street|Turn into the 1st / 2nd street.',
      'on the left / on the right|The bank is on the left.',
      'at the corner|Where two streets meet.',
      'traffic lights|Red, yellow and green lights for cars.',
      'near|Not far: The station is near.',
      'far|A long way: The airport is far.',
      'Excuse me|A polite way to start a question to a stranger.'
    ),
    grammar: {
      title: 'Imperatives',
      text: 'Use the imperative to give directions and instructions. Use the verb with no subject: Turn left. Go straight on. For the negative, use Don\'t + verb: Don\'t cross here. Add please to be polite.',
      ex: ['Turn right at the traffic lights.', 'Go past the park.', "Don't turn left.", 'Take the second street on the right, please.']
    },
    examples: [
      'A: Excuse me, where is the station? B: Go straight on and turn left at the corner.',
      "Cross the road at the traffic lights. Don't cross here.",
      'Take the first street on the right. The café is on the left.',
      'A: Is it far? B: No, it\'s near. Five minutes on foot.'
    ],
    practice: [
      mc('vocab', "Don't turn left or right. ___.", ['Turn left', 'Go straight on', 'Turn right', 'Go back'], 1, 'No turning = go straight on.'),
      gp('grammar', "___ cross the road here. It's dangerous!", ["Don't", 'Do not'], "Negative imperative: Don't + verb."),
      mc('grammar', 'Which sentence is an imperative?', ['You turns left.', 'Turn left.', 'Turning left.'], 1, 'An imperative is the verb with no subject: Turn left.'),
      od('grammar', ['Take', 'the', 'second', 'street', 'on', 'the', 'right'], ['Take the second street on the right'], 'Imperative + the second street + on the right.'),
      mc('vocab', 'Wait at the traffic ___ until they are green.', ['lights', 'corners', 'streets', 'roads'], 0, 'Traffic lights.')
    ],
    test: {
      reading: {
        title: 'How to find my flat',
        text: "Hi Lena,\nHere are the directions to my flat from the bus stop. Cross the road and go straight on. Go past the supermarket. Take the second street on the left – it's Rose Street. My flat is number 9, on the right, opposite a small park. Don't ring the bell – it's broken! Call me.\nSee you soon,\nMax"
      },
      listening: {
        title: 'The way to the museum',
        script: [
          L('Woman', AU, 'Excuse me, how do I get to the museum?'),
          L('Man', US, 'Go straight on to the traffic lights. Then turn right. The museum is on your left, next to a big hotel.'),
          L('Woman', AU, 'Is it far?'),
          L('Man', US, "No, it's about five minutes on foot.")
        ]
      },
      questions: [
        mc('vocab', 'You want to ask a stranger a question politely. You start with: "___"', ['Excuse me,', 'Go away,', 'Turn left,', 'Here you are,'], 0, 'Excuse me is a polite way to start.'),
        mc('vocab', 'Walk to the other side of the road = ___ the road.', ['cross', 'turn', 'take', 'past'], 0, 'Cross the road.'),
        gp('vocab', "Go ___ on. Don't turn left or right.", ['straight'], 'Go straight on = don\'t turn.', 2),
        mc('vocab', "What does 'go past the bank' mean?", ['stop at the bank', 'walk by the bank and continue', 'go into the bank', 'turn at the bank'], 1, 'Go past = walk by and continue.', 2),
        mc('vocab', "The station is 20 kilometres away. It's ___.", ['near', 'far', 'opposite', 'next to'], 1, '20 km is a long way: far.'),
        mc('grammar', 'Choose the correct direction.', ['Turns right at the corner.', 'Turn right at the corner.', 'To turn right at the corner.'], 1, 'Imperative = verb with no -s and no to.'),
        gp('grammar', '___ left at the traffic lights.', ['Turn', 'Go'], 'Imperative: Turn left.'),
        er('grammar', "You go straight on and don't to turn at the bank.", ['You go', 'straight on', "don't to turn", 'at the bank'], 2, "Negative imperative: don't turn (no to)."),
        er('grammar', 'Take the first street in the left and then go past the park.', ['Take', 'the first street', 'in the left', 'go past the park'], 2, 'We say on the left.', 3),
        od('grammar', ['Turn', 'right', 'at', 'the', 'corner'], ['Turn right at the corner', 'At the corner turn right'], 'Imperative + direction + place.'),
        mc('reading', 'What does Lena do first?', ['She crosses the road.', 'She goes past the supermarket.', 'She turns left.', 'She calls Max.'], 0, 'The first direction is: Cross the road.', 2),
        mc('reading', "Which street is Max's flat in?", ['Park Street', 'Rose Street', 'Station Road', 'Bus Street'], 1, "It's Rose Street."),
        mc('reading', 'Why does Max say "Don\'t ring the bell"?', ['He is asleep.', "It's broken.", "It's late.", 'The neighbours are angry.'], 1, "Don't ring the bell – it's broken!", 2),
        mc('listening', 'Where does the woman turn right?', ['at the corner', 'at the traffic lights', 'at the hotel', 'at the museum'], 1, 'Go to the traffic lights, then turn right.'),
        mc('listening', 'Where is the museum?', ['on the right, next to a bank', 'on the left, next to a hotel', 'opposite the traffic lights', 'behind a hotel'], 1, 'It\'s on your left, next to a big hotel.', 3),
        mc('listening', 'How long is the walk to the museum?', ['two minutes', 'five minutes', 'fifteen minutes', 'fifty minutes'], 1, "About five minutes on foot.", 2)
      ]
    },
    task: {
      kind: 'writing', minWords: 30,
      prompt: 'Write directions from your home to a shop or café near you. Use at least four imperatives.',
      checklist: ['I used at least four imperatives (Turn, Go, Take, Cross …).', "I used Don't + verb once.", 'I used on the left / on the right.', 'I said where the place is at the end.']
    }
  },
  // 17 ─────────────────────────────────────────────
  {
    id: 'a1-transport', title: 'Transport',
    objective: 'By the end you can name kinds of transport, say how you travel, and understand simple travel information.',
    vocab: V(
      'bus|A big vehicle for many people on the road.',
      'train|It travels on rails between stations.',
      'car|A vehicle for a few people: My dad drives a car.',
      'bike|It has two wheels; you ride it.',
      'taxi|A car with a driver you pay.',
      'plane|It flies in the sky.',
      'underground|Trains under a city (the metro, the Tube).',
      'on foot|Walking: I go to school on foot.',
      'ticket|A paper or code you buy to travel.',
      'bus stop|The place where you wait for a bus.',
      'platform|Where you get on a train at the station.',
      'drive / ride|You drive a car; you ride a bike.'
    ),
    grammar: {
      title: 'by + transport / on foot; How do you get to … ?',
      text: 'Use by with transport, with no the or a: by bus, by train, by car, by bike. For walking, say on foot. Ask: How do you get to work? Answer: I go by bus. With he and she, add -s: She takes the train. He goes by car.',
      ex: ['I go to work by train.', 'My son goes to school on foot.', 'How does your sister get to work? She drives.', 'We take a taxi at night.']
    },
    examples: [
      'A: How do you get to school? B: I go by bike.',
      'My mum takes the bus to work. It takes twenty minutes.',
      'Buy your ticket before you get on the train.',
      'The train to Leeds leaves from platform 2.'
    ],
    practice: [
      mc('grammar', 'I go to school ___ bike.', ['on', 'by', 'in'], 1, 'Transport → by bike.'),
      gp('grammar', "We don't take the bus. We walk. We go on ___.", ['foot'], 'Walking = on foot.'),
      mc('vocab', 'You wait for a bus at the bus ___.', ['station', 'stop', 'platform', 'ticket'], 1, 'Bus stop.'),
      mc('vocab', 'You fly in a ___.', ['taxi', 'plane', 'train', 'bike'], 1, 'Planes fly.'),
      od('grammar', ['How', 'do', 'you', 'get', 'to', 'work'], ['How do you get to work'], 'How + do + you + get to + place?')
    ],
    test: {
      reading: {
        title: 'Airport bus sign',
        text: 'CITY BUS 22 – Station to Airport\nBuses every 20 minutes, 6 a.m. to midnight.\nTickets: £2.50 (buy on the bus – card only, no cash).\nThe bus stop is in front of the train station.'
      },
      listening: {
        title: 'Getting to work',
        script: [
          L('Man', GB, 'How do you get to work, Priya?'),
          L('Priya', AU, 'I usually go by bus. It takes thirty minutes.'),
          L('Man', GB, 'Not by bike?'),
          L('Priya', AU, 'Only in summer. And when it rains, I take a taxi.')
        ]
      },
      questions: [
        mc('vocab', 'You buy a ___ before you get on the train.', ['ticket', 'platform', 'bike', 'stop'], 0, 'You need a ticket to travel.'),
        mc('vocab', 'In London, the trains under the city are called the ___.', ['bus', 'underground', 'taxi', 'plane'], 1, 'The underground (the Tube).', 2),
        gp('vocab', 'Your train leaves from ___ 4.', ['platform'], 'Trains leave from platforms.', 2),
        mc('vocab', 'You ___ a bike.', ['drive', 'ride', 'fly', 'sail'], 1, 'You ride a bike; you drive a car.', 2),
        mc('vocab', 'A car with a driver that you pay to take you somewhere is a ___.', ['taxi', 'bus', 'plane', 'train'], 0, 'That is a taxi.'),
        mc('grammar', 'My dad goes to work ___ car.', ['in the', 'by', 'on', 'with'], 1, 'Transport → by car.'),
        mc('grammar', "I don't drive. I walk to work. I go ___.", ['by foot', 'on foot', 'in foot', 'with foot'], 1, 'Walking = on foot.', 2),
        gp('grammar', 'How ___ your sister get to school?', ['does'], 'She → How does …?', 2),
        er('grammar', 'Every day Nora go to the office by train.', ['Every day', 'Nora go', 'to the office', 'by train'], 1, 'She → Nora goes.'),
        er('grammar', "We usually travel by the bus because it's cheap.", ['We usually travel', 'by the bus', 'because', "it's cheap"], 1, 'No the after by: by bus.', 3),
        od('grammar', ['She', 'takes', 'the', 'train', 'to', 'work'], ['She takes the train to work'], 'She + takes + the train + to work.'),
        mc('listening', 'How does Priya usually get to work?', ['by bike', 'by bus', 'by taxi', 'on foot'], 1, 'She usually goes by bus.'),
        mc('listening', "How long is Priya's bus journey?", ['13 minutes', '30 minutes', '3 minutes', 'an hour'], 1, 'It takes thirty minutes.', 2),
        mc('listening', 'When does Priya take a taxi?', ['in summer', 'on Mondays', 'when it rains', 'in the evening'], 2, 'When it rains, she takes a taxi.', 3),
        mc('reading', 'How often are the airport buses?', ['every 10 minutes', 'every 20 minutes', 'every hour', 'every 2 hours'], 1, 'Buses every 20 minutes.'),
        mc('reading', 'How do you pay on the bus?', ['with cash', 'by card', "You can't pay on the bus.", 'with coins only'], 1, 'Card only, no cash.', 2)
      ]
    },
    task: {
      kind: 'speaking',
      prompt: 'Say how you and two people in your family get to work or school, how long it takes, and what transport you like or don\'t like.',
      checklist: ['I used by + transport and on foot.', 'I said how long it takes.', 'I used -s with he/she (she goes, he takes).', 'I named at least four kinds of transport.']
    }
  },
  // 18 ─────────────────────────────────────────────
  {
    id: 'a1-hobbies', title: 'Free Time and Hobbies',
    objective: 'By the end you can talk about your free time and hobbies and say what you love, like, don\'t like and hate doing.',
    vocab: V(
      'read|Look at and understand books or magazines.',
      'play football|A team sport with a ball.',
      'play the guitar|Make music with a guitar.',
      'swim|Move through water.',
      'dance|Move your body to music.',
      'cook|Make food.',
      'watch films|Look at films on TV or at the cinema.',
      'listen to music|Hear songs.',
      'go to the cinema|Go out to see a film.',
      'go shopping|Go to shops to buy things.',
      'paint|Make pictures with colours.',
      'play computer games|Play games on a computer or console.'
    ),
    grammar: {
      title: 'like, love, hate + -ing',
      text: 'After like, love, hate and don\'t like, use verb + -ing: I love dancing. She doesn\'t like swimming. Spelling: for most verbs add -ing (read → reading); drop the e (dance → dancing); double the last letter in some short verbs (swim → swimming, run → running).',
      ex: ['I love reading.', 'My brother likes playing football.', "We don't like going shopping.", 'She hates running.']
    },
    examples: [
      'In my free time I like listening to music and painting.',
      'My friend loves cooking Italian food.',
      "I don't like watching football on TV, but I love playing it.",
      'A: Do you like dancing? B: Yes, I love it!'
    ],
    practice: [
      mc('grammar', 'I love ___ to music.', ['listen', 'listening', 'listens'], 1, 'After love → verb + -ing.'),
      gp('grammar', 'She hates ___. (swim)', ['swimming'], 'Swim → swimming (double m).'),
      mc('vocab', 'You ___ the guitar.', ['play', 'do', 'go', 'make'], 0, 'Play the guitar.'),
      od('grammar', ['They', 'like', 'watching', 'films'], ['They like watching films'], 'Subject + like + verb-ing + noun.'),
      mc('grammar', "What is the -ing form of 'dance'?", ['danceing', 'dancing', 'dansing'], 1, 'Drop the e: dancing.')
    ],
    test: {
      reading: {
        title: 'Youth centre clubs',
        text: 'Hillside Youth Centre – Free Time Clubs\nMonday: Football club, 5–6 p.m.\nWednesday: Art club – come and paint! 4–5.30 p.m.\nFriday: Dance club, 6–7 p.m.\nSaturday: Cooking club, 10 a.m. – 12 noon. Bring an apron!\nAll clubs are free for members.'
      },
      listening: {
        title: 'Oliver\'s free time',
        script: [
          L('Interviewer', US, 'What do you do in your free time, Oliver?'),
          L('Oliver', GB, 'I love playing the guitar. I play every evening.'),
          L('Interviewer', US, 'Do you like sport?'),
          L('Oliver', GB, 'I like swimming, but I hate running!'),
          L('Interviewer', US, 'And at the weekend?'),
          L('Oliver', GB, 'I go to the cinema with my friends.')
        ]
      },
      questions: [
        mc('vocab', 'You ___ football.', ['play', 'go', 'do', 'make'], 0, 'Play football.'),
        mc('vocab', 'Which hobby uses a book?', ['swimming', 'reading', 'dancing', 'cooking'], 1, 'You read a book.'),
        gp('vocab', 'I like listening ___ music.', ['to'], 'Listen to music.', 2),
        mc('vocab', 'On Saturday we go ___ for new clothes.', ['shopping', 'swimming', 'reading', 'painting'], 0, 'Go shopping = go to shops to buy things.'),
        mc('vocab', 'Monet and Picasso ___ pictures.', ['paint', 'cook', 'swim', 'dance'], 0, 'Artists paint pictures.', 2),
        mc('grammar', 'My brother likes ___ computer games.', ['play', 'playing', 'plays', 'to playing'], 1, 'After like → verb + -ing.'),
        gp('grammar', "We don't like ___ in the rain. (run)", ['running'], 'Run → running (double n).', 2),
        mc('grammar', 'Which spelling is correct?', ['swiming', 'swimming', 'swimmming'], 1, 'Swim → swimming.', 2),
        er('grammar', 'My mum loves cook Italian food for us.', ['My mum', 'loves cook', 'Italian food', 'for us'], 1, 'After love → loves cooking.'),
        er('grammar', 'Does your friend likes dancing at parties?', ['Does your friend', 'likes dancing', 'at parties'], 1, 'After does, no -s: like dancing.', 3),
        od('grammar', ['I', "don't", 'like', 'going', 'to', 'the', 'cinema'], ["I don't like going to the cinema"], "Subject + don't like + verb-ing.", 2),
        mc('listening', 'When does Oliver play the guitar?', ['every morning', 'every evening', 'at the weekend', 'never'], 1, 'He plays every evening.'),
        mc('listening', 'Which sport does Oliver hate?', ['swimming', 'football', 'running', 'tennis'], 2, 'He hates running.', 2),
        mc('listening', 'What does Oliver do at the weekend?', ['He plays football.', 'He goes to the cinema.', 'He goes swimming.', 'He paints.'], 1, 'He goes to the cinema with his friends.', 2),
        mc('reading', 'You love dancing. Which day do you go to the youth centre?', ['Monday', 'Wednesday', 'Friday', 'Saturday'], 2, 'Dance club is on Friday.'),
        mc('reading', 'What do you need to bring to the cooking club?', ['a ball', 'an apron', 'paint', 'money'], 1, 'Bring an apron!', 2)
      ]
    },
    task: {
      kind: 'writing', minWords: 35,
      prompt: 'Write an email to a new friend about your free time. Say what you love, like, don\'t like and hate doing, and when you do your hobbies.',
      checklist: ["I used love, like, don't like and hate.", 'I used verb + -ing after them.', 'I spelled -ing forms correctly (dancing, swimming).', 'I said when I do my hobbies (every evening, at the weekend).']
    }
  }
];

const qhash = (x: string) => { let h = 2166136261; for (const ch of x) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
const build = (d: Draft, i: number): Topic => ({
  ...d,
  level: 'A1',
  n: i + 1,
  // ids come from the question text, so editing or reordering other questions never changes them
  practice: d.practice.map(q => ({ id: `${d.id}-p-${qhash(q.q + JSON.stringify(q.answer))}`, ...q })),
  test: { ...d.test, questions: d.test.questions.map(q => ({ id: `${d.id}-t-${qhash(q.q + JSON.stringify(q.answer))}`, ...q })) }
});

export const TOPICS: Topic[] = DRAFTS.map(build);
