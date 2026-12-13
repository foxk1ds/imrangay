// LEVEL UP Library: Books by English Level: a reading and study plan for 2026–27, sorted by CEFR level.
// Only titles, levels and the weekly plan are stored here — not the books themselves.
export type BookLevel = 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type BookKind = 'Grammar' | 'Vocabulary' | 'Grammar & vocabulary' | 'Exam practice' | 'Common mistakes' | 'Prepositions';
export interface Book {
  id: string; title: string; level: BookLevel; band: string; kind: BookKind; author?: string; publisher?: string;
  units: number; unitLabel: string; grade: string; about: string;
  plan: string[]; // 32 weekly targets: Sep w1–4, Oct w1–4, … Apr w1–4 (the unit to reach by the end of that week)
}
export const PLAN_MONTHS = ['September', 'October', 'November', 'December', 'January', 'February', 'March', 'April'];
export const PLAN_STAGES = [{ name: 'Stage 1', from: 0, to: 2 }, { name: 'Stage 2', from: 3, to: 4 }, { name: 'Stage 3', from: 5, to: 7 }];

const E = '';
// helper: build a 32-week plan from [startIndex, values...]
function plan(start: number, values: (string | number)[]): string[] {
  const p: string[] = Array(32).fill(E);
  values.forEach((v, i) => { if (start + i < 32 && v !== '' && v !== null) p[start + i] = String(v); });
  return p;
}

