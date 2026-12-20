// LEVEL UP Speaking · content: CEFR profiles, 20 real-life situations with missions, IELTS-style question banks, pronunciation drills.
// Everything here is original LEVEL UP material (not copied from any exam board). British English.
export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export const CEFR: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const bandOf = (l: Cefr): 'A' | 'B' | 'C' => (l[0] as 'A' | 'B' | 'C');

/** How the partner speaks at each level. rate = speechSynthesis rate; maxWords = longest partner turn. */
export const CEFR_STYLE: Record<Cefr, { rate: number; maxWords: number; wait: number; note: string }> = {
  A1: { rate: 0.8, maxWords: 14, wait: 1700, note: 'very simple words, present tense, one short question at a time, offer two choices when the learner is stuck' },
  A2: { rate: 0.85, maxWords: 20, wait: 1500, note: 'simple everyday words, short questions, past and future with common verbs, help with a starter phrase when needed' },
  B1: { rate: 0.95, maxWords: 30, wait: 1300, note: 'natural everyday conversation, follow-up "why" and "how" questions, some phrasal verbs' },
  B2: { rate: 1, maxWords: 38, wait: 1200, note: 'natural conversation on familiar and abstract topics, ask for opinions and reasons, compare views' },
  C1: { rate: 1.03, maxWords: 45, wait: 1100, note: 'abstract and professional topics, ask the learner to justify, speculate and evaluate; idiomatic language' },
  C2: { rate: 1.05, maxWords: 50, wait: 1100, note: 'sophisticated discussion, fine distinctions, challenge the learner\'s position politely, idioms and register' }
};

export interface Mission { id: string; text: string; ask: string; askEasy?: string; cues: RegExp[] }
export interface Scenario {
  id: string; title: string; category: string; difficulty: 'Easy' | 'Medium' | 'Hard'; min: Cefr;
  description: string; studentRole: string; aiRole: string; goal: string; opener: string; openerEasy?: string;
  missions: Mission[]; phrases: string[]; close: string;
}
const r = (...w: string[]) => w.map(x => new RegExp(`\\b(${x})`, 'i'));

