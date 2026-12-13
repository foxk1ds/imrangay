// LEVEL UP Stories: original short graded readers for A1 and A2, written for this project in December 2026 (no third-party text).
// The texts are in public/books/lu-*.txt. They have NOT been reviewed by an English teacher yet: see docs/CONTENT_REVIEW.md.
import type { TQ } from './topics/types';
import type { ReaderBook } from './readers';

const LICENSE = 'Original text written for LEVEL UP. Free for learners. Not yet reviewed by an English teacher.';
const story = (id: string, title: string, level: 'A1' | 'A2', words: number, about: string): ReaderBook => ({
  id, title, author: 'LEVEL UP Stories', level, category: 'Short story', language: 'English', format: 'text', file: `/books/${id}.txt`, cover: `/covers/${id}.svg`,
  words, year: 2026, about, source: '', license: LICENSE });
export const STORIES: ReaderBook[] = [
  story('lu-new-school', 'The Red Apple', 'A1', 383, 'Dana has her first day at a new school and shares her lunch. Present simple, school words, numbers.'),
  story('lu-lost-cat', 'Where Is Pushok?', 'A1', 403, 'Arman\'s cat is not at home. Rooms, places and prepositions, present simple.'),
  story('lu-market-day', 'Something Sweet', 'A1', 339, 'Madina and her grandfather go to the market. Food, prices, "how much".'),
  story('lu-robot-homework', 'A Robot Called Spoon', 'A2', 488, 'A robot writes Kamila\'s homework, and the class laughs. Past simple, questions, longer dialogues.'),
  story('lu-mountain-phone', 'Two Per Cent', 'A2', 471, 'Three friends, a mountain lake and a phone with no battery. Past simple and past continuous.'),
  story('lu-night-train', 'The Night Train', 'A2', 517, 'A train stops in the snow, and a sock saves the evening. Past simple and past continuous.')
];

