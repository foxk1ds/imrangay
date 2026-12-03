// LEVEL UP — Learn content (original material written for LEVEL UP).
// Row formats (the correct option is always written first; options are shuffled when registered):
//   ['m', question, [correct, wrong, wrong, ...], explanation, skill?]  – multiple choice
//   ['f', question, [accepted answers], explanation, skill?]          – type the answer
//   ['o', 'words / in / random / order', [accepted sentences], explanation] – build the sentence
//   ['x', sentence, [wrong part, correct part, correct part, ...], correction, explanation] – find the mistake
import type { Line, WritingTask } from './assessment';

export type LLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type Row = any[];
export interface Theory { title: string; text: string; ex: string[] }
export interface LessonDef { level: LLevel; title: string; topic: string; skill: 'grammar' | 'vocab'; theory?: Theory; rows: Row[] }
export interface ReadingDef { level: LLevel; title: string; text: string; rows: Row[] }
export interface ListeningDef { level: LLevel; title: string; script: Line[]; rows: Row[] }
export interface SpeakingDef { level: LLevel; title: string; prompt: string; prepSeconds: number; speakSeconds: number; tips: string[]; followUps: string[]; model: string }

// ============================================================
// GRAMMAR AND VOCABULARY LESSONS (5 new lessons per level, easy → hard inside each)
// ============================================================
export const LESSON_DEFS: LessonDef[] = [
  // ---------------- A1 ----------------
  { level: 'A1', title: 'Family and have got', topic: 'havegot', skill: 'grammar',
    theory: { title: 'Have got', text: 'I/you/we/they have got; he/she/it has got. Negative: haven\'t got / hasn\'t got. Question: Have you got…? Has she got…?', ex: ['I have got a brother.', 'She has got two cats.', 'Have you got a car?'] },
    rows: [
      ['m', 'I ___ got one sister.', ['have', 'has', 'am'], 'With I we use have got.'],
      ['m', 'My dad ___ got a red car.', ['has', 'have', 'is'], 'With he/she/it we use has got.'],
      ['m', 'My mother\'s mother is my ___.', ['grandmother', 'aunt', 'cousin', 'daughter'], 'Your mother\'s mother is your grandmother.', 'vocab'],
      ['f', 'They ___ got a big house. (have)', ['have', "'ve"], 'They → have got.'],
      ['m', '___ your brother got a phone?', ['Has', 'Have', 'Is', 'Does'], 'Question with he: Has … got?'],
      ['o', 'got / we / a / dog / have', ['we have got a dog'], 'Subject + have got + object.'],
      ['x', 'She have got blue eyes.', ['have', 'She', 'got', 'blue eyes'], 'has', 'With she we use has got.'],
      ['f', 'My uncle\'s son is my ___.', ['cousin'], 'The child of your aunt or uncle is your cousin.', 'vocab']] },
  { level: 'A1', title: 'My town: there is / there are', topic: 'tobe', skill: 'grammar',
    rows: [
      ['m', 'There ___ a park near my house.', ['is', 'are', 'am'], 'A park is singular: there is.'],
      ['m', 'There ___ three cafés in the street.', ['are', 'is', 'be'], 'Three cafés are plural: there are.'],
      ['m', 'You buy medicine at a ___.', ['pharmacy', 'library', 'cinema', 'bank'], 'A pharmacy sells medicine.', 'vocab'],
      ['m', '___ there a bus stop near here?', ['Is', 'Are', 'Do', 'Has'], 'Question about one thing: Is there…?'],
      ['f', 'There ___ any shops in my village. (negative, plural)', ["aren't", 'are not'], 'Negative plural: there aren\'t any.'],
      ['o', 'a / there / is / near / school / the / station', ['there is a school near the station'], 'There is + a + noun + place.'],
      ['x', 'There is two banks in the centre.', ['is', 'two banks', 'in', 'the centre'], 'are', 'Two banks are plural, so there are.'],
      ['m', 'You can borrow books at the ___.', ['library', 'bakery', 'museum', 'post office'], 'A library lends books.', 'vocab']] },
  { level: 'A1', title: 'Routines and questions', topic: 'presimple', skill: 'grammar',
    rows: [
      ['m', 'She ___ up at seven o\'clock.', ['gets', 'get', 'getting'], 'He/she/it: add -s.'],
      ['m', 'We usually have ___ at 1 p.m.', ['lunch', 'breakfast', 'bed', 'shower'], 'The meal in the middle of the day is lunch.', 'vocab'],
      ['m', '___ does your brother work?', ['Where', 'What time is', 'Who', 'Is'], 'Where asks about place: Where does he work?'],
      ['f', 'He ___ (not / like) coffee.', ["doesn't like", 'does not like'], 'Negative with he: doesn\'t + verb without -s.'],
      ['m', 'I go to the gym every Sunday. I ___ miss it!', ['never', 'always', 'usually', 'often'], 'Every Sunday → I never miss it.'],
      ['o', 'you / do / what / time / finish / work', ['what time do you finish work'], 'Question word + do + subject + verb.'],
      ['x', 'My sister watch TV every evening.', ['watch', 'My sister', 'TV', 'every evening'], 'watches', 'She → watches (add -es after ch).'],
      ['f', 'She ___ (study) English on Mondays.', ['studies'], 'Consonant + y → -ies: studies.']] },
  { level: 'A1', title: 'Can and can\'t', topic: 'can', skill: 'grammar',
    theory: { title: 'Can for ability', text: 'Can + verb (no to, no -s) for every person. Negative: can\'t. Question: Can you…?', ex: ['I can swim.', 'He can\'t drive.', 'Can you speak Spanish?'] },
    rows: [
      ['m', 'I ___ play the guitar.', ['can', 'cans', 'can to'], 'Can is the same for all persons and has no to after it.'],
      ['m', 'She can ___ very fast.', ['run', 'runs', 'to run', 'running'], 'After can we use the base verb.'],
      ['m', '___ you cook?', ['Can', 'Do can', 'Are', 'Cans'], 'Question: Can + subject + verb.'],
      ['f', 'Penguins ___ fly. (negative)', ["can't", 'cannot', 'can not'], 'Penguins cannot fly: can\'t.'],
      ['m', 'You use your ___ to hear.', ['ears', 'eyes', 'hands', 'feet'], 'We hear with our ears.', 'vocab'],
      ['o', 'can / my / speak / grandfather / three / languages', ['my grandfather can speak three languages'], 'Subject + can + verb + object.'],
      ['x', 'He can to ride a horse.', ['to', 'He', 'can', 'a horse'], '(delete "to")', 'No to after can: He can ride a horse.'],
      ['m', '— Can you swim? — Yes, I ___.', ['can', 'do', 'am', 'swim'], 'Short answer: Yes, I can.']] },
  { level: 'A1', title: 'This, that and possessives', topic: 'poss', skill: 'grammar',
    theory: { title: 'Possessives', text: 'my, your, his, her, its, our, their go before a noun. \'s shows who owns something: Anna\'s bag. This/these = near; that/those = far.', ex: ['This is my phone.', 'Those are their bikes.', 'It\'s Tom\'s jacket.'] },
    rows: [
      ['m', 'This is Ali. ___ car is white.', ['His', 'Her', 'He', 'Their'], 'Ali is a man → his.'],
      ['m', 'We love ___ new flat.', ['our', 'we', 'us', 'their'], 'We → our.'],
      ['m', '___ shoes over there are mine.', ['Those', 'This', 'That', 'These'], 'Far + plural → those.'],
      ['f', 'The bag belongs to Sara. It is ___ bag. (Sara)', ["sara's"], 'Name + \'s: Sara\'s bag.'],
      ['m', 'You wear a ___ on your head.', ['hat', 'shoe', 'glove', 'belt'], 'A hat goes on your head.', 'vocab'],
      ['o', 'is / that / sister\'s / my / laptop', ["that is my sister's laptop"], 'That is + possessive + noun.'],
      ['x', 'These book is very interesting.', ['These', 'book', 'is', 'very interesting'], 'This', 'One book → this book.'],
      ['m', 'The cat is eating ___ food.', ['its', "it's", 'it', 'his'], 'Its (no apostrophe) is the possessive of it.']] },

  // ---------------- A2 ----------------
  { level: 'A2', title: 'Irregular past verbs', topic: 'pastsimple', skill: 'grammar',
    rows: [
      ['m', 'Yesterday I ___ to the cinema.', ['went', 'goed', 'go', 'gone'], 'Go → went (irregular).'],
      ['m', 'We ___ a great film last night.', ['saw', 'seen', 'see', 'sawed'], 'See → saw.'],
      ['f', 'She ___ (buy) a new jacket on Saturday.', ['bought'], 'Buy → bought.'],
      ['m', 'Did you ___ the email?', ['send', 'sent', 'sending', 'sends'], 'After did we use the base verb.'],
      ['f', 'They ___ (not / come) to the party.', ["didn't come", 'did not come'], 'Negative: didn\'t + base verb.'],
      ['o', 'did / where / you / last / go / summer', ['where did you go last summer'], 'Question word + did + subject + base verb.'],
      ['x', 'I didn\'t knew the answer.', ['knew', "I didn't", 'the', 'answer'], 'know', 'After didn\'t use the base verb: know.'],
      ['m', 'My flight was ___, so I waited at the airport for five hours.', ['delayed', 'cancelled', 'booked', 'boarded'], 'Waiting five hours → the flight was delayed.', 'vocab']] },
  { level: 'A2', title: 'Was doing or did?', topic: 'pastcont', skill: 'grammar',
    rows: [
      ['m', 'I ___ dinner when the phone rang.', ['was cooking', 'cooked', 'am cooking', 'cook'], 'Longer action in progress → Past Continuous.'],
      ['m', 'While they were walking, it ___ to rain.', ['started', 'was starting', 'starts', 'start'], 'Short action that interrupts → Past Simple.'],
      ['f', 'What ___ you doing at 8 p.m. yesterday? (be)', ['were'], 'You → were doing.'],
      ['m', 'She ___ when I arrived, so I waited.', ['was sleeping', 'slept', 'sleeps', 'has slept'], 'In progress at the moment I arrived.'],
      ['o', 'was / he / the / reading / news / when / I / called', ['he was reading the news when i called'], 'Past Continuous + when + Past Simple.'],
      ['x', 'We was playing football at five o\'clock.', ['was', 'We', 'playing football', "at five o'clock"], 'were', 'We → were playing.'],
      ['m', 'The lights went out ___ I was having a shower.', ['while', 'during', 'for', 'until'], 'While + clause (subject + verb).'],
      ['f', 'I hurt my arm while I ___ (ski).', ['was skiing'], 'Action in progress: was skiing.']] },
  { level: 'A2', title: 'Going to and will', topic: 'future', skill: 'grammar',
    theory: { title: 'Going to and will', text: 'Be going to: plans you already made and predictions from what you can see. Will: decisions made now, offers, promises and opinions about the future.', ex: ['I\'m going to visit Paris in May.', 'Look at the clouds — it\'s going to rain.', 'I\'ll help you with that bag.'] },
    rows: [
      ['m', 'I\'ve bought the tickets. We ___ see the concert on Friday.', ['are going to', 'will', 'go', 'going'], 'A plan already made → going to.'],
      ['m', '— The phone is ringing. — I ___ answer it.', ['will', 'am going to', 'answer', 'going to'], 'Decision at the moment of speaking → will.'],
      ['m', 'Look at that man! He ___ fall off the ladder.', ['is going to', 'will', 'falls', 'is falling to'], 'Prediction from what we see → going to.'],
      ['f', 'Don\'t worry, I ___ (not / tell) anyone. (promise)', ["won't tell", 'will not tell'], 'Promise → won\'t + verb.'],
      ['o', 'you / are / going / what / to / do / tonight', ['what are you going to do tonight'], 'What + be + subject + going to + verb.'],
      ['x', 'I think it will raining tomorrow.', ['raining', 'I think', 'it will', 'tomorrow'], 'rain', 'After will use the base verb: will rain.'],
      ['m', 'I ___ you the money tomorrow, I promise.', ["'ll give", "'m giving to", 'give', 'gave'], 'Promise → will.'],
      ['m', 'If you want to save money, you should make a ___ and follow it.', ['budget', 'bill', 'receipt', 'salary'], 'A budget is a plan for spending money.', 'vocab']] },
  { level: 'A2', title: 'Much, many, a few, a little', topic: 'quant', skill: 'grammar',
    rows: [
      ['m', 'How ___ eggs do we need?', ['many', 'much', 'a little', 'any'], 'Eggs are countable → many.'],
      ['m', 'There isn\'t ___ milk left.', ['much', 'many', 'a few', 'few'], 'Milk is uncountable → much.'],
      ['m', 'I have ___ friends in this city, so I\'m not lonely.', ['a few', 'a little', 'much', 'little'], 'Countable + positive meaning → a few.'],
      ['f', 'Add ___ salt — just a small amount. (two words)', ['a little'], 'Uncountable, small amount → a little.'],
      ['m', 'We\'ve got ___ time, so let\'s hurry.', ['very little', 'a few', 'many', 'few'], 'Time is uncountable; very little = almost none.'],
      ['o', 'much / how / does / cost / it', ['how much does it cost'], 'How much + does + it + cost.'],
      ['x', 'There are too much cars in the centre.', ['much', 'There are', 'too', 'in the centre'], 'many', 'Cars are countable → too many.'],
      ['m', 'Can I have a ___ of bread, please?', ['loaf', 'bar', 'can', 'carton'], 'A loaf of bread.', 'vocab']] },
  { level: 'A2', title: 'Superlatives, too and enough', topic: 'compare', skill: 'grammar',
    rows: [
      ['m', 'It\'s the ___ day of the year.', ['hottest', 'hotter', 'most hot', 'hotest'], 'Short adjective, double consonant: hottest.'],
      ['m', 'This is the ___ book I have ever read.', ['most interesting', 'interestingest', 'more interesting', 'most interested'], 'Long adjective → the most.'],
      ['f', 'Who is the ___ (good) player in your team?', ['best'], 'Good → better → the best.'],
      ['m', 'I can\'t carry this box. It\'s ___ heavy.', ['too', 'enough', 'very much', 'so much'], 'Too + adjective = more than is possible.'],
      ['m', 'He isn\'t ___ to drive. He\'s only 15.', ['old enough', 'enough old', 'too old', 'oldest'], 'Adjective + enough.'],
      ['o', 'the / most / is / expensive / this / restaurant / town / in', ['this is the most expensive restaurant in town'], 'the most + adjective + noun + in + place.'],
      ['x', 'Yesterday was the worse day of my life.', ['worse', 'Yesterday', 'was', 'of my life'], 'worst', 'Bad → worse → the worst.'],
      ['m', 'The hotel was cheap, but the room was ___ and dirty.', ['tiny', 'spacious', 'comfortable', 'luxurious'], 'Negative meaning with "and dirty" → tiny.', 'vocab']] },

  // ---------------- B1 ----------------
  { level: 'B1', title: 'Present Perfect or Past Simple?', topic: 'perfect', skill: 'grammar',
    rows: [
      ['m', 'I ___ to Japan twice.', ['have been', 'went', 'was', 'have gone'], 'Life experience, no time given → Present Perfect.'],
      ['m', 'She ___ her keys yesterday.', ['lost', 'has lost', 'loses', 'had lose'], 'Finished time (yesterday) → Past Simple.'],
      ['m', 'We have lived here ___ 2019.', ['since', 'for', 'from', 'ago'], 'Since + starting point.'],
      ['f', 'Have you finished your homework ___? (question about now)', ['yet'], 'Yet in questions and negatives.'],
      ['m', 'I ___ him since we left school.', ["haven't seen", "didn't see", "don't see", "wasn't seeing"], 'Period up to now with since → Present Perfect.'],
      ['o', 'ever / you / have / an / eaten / insect', ['have you ever eaten an insect'], 'Have + subject + ever + past participle.'],
      ['x', 'I have seen that film last week.', ['have seen', 'I', 'that film', 'last week'], 'saw', 'Last week is a finished time → Past Simple: saw.'],
      ['m', 'He has worked for the company ___ ten years.', ['for', 'since', 'during', 'ago'], 'For + a period of time.']] },
  { level: 'B1', title: 'Real and unreal conditions', topic: 'cond', skill: 'grammar',
    rows: [
      ['m', 'If it rains tomorrow, we ___ at home.', ['will stay', 'would stay', 'stay', 'stayed'], 'Real future → First conditional: will.'],
      ['m', 'If I ___ rich, I would travel the world.', ['were', 'am', 'will be', 'would be'], 'Unreal present → Second conditional: If + past (were).'],
      ['f', 'If you heat water to 100°C, it ___ (boil).', ['boils'], 'Facts → Zero conditional: present + present.'],
      ['m', 'I\'ll call you ___ I arrive.', ['as soon as', 'if not', 'unless', 'while'], 'As soon as + present for the future.'],
      ['m', 'You won\'t pass ___ you study harder.', ['unless', 'if', 'when', 'as long'], 'Unless = if not.'],
      ['o', 'would / if / you / do / what / you / lost / phone / your', ['what would you do if you lost your phone', 'if you lost your phone what would you do'], 'Question + would + if + past.'],
      ['x', 'If I will see her, I\'ll give her the message.', ['will see', 'If I', "I'll give", 'the message'], 'see', 'After if we use the present, not will.'],
      ['m', 'If I were you, I ___ that job offer.', ['would accept', 'will accept', 'accept', 'accepted'], 'Advice: If I were you, I would…']] },
  { level: 'B1', title: 'The passive in different tenses', topic: 'passive', skill: 'grammar',
    rows: [
      ['m', 'Coffee ___ in Brazil and Colombia.', ['is grown', 'grows by', 'is grow', 'has grow'], 'Present passive: is + past participle.'],
      ['m', 'The bridge ___ in 1932.', ['was built', 'is built', 'built', 'has built'], 'Past passive: was + past participle.'],
      ['f', 'The tickets have already ___ (sell).', ['been sold'], 'Present perfect passive: have been + past participle.'],
      ['m', 'A new hospital ___ next year.', ['will be opened', 'will open by', 'is opening by', 'opened'], 'Future passive: will be + past participle.'],
      ['m', 'The thief ___ by the police last night.', ['was arrested', 'arrested', 'has been arrest', 'is arrested'], 'Past + by + agent.'],
      ['o', 'the / was / painting / stolen / museum / from / the', ['the painting was stolen from the museum'], 'Subject + was + past participle.'],
      ['x', 'The letters was delivered this morning.', ['was', 'The letters', 'delivered', 'this morning'], 'were', 'Plural subject → were delivered.'],
      ['m', 'English ___ all over the world.', ['is spoken', 'speaks', 'is speaking', 'spoken'], 'Present simple passive.']] },
  { level: 'B1', title: 'Reported speech', topic: 'reported', skill: 'grammar',
    theory: { title: 'Reported speech', text: 'When the reporting verb is in the past, the tense usually moves back: am → was, will → would, can → could, present perfect → past perfect. Pronouns and time words change too (today → that day).', ex: ['"I\'m tired." → She said she was tired.', '"I will help." → He said he would help.', '"Where do you live?" → She asked where I lived.'] },
    rows: [
      ['m', '"I am hungry," Tom said. → Tom said he ___ hungry.', ['was', 'is', 'were', 'has been'], 'Am → was.'],
      ['m', '"I will call you." → She said she ___ call me.', ['would', 'will', 'can', 'is going'], 'Will → would.'],
      ['f', '"I can swim." → He said he ___ swim.', ['could'], 'Can → could.'],
      ['m', 'He ___ me that the shop was closed.', ['told', 'said', 'talked', 'spoke'], 'Tell + person; say (to) without a person object.'],
      ['m', '"Where do you work?" → She asked me where I ___.', ['worked', 'do work', 'did I work', 'work do'], 'Reported question: normal word order, tense back.'],
      ['o', 'asked / if / she / was / me / I / ready', ['she asked me if i was ready'], 'Yes/no question → asked + if + statement order.'],
      ['x', 'He said me that he was busy.', ['said me', 'He', 'that', 'was busy'], 'told me', 'Say + that; tell + person.'],
      ['m', '"I have finished." → She said she ___ finished.', ['had', 'has', 'have', 'was'], 'Present perfect → past perfect.']] },
  { level: 'B1', title: 'Relative clauses', topic: 'relative', skill: 'grammar',
    theory: { title: 'Relative clauses', text: 'Who for people, which for things, where for places, whose for possession. That can replace who or which in defining clauses. Non-defining clauses use commas and never that.', ex: ['The woman who called is my aunt.', 'The town where I grew up is small.', 'My car, which is old, still works.'] },
    rows: [
      ['m', 'The man ___ lives next door is a doctor.', ['who', 'which', 'where', 'whose'], 'People → who.'],
      ['m', 'This is the café ___ we first met.', ['where', 'which', 'who', 'what'], 'Place → where.'],
      ['m', 'I have a friend ___ brother is a pilot.', ['whose', 'who', 'who\'s', 'which'], 'Possession → whose.'],
      ['f', 'The phone ___ I bought last week is broken. (thing)', ['which', 'that'], 'Things → which / that.'],
      ['m', 'My grandmother, ___ is 90, still swims every day.', ['who', 'that', 'which', 'whom'], 'Non-defining clause with commas: who, not that.'],
      ['o', 'the / book / you / lent / me / was / great / that', ['the book that you lent me was great'], 'Noun + that + clause + main verb.'],
      ['x', 'Paris, that is the capital of France, is beautiful.', ['that', 'Paris', 'the capital of France', 'is beautiful'], 'which', 'Non-defining clauses do not use that.'],
      ['m', 'He finally found a job ___ he really enjoys.', ['that', 'what', 'where', 'whose'], 'Thing → that/which.']] },

  // ---------------- B2 ----------------
  { level: 'B2', title: 'Third and mixed conditionals', topic: 'cond3', skill: 'grammar',
    rows: [
      ['m', 'If I had left earlier, I ___ the train.', ['would have caught', 'would catch', 'caught', 'will have caught'], 'Third conditional: would have + past participle.'],
      ['m', 'If she ___ harder, she would have passed.', ['had studied', 'studied', 'would study', 'has studied'], 'If + past perfect.'],
      ['f', 'If we had booked, we ___ (not / miss) the show. (use would)', ["wouldn't have missed", 'would not have missed'], 'Negative third conditional.'],
      ['m', 'If I had taken that job, I ___ in London now.', ['would be living', 'would have lived', 'will live', 'had lived'], 'Mixed: past condition → present result.'],
      ['m', '___ I known, I would have helped.', ['Had', 'If', 'Have', 'Should'], 'Inversion: Had I known = If I had known.'],
      ['o', 'have / if / told / me / you / had / I / would / come', ['if you had told me i would have come', 'i would have come if you had told me'], 'If + past perfect, would have + past participle.'],
      ['x', 'If he would have asked, I would have said yes.', ['would have asked', 'If he', 'I would have', 'said yes'], 'had asked', 'No would in the if-clause: If he had asked.'],
      ['m', 'If she weren\'t so shy, she ___ to the party last night.', ['would have gone', 'would go', 'went', 'will go'], 'Mixed: present state → past result.']] },
  { level: 'B2', title: 'Deduction about the past', topic: 'modal', skill: 'grammar',
    rows: [
      ['m', 'The streets are wet. It ___ rained in the night.', ['must have', 'can\'t have', 'should have', 'needn\'t have'], 'Strong evidence → must have.'],
      ['m', 'She ___ seen me — she walked right past without saying hello.', ["can't have", 'must have', 'should have', 'would have'], 'Sure it did not happen → can\'t have.'],
      ['m', 'I\'m not sure where he is. He ___ missed the bus.', ['might have', 'must', 'can\'t have', 'should'], 'Possibility → might have.'],
      ['f', 'You ___ have told me! I would have helped. (criticism)', ['should', 'could', 'ought to'], 'Should have = it was a good idea but you didn\'t.'],
      ['m', 'We ___ have cooked so much — only four people came.', ["needn't", 'mustn\'t', "can't", 'shouldn\'t to'], 'Needn\'t have = it wasn\'t necessary, but we did it.'],
      ['o', 'left / must / she / have / her / keys / at / home', ['she must have left her keys at home'], 'Subject + must have + past participle.'],
      ['x', 'He must have forget about the meeting.', ['forget', 'He', 'must have', 'about the meeting'], 'forgotten', 'Must have + past participle: forgotten.'],
      ['m', 'The window is broken and the TV is gone. Someone ___ broken in.', ['must have', 'might not have', "can't have", 'ought'], 'Clear evidence → must have.']] },
  { level: 'B2', title: 'Used to, be used to, get used to', topic: 'usedto', skill: 'grammar',
    theory: { title: 'Used to / be used to / get used to', text: 'Used to + verb: past habits that stopped. Be used to + -ing/noun: something is normal for you. Get used to + -ing/noun: something is becoming normal.', ex: ['I used to smoke.', 'I\'m used to getting up early.', 'You\'ll get used to the cold.'] },
    rows: [
      ['m', 'I ___ play tennis, but I stopped years ago.', ['used to', 'am used to', 'get used to', 'use to'], 'Past habit that stopped → used to + verb.'],
      ['m', 'She is used to ___ long hours.', ['working', 'work', 'worked', 'works'], 'Be used to + -ing.'],
      ['m', 'It took me months to get used to ___ on the left.', ['driving', 'drive', 'drove', 'be drive'], 'Get used to + -ing.'],
      ['f', 'Did you ___ live in Almaty? (question about past habit, two words)', ['use to'], 'Question: Did you use to…? (no -d).'],
      ['m', 'He ___ the noise yet — he only moved in last week.', ["isn't used to", "didn't use to", "doesn't use to", "isn't use to"], 'Not normal for him yet → isn\'t used to.'],
      ['o', 'used / to / I\'m / not / spicy / food', ["i'm not used to spicy food"], 'Be used to + noun.'],
      ['x', 'I am used to wake up at 6 a.m.', ['wake', 'I am', 'used to', 'at 6 a.m.'], 'waking', 'Be used to + -ing: waking.'],
      ['m', 'There ___ be a cinema here, but now it\'s a supermarket.', ['used to', 'is used to', 'got used to', 'would to'], 'Past state that is no longer true.']] },
  { level: 'B2', title: 'Word formation', topic: 'wordform', skill: 'vocab',
    theory: { title: 'Word formation', text: 'Suffixes change the word class: -ness, -ment, -tion, -ity make nouns; -ful, -less, -ous, -able make adjectives; -ly makes adverbs. Prefixes un-, in-, im-, dis-, ir- make opposites.', ex: ['happy → happiness', 'success → successful', 'possible → impossible'] },
    rows: [
      ['f', 'Her ___ to help others is remarkable. (WILLING)', ['willingness'], 'Adjective + -ness → noun.', 'vocab'],
      ['f', 'The film was so ___ that I fell asleep. (BORE)', ['boring'], '-ing adjective describes the thing.', 'vocab'],
      ['f', 'It is ___ to park here — you will get a fine. (LEGAL)', ['illegal'], 'Opposite of legal → illegal.', 'vocab'],
      ['f', 'We need to find a ___ to this problem. (SOLVE)', ['solution'], 'Solve → solution.', 'vocab'],
      ['f', 'She spoke ___ about her plans. (ENTHUSIASM)', ['enthusiastically'], 'Noun → adjective → adverb.', 'vocab'],
      ['m', 'The instructions were completely ___ — nobody understood them.', ['incomprehensible', 'uncomprehensible', 'discomprehensible', 'imcomprehensible'], 'In- + comprehensible.', 'vocab'],
      ['f', 'There has been a huge ___ in prices this year. (INCREASE — use the noun form)', ['increase', 'rise'], 'Increase is both verb and noun.', 'vocab'],
      ['f', 'The new park is a great ___ to the city. (IMPROVE)', ['improvement'], 'Verb + -ment → noun.', 'vocab']] },
  { level: 'B2', title: 'Linking ideas', topic: 'linkers', skill: 'grammar',
    theory: { title: 'Linking words', text: 'Contrast: although, even though, however, despite / in spite of (+ noun or -ing). Reason: because, since, due to (+ noun). Result: so, therefore, as a result. Addition: moreover, furthermore, in addition.', ex: ['Although it was late, we kept working.', 'Despite the rain, the match went ahead.', 'Sales fell. As a result, jobs were cut.'] },
    rows: [
      ['m', '___ the bad weather, the flight left on time.', ['Despite', 'Although', 'However', 'Because'], 'Despite + noun.'],
      ['m', '___ she was tired, she finished the report.', ['Although', 'Despite', 'However', 'In spite'], 'Although + clause.'],
      ['m', 'The plan is expensive. ___, it may not work.', ['Moreover', 'Although', 'Despite', 'Whereas'], 'Adding a second problem → moreover.'],
      ['m', 'The road was closed ___ an accident.', ['due to', 'because', 'so', 'although'], 'Due to + noun.'],
      ['f', 'In spite ___ feeling ill, he went to work.', ['of'], 'In spite of + -ing.'],
      ['m', 'Prices went up. ___, many people stopped buying new cars.', ['As a result', 'Even though', 'Despite this fact that', 'Whereas'], 'Result → as a result.'],
      ['x', 'Despite of the cost, they bought the house.', ['Despite of', 'the cost', 'they bought', 'the house'], 'Despite', 'Despite has no of (but in spite of does).'],
      ['m', 'Some people love city life, ___ others prefer the countryside.', ['whereas', 'despite', 'therefore', 'moreover'], 'Contrast between two groups → whereas.']] },

  // ---------------- C1 ----------------
  { level: 'C1', title: 'Inversion for emphasis', topic: 'inversion', skill: 'grammar',
    rows: [
      ['m', 'Never ___ such a beautiful sunset.', ['have I seen', 'I have seen', 'I saw', 'seen I have'], 'Negative adverb first → auxiliary before subject.'],
      ['m', 'Not only ___ late, but he also forgot the tickets.', ['was he', 'he was', 'he is', 'did he was'], 'Not only + inversion.'],
      ['m', 'No sooner had we arrived ___ it started to rain.', ['than', 'when', 'then', 'that'], 'No sooner … than.'],
      ['f', 'Hardly ___ I sat down when the phone rang. (auxiliary)', ['had'], 'Hardly had … when.'],
      ['m', 'Under no circumstances ___ the door.', ['should you open', 'you should open', 'open you', 'you open'], 'Under no circumstances + inversion.'],
      ['o', 'rarely / we / do / see / such / talent', ['rarely do we see such talent'], 'Rarely + do + subject + verb.'],
      ['x', 'Seldom we have seen such a strong team.', ['we have', 'Seldom', 'seen', 'such a strong team'], 'have we', 'After seldom: have we seen.'],
      ['m', 'Only later ___ how serious the problem was.', ['did they realise', 'they realised', 'they did realise', 'realised they'], 'Only + time expression → inversion.']] },
  { level: 'C1', title: 'Cleft sentences', topic: 'cleft', skill: 'grammar',
    theory: { title: 'Cleft sentences', text: 'Cleft sentences focus on one part of the message. It + be + focus + that/who…; What + clause + be + focus; All (that) I want is…; The reason why… is that…', ex: ['It was Maria who found the solution.', 'What I need is a long holiday.', 'All I did was ask a question.'] },
    rows: [
      ['m', '___ was the noise that woke me up.', ['It', 'What', 'This', 'There'], 'It + be + focus + that.'],
      ['m', '___ I really enjoy is cooking for friends.', ['What', 'That', 'Which', 'It'], 'What-cleft: What + clause + be.'],
      ['m', 'It was my sister ___ told me the news.', ['who', 'which', 'what', 'whom she'], 'Person → who (or that).'],
      ['f', 'All I want ___ a quiet weekend. (be)', ['is'], 'All (that) I want is…'],
      ['m', 'The reason ___ I left is that I wasn\'t paid enough.', ['why', 'because', 'what', 'for'], 'The reason why…'],
      ['o', 'what / annoys / me / is / his / attitude', ['what annoys me is his attitude'], 'What + verb + object + is + focus.'],
      ['x', 'It was in 2015 when we moved to Astana.', ['when', 'It was', 'in 2015', 'we moved'], 'that', 'It-cleft uses that: It was in 2015 that…'],
      ['m', 'What happened ___ that the server crashed.', ['was', 'is being', 'were', 'did'], 'What happened was that…']] },
  { level: 'C1', title: 'Causative and advanced passive', topic: 'causative', skill: 'grammar',
    theory: { title: 'Causative and impersonal passive', text: 'Have/get something done: someone else does it for you. Impersonal passive: It is said that… / He is said to be… / She is thought to have left.', ex: ['I had my hair cut.', 'We\'re getting the car repaired.', 'He is believed to be in Spain.'] },
    rows: [
      ['m', 'I ___ my eyes tested last week.', ['had', 'made', 'did', 'let'], 'Have + object + past participle.'],
      ['m', 'We need to get the roof ___.', ['repaired', 'repair', 'repairing', 'to repair'], 'Get + object + past participle.'],
      ['m', 'The minister is said ___ the country yesterday.', ['to have left', 'to leave', 'leaving', 'that he left'], 'Past event → to have + past participle.'],
      ['f', 'It ___ believed that the painting is a fake. (be)', ['is'], 'It is believed that…'],
      ['m', 'She is thought ___ working on a new novel.', ['to be', 'being', 'to have', 'be'], 'Ongoing action → to be + -ing.'],
      ['o', 'having / we / are / our / kitchen / redecorated', ['we are having our kitchen redecorated'], 'Be having + object + past participle.'],
      ['x', 'I cut my hair at the hairdresser\'s yesterday — it looks great.', ['cut my hair', 'at the hairdresser\'s', 'yesterday', 'it looks great'], 'had my hair cut', 'The hairdresser did it, not you → have + object + past participle.'],
      ['m', 'The company is reported ___ 200 jobs next year.', ['to be cutting', 'to have cut', 'cutting', 'that cuts'], 'Future plan reported → to be + -ing.']] },
  { level: 'C1', title: 'Collocations and idioms', topic: 'vocab', skill: 'vocab',
    rows: [
      ['m', 'The decision will have far-___ consequences.', ['reaching', 'going', 'getting', 'spreading'], 'Far-reaching consequences = with a wide effect.', 'vocab'],
      ['m', 'She made a ___ effort to stay calm.', ['conscious', 'aware', 'knowing', 'mindful'], 'Make a conscious effort.', 'vocab'],
      ['m', 'He was caught ___-handed stealing from the till.', ['red', 'black', 'white', 'empty'], 'Caught red-handed = caught doing it.', 'vocab'],
      ['m', 'The new law has ___ a heated debate.', ['sparked', 'lit', 'fired', 'burned'], 'Spark a debate.', 'vocab'],
      ['f', 'Let\'s not beat about the ___ — what do you want? (idiom)', ['bush'], 'Beat about the bush = avoid the main point.', 'vocab'],
      ['m', 'The results were ___ different from what we expected.', ['strikingly', 'heavily', 'deeply', 'strongly'], 'Strikingly different.', 'vocab'],
      ['m', 'After weeks of talks, the two sides finally reached a ___.', ['compromise', 'commitment', 'competition', 'complement'], 'Reach a compromise.', 'vocab'],
      ['m', 'Raising the issue now would only add fuel to the ___.', ['fire', 'flame', 'heat', 'smoke'], 'Add fuel to the fire = make a bad situation worse.', 'vocab']] },
  { level: 'C1', title: 'Key word transformations', topic: 'transform', skill: 'grammar',
    theory: { title: 'Key word transformations', text: 'Rewrite the sentence so it means the same, using the key word without changing it. Typical changes: active ↔ passive, direct ↔ reported speech, conditionals, wish, phrasal verbs and fixed phrases.', ex: ['I regret not studying. (WISH) → I wish I had studied.', 'They say he is rich. (SAID) → He is said to be rich.'] },
    rows: [
      ['f', 'I regret selling my old guitar. WISH → I ___ my old guitar.', ['wish i had not sold', "wish i hadn't sold"], 'Regret about the past → wish + past perfect.'],
      ['f', 'It was such a difficult test that nobody passed. SO → The test was ___ nobody passed.', ['so difficult that'], 'So + adjective + that.'],
      ['f', 'People think the castle was built in 1200. THOUGHT → The castle ___ built in 1200.', ['is thought to have been'], 'Impersonal passive, past event.'],
      ['f', 'I haven\'t seen her for five years. LAST → I ___ five years ago.', ['last saw her', 'saw her last'], 'Present perfect for… → last + past simple + ago.'],
      ['f', '"Don\'t touch the wires," the electrician told us. WARNED → The electrician ___ the wires.', ['warned us not to touch'], 'Warn + object + not to + verb.'],
      ['f', 'It\'s possible that he forgot the meeting. MAY → He ___ the meeting.', ['may have forgotten'], 'Past possibility → may have + past participle.'],
      ['f', 'She didn\'t come because she was ill. IF → She would have come ___ ill.', ["if she hadn't been", 'if she had not been'], 'Third conditional.'],
      ['f', 'We postponed the meeting. PUT → We ___ the meeting.', ['put off'], 'Postpone = put off.']] }
];

