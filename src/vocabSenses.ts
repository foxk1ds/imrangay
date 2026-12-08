// LEVEL UP · words with more than one meaning at different CEFR levels.
// Each meaning has its own level and context cues that are looked for in the same sentence.
// A word counts only when exactly one meaning matches; otherwise it is reported as "meaning unclear"
// and left out of the level count, so it can never add a wrong level.
import type { Cefr } from './assessment';

export interface Sense { level: Cefr; meaning: string; cues: RegExp[] }
export interface SenseWord { word: string; senses: Sense[] }

const any = (words: string) => new RegExp('\\b(?:' + words + ')\\b', 'i');

export const SENSE_WORDS: SenseWord[] = [
  { word: 'reservation', senses: [
    { level: 'A2', meaning: 'a booking', cues: [any("hotel|restaurant|table|room|rooms|flight|ticket|tickets|book|booked|booking|cancel|cancelled|canceled|confirm|confirmed|online|tonight|for two|for three|for four|under the name|made a|make a")] },
    { level: 'C2', meaning: 'doubts', cues: [/\breservations?\s+(?:about|over|regarding|concerning)\b/i, /\bwithout\s+(?:any\s+)?reservations?\b/i, /\b(?:serious|strong|deep|grave|real|certain|major)\s+reservations\b/i, /\bexpress(?:ed|es|ing)?\s+(?:\w+\s+)?reservations\b/i] }
  ] },
  { word: 'address', senses: [
    { level: 'A1', meaning: 'where you live', cues: [any("email|e-mail|home|postal|street|postcode|write down|what's your|what is your|new address|my address|your address|address book|live at|lives at")] },
    { level: 'C1', meaning: 'deal with a problem', cues: [/\baddress(?:es|ed|ing)?\s+(?:the\s+|this\s+|these\s+|that\s+|those\s+|an?\s+|our\s+|their\s+|its\s+|such\s+)?(?:\w+\s+){0,2}(?:issue|issues|problem|problems|concern|concerns|question|questions|challenge|challenges|need|needs|gap|inequality|causes?)\b/i] }
  ] },
  { word: 'bill', senses: [
    { level: 'A2', meaning: 'money you must pay', cues: [any("pay|paid|paying|electricity|phone|gas|water|restaurant|waiter|waitress|split|money|pounds|euros|dollars|expensive|cheap|cafe|café")] },
    { level: 'C1', meaning: 'a proposed law', cues: [any("parliament|law|laws|government|vote|voted|senate|congress|mps|minister|ministers|legislation|passed the|introduced a")] }
  ] },
  { word: 'tip', senses: [
    { level: 'A2', meaning: 'extra money for service', cues: [any("waiter|waitress|restaurant|taxi|driver|service|leave a|left a|pounds|euros|dollars|percent|per cent")] },
    { level: 'B1', meaning: 'useful advice', cues: [any("useful|helpful|advice|tips on|tips for|tip on|top tips|some tips|a few tips|my tip|best tip|great tip|good tip")] }
  ] },
  { word: 'view', senses: [
    { level: 'A2', meaning: 'what you can see', cues: [/\bviews?\s+(?:of|from|over)\b/i, any("sea view|mountain view|city view|window|balcony|beautiful view|amazing view|stunning view|lovely view|great view|wonderful view|nice view|spectacular view")] },
    { level: 'B1', meaning: 'an opinion', cues: [/\bin\s+(?:my|our|his|her|their|your)\s+view\b/i, /\bviews?\s+(?:on|about|that)\b/i, /\b(?:share|shared|express|expressed|hold|holds|different|opposing|my)\s+views?\b/i] }
  ] },
  { word: 'degree', senses: [
    { level: 'A2', meaning: 'temperature', cues: [/\b\d+\s*degrees?\b/i, any("celsius|centigrade|fahrenheit|temperature|hot|cold|warm|minus")] },
    { level: 'B1', meaning: 'university qualification', cues: [any("university|bachelor's|master's|bachelor|master|graduate|graduated|study|studied|studying|finish my|got a|get a|ba|ma|phd")] },
    { level: 'B2', meaning: 'amount or extent', cues: [/\bto\s+(?:a|some|what|a certain|a large|a great|a lesser|such a|an?\s+\w+)\s+degree\b/i, /\bdegree\s+of\b/i] }
  ] },
  { word: 'register', senses: [
    { level: 'A2', meaning: 'sign up', cues: [/\bregister(?:s|ed|ing)?\s+(?:for|at|with|online|on|to)\b/i, any("sign up|course|website|account|class|enrol|enroll")] },
    { level: 'C2', meaning: 'style of language', cues: [/\b(?:formal|informal|neutral|academic|appropriate|right|wrong|high|low|colloquial)\s+register\b/i, /\bregister\s+(?:is|was|of)\b/i, /\b(?:shift|switch|change)(?:s|ed|ing)?\s+(?:of\s+|in\s+)?register\b/i] }
  ] },
  { word: 'motion', senses: [
    { level: 'B2', meaning: 'movement', cues: [any("slow motion|in motion|motion sickness|movement|moving")] },
    { level: 'C1', meaning: 'a debate proposal', cues: [any("debate|propose|proposed|oppose|opposed|vote|voted|this house|carried|second the")] }
  ] },
  { word: 'charge', senses: [
    { level: 'A2', meaning: 'fill a battery', cues: [/\bcharg(?:e|es|ed|ing)\s+(?:my|the|your|his|her|our|their)\s+(?:phone|laptop|battery|car|tablet)\b/i, any("battery|charger|plug")] },
    { level: 'B1', meaning: 'price or responsibility', cues: [any("free of charge|extra charge|small charge|in charge of|charge a fee|charged us|charged me|charge you|delivery charge|service charge")] },
    { level: 'C1', meaning: 'a crime accusation', cues: [any("police|court|arrested|crime|criminal|charged with|charges against|face charges|murder|theft|fraud")] }
  ] },
  { word: 'plot', senses: [
    { level: 'B1', meaning: 'the story of a film or book', cues: [any("film|movie|book|novel|story|series|episode|character|characters|twist|ending|play")] },
    { level: 'B2', meaning: 'a secret plan or piece of land', cues: [/\bplot(?:s|ted|ting)?\s+(?:to|against)\b/i, any("plot of land|vegetable plot|garden plot|building plot")] }
  ] },
  { word: 'flag', senses: [
    { level: 'A2', meaning: 'a national flag', cues: [any("country|national|wave|waved|waving|colours|colors|pole|stripes")] },
    { level: 'C2', meaning: 'point out a problem', cues: [/\bflag(?:s|ged|ging)?\s+(?:up|it|this|that|any|issues?|concerns?|problems?|risks?)\b/i] }
  ] },
  { word: 'yield', senses: [
    { level: 'C1', meaning: 'produce a result', cues: [/\byield(?:s|ed|ing)?\s+(?:\w+\s+)?(?:results?|benefits?|data|returns?|profits?|crops?|insights?|evidence)\b/i] }
  ] }
];
export const SENSE_SET = new Set(SENSE_WORDS.flatMap(s => [s.word, s.word + 's']));
