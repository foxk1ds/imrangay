// LEVEL UP Speaking · the built-in practice partner. It works without any AI service and without any key, and the screen always
// says so ("built-in partner, not AI"). It follows the missions of a situation, the IELTS format or a topic chain, reacts to a few
// signals in the learner's answer (too short, "I don't know", a reason given), never asks the same question twice and adapts the
// wording to the CEFR level. When the server's AI model is available, api/speaking.js replaces it (same interface: next(turns)).
import { bandOf, IELTS_CUE, IELTS_P1, type Cefr, type Scenario } from './data';
import { missionsDone, words, type Turn } from './analysis';

export interface PartnerStep { text: string; done?: boolean; phase?: string; prep?: number; speak?: number; card?: { topic: string; points: string[] } }
const pick = <T,>(a: T[], seed: number) => a[Math.abs(seed) % a.length];
const STUCK = /\b(i don'?t know|no idea|i can'?t|what\??$|sorry\??$|pardon|repeat|again|не знаю|білмеймін)\b/i;
type BandId = 'A' | 'B' | 'C';
const ACK: Record<BandId, string[]> = {
  A: ['OK.', 'Good.', 'Thank you.', 'Nice.', 'I see.', 'Great.', 'Oh, really?', 'Good answer.', 'That is interesting.', 'Cool.', 'I understand.', 'Very nice.'],
  B: ['I see.', 'That makes sense.', 'Interesting.', 'Thanks for explaining.', 'Oh, I didn\'t expect that.', 'Good point.', 'I like that answer.', 'That\'s good to know.', 'I can imagine that.', 'Got it.', 'That\'s a nice example.', 'Fair enough.'],
  C: ['That\'s a fair point.', 'Interesting perspective.', 'I see what you mean.', 'That\'s quite a nuanced view.', 'Fair enough.', 'I hadn\'t thought of it that way.', 'That\'s worth thinking about.', 'You put that well.', 'I can see the logic in that.', 'That raises an interesting question.', 'Point taken.', 'That\'s a thoughtful answer.']
};
const KIND: Record<BandId, string[]> = {
  A: ['Oh, that is hard.', 'I am sorry to hear that.'], B: ['That sounds hard.', 'I\'m sorry to hear that.'], C: ['That does sound tough.', 'I\'m sorry it was like that.']
};
const HAPPY: Record<BandId, string[]> = {
  A: ['That is great!', 'That sounds fun!'], B: ['That sounds great!', 'How nice!'], C: ['That sounds wonderful.', 'I can hear your enthusiasm.']
};
const DEEPER: Record<BandId, string[]> = {
  A: ['Why?', 'Can you tell me more?', 'Can you give me an example?'],
  B: ['Why is that?', 'Could you give me an example?', 'Can you tell me a little more about that?'],
  C: ['What would someone who disagrees with you say?', 'Do you think that will change in the future?', 'Could you give me a concrete example?']
};
/** Takes the next line that was not used in this session; when all were used, the one used longest ago (never the last one). */
function fresh(list: string[], used: string[], seed: number): string {
  const free = list.filter(x => !used.includes(x)), x = free.length ? pick(free, seed) : list.reduce((a, b) => (used.lastIndexOf(b) < used.lastIndexOf(a) ? b : a));
  used.push(x); return x;
}
const SAD = /\b(sad|difficult|hard|terrible|awful|boring|tired|angry|afraid|scared|ill|sick|worst|failed|lost|died|problems?|unfortunately|stress\w*)\b/i;
const GLAD = /\b(love|loved|great|amazing|wonderful|fantastic|happy|fun|exciting|best|won|enjoy|enjoyed)\b/i;
const NEGATED = /\b(not|never|no|don'?t|doesn'?t|didn'?t|isn'?t|wasn'?t|without)\b/i;
const YOU = /\b(what|how) about you\b|\band you\s*\??$|\bdo you (like|have|think|play|want)\b[^?]*\?/i;
/** A question about the very thing the learner named: "I like football because…" → "What do you like most about football?" */
export function aboutIt(text: string): string | null {
  const stop = String.raw`(?=\s+(?:because|and|but|so|when|in|on|at|with|after|before|every|very|a lot|too|most|more|since|as|or|if|for|to|of|from|about|than|that|which)\b|\s*[.,!?;]|\s*$)`;
  const m = new RegExp(String.raw`\bI\s+(?:really\s+|also\s+|usually\s+|often\s+)?(like|love|enjoy|play|went to)\s+((?:the\s+)?[a-z]+(?:\s+[a-z]+)?)` + stop, 'i').exec(text.trim());
  if (!m || NEGATED.test(text.slice(0, m.index + m[0].length))) return null;
  const x = m[2].toLowerCase(); if (/^(it|them|this|that|these|those|him|her|you|to|a|an|my|your|his|their|our|very|all|both|not)\b/.test(x)) return null;
  const v = m[1].toLowerCase(); return v === 'play' ? `How often do you play ${x}?` : v === 'went to' ? `What was the best part of your visit to ${x}?` : `What do you like most about ${x}?`;
}
const TOPICS: Record<'A' | 'B' | 'C', { topic: string; qs: string[] }[]> = {
  A: [{ topic: 'Your day', qs: ['What time do you get up?', 'What do you have for breakfast?', 'How do you go to school?', 'What do you do after school?', 'What is your favourite day of the week?'] },
      { topic: 'Family and friends', qs: ['Do you have any brothers or sisters?', 'Who is your best friend?', 'What do you do together?', 'Where does your family live?', 'What do you do at the weekend with your family?'] },
      { topic: 'Food', qs: ['What is your favourite food?', 'Can you cook?', 'What do you usually eat for lunch?', 'Do you like sweets?', 'What did you eat yesterday?'] }],
  B: [{ topic: 'Learning', qs: ['What do you find most interesting about learning English?', 'How do you usually prepare for an exam?', 'Have you ever learnt something online?', 'What is the hardest subject for you and why?', 'If you could learn any skill, what would it be?'] },
      { topic: 'Travel', qs: ['What is the best trip you have ever had?', 'Do you prefer the mountains or the sea?', 'What would you show a tourist in your town?', 'How do you usually plan a trip?', 'Where would you like to go next and why?'] },
      { topic: 'Technology', qs: ['How has your phone changed the way you spend your free time?', 'Which apps do you use most?', 'Do you think teenagers spend too much time online?', 'What technology would you like to have in the future?', 'Have you ever had a problem because of technology?'] }],
  C: [{ topic: 'Education', qs: ['Should schools focus more on exams or on practical skills?', 'How might artificial intelligence change the role of teachers?', 'Is it fair to judge students mainly by test results?', 'What makes a teacher truly memorable?', 'Should university education be free for everyone?'] },
      { topic: 'Society', qs: ['Are cities becoming better or worse places to live?', 'How much responsibility do individuals have for climate change?', 'Is social media bringing people together or dividing them?', 'What does success mean to your generation?', 'Should young people be more involved in politics?'] }]
};

/** Partner for free conversation: a topic chain with reactions and follow-ups. */
export function conversationPartner(level: Cefr, seed = Date.now()) {
  const b = bandOf(level), topic = pick(TOPICS[b], seed), asked = new Set<string>();
  const used: string[] = []; let q = 0, followed = 0, more = 0, told = false;
  return {
    topic: topic.topic,
    open(): PartnerStep { const t = topic.qs[0]; asked.add(t); q = 1; return { text: `${b === 'A' ? 'Hello!' : 'Hi there!'} Let's talk about ${topic.topic.toLowerCase()}. ${t}` }; },
    next(turns: Turn[], maxTurns = 10): PartnerStep {
      const last = [...turns].reverse().find(t => t.who === 'me'), text = last ? last.text : '', n = words(text).length;
      const nq = topic.qs.find(x => !asked.has(x));
      if (turns.filter(t => t.who === 'me').length >= maxTurns) return { text: b === 'A' ? 'Thank you! That was great. Goodbye!' : 'Thanks, I really enjoyed our chat. Let\'s look at your results.', done: true };
      if (last && STUCK.test(text)) return { text: b === 'A' ? `No problem. For example: "I like…" or "I don't like…". ${[...asked].pop()}` : `That's fine, take your time. You could start with "I'm not sure, but I think…". ${[...asked].pop()}` };
      const ask = (x: string) => { asked.add(x); return x; };
      if (YOU.test(text) && !told && nq) { told = true; q++; return { text: `${b === 'A' ? 'I am a practice program, so I have no stories. I want to hear about you!' : 'I\'m only a practice partner, a program, so your story is more interesting!'} ${ask(nq)}` }; }
      // the reaction fits the answer: kind about a problem, glad about good news, neutral otherwise
      const mood = SAD.test(text) && !NEGATED.test(text) ? KIND[b] : GLAD.test(text) && !NEGATED.test(text) ? HAPPY[b] : null;
      const react = () => (mood && mood.some(x => !used.includes(x)) ? fresh(mood, used, seed) : fresh(ACK[b], used, seed + q + followed));
      const it = aboutIt(text);
      if (it && !asked.has(it) && followed < 3) { followed++; return { text: `${react()} ${ask(it)}` }; }
      const limit = b === 'A' ? 6 : b === 'B' ? 12 : 18;
      if (n < 4 && more < 1 && n > 0) { more++; return { text: b === 'A' ? 'Can you say a little more?' : 'Could you say a little more about that?' }; }
      if (n >= 4 && /\b(went|yesterday|last (?:week|month|year|summer|winter|weekend))\b/i.test(text) && !/\bit was\b/i.test(text) && followed < 3 && !asked.has('How was it?')) { followed++; return { text: `${react()} ${ask('How was it?')}` }; }
      if (n >= 4 && n < limit && followed < 3) {
        const d = DEEPER[b].find(x => !asked.has(x) && !(/^why/i.test(x) && /\b(because|since|so that)\b/i.test(text)));
        if (d) { followed++; return { text: `${react()} ${ask(d)}` }; }
      }
      if (!nq) return { text: b === 'A' ? 'Thank you! That was a good talk. Goodbye!' : 'Thanks, I really enjoyed our chat. Let\'s look at your results.', done: true };
      q++; return { text: `${react()} ${ask(nq)}` };
    }
  };
}

/** Partner for a real-life situation: plays the AI role and walks through the missions in a natural order. */
export function situationPartner(sc: Scenario, level: Cefr) {
  const easy = bandOf(level) === 'A', asked = new Set<string>(), used: string[] = []; let helped = 0;
  return {
    open(): PartnerStep { return { text: easy && sc.openerEasy ? sc.openerEasy : sc.opener }; },
    next(turns: Turn[]): PartnerStep {
      const state = missionsDone(sc, turns), left = sc.missions.filter(m => !state.find(s => s.id === m.id)!.done);
      const last = [...turns].reverse().find(t => t.who === 'me');
      if (!left.length || turns.filter(t => t.who === 'me').length >= sc.missions.length * 3) return { text: sc.close, done: true };
      if (last && (STUCK.test(last.text) || words(last.text).length < 2) && helped < 3) {
        helped++; const m = left[0], idx = sc.missions.indexOf(m);
        return { text: `${easy ? 'No problem.' : 'Take your time.'} You could say: "${sc.phrases[idx] || sc.phrases[0]}"` };
      }
      const m = left.find(x => !asked.has(x.id)) || left[0]; asked.add(m.id);
      return { text: `${fresh(ACK[bandOf(level)], used, turns.length)} ${easy && m.askEasy ? m.askEasy : m.ask}` };
    }
  };
}

/** IELTS-format examiner: Part 1 interview, Part 2 long turn (1 min preparation, up to 2 min), Part 3 discussion. */
export function ieltsExaminer(level: Cefr, seed = Date.now(), only?: 1 | 2 | 3) {
  const topics = Object.keys(IELTS_P1), t1 = pick(topics, seed), t2 = pick(topics.filter(t => t !== t1), seed + 3);
  const p1 = [...IELTS_P1[t1].slice(0, 3), ...IELTS_P1[t2].slice(0, 2)], card = pick(IELTS_CUE, seed + 7);
  const plan: PartnerStep[] = [];
  if (!only || only === 1) { plan.push({ text: `Good morning. In this first part I'd like to ask you some questions about yourself. Let's talk about ${t1.toLowerCase()}. ${p1[0]}`, phase: 'Part 1' }); for (const q of p1.slice(1)) plan.push({ text: q === p1[3] ? `Now let's talk about ${t2.toLowerCase()}. ${q}` : q, phase: 'Part 1' }); }
  if (!only || only === 2) plan.push({ text: `Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. You have one minute to prepare. ${card.topic}`, phase: 'Part 2', prep: 60, speak: 120, card: { topic: card.topic, points: card.points } }, { text: 'Thank you. Would you like to add anything else?', phase: 'Part 2' });
  if (!only || only === 3) { plan.push({ text: `We've been talking about ${card.topic.replace(/^Describe /, '').replace(/\.$/, '')}. I'd like to discuss some more general questions related to this. ${card.part3[0]}`, phase: 'Part 3' }); for (const q of card.part3.slice(1)) plan.push({ text: q, phase: 'Part 3' }); }
  let i = 0, probes = 0;
  return {
    card, plan,
    open(): PartnerStep { i = 1; return plan[0]; },
    next(turns: Turn[]): PartnerStep {
      const last = [...turns].reverse().find(t => t.who === 'me'), n = last ? words(last.text).length : 0, cur = plan[i - 1];
      // the examiner probes a short Part 3 answer once or twice, as in the real test
      if (cur && cur.phase === 'Part 3' && n > 0 && n < (bandOf(level) === 'C' ? 30 : 18) && probes < 2) { probes++; return { text: pick(['Why do you think that is?', 'Can you give an example?', 'Do you think everyone would agree with that?'], seed + i), phase: 'Part 3' }; }
      if (i >= plan.length) return { text: 'Thank you. That is the end of the speaking test.', done: true, phase: 'End' };
      return plan[i++];
    }
  };
}
