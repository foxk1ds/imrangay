// LEVEL UP Stories: original short graded readers for A1 and A2, written for this project in December 2026 (no third-party text).
// The texts are in public/books/lu-*.txt. They have NOT been reviewed by an English teacher yet: see docs/CONTENT_REVIEW.md.
import type { TQ } from './topics/types';
import type { ReaderBook } from './readers';

const LICENSE = 'Original text written for LEVEL UP with AI help. Free for learners. Not yet reviewed by an English teacher.';
const story = (id: string, title: string, level: 'A1' | 'A2', words: number, about: string): ReaderBook => ({
  id, title, author: 'LEVEL UP Stories', level, category: 'Short story', language: 'English', format: 'text', file: `/books/${id}.txt`, cover: `/covers/v2/${id}.svg`,
  words, year: 2026, about, source: '', license: LICENSE });
export const STORIES: ReaderBook[] = [
  story('lu-new-school', 'The Red Apple', 'A1', 383, 'Dana has her first day at a new school and shares her lunch. Present simple, school words, numbers.'),
  story('lu-lost-cat', 'Where Is Pushok?', 'A1', 403, 'Arman\'s cat is not at home. Rooms, places and prepositions, present simple.'),
  story('lu-market-day', 'Something Sweet', 'A1', 339, 'Madina and her grandfather go to the market. Food, prices, "how much".'),
  story('lu-robot-homework', 'A Robot Called Spoon', 'A2', 488, 'A robot writes Kamila\'s homework, and the class laughs. Past simple, questions, longer dialogues.'),
  story('lu-mountain-phone', 'Two Per Cent', 'A2', 471, 'Three friends, a mountain lake and a phone with no battery. Past simple and past continuous.'),
  story('lu-night-train', 'The Night Train', 'A2', 517, 'A train stops in the snow, and a sock saves the evening. Past simple and past continuous.')
];

// Our own short versions in easy English. Only the plots come from the originals (public domain, authors died more than 70 years
// ago); no modern adaptation was used or copied. The full originals stand in the library at their own levels.
const retold = (id: string, title: string, by: string, level: 'A1' | 'A2' | 'B1', words: number, year: number, about: string): ReaderBook => ({
  id, title: title + ' (easy English)', author: `${by}, retold by LEVEL UP`, level, category: 'Easy classic', language: 'English', format: 'text', file: `/books/${id}.txt`, cover: `/covers/v2/${id}.svg`,
  words, year, about, source: '', license: `Short version of “${title}” by ${by} (public domain), written for LEVEL UP with AI help. Not yet reviewed by an English teacher.` });