// ============================================================
// READING (2 texts per level)
// ============================================================
export const READING_DEFS: ReadingDef[] = [
  { level: 'A1', title: 'A message from Aigerim', text: 'Hi Dana! I\'m in Almaty with my family. Our hotel is small but very nice. In the morning we walk in the park, and in the afternoon we visit museums. The food is great — I love the apple cake here! The weather is sunny and warm. We go home on Sunday. See you on Monday at school! Aigerim',
    rows: [
      ['m', 'Where is Aigerim?', ['In Almaty', 'At school', 'At home', 'In a museum all day'], 'She writes: I\'m in Almaty.'],
      ['m', 'What does she do in the morning?', ['She walks in the park.', 'She visits museums.', 'She goes to school.', 'She sleeps.'], 'In the morning we walk in the park.'],
      ['m', 'What is the weather like?', ['Sunny and warm', 'Cold and rainy', 'Snowy', 'Windy'], 'The weather is sunny and warm.'],
      ['f', 'Aigerim goes home on ___. (day)', ['Sunday'], 'We go home on Sunday.'],
      ['m', 'The hotel is…', ['small but nice', 'big and expensive', 'old and dirty', 'far from the park'], 'Our hotel is small but very nice.']] },
  { level: 'A1', title: 'Sports centre timetable', text: 'CITY SPORTS CENTRE. Swimming pool: Monday to Friday 7:00–21:00, Saturday 9:00–18:00, closed on Sunday. Yoga class: Tuesday and Thursday at 18:30, 1,500 tenge. Football for children (8–12 years): Saturday at 10:00, free. Please bring a towel. Food and drinks are not allowed in the pool area.',
    rows: [
      ['m', 'When is the pool closed?', ['On Sunday', 'On Saturday', 'On Monday', 'Every evening'], 'Closed on Sunday.'],
      ['m', 'How much is the yoga class?', ['1,500 tenge', 'Free', '18:30', '1,800 tenge'], 'Yoga class … 1,500 tenge.'],
      ['m', 'Who can play football on Saturday?', ['Children aged 8–12', 'Adults', 'Everyone', 'Only swimmers'], 'Football for children (8–12 years).'],
      ['f', 'You must bring a ___.', ['towel'], 'Please bring a towel.'],
      ['m', 'Can you eat in the pool area?', ['No, you can\'t.', 'Yes, you can.', 'Only on Saturday.', 'Only drinks.'], 'Food and drinks are not allowed.']] },
  { level: 'A2', title: 'My first job', text: 'When I was seventeen, I got a summer job in a busy café. On my first day I was very nervous. I dropped two cups and gave a customer the wrong change. My manager, Rustam, was patient. He showed me how to use the coffee machine and told me to smile and take my time. By the end of the summer I could make twenty different drinks, and I had saved enough money to buy my first laptop. The job was tiring, but it taught me to stay calm when things go wrong.',
    rows: [
      ['m', 'How did the writer feel on the first day?', ['Nervous', 'Bored', 'Angry', 'Relaxed'], 'On my first day I was very nervous.'],
      ['m', 'What mistake did the writer make?', ['Gave a customer the wrong change', 'Broke the coffee machine', 'Arrived late', 'Was rude to Rustam'], 'Gave a customer the wrong change.'],
      ['m', 'What was Rustam like?', ['Patient', 'Strict', 'Lazy', 'Unfriendly'], 'My manager, Rustam, was patient.'],
      ['f', 'With the money, the writer bought a ___.', ['laptop'], 'Enough money to buy my first laptop.'],
      ['m', 'What is the main lesson of the job?', ['How to stay calm when things go wrong', 'How to become a manager', 'How to save on coffee', 'How to find a summer job'], 'It taught me to stay calm when things go wrong.']] },
  { level: 'A2', title: 'Notice: Library changes', text: 'From 1 March the city library will open one hour later, at 10:00, but it will close at 20:00 instead of 19:00. Students can now borrow six books instead of four. The computer room is moving to the second floor. Because of building work, the café will be closed until the end of April. Members can return books at any time using the new box next to the main entrance.',
    rows: [
      ['m', 'What time will the library open from 1 March?', ['10:00', '9:00', '19:00', '20:00'], 'Open one hour later, at 10:00.'],
      ['m', 'How many books can students borrow now?', ['Six', 'Four', 'Ten', 'Two'], 'Six books instead of four.'],
      ['m', 'Why is the café closed?', ['Because of building work', 'Because it moved', 'Because it is March', 'Because students complained'], 'Because of building work.'],
      ['f', 'The computer room is moving to the ___ floor.', ['second', '2nd'], 'Moving to the second floor.'],
      ['m', 'Members can return books at any time…', ['in a box near the entrance', 'at the café', 'only on Saturdays', 'in the computer room'], 'The new box next to the main entrance.']] },
  { level: 'B1', title: 'Should homework be banned?', text: 'Some schools in Europe have stopped giving homework to younger pupils. Supporters say that children need time to play, rest and spend time with their families, and that long hours of homework can cause stress. They also point out that pupils from poorer families often have no quiet place to study, so homework can increase inequality. However, many teachers disagree. They argue that short, regular tasks help pupils remember what they learned in class and teach them to organise their time. Most experts agree on one thing: the quality of homework matters more than the quantity. Ten minutes of useful practice is better than an hour of copying.',
    rows: [
      ['m', 'According to supporters, why can homework increase inequality?', ['Some pupils have no quiet place to study.', 'Rich pupils get more homework.', 'Teachers prefer some pupils.', 'Homework is expensive.'], 'Pupils from poorer families often have no quiet place to study.'],
      ['m', 'What do many teachers believe?', ['Short regular tasks help memory and time management.', 'Homework should be banned for all ages.', 'Homework causes stress.', 'Children should study one hour a day.'], 'Short, regular tasks help pupils remember… and organise their time.'],
      ['m', 'What do most experts agree on?', ['Quality matters more than quantity.', 'Homework should stop.', 'Copying is useful.', 'Families should do the homework.'], 'The quality of homework matters more than the quantity.'],
      ['f', 'The word "quantity" in the text means the ___ of something. (one word)', ['amount', 'number'], 'Quantity = amount.'],
      ['m', 'What is the writer\'s purpose?', ['To present both sides of a debate', 'To persuade schools to ban homework', 'To give study tips', 'To criticise teachers'], 'The text gives both views and a shared conclusion.']] },
  { level: 'B1', title: 'Review: The Green Table restaurant', text: 'I had high hopes for The Green Table, the new vegetarian restaurant on Abay Avenue, and in many ways it delivered. The starters were creative and beautifully presented, especially the beetroot soup with fresh herbs. The main courses, however, were less impressive: my mushroom risotto was too salty, and my friend\'s burger arrived cold. Service was friendly but slow — we waited forty minutes for our mains. Prices are reasonable for the area. I would go back for the starters and desserts, but I hope the kitchen improves its consistency.',
    rows: [
      ['m', 'What did the writer like most?', ['The starters', 'The main courses', 'The service speed', 'The burger'], 'The starters were creative and beautifully presented.'],
      ['m', 'What was the problem with the burger?', ['It was cold.', 'It was too salty.', 'It was expensive.', 'It was small.'], 'My friend\'s burger arrived cold.'],
      ['f', 'They waited ___ minutes for the main courses. (number)', ['forty', '40'], 'We waited forty minutes for our mains.'],
      ['m', 'What does the writer say about the prices?', ['They are reasonable for the area.', 'They are too high.', 'They are very cheap.', 'Nothing.'], 'Prices are reasonable for the area.'],
      ['m', 'Overall, the writer\'s opinion is…', ['mixed', 'completely positive', 'completely negative', 'not clear'], 'Some things were good, some were not — a mixed review.']] },
  { level: 'B2', title: 'The four-day week experiment', text: 'In 2022, dozens of British companies took part in a six-month trial of a four-day working week, with no loss of pay. The results surprised many sceptics. Most firms reported that productivity stayed the same or rose slightly, while staff sickness fell by about two thirds. Employees described feeling less burned out and more able to cope with family responsibilities. Not every company was convinced, though. Businesses that rely on customer contact, such as call centres, found it harder to cover all their shifts, and a few returned to the traditional five days. Critics also warn that a trial lasting only six months may reflect a temporary burst of enthusiasm rather than a lasting change in how people work.',
    rows: [
      ['m', 'What happened to productivity in most firms?', ['It stayed the same or rose slightly.', 'It fell sharply.', 'It doubled.', 'It was not measured.'], 'Productivity stayed the same or rose slightly.'],
      ['m', 'Why did some businesses find the scheme difficult?', ['They needed to cover customer-contact shifts.', 'Their staff refused to take part.', 'They had to pay more.', 'Sickness increased.'], 'Businesses that rely on customer contact found it harder to cover their shifts.'],
      ['m', 'What is the critics\' main concern?', ['The results may not last beyond a short trial.', 'Workers lose pay.', 'Productivity fell.', 'Only call centres took part.'], 'A short trial may reflect a temporary burst of enthusiasm.'],
      ['f', 'Staff sickness fell by about two ___.', ['thirds'], 'Staff sickness fell by about two thirds.'],
      ['m', 'The word "sceptics" refers to people who…', ['doubted the idea would work', 'organised the trial', 'worked four days', 'ran call centres'], 'Sceptics are people who doubt something.']] },
  { level: 'B2', title: 'Why we remember songs', text: 'Most people can sing along to songs they have not heard for years, yet struggle to remember what they ate last Tuesday. Psychologists suggest several reasons. Songs combine rhythm, rhyme and melody, each of which acts as a cue that helps the brain retrieve the next line. Music is also strongly linked to emotion: we tend to hear certain songs at important moments, and emotional memories are stored more securely. Finally, repetition plays a role. A typical pop song repeats its chorus four or five times, and we may hear it hundreds of times on the radio. Teachers have begun to use these findings, setting grammar rules or vocabulary to simple tunes, although researchers caution that singing a rule is not the same as being able to use it.',
    rows: [
      ['m', 'According to the text, rhythm and rhyme help because they…', ['act as cues for the next line', 'make songs shorter', 'are emotional', 'are repeated on the radio'], 'Each acts as a cue that helps the brain retrieve the next line.'],
      ['m', 'Why are some songs linked to strong memories?', ['We hear them at emotional moments.', 'They have simple tunes.', 'They are very old.', 'They are about food.'], 'We tend to hear certain songs at important moments.'],
      ['f', 'A typical pop song repeats its ___ four or five times.', ['chorus'], 'Repeats its chorus four or five times.'],
      ['m', 'What warning do researchers give?', ['Singing a rule does not mean you can use it.', 'Songs damage memory.', 'Teachers should not use music.', 'Pop songs are too repetitive.'], 'Singing a rule is not the same as being able to use it.'],
      ['m', 'The best title for the text is…', ['The science behind song memory', 'How to write a pop song', 'Why teachers hate the radio', 'Memory problems in old age'], 'The whole text explains why songs are memorable.']] },
  { level: 'C1', title: 'The paradox of choice', text: 'Conventional economic wisdom holds that more choice is always better: if a shop offers fifty kinds of jam instead of six, customers can only benefit. Yet a much-cited experiment suggested the opposite. Shoppers presented with a large display of jams were more likely to stop and look, but far less likely to buy than those shown a small selection. The explanation proposed was that an abundance of options increases the mental effort of deciding and heightens the fear of choosing badly, so people defer the decision altogether. Subsequent attempts to replicate the finding, however, have produced inconsistent results, and some analyses conclude that the effect appears only under specific conditions — when options are hard to compare, for instance, or when shoppers have no clear preferences. The lesson, then, is not that choice is harmful, but that its value depends on how it is presented.',
    rows: [
      ['m', 'What did the jam experiment appear to show?', ['A larger choice attracted interest but reduced purchases.', 'Customers prefer fifty kinds of jam.', 'Small displays attract more visitors.', 'Price matters more than choice.'], 'More likely to stop and look, but far less likely to buy.'],
      ['m', 'Why might people "defer the decision altogether"?', ['Deciding feels effortful and they fear a bad choice.', 'They prefer to shop online.', 'They cannot afford jam.', 'The shop closes early.'], 'Mental effort and fear of choosing badly.'],
      ['m', 'What does the writer say about later studies?', ['Their results were inconsistent.', 'They confirmed the effect everywhere.', 'They were never carried out.', 'They proved choice is harmful.'], 'Attempts to replicate the finding have produced inconsistent results.'],
      ['f', 'The word "replicate" means to ___ an experiment and get the same result. (one word)', ['repeat'], 'Replicate = repeat.'],
      ['m', 'What is the writer\'s final conclusion?', ['The value of choice depends on how it is presented.', 'Shops should offer fewer products.', 'Economists are always wrong.', 'Choice is always harmful.'], 'Its value depends on how it is presented.']] },
  { level: 'C1', title: 'Rewilding', text: 'Rewilding — the practice of allowing land to return to a more natural state, sometimes by reintroducing species that once lived there — has moved from the fringes of conservation into the mainstream. Its advocates argue that rather than managing every hectare intensively, we should let natural processes do the work: grazing animals shape vegetation, predators keep grazers on the move, and rivers left to meander create wetlands that store water and carbon. The most celebrated example, the return of wolves to Yellowstone, is often credited with transforming the park\'s ecology, although ecologists now caution that the story has been simplified in popular accounts. Opposition tends to come from farmers, who fear for their livestock and livelihoods, and from those who see rewilding as an elite project imposed on rural communities by people who do not live there. Its long-term success may depend less on ecology than on whether such communities share in its benefits.',
    rows: [
      ['m', 'According to advocates, what is the main idea of rewilding?', ['Letting natural processes manage the land', 'Managing every hectare intensively', 'Protecting farms from wolves', 'Building wetlands by hand'], 'Let natural processes do the work.'],
      ['m', 'What does the writer suggest about the Yellowstone story?', ['Popular versions have oversimplified it.', 'It is completely false.', 'It proves rewilding always works.', 'It was about rivers, not wolves.'], 'The story has been simplified in popular accounts.'],
      ['m', 'Why do some people call rewilding an "elite project"?', ['It is imposed on rural areas by outsiders.', 'It is very expensive for farmers.', 'Only scientists can visit the land.', 'It uses rare animals.'], 'Imposed on rural communities by people who do not live there.'],
      ['f', 'Rivers that ___ create wetlands. (one word from the text)', ['meander'], 'Rivers left to meander create wetlands.'],
      ['m', 'The writer believes long-term success depends mainly on…', ['local communities sharing the benefits', 'better science', 'more wolves', 'stricter laws'], 'Whether such communities share in its benefits.']] }
];