export const SCENARIOS: Scenario[] = [
  { id: 'airport', title: 'Airport check-in', category: 'Travel', difficulty: 'Easy', min: 'A1',
    description: 'You are checking in for a flight to London at Astana airport.', studentRole: 'Passenger', aiRole: 'Check-in agent', goal: 'Check in, drop your bag and find your gate.',
    opener: 'Good morning. May I see your passport and boarding pass, please?', openerEasy: 'Good morning. Your passport, please.',
    missions: [
      { id: 'docs', text: 'Show your documents', ask: 'May I see your passport, please?', cues: r('here (it is|you are)', 'passport', 'boarding pass', 'here') },
      { id: 'answer', text: 'Answer the security questions', ask: 'Did you pack your bag yourself?', askEasy: 'Is this your bag?', cues: r('yes', 'no', 'i did', 'myself', 'packed') },
      { id: 'bag', text: 'Ask about your baggage', ask: 'How many bags are you checking in today?', cues: r('bag', 'suitcase', 'luggage', 'baggage', 'kilo', 'weigh', 'carry') },
      { id: 'gate', text: 'Find out your gate number', ask: 'Is there anything else you would like to know?', cues: r('gate', 'which gate', 'where (do|should) i go', 'boarding time', 'what time') }
    ], phrases: ['Here is my passport.', 'I have one suitcase to check in.', 'Which gate does the flight leave from?', 'What time does boarding start?'], close: 'You are all set. Your gate is B12 and boarding starts at 9.40. Have a good flight!' },
  { id: 'hotel', title: 'Hotel check-in', category: 'Travel', difficulty: 'Easy', min: 'A1',
    description: 'You arrive at a hotel in Edinburgh where you booked a room.', studentRole: 'Guest', aiRole: 'Receptionist', goal: 'Check in and learn about breakfast and Wi-Fi.',
    opener: 'Good evening, welcome to the Castle View Hotel. Do you have a reservation?', openerEasy: 'Hello! Do you have a booking?',
    missions: [
      { id: 'name', text: 'Say that you have a booking', ask: 'Under what name is the booking?', askEasy: 'What is the name, please?', cues: r('booking', 'reservation', 'booked', 'name is', 'under') },
      { id: 'nights', text: 'Say how many nights you are staying', ask: 'How many nights are you staying with us?', cues: r('night', 'days?', 'week', 'until') },
      { id: 'breakfast', text: 'Ask about breakfast', ask: 'Is there anything you would like to know about the hotel?', cues: r('breakfast', 'what time', 'restaurant', 'morning') },
      { id: 'wifi', text: 'Ask about the Wi-Fi', ask: 'Anything else I can help you with?', cues: r('wi-?fi', 'internet', 'password', 'connect') }
    ], phrases: ['I have a reservation under the name …', 'I am staying for three nights.', 'What time is breakfast served?', 'What is the Wi-Fi password?'], close: 'Here is your key card, room 214. Enjoy your stay!' },
  { id: 'restaurant', title: 'Restaurant', category: 'Food', difficulty: 'Easy', min: 'A1',
    description: 'You are having dinner at a small restaurant.', studentRole: 'Customer', aiRole: 'Waiter', goal: 'Order a meal and a drink, ask a question about the menu and pay.',
    opener: 'Good evening. Are you ready to order, or would you like a few more minutes?', openerEasy: 'Hello! What would you like?',
    missions: [
      { id: 'order', text: 'Order a main course', ask: 'What would you like for your main course?', cues: r('i\'?d like', 'i would like', 'can i have', 'could i have', 'i\'?ll have', 'please') },
      { id: 'drink', text: 'Order a drink', ask: 'And anything to drink?', cues: r('water', 'juice', 'tea', 'coffee', 'lemonade', 'drink', 'cola') },
      { id: 'question', text: 'Ask a question about a dish', ask: 'Do you have any questions about the menu?', cues: r('is it', 'does it', 'what is', 'spicy', 'vegetarian', 'contain', 'with') },
      { id: 'pay', text: 'Ask for the bill', ask: 'Can I get you anything else?', cues: r('bill', 'check', 'pay', 'card', 'cash', 'how much') }
    ], phrases: ['I\'d like the chicken soup, please.', 'Could I have a glass of water?', 'Is the curry spicy?', 'Could we have the bill, please?'], close: 'Here is your bill. Thank you, and have a lovely evening!' },
  { id: 'bank', title: 'Bank', category: 'Services', difficulty: 'Medium', min: 'A2',
    description: 'You want to open a student bank account.', studentRole: 'Customer', aiRole: 'Bank adviser', goal: 'Open an account and understand the card and fees.',
    opener: 'Hello, how can I help you today?',
    missions: [
      { id: 'purpose', text: 'Explain what you want', ask: 'What can I do for you?', cues: r('open', 'account', 'student', 'card') },
      { id: 'id', text: 'Say which documents you have', ask: 'Do you have any identification with you?', cues: r('passport', 'id', 'identity', 'student card', 'document') },
      { id: 'fees', text: 'Ask about fees', ask: 'Do you have any questions about the account?', cues: r('fee', 'cost', 'free', 'charge', 'pay', 'how much') },
      { id: 'card', text: 'Ask when the card arrives', ask: 'Is there anything else?', cues: r('card', 'when', 'arrive', 'how long', 'post') }
    ], phrases: ['I would like to open a student account.', 'Here is my passport and my student card.', 'Are there any monthly fees?', 'When will I receive my card?'], close: 'Your account is open. The card will arrive in five working days.' },
  { id: 'mall', title: 'Shopping mall', category: 'Shopping', difficulty: 'Easy', min: 'A1',
    description: 'You are buying a jacket in a clothes shop.', studentRole: 'Shopper', aiRole: 'Shop assistant', goal: 'Find the right size, ask the price and pay.',
    opener: 'Hi there! Are you looking for anything in particular?', openerEasy: 'Hello! Can I help you?',
    missions: [
      { id: 'want', text: 'Say what you are looking for', ask: 'What are you looking for today?', cues: r('looking for', 'jacket', 'want', 'need', 'i\'?d like') },
      { id: 'size', text: 'Ask for your size or colour', ask: 'What size are you?', cues: r('size', 'small', 'medium', 'large', 'colour', 'color', 'black', 'blue') },
      { id: 'try', text: 'Ask to try it on', ask: 'Here you are. What do you think?', cues: r('try', 'fitting room', 'changing room', 'on') },
      { id: 'price', text: 'Ask the price and pay', ask: 'Would you like to take it?', cues: r('how much', 'price', 'cost', 'pay', 'card', 'cash', 'take it') }
    ], phrases: ['I\'m looking for a warm jacket.', 'Do you have this in a medium?', 'Can I try it on?', 'How much is it?'], close: 'That\'s 45 pounds. Thank you, enjoy your new jacket!' },
  { id: 'train', title: 'Train station', category: 'Travel', difficulty: 'Easy', min: 'A2',
    description: 'You need a ticket from London to Oxford.', studentRole: 'Traveller', aiRole: 'Ticket office clerk', goal: 'Buy the right ticket and find the platform.',
    opener: 'Hello, where are you travelling to today?',
    missions: [
      { id: 'dest', text: 'Say where you are going', ask: 'Where would you like to go?', cues: r('oxford', 'to', 'going', 'ticket') },
      { id: 'type', text: 'Choose single or return', ask: 'Single or return?', cues: r('single', 'return', 'one way', 'back') },
      { id: 'time', text: 'Ask about the next train', ask: 'Would you like to know the times?', cues: r('next train', 'what time', 'when', 'leave', 'depart') },
      { id: 'platform', text: 'Find out the platform', ask: 'Anything else?', cues: r('platform', 'where', 'which') }
    ], phrases: ['A return ticket to Oxford, please.', 'When is the next train?', 'Which platform does it leave from?', 'Do I need to change?'], close: 'The 10.15 leaves from platform 4. Have a good journey!' },
  { id: 'doctor', title: 'Doctor\'s appointment', category: 'Health', difficulty: 'Medium', min: 'A2',
    description: 'You have felt ill for three days and see a doctor.', studentRole: 'Patient', aiRole: 'Doctor', goal: 'Describe your symptoms and understand the advice.',
    opener: 'Hello, come in and take a seat. What seems to be the problem?',
    missions: [
      { id: 'symptoms', text: 'Describe your symptoms', ask: 'What symptoms do you have?', cues: r('headache', 'pain', 'hurt', 'cough', 'fever', 'temperature', 'sore', 'feel') },
      { id: 'since', text: 'Say how long you have felt ill', ask: 'How long have you felt like this?', cues: r('since', 'for', 'days?', 'week', 'yesterday', 'ago') },
      { id: 'medicine', text: 'Answer about medicine and allergies', ask: 'Are you taking any medicine, or do you have any allergies?', cues: r('no', 'yes', 'allerg', 'medicine', 'taking', 'tablet') },
      { id: 'advice', text: 'Ask what you should do', ask: 'Do you have any questions for me?', cues: r('should i', 'how often', 'how many', 'when', 'school', 'rest', 'take') }
    ], phrases: ['I\'ve had a sore throat since Monday.', 'I\'m not allergic to anything.', 'How often should I take it?', 'Can I go to school tomorrow?'], close: 'Rest, drink plenty of water and come back if you are not better in a week.' },
  { id: 'interview', title: 'Job interview', category: 'Work & Study', difficulty: 'Hard', min: 'B1',
    description: 'You are interviewing for a summer job at a sports camp for children.', studentRole: 'Candidate', aiRole: 'Camp manager', goal: 'Present your experience and strengths and ask a good question.',
    opener: 'Thanks for coming in. Could you start by telling me a little about yourself?',
    missions: [
      { id: 'about', text: 'Introduce yourself', ask: 'Tell me a little about yourself.', cues: r('i am', 'i\'m', 'student', 'years old', 'study', 'school') },
      { id: 'experience', text: 'Describe relevant experience', ask: 'Have you ever worked with children or in a team?', cues: r('experience', 'worked', 'helped', 'team', 'volunteer', 'coach', 'looked after') },
      { id: 'strength', text: 'Give a strength with an example', ask: 'What would you say is your greatest strength?', cues: r('strength', 'good at', 'reliable', 'patient', 'organis', 'organiz', 'for example', 'once') },
      { id: 'ask', text: 'Ask the interviewer a question', ask: 'Do you have any questions for us?', cues: r('what (would|will)', 'how many', 'when', 'is there', 'training', 'hours', '\\?') }
    ], phrases: ['I\'m a Year 9 student and I play volleyball for my school.', 'Last summer I helped at a children\'s club.', 'One of my strengths is that I stay calm under pressure.', 'What would a typical day look like?'], close: 'Thank you, that was a great interview. We will be in touch next week.' },
  { id: 'admission', title: 'University admission', category: 'Work & Study', difficulty: 'Hard', min: 'B2',
    description: 'You are in an admission interview for a foundation programme in the UK.', studentRole: 'Applicant', aiRole: 'Admissions tutor', goal: 'Explain your choice, your goals and how you will cope with studying abroad.',
    opener: 'Welcome. Why have you chosen to apply for this programme?',
    missions: [
      { id: 'why', text: 'Explain why you chose the programme', ask: 'Why this programme in particular?', cues: r('because', 'interested', 'passion', 'reason', 'since') },
      { id: 'goal', text: 'Describe your long-term goals', ask: 'Where do you see yourself after graduating?', cues: r('goal', 'plan', 'future', 'career', 'would like to', 'hope') },
      { id: 'challenge', text: 'Talk about a challenge you overcame', ask: 'Tell me about a difficulty you overcame.', cues: r('difficult', 'challenge', 'problem', 'overcame', 'managed', 'learnt', 'learned') },
      { id: 'abroad', text: 'Explain how you will adapt to life abroad', ask: 'How will you cope with living in another country?', cues: r('adapt', 'independent', 'homesick', 'culture', 'cope', 'manage') }
    ], phrases: ['What attracted me to this course is …', 'In the long term I would like to …', 'It taught me to …', 'I am used to organising my own time.'], close: 'Thank you. We will send you our decision by e-mail.' },
  { id: 'directions', title: 'Asking for directions', category: 'Travel', difficulty: 'Easy', min: 'A1',
    description: 'You are lost in a city centre and ask a local person for help.', studentRole: 'Tourist', aiRole: 'Local resident', goal: 'Find the way to the museum and check how long it takes.',
    opener: 'You look a bit lost. Can I help you?', openerEasy: 'Hello! Can I help you?',
    missions: [
      { id: 'where', text: 'Ask the way to the museum', ask: 'Where do you want to go?', cues: r('museum', 'where is', 'how (do|can) i get', 'way to') },
      { id: 'repeat', text: 'Check or repeat the directions', ask: 'Go straight on, then take the second left. Is that clear?', cues: r('second left', 'straight', 'sorry', 'repeat', 'again', 'so i', 'left', 'right') },
      { id: 'far', text: 'Ask how far it is', ask: 'Anything else?', cues: r('far', 'how long', 'minutes', 'walk', 'bus') },
      { id: 'thanks', text: 'Thank the person', ask: 'You\'re welcome to ask anything.', cues: r('thank', 'cheers', 'appreciate') }
    ], phrases: ['Excuse me, how do I get to the museum?', 'So I go straight on and take the second left?', 'Is it far from here?', 'Thank you very much!'], close: 'It\'s about ten minutes on foot. Enjoy the museum!' },
  { id: 'car', title: 'Car rental', category: 'Travel', difficulty: 'Medium', min: 'B1',
    description: 'You are renting a car for a family trip (you are the adult driver in this role-play).', studentRole: 'Customer', aiRole: 'Rental desk agent', goal: 'Choose a car, understand insurance and the return rules.',
    opener: 'Good afternoon. Do you have a booking with us?',
    missions: [
      { id: 'car', text: 'Say what kind of car you need', ask: 'What kind of car are you looking for?', cues: r('small', 'big', 'family', 'automatic', 'manual', 'seats', 'car') },
      { id: 'days', text: 'Say how long you need it', ask: 'For how many days?', cues: r('days?', 'week', 'until', 'from') },
      { id: 'insurance', text: 'Ask about insurance', ask: 'Would you like full insurance?', cues: r('insurance', 'cover', 'include', 'damage', 'how much') },
      { id: 'return', text: 'Ask about returning the car', ask: 'Any other questions?', cues: r('return', 'bring (it )?back', 'fuel', 'petrol', 'full tank', 'late') }
    ], phrases: ['I need a small automatic car.', 'What does the insurance cover?', 'Do I need to return it with a full tank?', 'What happens if I am late?'], close: 'Here are the keys. Please return it with a full tank.' },
  { id: 'support', title: 'Customer support call', category: 'Services', difficulty: 'Medium', min: 'B1',
    description: 'Your new headphones stopped working and you call the support line.', studentRole: 'Customer', aiRole: 'Support agent', goal: 'Explain the problem clearly and agree on a solution.',
    opener: 'Thank you for calling. How can I help you today?',
    missions: [
      { id: 'problem', text: 'Describe the problem', ask: 'What seems to be the problem?', cues: r('stopped', 'doesn\'?t work', 'broken', 'problem', 'not working', 'sound') },
      { id: 'when', text: 'Say when you bought it', ask: 'When did you buy them?', cues: r('bought', 'ago', 'last', 'month', 'week', 'on') },
      { id: 'tried', text: 'Explain what you have already tried', ask: 'Have you tried anything to fix it?', cues: r('tried', 'charged', 'restarted', 'reset', 'turned') },
      { id: 'solution', text: 'Ask for a repair, a replacement or a refund', ask: 'What would you like us to do?', cues: r('replace', 'replacement', 'refund', 'repair', 'new one', 'money back') }
    ], phrases: ['My headphones stopped working after two weeks.', 'I have already tried charging them overnight.', 'Could you replace them, please?', 'How long will it take?'], close: 'I have arranged a replacement. It will arrive in three days.' },
  { id: 'coffee', title: 'Coffee shop', category: 'Food', difficulty: 'Easy', min: 'A1',
    description: 'You order a drink and a snack in a café.', studentRole: 'Customer', aiRole: 'Barista', goal: 'Order, answer the barista\'s questions and pay.',
    opener: 'Hi! What can I get you?', openerEasy: 'Hi! What would you like?',
    missions: [
      { id: 'drink', text: 'Order a drink', ask: 'What would you like to drink?', cues: r('tea', 'coffee', 'hot chocolate', 'latte', 'juice', 'water', 'i\'?d like', 'can i') },
      { id: 'size', text: 'Choose the size', ask: 'Small, medium or large?', cues: r('small', 'medium', 'large', 'regular') },
      { id: 'snack', text: 'Order something to eat', ask: 'Anything to eat with that?', cues: r('cake', 'muffin', 'sandwich', 'cookie', 'croissant', 'no thanks', 'nothing') },
      { id: 'here', text: 'Say "to have here" or "to take away"', ask: 'To have here or to take away?', cues: r('here', 'take away', 'takeaway', 'to go') }
    ], phrases: ['Could I have a medium hot chocolate, please?', 'And a blueberry muffin.', 'To take away, please.', 'Can I pay by card?'], close: 'That\'s 5 pounds 20. Your drink will be ready in a minute!' },
  { id: 'supermarket', title: 'Supermarket', category: 'Shopping', difficulty: 'Easy', min: 'A1',
    description: 'You cannot find some products in a supermarket.', studentRole: 'Shopper', aiRole: 'Shop worker', goal: 'Find the products and pay at the till.',
    opener: 'Hello, are you finding everything all right?', openerEasy: 'Hello! Can I help you?',
    missions: [
      { id: 'find', text: 'Ask where a product is', ask: 'What are you looking for?', cues: r('where (is|are|can i find)', 'looking for', 'milk', 'bread', 'rice', 'eggs') },
      { id: 'aisle', text: 'Understand and repeat the aisle', ask: 'It\'s in aisle five, next to the bread. OK?', cues: r('aisle', 'five', '5', 'next to', 'ok', 'thank') },
      { id: 'bag', text: 'Answer the question about a bag', ask: 'Do you need a bag?', cues: r('yes', 'no', 'bag', 'my own') },
      { id: 'pay', text: 'Pay', ask: 'How would you like to pay?', cues: r('card', 'cash', 'pay', 'contactless') }
    ], phrases: ['Excuse me, where can I find the eggs?', 'Aisle five, next to the bread. Thanks!', 'No, thanks, I have my own bag.', 'By card, please.'], close: 'Here is your receipt. Have a nice day!' },
  { id: 'travel', title: 'Travel agency', category: 'Travel', difficulty: 'Medium', min: 'A2',
    description: 'You want to book a family holiday by the sea.', studentRole: 'Customer', aiRole: 'Travel agent', goal: 'Explain what you want, compare two offers and choose one.',
    opener: 'Good morning! Where are you thinking of going on holiday?',
    missions: [
      { id: 'where', text: 'Say where and when you want to go', ask: 'Where and when would you like to travel?', cues: r('sea', 'beach', 'turkey', 'summer', 'july', 'august', 'want to go') },
      { id: 'who', text: 'Say who is travelling', ask: 'How many people are travelling?', cues: r('people', 'family', 'parents', 'brother', 'sister', 'two', 'three', 'four') },
      { id: 'compare', text: 'Compare the two offers', ask: 'I have two hotels: one is cheaper, the other is closer to the beach. Which do you prefer?', cues: r('cheaper', 'closer', 'better', 'prefer', 'than', 'more') },
      { id: 'book', text: 'Make a decision', ask: 'Shall I book it for you?', cues: r('yes', 'book', 'take', 'think about', 'decide') }
    ], phrases: ['We would like to go somewhere by the sea in July.', 'There are four of us.', 'The second hotel is more expensive, but it is closer to the beach.', 'Let\'s book the first one.'], close: 'Wonderful, I will send the booking details by e-mail.' },
  { id: 'immigration', title: 'Immigration interview', category: 'Official', difficulty: 'Medium', min: 'A2',
    description: 'You arrive in the UK for a two-week English course and talk to a border officer.', studentRole: 'Visitor', aiRole: 'Border officer', goal: 'Answer clearly about the purpose, length and place of your stay.',
    opener: 'Good afternoon. What is the purpose of your visit?',
    missions: [
      { id: 'purpose', text: 'Explain the purpose of your visit', ask: 'Why are you visiting the UK?', cues: r('course', 'study', 'school', 'english', 'holiday', 'visit') },
      { id: 'length', text: 'Say how long you are staying', ask: 'How long are you staying?', cues: r('weeks?', 'days?', 'month', 'until') },
      { id: 'stay', text: 'Say where you are staying', ask: 'Where will you stay?', cues: r('host family', 'hotel', 'with', 'residence', 'campus', 'staying') },
      { id: 'return', text: 'Confirm that you have a return ticket', ask: 'Do you have a return ticket?', cues: r('yes', 'return', 'ticket', 'fly back', 'going back') }
    ], phrases: ['I\'m here for a two-week English course.', 'I\'m staying with a host family in Brighton.', 'Yes, I fly back on the 20th.', 'Here is the letter from my school.'], close: 'Thank you. Enjoy your course.' },
  { id: 'reservation', title: 'Making a reservation', category: 'Services', difficulty: 'Easy', min: 'A2',
    description: 'You phone a restaurant to book a table for a birthday dinner.', studentRole: 'Caller', aiRole: 'Restaurant host', goal: 'Book a table for the right day, time and number of people.',
    opener: 'Hello, Riverside Restaurant. How can I help you?',
    missions: [
      { id: 'book', text: 'Say you want to book a table', ask: 'Would you like to make a booking?', cues: r('book', 'table', 'reservation', 'reserve') },
      { id: 'when', text: 'Give the day and time', ask: 'For which day and what time?', cues: r('monday|tuesday|wednesday|thursday|friday|saturday|sunday', 'tomorrow', 'o\'?clock', 'pm', 'evening', '\\d') },
      { id: 'people', text: 'Say how many people', ask: 'For how many people?', cues: r('people', 'of us', 'persons', 'two|three|four|five|six|seven|eight') },
      { id: 'special', text: 'Make a special request', ask: 'Is it a special occasion?', cues: r('birthday', 'cake', 'window', 'quiet', 'high chair', 'vegetarian') }
    ], phrases: ['I\'d like to book a table for Saturday evening.', 'At seven o\'clock, for six people.', 'It\'s my mum\'s birthday.', 'Could we have a table by the window?'], close: 'Your table is booked for Saturday at seven. See you then!' },
  { id: 'return', title: 'Returning a product', category: 'Shopping', difficulty: 'Medium', min: 'A2',
    description: 'The shoes you bought last week are too small. You take them back to the shop.', studentRole: 'Customer', aiRole: 'Shop assistant', goal: 'Return the shoes and get an exchange or a refund.',
    opener: 'Hello, how can I help?',
    missions: [
      { id: 'return', text: 'Say you want to return something', ask: 'What can I do for you?', cues: r('return', 'bring back', 'brought', 'take back', 'exchange') },
      { id: 'why', text: 'Explain the problem', ask: 'What\'s wrong with them?', cues: r('too small', 'too big', 'size', 'don\'?t fit', 'broken', 'wrong') },
      { id: 'receipt', text: 'Answer about the receipt', ask: 'Do you have the receipt?', cues: r('receipt', 'yes', 'here', 'no') },
      { id: 'option', text: 'Choose an exchange or a refund', ask: 'Would you like an exchange or a refund?', cues: r('exchange', 'refund', 'bigger', 'another', 'money back', 'different') }
    ], phrases: ['I\'d like to return these shoes.', 'They are too small for me.', 'Here is the receipt.', 'Could I exchange them for a bigger size?'], close: 'Here is a size 40. If they don\'t fit, you can bring them back within 30 days.' },
  { id: 'teacher', title: 'Talking to a teacher', category: 'Work & Study', difficulty: 'Medium', min: 'A2',
    description: 'You missed a lesson and talk to your teacher about the homework.', studentRole: 'Student', aiRole: 'Teacher', goal: 'Explain why you were absent and find out what to do.',
    opener: 'Hello! I didn\'t see you in class on Tuesday. Is everything all right?',
    missions: [
      { id: 'why', text: 'Explain why you were absent', ask: 'What happened?', cues: r('ill', 'sick', 'doctor', 'competition', 'family', 'because', 'was') },
      { id: 'what', text: 'Ask what you missed', ask: 'Do you want to know what we did?', cues: r('what did (we|you)', 'missed', 'homework', 'topic', 'what should i') },
      { id: 'deadline', text: 'Ask about the deadline', ask: 'Any other questions?', cues: r('when', 'deadline', 'by', 'friday', 'monday', 'extra time', 'extension') },
      { id: 'thanks', text: 'Thank the teacher politely', ask: 'Good. Anything else?', cues: r('thank', 'appreciate', 'sorry') }
    ], phrases: ['I\'m sorry, I was ill on Tuesday.', 'Could you tell me what I missed?', 'When do we need to hand it in?', 'Thank you for your help.'], close: 'No problem. Hand it in by next Friday and ask me if anything is unclear.' },
  { id: 'meeting', title: 'Meeting new people', category: 'Social', difficulty: 'Easy', min: 'A1',
    description: 'You meet another student at an international summer camp.', studentRole: 'Camper', aiRole: 'New friend from another country', goal: 'Introduce yourself, find two things in common and make a plan.',
    opener: 'Hi! I\'m Sam. I think we\'re in the same group. Where are you from?', openerEasy: 'Hi! I\'m Sam. Where are you from?',
    missions: [
      { id: 'intro', text: 'Introduce yourself and your country', ask: 'Where are you from?', cues: r('i\'?m from', 'i am from', 'kazakhstan', 'live in', 'from') },
      { id: 'hobby', text: 'Talk about your hobbies', ask: 'What do you like doing in your free time?', cues: r('like', 'love', 'enjoy', 'play', 'hobby', 'free time') },
      { id: 'question', text: 'Ask the other person a question', ask: 'Do you want to know anything about me?', cues: r('what about you', 'and you', 'do you', 'have you', 'where', 'what', '\\?') },
      { id: 'plan', text: 'Suggest doing something together', ask: 'What shall we do this evening?', cues: r('let\'?s', 'shall we', 'why don\'?t we', 'do you want to', 'together', 'how about') }
    ], phrases: ['I\'m from Aqtau, in Kazakhstan.', 'I love football and drawing.', 'What about you?', 'Let\'s play table tennis after dinner!'], close: 'Great, see you at the tennis table at seven!' }
];
export const CATEGORIES = Array.from(new Set(SCENARIOS.map(s => s.category)));

