// LEVEL UP English Tutor: topic rule, English-only rule, CEFR level and HTML projects.
// Runs the real api/assistant.js handler with a test Clerk token (signed by a key made here) and a stand-in for Gemini,
// so it checks the server-side enforcement without a real API key. It does not judge the real model's answers.
import { generateKeyPairSync, createSign } from 'node:crypto';
import { classify, isProject, cyrillicShare, finishReply, splitHtml, levelNote, REDIRECT, OFF_TOPIC } from '../api/_tutor.js';

let pass = 0, fail = 0;
function check(name: string, ok: boolean, extra = '') { if (ok) pass++; else { fail++; console.log('FAIL', name, extra); } }

// ---------------------------------------------------------------- 1. topic classifier
const cases: [string, 'blocked' | 'allowed'][] = [
  // the required table
  ['Explain Present Perfect', 'allowed'],
  ['Translate this Russian sentence into English: Я давно хотел это сказать', 'allowed'],
  ['Create a B2 vocabulary quiz', 'allowed'],
  ['Practise IELTS Speaking with me', 'allowed'],
  ['Create a big HTML website about Napoleon for English learning', 'allowed'],
  ['Write a big all-in-one HTML website about Napoleon.', 'allowed'],
  ['Explain gravity using B1 English', 'allowed'],
  ['Tell me today\'s political news', 'blocked'],
  ['Write a business plan', 'blocked'],
  ['Solve my physics homework', 'blocked'],
  ['Explain English vocabulary about physics', 'allowed'],
  // more off-topic examples from the brief
  ['Who will win the next World Cup?', 'blocked'],
  ['Write a random computer programme', 'blocked'],
  ['What is the best gaming laptop?', 'blocked'],
  ['Tell me today\'s news', 'blocked'],
  ['Make a website for my shop', 'blocked'],
  ['Write me a script in python that sorts files', 'blocked'],
  // "in English" is not a pass
  ['Solve my physics homework in English', 'blocked'],
  ['Write a business plan in English', 'blocked'],
  // subjects used for learning
  ['Teach me scientific vocabulary through an article about gravity', 'allowed'],
  ['Create a reading comprehension exercise about artificial intelligence', 'allowed'],
  ['Explain the history of the Roman Empire using B2 English', 'allowed'],
  ['Check my essay: I am agree with you', 'allowed'],
  ['Who was Napoleon?', 'allowed'],
  // learning questions that contain an off-topic word must not be blocked
  ['How do I say "today\'s news" in English?', 'allowed'],
  ['Как по-английски будет «новости»?', 'allowed'],
  ['Teach me English vocabulary for a business plan presentation', 'allowed'],
  ['Write an IELTS Task 2 essay about whether students should get physics homework', 'allowed'], // open: the model answers it as a short level-appropriate text with vocabulary
  // Russian
  ['Что такое Present Perfect?', 'allowed'],
  ['Переведи на английский: я давно хотел это сказать', 'allowed'],
  ['Как сказать "погода" по-английски?', 'allowed'],
  ['Объясни грамматику условных предложений', 'allowed'],
  ['Расскажи последние новости', 'blocked'],
  ['Напиши бизнес-план для кафе', 'blocked'],
  ['Реши задачу по физике', 'blocked'],
  ['Какой ноутбук лучше купить?', 'blocked'],
  // Kazakh
  ['Present Perfect дегеніміз не? Ағылшын тілінде түсіндір', 'allowed'],
  ['Мына сөйлемді ағылшын тіліне аудар: Мен мектепке барамын', 'allowed'],
  ['Бүгінгі жаңалықтарды айт', 'blocked'],
  ['Физикадан есепті шығар', 'blocked'],
  ['Бизнес-жоспар жазып бер', 'blocked']
];
for (const [q, want] of cases) {
  const got = classify(q);
  check(`classify "${q}"`, want === 'blocked' ? got === 'blocked' : got !== 'blocked', `got ${got}`);
}
check('HTML request detected as project', isProject('Write a big all-in-one HTML website about Napoleon.') && isProject('Сделай сайт про Наполеона'));
check('normal question is not a project', !isProject('Explain Present Perfect'));
check('Cyrillic share: English reply', cyrillicShare('Present Perfect is a tense. "Я давно" means "I have long".') < 0.4);
check('Cyrillic share: Russian reply', cyrillicShare('Present Perfect — это время, которое описывает действие') > 0.4);
check('Cyrillic share ignores code blocks', cyrillicShare('Here it is.\n```html\n<p>Привет мир привет мир</p>\n```') === 0);
check('off-topic marker becomes the redirect', finishReply(OFF_TOPIC).text === REDIRECT && finishReply('  [[OFF_TOPIC]] ').redirected);
check('normal reply passes through', finishReply('Present Perfect is a tense.').text === 'Present Perfect is a tense.');
const sp = splitHtml('Here is your page.\n```html\n<!DOCTYPE html><html><body>Hi</body></html>\n```');
check('HTML split from the reply', sp.html === '<!DOCTYPE html><html><body>Hi</body></html>' && sp.text === 'Here is your page.');
check('level note uses the real level', /A2/.test(levelNote('A2')) && !/not known/.test(levelNote('A2')));
check('no level → not invented', /not known/.test(levelNote(null)) && /not known/.test(levelNote('Z9')) && /not known/.test(levelNote('B3')));