// ============================================================
// LISTENING (2 recordings per level, read aloud by the browser)
// ============================================================
export const LISTENING_DEFS: ListeningDef[] = [
  { level: 'A1', title: 'At the café', script: [
      { speaker: 'Waiter', accent: 'en-GB', text: 'Hello! What would you like?' },
      { speaker: 'Customer', accent: 'en-US', text: 'Can I have a tea and a cheese sandwich, please?' },
      { speaker: 'Waiter', accent: 'en-GB', text: 'Of course. Milk in your tea?' },
      { speaker: 'Customer', accent: 'en-US', text: 'No, thank you. How much is that?' },
      { speaker: 'Waiter', accent: 'en-GB', text: 'That\'s four pounds fifty.' }],
    rows: [
      ['m', 'What does the customer want to drink?', ['Tea', 'Coffee', 'Water', 'Juice'], '"Can I have a tea…"'],
      ['m', 'What sandwich does the customer order?', ['Cheese', 'Chicken', 'Egg', 'Tuna'], '"a cheese sandwich"'],
      ['m', 'Does the customer want milk?', ['No', 'Yes', 'A little', 'We don\'t know'], '"No, thank you."'],
      ['m', 'How much does it cost?', ['£4.50', '£5.40', '£4.15', '£14.50'], '"That\'s four pounds fifty."']] },
  { level: 'A1', title: 'Meeting a new classmate', script: [
      { speaker: 'Sam', accent: 'en-AU', text: 'Hi, I\'m Sam. Are you new here?' },
      { speaker: 'Lina', accent: 'en-GB', text: 'Yes, I am. I\'m Lina. I\'m from Turkey.' },
      { speaker: 'Sam', accent: 'en-AU', text: 'Nice to meet you, Lina. How old are you?' },
      { speaker: 'Lina', accent: 'en-GB', text: 'I\'m sixteen. I live near the station with my parents and my little brother.' }],
    rows: [
      ['m', 'Where is Lina from?', ['Turkey', 'Australia', 'England', 'Spain'], '"I\'m from Turkey."'],
      ['m', 'How old is Lina?', ['16', '15', '60', '26'], '"I\'m sixteen."'],
      ['m', 'Where does Lina live?', ['Near the station', 'Near the school', 'In the city centre', 'Near the park'], '"I live near the station"'],
      ['m', 'Who does she live with?', ['Her parents and brother', 'Her sister', 'Her friends', 'Her grandmother'], '"with my parents and my little brother"']] },
  { level: 'A2', title: 'Booking a hotel room', script: [
      { speaker: 'Receptionist', accent: 'en-US', text: 'Good afternoon, Hotel Riverside. How can I help?' },
      { speaker: 'Guest', accent: 'en-GB', text: 'Hi, I\'d like to book a double room for three nights, from the twelfth of June.' },
      { speaker: 'Receptionist', accent: 'en-US', text: 'Let me check. Yes, we have a room with a river view for ninety-five dollars a night, breakfast included.' },
      { speaker: 'Guest', accent: 'en-GB', text: 'Great. Is there parking?' },
      { speaker: 'Receptionist', accent: 'en-US', text: 'Yes, it\'s free for guests, but you need to tell us your car number when you arrive.' }],
    rows: [
      ['m', 'How many nights does the guest want?', ['Three', 'Two', 'Twelve', 'Five'], '"for three nights"'],
      ['m', 'When does the stay start?', ['12 June', '3 June', '20 June', '12 July'], '"from the twelfth of June"'],
      ['m', 'How much is the room per night?', ['$95', '$59', '$90', '$195'], '"ninety-five dollars a night"'],
      ['m', 'What must the guest do about parking?', ['Give the car number on arrival', 'Pay extra', 'Book it online', 'Park in the street'], '"you need to tell us your car number when you arrive"']] },
  { level: 'A2', title: 'Weekend plans', script: [
      { speaker: 'Ben', accent: 'en-AU', text: 'Are you doing anything this weekend?' },
      { speaker: 'Mia', accent: 'en-US', text: 'On Saturday I\'m going to help my aunt move house. She\'s moving to a flat near the river.' },
      { speaker: 'Ben', accent: 'en-AU', text: 'And Sunday? There\'s a football match at three.' },
      { speaker: 'Mia', accent: 'en-US', text: 'I\'d love to come, but I have an exam on Monday, so I need to study. Maybe next time.' }],
    rows: [
      ['m', 'What is Mia doing on Saturday?', ['Helping her aunt move', 'Playing football', 'Studying', 'Visiting the river'], '"help my aunt move house"'],
      ['m', 'What time is the football match?', ['3:00', '1:00', '2:30', '4:00'], '"at three"'],
      ['m', 'Why can\'t Mia go to the match?', ['She has to study for an exam.', 'She is moving house.', 'She doesn\'t like football.', 'She is ill.'], '"I have an exam on Monday"'],
      ['m', 'Where is the aunt\'s new flat?', ['Near the river', 'Near the stadium', 'In the city centre', 'Near Mia\'s school'], '"a flat near the river"']] },
  { level: 'B1', title: 'A podcast about sleep', script: [
      { speaker: 'Host', accent: 'en-GB', text: 'Today we\'re talking about sleep with Dr Harris. Doctor, how much sleep do teenagers really need?' },
      { speaker: 'Dr Harris', accent: 'en-US', text: 'Most teenagers need between eight and ten hours, but surveys show many get fewer than seven.' },
      { speaker: 'Host', accent: 'en-GB', text: 'Why is that?' },
      { speaker: 'Dr Harris', accent: 'en-US', text: 'Partly biology — their body clock shifts later — and partly phones. The light from screens tells the brain it\'s still daytime.' },
      { speaker: 'Host', accent: 'en-GB', text: 'So what\'s your advice?' },
      { speaker: 'Dr Harris', accent: 'en-US', text: 'Keep phones out of the bedroom, and try to get up at the same time every day, even at weekends.' }],
    rows: [
      ['m', 'How much sleep do most teenagers need?', ['8–10 hours', 'Fewer than 7 hours', '6–8 hours', '10–12 hours'], '"between eight and ten hours"'],
      ['m', 'According to Dr Harris, what does screen light do?', ['It makes the brain think it is still day.', 'It helps teenagers relax.', 'It damages the eyes.', 'It wakes people up early.'], '"tells the brain it\'s still daytime"'],
      ['m', 'What is one biological reason for poor sleep?', ['The body clock shifts later.', 'Teenagers eat too late.', 'They exercise too much.', 'Their rooms are too warm.'], '"their body clock shifts later"'],
      ['m', 'What is Dr Harris\'s advice about weekends?', ['Get up at the same time as on weekdays.', 'Sleep as long as possible.', 'Go to bed later.', 'Use your phone less in the morning.'], '"get up at the same time every day, even at weekends"']] },
  { level: 'B1', title: 'Choosing a course', script: [
      { speaker: 'Adviser', accent: 'en-AU', text: 'So, you\'re interested in our evening courses. What are you looking for?' },
      { speaker: 'Student', accent: 'en-GB', text: 'Something practical. I was thinking about photography, but I\'ve heard it\'s quite expensive.' },
      { speaker: 'Adviser', accent: 'en-AU', text: 'It is, because you need your own camera. Have you considered graphic design? We provide the computers, and it\'s useful for finding work.' },
      { speaker: 'Student', accent: 'en-GB', text: 'That sounds better, actually. When does it start?' },
      { speaker: 'Adviser', accent: 'en-AU', text: 'The next group starts on the fifth of October, on Wednesday evenings.' }],
    rows: [
      ['m', 'Why is photography expensive?', ['You need your own camera.', 'The teacher is famous.', 'It lasts a year.', 'It includes trips.'], '"because you need your own camera"'],
      ['m', 'What does the adviser suggest instead?', ['Graphic design', 'Painting', 'Web development', 'Cooking'], '"Have you considered graphic design?"'],
      ['m', 'What is one advantage of that course?', ['The college provides computers.', 'It is free.', 'It is in the morning.', 'It is online.'], '"We provide the computers"'],
      ['m', 'When are the classes?', ['Wednesday evenings from 5 October', 'Mondays from 5 October', 'Wednesday mornings', 'Weekends from 15 October'], '"the fifth of October, on Wednesday evenings"']] },
  { level: 'B2', title: 'Radio interview: urban beekeeping', script: [
      { speaker: 'Presenter', accent: 'en-US', text: 'Urban beekeeping has become fashionable. Is that good news for bees?' },
      { speaker: 'Expert', accent: 'en-GB', text: 'Not necessarily. Honeybees are managed animals, a bit like chickens. The species that are really in trouble are wild bees, and too many hives in one area can mean honeybees compete with them for flowers.' },
      { speaker: 'Presenter', accent: 'en-US', text: 'So what should people who want to help do?' },
      { speaker: 'Expert', accent: 'en-GB', text: 'Plant things. A window box full of flowering herbs does more for wild pollinators than a hive on the roof. And cut the grass less often — dandelions are a valuable food source in spring.' }],
    rows: [
      ['m', 'What is the expert\'s view of urban beekeeping?', ['It does not necessarily help bees in trouble.', 'It is the best way to save bees.', 'It should be banned.', 'It only helps wild bees.'], '"Not necessarily."'],
      ['m', 'Why can too many hives be a problem?', ['Honeybees compete with wild bees for flowers.', 'They make too much noise.', 'They spread disease to chickens.', 'They damage roofs.'], '"honeybees compete with them for flowers"'],
      ['m', 'What does the expert recommend?', ['Planting flowers and herbs', 'Buying local honey', 'Keeping a hive at home', 'Removing dandelions'], '"Plant things."'],
      ['m', 'Why should people cut the grass less often?', ['Dandelions provide food in spring.', 'It saves water.', 'Bees nest in long grass.', 'It is cheaper.'], '"dandelions are a valuable food source in spring"']] },
  { level: 'B2', title: 'Discussing a group project', script: [
      { speaker: 'Asel', accent: 'en-GB', text: 'I\'ve looked at the survey results, and I don\'t think they support our original argument.' },
      { speaker: 'Tom', accent: 'en-AU', text: 'Really? I thought most people said they\'d pay more for sustainable products.' },
      { speaker: 'Asel', accent: 'en-GB', text: 'They said that, yes, but when we asked what they actually bought last month, hardly anyone had chosen the greener option.' },
      { speaker: 'Tom', accent: 'en-AU', text: 'So there\'s a gap between what people say and what they do. That\'s actually more interesting. Let\'s make that our main point.' }],
    rows: [
      ['m', 'What problem does Asel notice?', ['The results don\'t support their argument.', 'The survey was too small.', 'Tom lost the data.', 'The deadline is tomorrow.'], '"I don\'t think they support our original argument."'],
      ['m', 'What did most people say in the survey?', ['They would pay more for sustainable products.', 'They never buy green products.', 'Green products are too cheap.', 'They don\'t care about sustainability.'], '"most people said they\'d pay more"'],
      ['m', 'What did people actually do?', ['Hardly anyone chose the greener option.', 'Most chose the greener option.', 'Everyone paid more.', 'They didn\'t shop.'], '"hardly anyone had chosen the greener option"'],
      ['m', 'What do they decide?', ['To focus on the gap between words and actions', 'To repeat the survey', 'To change the topic', 'To ask the tutor for help'], '"Let\'s make that our main point."']] },
  { level: 'C1', title: 'Lecture extract: misinformation', script: [
      { speaker: 'Lecturer', accent: 'en-US', text: 'One counter-intuitive finding is that simply correcting a false claim can, in some circumstances, make people remember the claim better. Repeating the myth, even to debunk it, increases its familiarity, and familiarity is easily mistaken for truth.' },
      { speaker: 'Lecturer', accent: 'en-US', text: 'That is why many researchers now recommend leading with the facts rather than the myth, and offering an alternative explanation to fill the gap the myth leaves behind. A bare "that\'s not true" leaves people with a hole in their understanding, and they tend to fill it with the original story.' },
      { speaker: 'Lecturer', accent: 'en-US', text: 'There is also growing interest in what is called "prebunking" — warning people in advance about the techniques used to mislead, rather than waiting to correct individual falsehoods.' }],
    rows: [
      ['m', 'Why can correcting a false claim backfire?', ['Repetition makes the myth more familiar.', 'People dislike being corrected.', 'Corrections are usually wrong.', 'Facts are hard to remember.'], '"familiarity is easily mistaken for truth"'],
      ['m', 'What do researchers recommend putting first?', ['The facts', 'The myth', 'A warning about the speaker', 'A question'], '"leading with the facts rather than the myth"'],
      ['m', 'Why is an alternative explanation important?', ['It fills the gap left by the myth.', 'It is shorter than the myth.', 'It makes people laugh.', 'It repeats the myth.'], '"to fill the gap the myth leaves behind"'],
      ['m', '"Prebunking" means…', ['warning people about misleading techniques in advance', 'correcting myths after they spread', 'banning false claims', 'repeating facts many times'], '"warning people in advance about the techniques used to mislead"']] },
  { level: 'C1', title: 'Debate: should museums return artefacts?', script: [
      { speaker: 'Speaker A', accent: 'en-GB', text: 'Many of these objects were taken during colonial rule, often without anything resembling consent. Keeping them sends a clear message about whose heritage matters.' },
      { speaker: 'Speaker B', accent: 'en-AU', text: 'I don\'t dispute the history. My concern is practical: some institutions asking for objects back don\'t yet have the facilities to conserve them safely.' },
      { speaker: 'Speaker A', accent: 'en-GB', text: 'That argument has been used for decades to justify doing nothing. Besides, many of those countries now have world-class museums.' },
      { speaker: 'Speaker B', accent: 'en-AU', text: 'Fair point. Perhaps long-term loans or shared ownership could be a starting point, rather than an all-or-nothing decision.' }],
    rows: [
      ['m', 'What is Speaker A\'s main argument?', ['Objects taken without consent should be returned.', 'Museums should charge more.', 'All museums are unsafe.', 'Loans are the best solution.'], '"taken… without anything resembling consent"'],
      ['m', 'What is Speaker B\'s initial concern?', ['Some places cannot yet conserve the objects safely.', 'The history is false.', 'Visitors will stop coming.', 'The objects are too valuable.'], '"don\'t yet have the facilities to conserve them safely"'],
      ['m', 'How does Speaker A respond?', ['The argument has long been an excuse for inaction.', 'They agree completely.', 'They change the subject.', 'They suggest loans.'], '"used for decades to justify doing nothing"'],
      ['m', 'Where do they end up?', ['B suggests a compromise such as loans.', 'They both reject returns.', 'A accepts keeping the objects.', 'They agree on nothing.'], '"long-term loans or shared ownership could be a starting point"']] }
];