// ---------- IELTS-style speaking (original questions in the IELTS format; not official IELTS material) ----------
export const IELTS_P1: Record<string, string[]> = {
  'Home and studies': ['Do you live in a house or a flat?', 'What do you like most about your home?', 'What subject do you enjoy most at school, and why?', 'Is there anything you would like to change about your school?'],
  'Free time': ['What do you usually do at the weekend?', 'Have your hobbies changed since you were a child?', 'Do you prefer spending free time alone or with friends?', 'Is there a new hobby you would like to try?'],
  'Technology': ['How often do you use your phone in a day?', 'What do you mostly use the internet for?', 'Do you think you spend too much time online?', 'What piece of technology could you not live without?'],
  'Family and friends': ['Do you have a large family?', 'Who are you closest to in your family?', 'What do you usually do together with your friends?', 'Is it easy for you to make new friends?'],
  'Travel': ['Do you like travelling?', 'What is the most interesting place you have visited?', 'Do you prefer travelling by train or by plane?', 'Where would you like to travel in the future?'],
  'Food': ['What is your favourite meal?', 'Do you often cook at home?', 'Is there any food you did not like as a child but like now?', 'Do you think people in your country eat healthily?']
};
export interface CueCard { topic: string; points: string[]; part3: string[] }
export const IELTS_CUE: CueCard[] = [
  { topic: 'Describe a skill you learnt that you are proud of.', points: ['what the skill is', 'when and how you learnt it', 'who helped you', 'and explain why you are proud of it'],
    part3: ['Which skills do you think schools should teach that they do not teach now?', 'Is it better to learn a skill from a teacher or from the internet? Why?', 'Why do some people give up learning new skills?', 'How might the skills people need change in the next twenty years?'] },
  { topic: 'Describe a place in your town or city where you like to spend time.', points: ['where it is', 'how often you go there', 'what you do there', 'and explain why you like it'],
    part3: ['How have public places in cities changed in recent years?', 'Should cities spend more money on parks or on transport? Why?', 'Do young people and older people use public spaces differently?', 'What makes a city a good place to live?'] },
  { topic: 'Describe a time when you helped someone.', points: ['who you helped', 'what the situation was', 'what you did', 'and explain how you felt afterwards'],
    part3: ['Why do some people volunteer and others do not?', 'Should schools make community service compulsory?', 'Do people help their neighbours less than in the past?', 'Who should be responsible for helping people in need: families, charities or the government?'] },
  { topic: 'Describe a piece of technology that you find useful.', points: ['what it is', 'when you started using it', 'what you use it for', 'and explain why it is useful to you'],
    part3: ['Has technology made people\'s lives better or more stressful?', 'Should children be allowed to use smartphones at school?', 'What are the risks of relying too much on technology?', 'Which technology do you think will change education the most?'] },
  { topic: 'Describe a book or film that made you think.', points: ['what it was', 'when you read or watched it', 'what it was about', 'and explain why it made you think'],
    part3: ['Do people read less now than in the past? Why?', 'Should films that are based on books follow the book closely?', 'What can stories teach young people that lessons cannot?', 'Is it the role of artists to make people think about social problems?'] },
  { topic: 'Describe an environmental problem in your area.', points: ['what the problem is', 'what causes it', 'how it affects people', 'and explain what could be done about it'],
    part3: ['Who should do more to protect the environment: individuals or governments?', 'Is it fair to ask developing countries to reduce pollution?', 'Will technology solve environmental problems, or do we need to change our lifestyles?', 'How can schools encourage students to care about the environment?'] }
];
/** Unofficial descriptors summarised in LEVEL UP's own words (public IELTS band descriptors are the authority). */
export const IELTS_CRITERIA = [
  { key: 'fc', name: 'Fluency and Coherence', what: 'Speaking at length without long pauses, linking ideas logically.' },
  { key: 'lr', name: 'Lexical Resource', what: 'Range and accuracy of vocabulary, including less common words and collocations.' },
  { key: 'gra', name: 'Grammatical Range and Accuracy', what: 'A mix of simple and complex structures, and how many sentences are error-free.' },
  { key: 'p', name: 'Pronunciation', what: 'How easy you are to understand: sounds, word and sentence stress, rhythm and intonation. An accent is fine.' }
] as const;