export const BOOKS: Book[] = [
  // ---------- A2 ----------
  { id: 'how-english-works', title: 'How English Works', level: 'A2', band: 'A2–B1', kind: 'Grammar', author: 'Michael Swan, Catherine Walter', publisher: 'Oxford University Press',
    units: 300, unitLabel: 'pages', grade: 'Grade 7',
    about: 'A grammar practice book that explains how the main structures of English work and gives short exercises to check each point. A good first book to build a solid base.',
    plan: plan(0, ['1-25', 50, 75, 100, 125, 150, 175, 200, 225, 250, 275, 300]) },
  { id: 'test-your-prepositions', title: 'Test Your Prepositions', level: 'A2', band: 'A2', kind: 'Prepositions', author: 'Peter Watcyn-Jones', publisher: 'Pearson',
    units: 50, unitLabel: 'tests', grade: 'Grade 7',
    about: 'Short tests on prepositions of place, time and movement, and on common verb + preposition combinations.',
    plan: plan(4, ['1-10', 25, 40, 50]) },
  { id: 'vocab-in-use-a2b1', title: 'Vocabulary in Use (A2–B1)', level: 'A2', band: 'A2–B1', kind: 'Vocabulary', publisher: 'Cambridge University Press',
    units: 100, unitLabel: 'units', grade: 'Grade 7',
    about: 'Two-page units on everyday topics: one page presents the words, the next page practises them. Builds the core vocabulary for B1.',
    plan: plan(7, ['1-20', 40, 60, 80, 100]) },
  // ---------- B1 ----------
  { id: 'grammar-in-use-b1', title: 'Grammar in Use (B1)', level: 'B1', band: 'B1', kind: 'Grammar', author: 'Raymond Murphy', publisher: 'Cambridge University Press',
    units: 145, unitLabel: 'units', grade: 'Grade 7',
    about: 'The classic self-study grammar: each unit has a clear explanation on the left page and exercises on the right page.',
    plan: plan(12, ['1-15', 25, 35, 45, 55, 65, 75, 85, 95, 105, 115, 125, 135, 145]) },
  { id: 'language-practice-b1', title: 'Language Practice (B1)', level: 'B1', band: 'B1', kind: 'Grammar & vocabulary', author: 'Michael Vince', publisher: 'Macmillan',
    units: 67, unitLabel: 'units', grade: 'Grade 7',
    about: 'Grammar and vocabulary practice organised by topic, with regular revision and test units.',
    plan: plan(12, ['1-5', 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 67]) },
  { id: 'collocations-in-use-b1', title: 'Collocations in Use (B1)', level: 'B1', band: 'B1', kind: 'Vocabulary', author: 'Michael McCarthy, Felicity O\'Dell', publisher: 'Cambridge University Press',
    units: 60, unitLabel: 'units', grade: 'Grade 7',
    about: 'Teaches which words naturally go together — make a decision, heavy rain — so your English sounds natural.',
    plan: plan(12, ['1-4', 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 60]) },
  { id: 'common-mistakes-pet', title: 'Common Mistakes at PET', level: 'B1', band: 'B1', kind: 'Common mistakes', publisher: 'Cambridge University Press',
    units: 30, unitLabel: 'units', grade: 'Grade 7',
    about: 'Focuses on the mistakes B1 learners make most often and shows how to avoid them in the exam.',
    plan: plan(26, ['1-10', 20, 30]) },
  // ---------- B2 ----------
  { id: 'language-practice-b2', title: 'Language Practice (B2)', level: 'B2', band: 'B2', kind: 'Grammar & vocabulary', author: 'Michael Vince', publisher: 'Macmillan',
    units: 49, unitLabel: 'units', grade: 'Grade 8',
    about: 'Upper-intermediate grammar and vocabulary practice with exam-style tasks and progress tests.',
    plan: plan(0, ['1-3', 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 49]) },
  { id: 'use-of-english-b2-1', title: 'B2 Use of English 1', level: 'B2', band: 'B2', kind: 'Exam practice', publisher: 'Express Publishing',
    units: 12, unitLabel: 'tests', grade: 'Grade 8',
    about: 'Practice tests for the Use of English part of B2 exams: multiple-choice cloze, open cloze, word formation and key word transformations.',
    plan: plan(8, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) },
  { id: 'use-of-english-b2-2', title: 'B2 Use of English 2', level: 'B2', band: 'B2', kind: 'Exam practice', publisher: 'Express Publishing',
    units: 12, unitLabel: 'tests', grade: 'Grade 8',
    about: 'A second set of Use of English practice tests at B2, for the final stage of preparation.',
    plan: plan(20, [1, 3, 5, 7, 9, 11, 12]) },
  { id: 'vocab-in-use-b2', title: 'Vocabulary in Use (B2)', level: 'B2', band: 'B2', kind: 'Vocabulary', author: 'Michael McCarthy, Felicity O\'Dell', publisher: 'Cambridge University Press',
    units: 101, unitLabel: 'units', grade: 'Grade 8',
    about: 'Upper-intermediate topic vocabulary, phrasal verbs, idioms and word formation in two-page units.',
    plan: plan(4, ['1-4', 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 60, 68, 76, 84, 92, 100]) },
  { id: 'academic-vocab-in-use', title: 'Academic Vocabulary in Use', level: 'B2', band: 'B2–C1', kind: 'Vocabulary', author: 'Michael McCarthy, Felicity O\'Dell', publisher: 'Cambridge University Press',
    units: 50, unitLabel: 'units', grade: 'Grade 8',
    about: 'The vocabulary of academic texts and essays: describing data, giving opinions, linking arguments.',
    plan: plan(20, [3, 6, 9, 15, 24, 33, 42, 50]) },
  { id: 'common-mistakes-fce', title: 'Common Mistakes at FCE', level: 'B2', band: 'B2', kind: 'Common mistakes', publisher: 'Cambridge University Press',
    units: 30, unitLabel: 'units', grade: 'Grade 8',
    about: 'The most frequent B2 errors in grammar, vocabulary and spelling, with practice to fix them.',
    plan: plan(23, [1, 5, 10, 15, 25, 30]) },
  { id: 'b2-exam-trainer', title: 'B2 Exam Trainer', level: 'B2', band: 'B2', kind: 'Exam practice', publisher: 'Cambridge University Press',
    units: 6, unitLabel: 'tests', grade: 'Grade 8',
    about: 'Full practice tests for a B2 exam with guidance on each part of the exam.',
    plan: plan(23, [1, 2, 3, 4, 5, 6]) },
  // ---------- C1 ----------
  { id: 'language-practice-c1', title: 'Language Practice (C1)', level: 'C1', band: 'C1', kind: 'Grammar & vocabulary', author: 'Michael Vince', publisher: 'Macmillan',
    units: 54, unitLabel: 'units', grade: 'Grade 9',
    about: 'Advanced grammar and vocabulary practice, with exam-style tasks for C1.',
    plan: plan(0, ['1-2', 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54]) },
  { id: 'vocab-in-use-c1', title: 'Vocabulary in Use (C1)', level: 'C1', band: 'C1', kind: 'Vocabulary', author: 'Felicity O\'Dell, Michael McCarthy', publisher: 'Cambridge University Press',
    units: 101, unitLabel: 'units', grade: 'Grade 9',
    about: 'Advanced vocabulary for work, study and opinion, including idioms, collocations and register.',
    plan: plan(0, ['1-3', 6, 9, 12, 15, 18, 21, 24, 30, 36, 42, 46, 50, 54, 56, 58, 66, 72, 78, 84, 86, 88, 90, 92, 94, 96, 98, 101]) },
  { id: 'grammar-in-use-c1', title: 'Grammar in Use (C1)', level: 'C1', band: 'C1', kind: 'Grammar', author: 'Martin Hewings', publisher: 'Cambridge University Press',
    units: 105, unitLabel: 'units', grade: 'Grade 9',
    about: 'Advanced grammar with explanations and practice: complex structures, emphasis, reporting and more.',
    plan: plan(0, ['1-3', 6, 9, 12, 15, 18, 21, 24, 30, 36, 42, 46, 50, 54, 56, 58, 66, 72, 78, 84, 86, 88, 90, 92, 94, 96, 98, 101, 105]) },
  { id: 'collocations-in-use-c1', title: 'Collocations in Use (C1)', level: 'C1', band: 'C1', kind: 'Vocabulary', author: 'Felicity O\'Dell, Michael McCarthy', publisher: 'Cambridge University Press',
    units: 60, unitLabel: 'units', grade: 'Grade 9',
    about: 'Advanced collocations for writing and speaking, grouped by topic and function.',
    plan: plan(12, ['1-3', 5, 7, 9, 12, 20, 28, 36, 42, 46, 50, 54, 60]) },
  { id: 'idioms-in-use-c1', title: 'Idioms in Use (C1)', level: 'C1', band: 'C1', kind: 'Vocabulary', author: 'Felicity O\'Dell, Michael McCarthy', publisher: 'Cambridge University Press',
    units: 60, unitLabel: 'units', grade: 'Grades 10–12',
    about: 'Idioms explained by topic and meaning, with practice in using them naturally.',
    plan: plan(0, ['1-2', 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 60]) },
  { id: 'common-mistakes-ielts', title: 'Common Mistakes at IELTS', level: 'C1', band: 'B2–C1', kind: 'Common mistakes', publisher: 'Cambridge University Press',
    units: 30, unitLabel: 'units', grade: 'Grade 9',
    about: 'Typical errors in IELTS writing and speaking and how to correct them.',
    plan: plan(25, ['1-5', 15, 25, 30]) },
  { id: 'c1-trainer-2', title: 'C1 Trainer 2', level: 'C1', band: 'C1', kind: 'Exam practice', publisher: 'Cambridge University Press',
    units: 6, unitLabel: 'tests', grade: 'Grade 9',
    about: 'Practice tests for a C1 exam with tips and guided tasks for each paper.',
    plan: plan(20, [1, 2, 3, 4, 5, E, E, E, 6]) },
  { id: 'ielts-trainer-2', title: 'IELTS Trainer 2', level: 'C1', band: 'B2–C1', kind: 'Exam practice', publisher: 'Cambridge University Press',
    units: 6, unitLabel: 'tests', grade: 'Grades 10–12',
    about: 'Six IELTS practice tests, the first ones with step-by-step guidance.',
    plan: plan(17, [1, E, 2, E, 3, E, 4, E, 5, E, 6]) },
  // ---------- C2 ----------
  { id: 'c2-grammar-vocab-booster', title: 'C2 Grammar & Vocabulary Booster', level: 'C2', band: 'C2', kind: 'Grammar & vocabulary',
    units: 14, unitLabel: 'units', grade: 'Grades 10–12',
    about: 'Proficiency-level grammar and vocabulary units, one unit every two weeks.',
    plan: plan(2, [2, E, 3, E, 4, E, 5, E, 6, E, 7, E, 8, E, 9, E, 10, E, 11, E, 12, E, 13, E, 14]) },
  { id: 'c2-testbuilder', title: 'C2 Testbuilder', level: 'C2', band: 'C2', kind: 'Exam practice', author: 'Mark Harrison', publisher: 'Macmillan',
    units: 4, unitLabel: 'tests', grade: 'Grades 10–12',
    about: 'Proficiency practice tests with notes that explain how to approach each task type.',
    plan: plan(1, [1, E, 2, E, 3, E, 4]) },
  { id: 'c2-practice-tests', title: 'C2 Practice Tests', level: 'C2', band: 'C2', kind: 'Exam practice', author: 'Mark Harrison', publisher: 'Oxford University Press',
    units: 4, unitLabel: 'tests', grade: 'Grades 10–12',
    about: 'Full Proficiency practice tests for the final stage of exam preparation.',
    plan: plan(9, [1, E, 2, E, 3, E, 4]) },
  { id: 'common-mistakes-proficiency', title: 'Common Mistakes at Proficiency', level: 'C2', band: 'C2', kind: 'Common mistakes', publisher: 'Cambridge University Press',
    units: 30, unitLabel: 'units', grade: 'Grades 10–12',
    about: 'The errors even very advanced learners still make, with practice to remove them.',
    plan: plan(20, ['1-4', 8, 12, 16, 20, 24, 28, 30]) }
];

// Current plan week (0–31) for a date in the 2026–27 academic year; -1 before September, 32 after April.
export function planWeek(d: Date): number {
  const y = d.getFullYear(), m = d.getMonth();
  const idx = m >= 8 ? m - 8 : m + 4; // Sep=0 … Aug=11
  const academicStart = m >= 8 ? y : y - 1;
  if (academicStart < 2026) return -1;
  if (academicStart > 2026 || idx > 7) return 32;
  return idx * 4 + Math.min(3, Math.floor((d.getDate() - 1) / 7));
}
// The unit to reach by the end of week w (the last non-empty target at or before w).
export function targetAt(b: Book, w: number): number {
  let t = 0;
  for (let i = 0; i <= Math.min(w, 31); i++) if (b.plan[i]) t = parseInt(b.plan[i].split('-').pop() || '0', 10) || t;
  return t;
}