// ============================================================
// WRITING TASKS (2 per level; feedback uses the automatic four-criteria estimate)
// ============================================================
export const WRITING_TASKS: (WritingTask & { level: LLevel; tips: string[] })[] = [
  { id: 'lw-A1-1', level: 'A1', band: ['A1', 'A2'], genre: 'message', minutes: 10, minWords: 30, maxWords: 60, title: 'Introduce yourself',
    prompt: 'Write a message to a new pen friend. Say your name, age and where you live, describe your family and write about one hobby.', keywords: ['name', 'years', 'live', 'family', 'like'],
    tips: ['Use I am / I have got / I like.', 'Write 4–6 short sentences.', 'Start with Hi and end with your name.'] },
  { id: 'lw-A1-2', level: 'A1', band: ['A1', 'A2'], genre: 'message', minutes: 10, minWords: 30, maxWords: 60, title: 'My day',
    prompt: 'Write about your usual day. What time do you get up? What do you do in the morning, afternoon and evening?', keywords: ['get up', 'morning', 'afternoon', 'evening', 'usually'],
    tips: ['Use Present Simple: I get up, I go…', 'Use time words: at 7 o\'clock, in the evening.', 'Join ideas with and, then, but.'] },
  { id: 'lw-A2-1', level: 'A2', band: ['A2', 'B1'], genre: 'message', minutes: 15, minWords: 50, maxWords: 90, title: 'A trip you enjoyed',
    prompt: 'Write an email to a friend about a trip you enjoyed. Where did you go? Who did you go with? What did you do? Why did you like it?', keywords: ['went', 'with', 'visited', 'because', 'liked'],
    tips: ['Use Past Simple (went, saw, ate).', 'Answer all four questions.', 'Use because to give reasons.'] },
  { id: 'lw-A2-2', level: 'A2', band: ['A2', 'B1'], genre: 'message', minutes: 15, minWords: 50, maxWords: 90, title: 'Invitation',
    prompt: 'Invite a friend to your birthday party. Say when and where it is, what you are going to do and what they should bring.', keywords: ['party', 'saturday', 'going to', 'bring', 'hope'],
    tips: ['Use going to for plans.', 'Give the day, time and place.', 'End with a friendly question.'] },
  { id: 'lw-B1-1', level: 'B1', band: ['B1', 'B2'], genre: 'opinion', minutes: 20, minWords: 100, maxWords: 160, title: 'Phones at school',
    prompt: 'Should students be allowed to use their phones at school? Write your opinion with two reasons and an example.', keywords: ['phone', 'students', 'school', 'however', 'example'],
    tips: ['Give your opinion in the first sentence.', 'Use firstly, secondly, for example, however.', 'Finish with a short conclusion.'] },
  { id: 'lw-B1-2', level: 'B1', band: ['B1', 'B2'], genre: 'letter', minutes: 20, minWords: 100, maxWords: 160, title: 'Complaint email',
    prompt: 'You bought headphones online, but they arrived broken and late. Write an email to the shop: explain the problem and say what you want them to do.', keywords: ['ordered', 'arrived', 'broken', 'refund', 'would like'],
    tips: ['Start with Dear Sir or Madam.', 'Explain what happened in order.', 'Say clearly what you want (refund or replacement).'] },
  { id: 'lw-B2-1', level: 'B2', band: ['B2', 'C1'], genre: 'essay', minutes: 35, minWords: 180, maxWords: 260, title: 'Working from home',
    prompt: 'Some people believe working from home is better for both employees and companies. To what extent do you agree? Give reasons and examples.', keywords: ['employees', 'companies', 'productivity', 'however', 'conclusion'],
    tips: ['Plan four paragraphs: introduction, two body paragraphs, conclusion.', 'Use linkers: although, moreover, as a result.', 'Support each point with an example.'] },
  { id: 'lw-B2-2', level: 'B2', band: ['B2', 'C1'], genre: 'report', minutes: 30, minWords: 160, maxWords: 240, title: 'Report: student facilities',
    prompt: 'Write a report for your college director about the student facilities (library, canteen, sports hall). Describe what works well, what does not, and make recommendations.', keywords: ['library', 'canteen', 'sports', 'recommend', 'students'],
    tips: ['Use headings: Introduction, Strengths, Problems, Recommendations.', 'Use formal language.', 'Recommend with should / it would be advisable to.'] },
  { id: 'lw-C1-1', level: 'C1', band: ['C1', 'C2'], genre: 'essay', minutes: 40, minWords: 250, maxWords: 320, title: 'Technology and attention',
    prompt: 'Some argue that digital technology is damaging our ability to concentrate, while others say it simply changes how we think. Discuss both views and give your own opinion.', keywords: ['attention', 'concentrate', 'technology', 'whereas', 'nevertheless'],
    tips: ['Present both views fairly before giving yours.', 'Use advanced structures: inversion, cleft sentences, conditionals.', 'Avoid repeating words: use synonyms.'] },
  { id: 'lw-C1-2', level: 'C1', band: ['C1', 'C2'], genre: 'letter', minutes: 35, minWords: 220, maxWords: 300, title: 'Proposal to the city council',
    prompt: 'Write a proposal to your city council suggesting one way to make the city centre more pleasant for pedestrians. Explain the current situation, your proposal, the benefits and possible objections.', keywords: ['pedestrians', 'proposal', 'benefits', 'objection', 'council'],
    tips: ['Use a formal, persuasive tone.', 'Anticipate objections and answer them.', 'Use precise vocabulary rather than very/really.'] }
];