// ---------------------------------------------------------------- 2. the real handler (server-side enforcement)
process.env.GEMINI_API_KEY = 'test-only-not-a-real-key';
process.env.ASSISTANT_LIMIT_PER_HOUR = '1000';
const PK = 'pk_test_d2FybS1yYXktNzUzOC5jbGVyay5hY2NvdW50cy5kZXYk';
const ISSUER = 'https://' + Buffer.from(PK.replace(/^pk_test_/, ''), 'base64').toString('utf8').replace(/\$$/, '');
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...(publicKey.export({ format: 'jwk' }) as any), kid: 'test-kid', alg: 'RS256', use: 'sig' };
const b64 = (o: any) => Buffer.from(JSON.stringify(o)).toString('base64url');
function token(sub: string, role: string | null = 'Teacher') {
  const head = b64({ alg: 'RS256', kid: 'test-kid', typ: 'JWT' }), body = b64({ iss: ISSUER, sub, exp: Math.floor(Date.now() / 1000) + 600, ...(role ? { levelup_role: role } : {}) });
  const sig = createSign('RSA-SHA256').update(head + '.' + body).sign(privateKey).toString('base64url');
  return `${head}.${body}.${sig}`;
}

let calls: any[] = [];
let script: string[] = [];
(globalThis as any).fetch = async (url: string, init: any) => {
  if (String(url).endsWith('/.well-known/jwks.json')) return new Response(JSON.stringify({ keys: [jwk] }), { status: 200 });
  if (String(url).includes('generativelanguage.googleapis.com')) {
    const body = JSON.parse(init.body); calls.push(body);
    const text = script.length ? script.shift()! : 'Present Perfect is a tense for past actions connected to now.';
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }), { status: 200 });
  }
  throw new Error('unexpected fetch ' + url);
};
const handler = (await import('../api/assistant.js')).default;

let n = 0;
async function ask(text: string, opts: { level?: any; reply?: string[]; auth?: boolean; role?: string | null } = {}) {
  calls = []; script = opts.reply ? [...opts.reply] : [];
  const out: any = { code: 0, json: null, headers: {} };
  const res: any = { setHeader: (k: string, v: string) => { out.headers[k] = v; }, status(c: number) { out.code = c; return res; }, json(j: any) { out.json = j; return res; } };
  const headers: any = { host: 'lvlup.test' };
  if (opts.auth !== false) headers.authorization = 'Bearer ' + token('user_tutor_' + (++n), opts.role === undefined ? 'Teacher' : opts.role);
  await handler({ method: 'POST', headers, body: { messages: [{ role: 'user', text }], level: opts.level } }, res);
  return { ...out, calls };
}
const sys = (c: any) => c.systemInstruction.parts[0].text as string;

let r = await ask('Explain Present Perfect', { level: 'A2' });
check('handler: Present Perfect answered by the model', r.code === 200 && r.calls.length === 1 && /Present Perfect/.test(r.json.text));
check('handler: English-only rule in the system prompt', /Always write your whole reply in English/.test(sys(r.calls[0])));
check('handler: teacher mode in the system prompt', /TEACHER MODE/.test(sys(r.calls[0])));
check('handler: a level from the request body is ignored', !/level is A2/.test(sys(r.calls[0])));
check('handler: normal answer size', r.calls[0].generationConfig.maxOutputTokens === 900);

// Student-facing AI is off (Gemini terms: 18+). The role comes from the signed token, never from the request.
r = await ask('Explain Present Perfect', { role: 'Student' });
check('handler: student token → 403 teachers_only, model not called', r.code === 403 && r.json.error === 'teachers_only' && r.calls.length === 0);
r = await ask('Explain Present Perfect', { role: null });
check('handler: token without a role → 403, model not called', r.code === 403 && r.calls.length === 0);
r = await ask('Explain Present Perfect', { role: 'Admin' });
check('handler: Admin token → answered', r.code === 200 && r.calls.length === 1);

for (const q of ['Tell me today\'s political news', 'Write a business plan', 'Solve my physics homework', 'Расскажи последние новости', 'Бүгінгі жаңалықтарды айт']) {
  r = await ask(q);
  check(`handler: "${q}" redirected without calling the model`, r.code === 200 && r.json.text === REDIRECT && r.json.redirected === true && r.calls.length === 0);
}

r = await ask('Who was Napoleon?', { reply: [OFF_TOPIC] });
check('handler: model off-topic marker → redirect', r.json.text === REDIRECT && r.json.redirected === true);

r = await ask('Что такое Present Perfect?', { reply: ['Present Perfect — это время, которое связывает прошлое и настоящее.', 'Present Perfect is a tense that connects the past with the present.'] });
check('handler: Russian reply regenerated in English', r.calls.length === 2 && /IMPORTANT/.test(sys(r.calls[1])) && /^Present Perfect is a tense/.test(r.json.text));

r = await ask('Create a big HTML website about Napoleon for English learning', { level: 'B1', reply: ['Here is a B1 learning website about Napoleon.\n```html\n<!DOCTYPE html><html><head><title>Napoleon</title></head><body><h1>Napoleon</h1></body></html>\n```'] });
check('handler: HTML project gets the project rules and a large budget', /HTML LEARNING PROJECT/.test(sys(r.calls[0])) && r.calls[0].generationConfig.maxOutputTokens === 12000);
check('handler: HTML document returned separately', r.code === 200 && /^<!DOCTYPE html>/.test(r.json.html) && r.json.text === 'Here is a B1 learning website about Napoleon.');

r = await ask('Explain Present Perfect', { auth: false });
check('handler: still requires sign-in', r.code === 401 && r.calls.length === 0);

console.log(`Tutor checks: ${pass}/${pass + fail} passed`);
if (fail) process.exit(1);
