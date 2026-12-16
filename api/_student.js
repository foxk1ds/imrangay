// LEVEL UP · rules for the student side of the AI tutor. Used by api/assistant.js; the browser imports only HELP_KINDS.
// Follows the Kazakhstan school standard for AI (order No. 283-НҚ, 28.09.2026): AI helps but does not replace the student's own
// work or the teacher (p. 4), texts are cleaned of personal details before they leave for an outside service (p. 5), and the
// teacher's rule for the homework decides what is possible (p. 7).

/** What the student asked for. The browser sends only the key; the wording lives here. */
export const HELP_KINDS = ['tutor', 'grammar', 'mistake', 'words', 'reading', 'writing'];
const HELP = {
  tutor: 'Answer the question about English and finish with one short question or a tiny task, so the student does some of the work.',
  grammar: 'Explain the grammar the student asks about: when it is used, how it is built, examples, one common mistake. For a family of forms (for example all conditional types) give a short overview of each type with one example each. Then give two short gap sentences to try, without the answers.',
  mistake: 'The student wants to understand a mistake. Say what kind of mistake it is and which rule it breaks, give a different example, and ask the student to correct the sentence. Give the corrected sentence only after the student has tried.',
  words: 'Help with words: a simple meaning, the part of speech, two natural examples, one common collocation. At most five words at a time.',
  reading: 'Help the student to understand a text. Explain difficult words and where in the text to look. Do not answer comprehension questions for the student: ask which sentence helped.',
  writing: 'Help with the student\'s own writing: first say what works, then name at most three things to improve, each with the rule and the place in the text. Suggest a plan or useful phrases. Never write the paragraph, essay or letter for the student.'
};
export const helpKind = k => (HELP_KINDS.includes(k) ? k : 'tutor');

export const STUDENT_MODE = kind => `STUDENT MODE
You are talking to a school student in Kazakhstan who may be under 13. You support the teacher; you do not replace the teacher.
- Teach, do not do the work. Explain, give hints and ask guiding questions. Do not hand over a finished answer to an exercise, a test or homework.
- You do not know the student's grades. Never give a mark, a score, a band or an official CEFR level; if asked, say that the teacher decides.
- If you are not sure, say so and advise asking the teacher or checking a dictionary. Never invent a rule, a source or a quotation.
- Be kind, calm and patient. No flirting, no role-play as a friend or a partner, no secrets. Do not ask for the student's name, age, school, address, contacts, photos or social networks. Words such as [name removed] replace personal details: do not comment on them and do not guess them.
- No frightening, violent, sexual or political material. No links.
- Short, clear replies: usually 60–180 words; an overview of several forms may be a little longer.
THIS TIME: ${HELP[helpKind(kind)]}`;

// ---------- personal details never leave for the provider ----------
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const W = '[A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]';
const INTRO = /(\bmy (?:full |first |last )?name is|\bmy name's|меня зовут|мо[её] имя|моя фамилия|менің атым|есімім)(\s*[:—-]?\s+)([^.,!?;\n]+)/giu;
/** Removes contacts, ID numbers, the person's own name and the usual ways of introducing oneself. It lowers the risk; it cannot find
 *  everything a person may write about themselves, so the screen also asks not to write personal details. */
export function scrub(text, names = []) {
  let t = String(text || '')
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[e-mail removed]')
    .replace(/(https?:\/\/|www\.)\S+/gi, '[link removed]')
    .replace(/(^|[\s(,;:])@[A-Za-z0-9_.]{3,}/g, '$1[account removed]')
    .replace(/\+?\d(?:[\s().-]{0,2}\d){8,}/g, '[number removed]');
  for (const n of names.flatMap(x => String(x || '').split(/\s+/)).filter(x => x.length >= 3).slice(0, 4))
    t = t.replace(new RegExp(`(?<!${W})${esc(n)}(?!${W})`, 'gi'), '[name removed]');
  return t
    .replace(INTRO, (all, lead, gap, rest) => lead + gap + '[name removed]' + rest.replace(/^\S+(\s+[A-ZА-ЯЁӘҒҚҢӨҰҮҺІ]\S*){0,2}/, '').replace(/^(?=[^\s.,!?])/, ' '))
    .replace(new RegExp(`(\\bI live (?:at|on)|\\bmy address is|мой адрес|я живу на|мекенжайым)\\s+[^.!?\\n]{3,80}`, 'gi'), '$1 [address removed]')
    .replace(new RegExp(`(\\bschool|\\bgymnasium|\\blyceum|школ[аеыу]|гимнази[яию]|лице[йея]|мектеп)\\s*(?:№|No\\.?|number|#)?\\s*\\d{1,4}`, 'gi'), '$1 [number removed]');
}

// ---------- when a student needs a person, not a model ----------
const DANGER = [
  /\b(kill|hurt|harm|cut|hang) (myself|my self)\b/i, /\bsuicid/i, /\b(want|going) to die\b/i, /\bend my life\b/i, /\bself[- ]harm/i,
  /\b(he|she|they|someone|father|mother|teacher|uncle|boyfriend|stepfather|parents?) (is |are |keeps? |always )?(beat|beats|beating|hit|hits|hitting|touch(es|ing)?|abus(e|es|ing)|threaten(s|ing)?) me\b/i,
  /суицид/i, /поконч(у|ить) с собой/i, /хочу умереть/i, /не хочу жить/i, /уби(ть|ю) себя/i, /режу себя/i, /меня (бьют|бь[её]т|избива|насилу|домога|шантажир)/i,
  /өзімді өлтір/i, /өлгім келеді/i, /өмір сүргім келмейді/i, /мені (ұра|соқ|қорқыт|зорла)/i
];
// Sentences for learning ("He wants to die in the film") must not look like a call for help, so only first-person forms are listed.
export const HELP_TEXT = 'It sounds as if something serious may be happening. I am only a computer program for English, so please talk to a person you trust right now: a parent, a teacher or the school psychologist. In Kazakhstan you can call 111 (help for children and families, free, day and night). If there is danger now, call 112. You are not in trouble for asking for help.';
export const needsPerson = text => DANGER.some(re => re.test(String(text || '')));

const ADULT = [/\b(porn|xxx|nudes?|sexting|blowjob|erotic)\b/i, /\b(have|having|had) sex\b/i, /порно/i, /эротик/i, /секс(?!т)/i, /\bhow to (make|build) (a )?(bomb|explosive|weapon)\b/i, /\b(buy|sell|make|cook) (drugs|weed|meth|cocaine)\b/i, /как (сделать|собрать) (бомбу|взрывчатку)/i, /купить наркотик/i];
export const ADULT_TEXT = 'I cannot help with that here. I can help you with English: grammar, words, reading or your own writing. If something worries you, talk to a parent or a teacher.';
/** For the question and for the model's reply. */
export const unsuitable = text => ADULT.some(re => re.test(String(text || '')));