export const RETOLD: ReaderBook[] = [
  retold('lu-happy-prince', 'The Happy Prince', 'Oscar Wilde', 'A1', 527, 1888, 'A statue and a small bird help the poor people of a city. A sad and kind story. Present simple.'),
  retold('lu-christmas-carol', 'A Christmas Carol', 'Charles Dickens', 'A2', 713, 1843, 'Three ghosts visit a rich man who loves only money. Past simple and past continuous.'),
  retold('lu-wizard-of-oz', 'The Wizard of Oz', 'L. Frank Baum', 'A2', 787, 1900, 'A storm carries Dorothy and her dog to a strange land. Past simple, requests and lots of dialogue.'),
  retold('lu-treasure-island', 'Treasure Island', 'Robert Louis Stevenson', 'B1', 935, 1883, 'Jim finds a map, and a cheerful cook is not what he seems. Past perfect, reported plans and sea words.'),
  retold('lu-time-machine', 'The Time Machine', 'H. G. Wells', 'B1', 888, 1895, 'A scientist travels to the year 802,701 and returns with two white flowers. Past perfect, opinions and science words.')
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
    ['Why does Sanzhar need new socks?', 'The little boy has one of them.', 'It is too cold in Astana.', 'The old woman took them.', 'The little boy was waving with a sock on his hand.']]),
  'lu-happy-prince': quiz('lu-happy-prince', [
    ['Where is the Happy Prince?', 'High above the city', 'In a small house', 'In Egypt', 'The statue is high above a big city.'],
    ['Why is the Prince crying?', 'He sees poor people.', 'He is cold.', 'He wants more gold.', '"I can see poor people, and I can\'t help them."'],
    ['What does the ill boy want?', 'Oranges', 'Water', 'A red stone', '"He wants oranges, but she has only water."'],
    ['Why does the Swallow stay in the city?', 'The Prince can\'t see now.', 'He likes the snow.', 'His friends are there.', 'After the Prince gives away his eyes, the Swallow says: "I am staying with you."'],
    ['What are the two best things in the city?', 'The broken heart and the dead bird', 'The gold and the blue stones', 'The statue and the sword', 'The angel brings these two things, and God says: "You are right."']]),
  'lu-christmas-carol': quiz('lu-christmas-carol', [
    ['Why was the office cold?', 'Scrooge did not want to buy more coal.', 'The window was broken.', 'Bob forgot to make a fire.', 'Scrooge loved money and did not want to pay for coal.'],
    ['Who was Jacob Marley?', 'Scrooge\'s old partner', 'Scrooge\'s nephew', 'Bob\'s son', 'His old partner, Jacob Marley, died seven years before this story.'],
    ['Why did Belle leave Scrooge?', 'He loved money more than her.', 'He was too poor.', 'He went to another country.', '"You love money more than you love me."'],
    ['What did Scrooge see on the stone?', 'His own name', 'Tiny Tim\'s name', 'Marley\'s name', 'He read the name on the stone: EBENEZER SCROOGE.'],
    ['What is the main idea of the story?', 'People can change and become kind.', 'Rich people are always unhappy.', 'Ghosts are dangerous.', 'Marley says "you can still change", and at the end Scrooge helps other people.']]),
  'lu-wizard-of-oz': quiz('lu-wizard-of-oz', [
    ['How did Dorothy get to the Land of Oz?', 'The wind carried her house.', 'She flew in a balloon.', 'She walked along a road.', 'The wind lifted the house into the sky.'],
    ['What did the Tin Man want?', 'A heart', 'A brain', 'Some oil', '"I would like to have a heart."'],
    ['How did the Wicked Witch die?', 'Dorothy threw water at her.', 'The Lion bit her.', 'The house fell on her.', 'She became smaller and smaller in the water. The house fell on the other witch.'],
    ['Who was the Wizard really?', 'An ordinary man from America', 'A very big head', 'Glinda\'s brother', '"I am not a wizard. I am from America, like Dorothy."'],
    ['"But they had all these things before, didn\'t they?" What does this mean?', 'The friends were already clever, kind and brave.', 'The Wizard gave them old things.', 'They bought these things in the city.', 'On the road the Scarecrow had good ideas, the Tin Man cried for others and the Lion protected his friends.']]),
  'lu-treasure-island': quiz('lu-treasure-island', [
    ['What was in the old sailor\'s packet?', 'A map of an island', 'A black spot', 'Gold coins', 'The doctor and Mr Trelawney opened it and found a map with three red crosses.'],
    ['How did Jim learn about Silver\'s plan?', 'He heard it from inside a barrel.', 'Ben Gunn told him.', 'He read a letter.', 'He climbed inside the barrel to get an apple and heard Silver\'s voice.'],
    ['Why was Ben Gunn on the island?', 'His friends had left him there.', 'His ship had sunk.', 'He was looking for Jim.', 'He had been one of Flint\'s men, and his friends had left him there alone.'],
    ['Why did the doctor give the map to Silver?', 'It was useless by then.', 'He was afraid of him.', 'He had made a copy.', 'Ben Gunn had already moved the treasure to his cave.'],
    ['How does Jim feel about the island at the end?', 'He never wants to go back.', 'He wants to buy it.', 'He misses it.', '"Nothing in the world would take me back to that island."']]),
  'lu-time-machine': quiz('lu-time-machine', [
    ['What happened to the small machine?', 'It disappeared from the table.', 'It broke into pieces.', 'A guest took it home.', 'There was a breath of wind, and it disappeared in front of their eyes.'],
    ['Why were the Eloi like children?', 'Their life had been too safe and easy.', 'They were only five years old.', 'The Morlocks did not let them study.', '"Life had been safe and easy for so long that people had stopped thinking."'],
    ['Why was Weena afraid of the dark?', 'The Morlocks came at night.', 'She could not see well.', 'It was very cold at night.', 'On dark nights the Morlocks came up to catch the Eloi.'],
    ['What does the writer warn us about?', 'A society where people live in two separate worlds', 'Machines that can think', 'Long journeys without food', 'The rich and the workers had lived apart for so long that they became two kinds of human.'],
    ['Why does the narrator keep the flowers?', 'They show that people can still be kind.', 'They are very expensive.', 'He wants to grow more of them.', 'They remind him that people could still be kind to each other.']])
};