// ============================================================
// SPEAKING PRACTICE (2 per level; self-check + model answer; a teacher score is optional)
// ============================================================
export const SPEAKING_DEFS: SpeakingDef[] = [
  { level: 'A1', title: 'About me', prompt: 'Introduce yourself: your name, age, city, family and one hobby.', prepSeconds: 30, speakSeconds: 45,
    tips: ['Speak in full sentences: I am…, I live in…', 'Say at least five sentences.'], followUps: ['What is your favourite food?', 'What do you do at the weekend?'],
    model: 'Hi, my name is Arman. I am fourteen years old and I live in Shymkent. I have got one brother and one sister. My mother is a teacher. In my free time I play football with my friends. I really like it.' },
  { level: 'A1', title: 'My room', prompt: 'Describe your room. What is in it? What colour is it? What do you like about it?', prepSeconds: 30, speakSeconds: 45,
    tips: ['Use there is / there are.', 'Use colours and size words.'], followUps: ['Where do you do your homework?', 'What would you like to change?'],
    model: 'My room is small but nice. The walls are blue. There is a bed, a desk and a big window. There are some books on the shelf. I like my room because it is quiet and I can read there.' },
  { level: 'A2', title: 'A memorable day', prompt: 'Talk about a day you remember well. Where were you, who were you with and what happened?', prepSeconds: 45, speakSeconds: 60,
    tips: ['Use Past Simple.', 'Use first, then, after that, finally.'], followUps: ['How did you feel?', 'Would you do it again?'],
    model: 'Last summer I went to Lake Kaindy with my family. First, we drove for four hours. Then we walked to the lake. The water was very cold and blue, and there were trees in the water. After that we had a picnic. It was a great day because we were all together.' },
  { level: 'A2', title: 'Your town', prompt: 'Describe your town or city. What can visitors do there? What is good and bad about it?', prepSeconds: 45, speakSeconds: 60,
    tips: ['Use comparatives: bigger, more interesting.', 'Give one good and one bad point.'], followUps: ['Where would you take a visitor?', 'Is it better than the countryside?'],
    model: 'I live in Karaganda. It is not very big, but it has nice parks and a good theatre. Visitors can go to the museum or walk in the central park. The bad thing is that winter is very long and cold. But people here are friendly, and it is cheaper than Almaty.' },
  { level: 'B1', title: 'Online or classroom learning', prompt: 'Do you prefer learning online or in a classroom? Give reasons and an example from your experience.', prepSeconds: 60, speakSeconds: 90,
    tips: ['State your opinion clearly.', 'Give two reasons and one example.', 'Mention the other side briefly.'], followUps: ['What makes a good online lesson?', 'Will schools change in the future?'],
    model: 'Personally, I prefer learning in a classroom. The main reason is that I concentrate better when a teacher is there and I can ask questions immediately. Also, I enjoy working with other students. For example, last year I tried an online course, but I stopped after a month because I kept checking my phone. Having said that, online learning is very flexible, so it suits people who work.' },
  { level: 'B1', title: 'A person you admire', prompt: 'Describe a person you admire. Who are they, what have they done and why do you admire them?', prepSeconds: 60, speakSeconds: 90,
    tips: ['Use Present Perfect for achievements.', 'Explain why with because / that\'s why.'], followUps: ['Have you ever met them?', 'What can young people learn from them?'],
    model: 'I really admire my grandmother. She has worked as a doctor for over forty years and she has helped thousands of people in our village. Even now, at seventy, she still gives advice to neighbours. I admire her because she is patient and she never complains. That\'s why I would like to study medicine too.' },
  { level: 'B2', title: 'Social media and young people', prompt: 'Has social media had a mostly positive or negative effect on young people? Discuss with examples.', prepSeconds: 60, speakSeconds: 120,
    tips: ['Balance both sides before concluding.', 'Use linkers: whereas, on the other hand, as a result.', 'Use examples, not only opinions.'], followUps: ['Should there be an age limit?', 'Who is responsible: parents or companies?'],
    model: 'I think the picture is mixed, but on balance the effect has been more negative than positive. On the one hand, social media helps young people stay in touch and find communities that share their interests, which can be really valuable for those who feel isolated. On the other hand, constant comparison with carefully edited images can damage self-esteem, and many teenagers admit they spend far longer online than they intended. As a result, sleep and concentration suffer. So I\'d say the problem isn\'t the technology itself, but how it is designed to keep us scrolling.' },
  { level: 'B2', title: 'A difficult decision', prompt: 'Describe a difficult decision you had to make. What were the options, what did you decide and would you decide differently now?', prepSeconds: 60, speakSeconds: 120,
    tips: ['Use third and mixed conditionals.', 'Explain your reasoning step by step.'], followUps: ['Who did you ask for advice?', 'How do you usually make decisions?'],
    model: 'A couple of years ago I had to choose between staying in my home town for university or moving to Astana. Staying would have been cheaper and I would have been near my family, but the course in Astana was much stronger. In the end I moved. It was hard at first, and if I hadn\'t made friends quickly, I might have given up. Looking back, I\'m glad I went — if I had stayed, I wouldn\'t be doing the job I have now.' },
  { level: 'C1', title: 'The value of failure', prompt: 'Some people say failure teaches more than success. To what extent do you agree?', prepSeconds: 60, speakSeconds: 120,
    tips: ['Qualify your opinion (to some extent, largely).', 'Use advanced structures: inversion, cleft sentences.', 'Give a nuanced conclusion.'], followUps: ['Do schools punish failure too much?', 'Can failure ever be harmful?'],
    model: 'I agree, but only up to a point. What failure does offer is information: it shows you precisely where your plan or your skills fell short, which success rarely does. Not only that, but recovering from a setback builds a kind of resilience that is hard to gain otherwise. That said, failure only teaches if you are in a position to reflect on it. For someone who is already struggling, repeated failure can simply be demoralising. So I would argue that it is not failure itself that teaches, but the support and reflection that follow it.' },
  { level: 'C1', title: 'Cities of the future', prompt: 'How do you think cities will need to change over the next thirty years? Speculate and justify your ideas.', prepSeconds: 60, speakSeconds: 120,
    tips: ['Use future forms: will have…, are likely to, could well.', 'Speculate with may/might/could.', 'Organise ideas: transport, housing, climate.'], followUps: ['Which change is most urgent?', 'Will people still want to live in cities?'],
    model: 'I suspect the biggest changes will be driven by climate. Cities will almost certainly have to cope with more extreme heat, so we are likely to see far more green space and buildings designed to stay cool without air conditioning. Transport could well shift away from private cars towards public transport and cycling, partly because space in city centres is simply too valuable to give to parked cars. Housing is the hardest question: unless cities build far more affordable homes, they risk becoming places where only the wealthy can live.' }
];
