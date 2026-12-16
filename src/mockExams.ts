// =============================================================================
// LEVEL UP · Mock exams (IELTS-inspired practice, not official IELTS material).
// All passages, recordings (scripts read by the browser's speech engine), prompts
// and questions are original LEVEL UP content written in 2026.
// =============================================================================
import type { Cefr, Line, WritingTask } from './assessment';

export type MQType = 'mcq' | 'tfng' | 'heading' | 'match' | 'gap';
export interface MQ {
  id: string; type: MQType; q: string; options?: string[]; answer: number | string[];
  explain: string; sub: string; words?: number; // max words for gap answers
}
export interface MSection { id: string; title: string; instructions: string; passage?: string; paragraphs?: { label: string; text: string }[]; script?: Line[]; questions: MQ[] }
export interface MockExam {
  id: string; skill: 'reading' | 'listening' | 'writing' | 'speaking'; module: 'Academic' | 'General Training' | 'Both';
  title: string; target: [Cefr, Cefr]; minutes: number; summary: string;
  sections?: MSection[]; writing?: WritingTask[]; speaking?: SpeakingPart[];
  // raw-score bands → estimated CEFR for this exam (expert judgement, not calibrated)
  bands?: { min: number; level: Cefr | 'below' }[];
}
export interface SpeakingPart { id: string; title: string; instructions: string; prepSeconds: number; speakSeconds: number; prompts: { q: string; followUps: string[] }[]; cueCard?: { topic: string; points: string[] } }
export { ACADEMIC_READING, GT_READING, LISTENING_TEST, WRITING_ACADEMIC, WRITING_GENERAL, SPEAKING_TEST, ACADEMIC_READING_2, LISTENING_TEST_2, WRITING_ADVANCED, SPEAKING_ADVANCED, MOCK_EXAMS, SPEAKING_CRITERIA, SPEAKING_HINT } from './mockExamsData';

export function questionsOf(e: MockExam) { return (e.sections || []).flatMap(s => s.questions); }
export function bandFor(e: MockExam, score: number): Cefr | 'below' | null {
  if (!e.bands) return null;
  for (const b of e.bands) if (score >= b.min) return b.level;
  return 'below';
}