// ---------- Pronunciation drills (scripted reading, measured against the text) ----------
export interface Drill { id: string; sound: string; tip: string; min: Cefr; text: string; pairs?: [string, string][] }
export const DRILLS: Drill[] = [
  { id: 'th', sound: '/θ/ and /ð/ (think, this)', tip: 'Put the tip of your tongue lightly between your teeth and blow air. It is not /s/, /t/, /z/ or /d/.', min: 'A1', text: 'I think these three things are better than those.', pairs: [['think', 'sink'], ['three', 'tree'], ['they', 'day']] },
  { id: 'w-v', sound: '/w/ and /v/ (wine, vine)', tip: 'For /w/ round your lips and do not touch your teeth. For /v/ the top teeth touch the lower lip.', min: 'A1', text: 'We visited a village with very wide windows.', pairs: [['wine', 'vine'], ['west', 'vest'], ['wet', 'vet']] },
  { id: 'i-ii', sound: '/ɪ/ and /iː/ (ship, sheep)', tip: '/iː/ is long and tense, with a smile; /ɪ/ is short and relaxed.', min: 'A1', text: 'Please sit in this seat and eat a piece of cheese.', pairs: [['ship', 'sheep'], ['live', 'leave'], ['fill', 'feel']] },
  { id: 'ae-e', sound: '/æ/ and /e/ (bad, bed)', tip: 'For /æ/ open your mouth wider and lower your jaw.', min: 'A2', text: 'The man had a black cat and a red pen in his bag.', pairs: [['bad', 'bed'], ['man', 'men'], ['sat', 'set']] },
  { id: 'h', sound: '/h/ (hat, hello)', tip: 'English /h/ is only breath, much softer than the Russian or Kazakh х.', min: 'A1', text: 'Harry has a happy horse behind his house.', pairs: [['hat', 'at'], ['hair', 'air']] },
  { id: 'ng', sound: '/ŋ/ (sing, thing)', tip: 'Do not add a /g/ at the end: the back of the tongue touches the soft palate and the air goes through the nose.', min: 'A2', text: 'She is singing and bringing something long.', pairs: [['sin', 'sing'], ['thin', 'thing']] },
  { id: 'clusters', sound: 'Consonant clusters (street, months)', tip: 'Do not add a vowel between the consonants: "street", not "sutreet".', min: 'B1', text: 'The sixth street splits into three narrow tracks.' },
  { id: 'schwa', sound: 'Weak forms and the schwa /ə/', tip: 'Small words like "to", "of", "a", "and" are usually weak: /tə/, /əv/, /ə/, /ən/.', min: 'B1', text: 'I want to go to the shop for a cup of tea and a piece of cake.' },
  { id: 'stress', sound: 'Word stress (PHOtograph, phoTOgrapher)', tip: 'Make the stressed syllable longer, louder and higher; reduce the others.', min: 'B2', text: 'The photographer took a photograph of the photographic exhibition.' },
  { id: 'intonation', sound: 'Intonation in questions and lists', tip: 'Yes/no questions often rise at the end; wh- questions and statements usually fall. In a list, each item rises and the last one falls.', min: 'B2', text: 'Would you like tea, coffee or juice? Where did you buy it? I bought apples, pears and grapes.' },
  { id: 'linking', sound: 'Linking and connected speech', tip: 'Join a final consonant to the next vowel: "turn_it_off", "an_apple".', min: 'C1', text: 'Turn it off and pick it up at eight o\'clock in the evening.' },
  { id: 'nuance', sound: 'Contrastive stress', tip: 'Stress the word that carries new or contrasting information.', min: 'C1', text: 'I didn\'t say she stole the money; I said she borrowed it.' }
];
/** Fixed sentence of the special pronunciation test set (one phrase, many ways to say it). */
export const TEST_PHRASE = 'I think three thin trees are very beautiful.';
