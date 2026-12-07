// Shorter level Mock Tests (after a teacher review: the full forms took too long).
// Items listed here stay in the level files (for future alternative forms) but are not shown in the current form.
// Removed first: repeated checks of the same rule (e.g. two "to be" gaps, two passive-belief transformations across
// levels), duplicate detail questions on the same sign/recording, and the easiest items in long sets. Gapped texts
// (cloze passages) are kept whole so the numbered gaps still match the text.
export interface MockTrim { drop: string[]; writing?: string[]; speaking?: string[]; minutes: number }
export const MOCK_TRIM: Record<string, MockTrim> = {
  'mock-a1': { minutes: 30, writing: ['mock-a1-w2'],
    drop: ['p1-1', 'p1-4', 'p1-5', 'p1-9', 'p1-11', 'p1-13', 'p2-2', 'p2-6', 'p3-1', 'p3-3', 'p3-5', 'p4-3', 'p4-5', 'p5-2', 'p5-4', 'p5-5'] },
  'mock-a2': { minutes: 40, speaking: ['mock-a2-s3'],
    drop: ['p1-2', 'p1-5', 'p1-9', 'p1-10', 'p2-2', 'p2-4', 'p3-1', 'p3-4', 'p4-1', 'p4-4', 'p5-2', 'p5-6', 'p6-2', 'p6-4'] },
  'mock-b1': { minutes: 45, writing: ['mock-b1-w2'], speaking: ['mock-b1-s3'],
    drop: ['p2-4', 'p2-5', 'p3-2', 'p3-3', 'p4-4', 'p5-1', 'p6-1', 'p6-6'] },
  'mock-b2': { minutes: 55,
    drop: ['use2-2', 'use3-4', 'read-1', 'read-6'] },
  'mock-c1': { minutes: 80,
    drop: ['wordform-6', 'kwt-3', 'colloc-3', 'reading-1', 'reading-6'] },
  'mock-c2': { minutes: 85,
    drop: ['use-3', 'use-7', 'use-10', 'use-13', 'read-6'] }
};
