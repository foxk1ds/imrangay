// LEVEL UP Speaking · the conversation state machine (one source of truth for the status the learner sees). Pure, tested.
// ready → listening → (end of turn) thinking → speaking → listening … ; the learner can talk over the partner (barge-in):
// speaking + speechStart → listening, and the voice is cut at once. stop → processing (analysis) → completed.
export type Phase = 'ready' | 'listening' | 'thinking' | 'speaking' | 'processing' | 'completed' | 'error';
export type Ev = { type: 'start' } | { type: 'speechStart' } | { type: 'turnEnd' } | { type: 'reply' } | { type: 'voiceEnd' } | { type: 'stop' } | { type: 'analysed' } | { type: 'fail'; why: string } | { type: 'reset' };
export interface Machine { phase: Phase; bargeIns: number; turns: number; why: string }
export const initial: Machine = { phase: 'ready', bargeIns: 0, turns: 0, why: '' };
export function step(m: Machine, e: Ev): Machine {
  switch (e.type) {
    case 'reset': return initial;
    case 'fail': return { ...m, phase: 'error', why: e.why };
    case 'stop': return m.phase === 'completed' || m.phase === 'ready' ? m : { ...m, phase: 'processing' };
    case 'analysed': return m.phase === 'processing' ? { ...m, phase: 'completed' } : m;
  }
  switch (m.phase) {
    case 'ready': return e.type === 'start' ? { ...m, phase: 'speaking' } : m; // the partner opens the conversation
    case 'speaking':
      if (e.type === 'speechStart') return { ...m, phase: 'listening', bargeIns: m.bargeIns + 1 }; // barge-in
      if (e.type === 'voiceEnd') return { ...m, phase: 'listening' };
      return m;
    case 'listening': return e.type === 'turnEnd' ? { ...m, phase: 'thinking', turns: m.turns + 1 } : m;
    case 'thinking': return e.type === 'reply' ? { ...m, phase: 'speaking' } : m;
    case 'error': return e.type === 'start' ? { ...m, phase: 'speaking', why: '' } : m;
    default: return m;
  }
}
export const LABEL: Record<Phase, string> = { ready: 'Ready', listening: 'Listening now', thinking: 'Thinking', speaking: 'Partner is speaking', processing: 'Processing', completed: 'Completed', error: 'Error' };
