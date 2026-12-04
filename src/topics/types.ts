// LEVEL UP · shared schema for Topic lessons/tests and level Mock Tests (A1–C2).
// All content is original LEVEL UP material. It is not official CEFR, Cambridge or IELTS material.
import type { Cefr, Line } from '../assessment';
export type { Cefr, Line };

/** Skill a question gives evidence for. 'use' = Use of English (grammar + vocabulary in context). */
export type TSkill = 'vocab' | 'grammar' | 'reading' | 'listening' | 'use';
/**
 * mcq   – choose one option; answer = index of the correct option.
 * gap   – typed answer; q contains "___"; answer = list of accepted strings (case/punctuation-insensitive).
 * order – build a sentence; words = shuffled word tiles; answer = list of accepted full sentences using exactly those words.
 * error – find the mistake; options = parts copied verbatim from q; answer = index of the wrong part; explain gives the correction.
 */
export type TQType = 'mcq' | 'gap' | 'order' | 'error';
export interface TQ {
  id: string;            // unique across the whole app, e.g. "a1-greet-t3"
  skill: TSkill;
  type: TQType;
  q: string;
  options?: string[];
  words?: string[];
  answer: number | string[];
  explain: string;       // why the answer is right (shown after answering)
  difficulty: 1 | 2 | 3; // within its level: 1 easier, 3 near the next level
  points?: number;       // default 1
}

export interface Topic {
  id: string;            // e.g. "a1-greetings"
  level: Cefr;
  n: number;             // order within the level, from 1
  title: string;
  objective: string;     // "By the end you can …" (can-do statement)
  vocab: { w: string; m: string }[];          // 8–12 items: word/phrase + short meaning or example
  grammar: { title: string; text: string; ex: string[] }; // the grammar point taught in this topic
  examples: string[];    // 3–5 natural example sentences/mini-dialogue lines using the topic language
  practice: TQ[];        // 5–6 learning exercises with feedback (not scored)
  test: {
    reading?: { title: string; text: string };   // used by questions with skill 'reading'
    listening?: { title: string; script: Line[] }; // read aloud by the browser speech engine; used by skill 'listening'
    questions: TQ[];     // 14–16 item pool; each attempt draws TOPIC_TEST_SIZE of them
  };
  task?: { kind: 'writing' | 'speaking'; prompt: string; minWords?: number; checklist: string[] }; // practical application, self-checked
}

export interface MockPart {
  id: string;
  skill: 'use' | 'reading' | 'listening';
  title: string;         // e.g. "Part 2 · Reading: notices and messages"
  instructions: string;
  passage?: string;      // reading text (paragraphs separated by blank lines)
  script?: Line[];       // listening script (played as audio; transcript hidden until submitted)
  questions: TQ[];
}
export interface LevelMock {
  id: string;            // "mock-a1" …
  level: Cefr;
  title: string;
  format: string;        // one line describing how this level's exam is built
  minutes: number;       // for the auto-marked parts
  parts: MockPart[];
  writing: { id: string; title: string; prompt: string; minWords: number; maxWords: number; minutes: number; genre: 'message' | 'opinion' | 'essay' | 'letter' | 'report'; keywords: string[]; criteria: string[] }[];
  speaking: { id: string; title: string; instructions: string; prepSeconds: number; speakSeconds: number; prompts: string[] }[];
}

export const TOPIC_TEST_SIZE = 12;
export const SKILL_NAME: Record<TSkill, string> = { vocab: 'Vocabulary', grammar: 'Grammar', reading: 'Reading', listening: 'Listening', use: 'Use of English' };