type Q = [q: string, right: string, wrong1: string, wrong2: string, explain: string];
const quiz = (id: string, rows: Q[]): TQ[] => rows.map((r, i) => ({ id: `${id}-q${i + 1}`, skill: 'reading', type: 'mcq', q: r[0], options: [r[1], r[2], r[3]], answer: 0, explain: r[4], difficulty: i < 2 ? 1 : i < 4 ? 2 : 3 }));
/** Questions after a story, with feedback. They are practice: no points and no grade. */
export const STORY_QUIZ: Record<string, TQ[]> = {
  'lu-new-school': quiz('lu-new-school', [
    ['What day is it?', 'Monday', 'Friday', 'Sunday', 'The story starts: "It is Monday."'],
    ['Where is Room 12?', 'On the second floor', 'On the first floor', 'Next to the kitchen', 'Timur says: "It is on the second floor."'],
    ['Where is Timur\'s lunch?', 'At home', 'In his bag', 'In Room 12', 'He says his lunch is at home on the table.'],
    ['What does Dana do with the apple?', 'She cuts it in two.', 'She eats all of it.', 'She gives it to the teacher.', 'She cuts it in two: half for Timur and half for her.'],
    ['Why does Dana want two apples tomorrow?', 'One is for Timur.', 'She is very hungry.', 'Her mother wants one.', '"One for me, and one for my friend." Her friend is Timur.']]),
  'lu-lost-cat': quiz('lu-lost-cat', [
    ['What colour is Pushok\'s ear?', 'One ear is black.', 'One ear is grey.', 'Both ears are brown.', 'He is white, with one black ear.'],
    ['What is under the bed?', 'A sock', 'The cat', 'A book', '"There is one old sock, but no cat."'],
    ['Who hears the cat?', 'Mr Kim', 'Arman\'s mother', 'The teacher', 'Mr Kim says: "I can hear a cat."'],
    ['What does Aliya bring from home?', 'A fish', 'A ladder', 'Some milk', 'She comes back with a small fish on a plate. The ladder is Mr Kim\'s.'],
    ['How does the cat get out of the house?', 'Through the kitchen window', 'Through the front door', 'With Mr Kim', 'The kitchen window is open. At the end Arman closes it.']]),
  'lu-market-day': quiz('lu-market-day', [
    ['Why does Madina read the list?', 'Grandfather can\'t find his glasses.', 'Grandfather is at home.', 'The list is in English.', 'He can\'t find his glasses, so Madina reads it.'],
    ['How much are the small apples?', 'Six hundred tenge', 'Eight hundred tenge', 'Nine hundred tenge', 'The big apples are nine hundred, the small apples are six hundred.'],
    ['Why do they buy small apples?', 'They are sweet.', 'They are beautiful.', 'They are red.', '"They are not beautiful, but they are very sweet."'],
    ['What is in the brown bag?', 'A phone and a photo', 'Cakes', 'Eggs and bread', 'There is a phone in it, and a photo of two children.'],
    ['What is the young man\'s job?', 'He makes cakes.', 'He sells phones.', 'He is a teacher.', 'He says about the cakes: "I make these every morning."']]),
  'lu-robot-homework': quiz('lu-robot-homework', [
    ['Why did Kamila use the robot for her homework?', 'She wanted to watch a film.', 'Her teacher told her to.', 'She was ill.', 'She was tired and she wanted to watch a film.'],
    ['Why did the class laugh?', 'There is no sea near her town.', 'Her text was too short.', 'She read very slowly.', 'The nearest sea was more than a thousand kilometres away.'],
    ['Why did Spoon write about a beach?', 'Kamila didn\'t say which town.', 'The robot was broken.', 'Uncle Marat loves the sea.', '"You didn\'t tell me the name of your town. So I chose a town."'],
    ['How did the robot help the second time?', 'It asked her questions.', 'It wrote a better text.', 'It corrected her spelling.', 'Spoon asked questions and Kamila made notes. She wrote the text herself.'],
    ['What does the teacher mean by "Now I can see your town"?', 'Her description is real and clear.', 'He has bought new glasses.', 'He wants to visit the sea.', 'Her own details make the reader imagine the place.']]),
  'lu-mountain-phone': quiz('lu-mountain-phone', [
    ['Why didn\'t Erlan take a paper map?', 'He had a map on his phone.', 'He forgot it on the bus.', 'Maps were too expensive.', 'He had a new phone with a map, so he didn\'t take a paper one.'],
    ['What was Daniyar interested in?', 'Lunch', 'Photos', 'The weather', 'Daniyar was always more interested in lunch.'],
    ['Why was the phone battery empty?', 'Erlan made videos all day.', 'It was very old.', 'It fell into the lake.', '"I\'ve been making videos all day."'],
    ['How did they find the way?', 'They followed the sound of a stream.', 'They phoned Zhanel\'s father.', 'They followed other people.', 'The stream was on the left going up, so it must be on the right going down.'],
    ['Which was the safest thing they did before the trip?', 'They told someone where they were going.', 'They took the early bus.', 'They brought sandwiches.', 'Zhanel\'s father knew the place and the time, and was ready to call for help.']]),
  'lu-night-train': quiz('lu-night-train', [
    ['Where was Sanzhar going?', 'To his aunt in Astana', 'To his parents in Almaty', 'To a concert', 'His aunt lived in Astana, and his parents lived in Almaty.'],
    ['Why did the train stop?', 'There was too much snow.', 'The train was too hot.', 'A passenger was ill.', '"There is too much snow on the line."'],
    ['What was the little boy\'s problem?', 'He was afraid of the dark.', 'He was hungry.', 'He lost his father.', 'He was afraid of the dark, and his toy bear was not there.'],
    ['What did Sanzhar make?', 'A toy from a sock', 'A bear from a scarf', 'Some tea', 'One of the socks had two eyes and a red mouth: Mr Sock.'],
    ['Why does Sanzhar need new socks?', 'The little boy has one of them.', 'It is too cold in Astana.', 'The old woman took them.', 'The little boy was waving with a sock on his hand.']])
};
