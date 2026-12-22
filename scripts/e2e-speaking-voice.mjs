// LEVEL UP Speaking · the studio voice (ElevenLabs) in real Chrome. /api/speaking is replaced by a stand-in that answers
// "voice on" and returns a REAL ElevenLabs MP3 made once by the server adapter (api/_speaking.js ttsRequest), so the browser
// side is tested for real: streaming playback (MediaSource), the exact text sent, one voice in every mode, interruption,
// leaving a page, and that the browser's robotic voice is never used instead. Chrome is muted: nothing plays on the speakers.
// Usage: node scripts/e2e-speaking-voice.mjs <real ElevenLabs mp3> <silent 16-bit WAV for the microphone> [base URL]
import fs from 'node:fs';
import { chromium } from '/Users/Imran/claude/node_modules/playwright/index.mjs';
const MP3 = fs.readFileSync(process.argv[2]), BASE = process.argv[4] || 'http://localhost:5199/';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { (c ? pass++ : fail++); console.log(c ? '  ✓' : '  ✗', n, c ? '' : String(JSON.stringify(x)).slice(0, 400)); };
const USER = { id: 'u_demo', name: 'Test Student', role: 'Student', level: 'B1', progress: 0, placed: true, xp: 0, xpAll: 0, xpWeek: 0, tasksAll: 0, tasksWeek: 0, streak: 0, bestStreak: 0, lastDay: '', freezes: 0, friends: [], badges: [], activity: {}, done: {}, mistakes: [], mastered: 0, levelUps: 0, online: false, warnings: 0, restrictedUntil: 0, autoShare: false, bio: '', test: null, verified: true, registered: true };
const STATE = { v: 5, meId: 'u_demo', users: { u_demo: USER }, posts: [], msgs: [], subs: [], reports: [], audit: [], events: [], accounts: {}, codes: {}, mail: [], authMsg: null, freqs: [] };
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${process.argv[3] || ''}`, '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const ctx = await browser.newContext({ permissions: ['microphone'] });
await ctx.addInitScript(([s]) => {
  if (!sessionStorage.getItem('seeded')) { localStorage.setItem('levelup-v1', s); localStorage.setItem('levelup-speaking-prefs-v1', JSON.stringify({ stt: true, pron: false, keep: false, accent: 'en-GB', typeOnly: false })); sessionStorage.setItem('seeded', '1'); }
  window.Clerk = { session: { getToken: async () => 'test-token' } };
  window.__plays = 0; window.__robot = 0; window.__ended = 0;
  const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (!String(this.src).startsWith('data:')) { window.__plays++; this.addEventListener('error', () => { window.__err = (this.error && (this.error.code + ' ' + this.error.message)) || 'error'; }, { once: true }); this.addEventListener('ended', () => { window.__ended++; }, { once: true }); } return play.call(this); };
  const sp = window.speechSynthesis && window.speechSynthesis.speak.bind(window.speechSynthesis); if (sp) window.speechSynthesis.speak = u => { window.__robot++; return sp(u); };
}, [JSON.stringify(STATE)]);
const texts = []; let statusCalls = 0;
await ctx.route('**/api/speaking', async route => {
  const b = JSON.parse(route.request().postData() || '{}');
  if (b.op === 'status') { statusCalls++; return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ dialogue: false, pronunciation: 'off', realtime: 'off', voice: 'elevenlabs', voiceNames: { examiner: 'Finley', partner: 'Eldrin', pronunciation: 'Alicia' }, maxSessionSec: 600, maxTurns: 24, reason: null }) }); }
  if (b.op === 'voice') { texts.push({ text: b.text, role: b.role, keys: Object.keys(b).sort().join(',') }); return route.fulfill({ status: 200, contentType: 'audio/mpeg', body: MP3 }); }
  return route.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"not_configured"}' });
});
const pg = await ctx.newPage(); const errors = []; pg.on('pageerror', e => errors.push(String(e)));
await pg.goto(BASE + '#speaking'); await pg.getByText('Speak, get feedback, improve').waitFor({ timeout: 20000 });
await pg.waitForFunction(() => /Eldrin/.test(document.querySelector('.sp-engines')?.textContent || ''), null, { timeout: 15000 }).catch(() => undefined);
ok('the studio names the voice of each role', /Partner: Eldrin · examiner: Finley · pronunciation: Alicia/.test(await pg.locator('.sp-engines').innerText()), await pg.locator('.sp-engines').innerText());
const v = () => pg.evaluate(() => ({ plays: window.__plays, robot: window.__robot, ended: window.__ended, err: window.__err || null, note: document.querySelector('.sp-note')?.textContent || null }));
const lines = () => pg.locator('.sp-line.ai p').allInnerTexts();

// 1. Conversation, several replies in a row
await pg.getByRole('button', { name: /^Conversation/ }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
await pg.locator('.sp-line.ai').first().waitFor();
await pg.waitForFunction(() => window.__ended >= 1, null, { timeout: 15000 }).catch(() => undefined);
let s = await v(); ok('1. Conversation: the opener is played by the studio voice to the end (streamed MP3)', s.plays >= 1 && s.ended >= 1, s);
ok('   the text sent to the voice is EXACTLY the line on the screen, and only the text, pace and role are sent (no voice or model choice)', texts[0] && texts[0].text === (await lines())[0] && texts[0].keys === 'op,rate,role,text' && texts[0].role === 'partner', [texts[0], (await lines())[0]]);
await pg.waitForFunction(() => /Listening/.test(document.querySelector('.sp-state')?.textContent || ''), null, { timeout: 15000 }).catch(() => undefined); const st1 = await pg.locator('.sp-state').first().innerText(); ok('   the status returns to Listening after the line', /Listening/.test(st1), [st1, await v()]);
for (const a of ['I like watching films in English because it helps me.', 'Yesterday I watched a documentary about space.', 'I think I will study more next year.']) {
  const n = texts.length; await pg.fill('#sp-typed', a); await pg.getByRole('button', { name: 'Send' }).click();
  await pg.waitForFunction(k => document.querySelectorAll('.sp-line.ai').length > k, n, { timeout: 15000 }).catch(() => undefined); await pg.waitForTimeout(300);
}
const shown = await lines(); s = await v();
ok('4. several replies in a row: every partner line was spoken once, with its own exact text', texts.length === shown.length && shown.every((t, i) => texts[i] && texts[i].text === t), { texts: texts.map(t => t.text), shown });
// 5. interruption: a new answer while the partner is speaking stops the voice at once, the conversation goes on
await pg.fill('#sp-typed', 'Sorry, can I say something?'); const before = texts.length;
await pg.getByRole('button', { name: 'Send' }).click(); await pg.waitForFunction(k => document.querySelectorAll('.sp-line.ai').length > k, before, { timeout: 15000 }).catch(() => undefined);
await pg.waitForTimeout(150);
const sk = pg.getByRole('button', { name: "Skip the partner's line" });
const skipShown = await sk.count(); if (skipShown) await sk.click();
await pg.waitForTimeout(400);
ok('5. interrupt: "Skip the partner\'s line" stops the voice and the learner can answer at once', skipShown === 0 || /Listening/.test(await pg.locator('.sp-state').first().innerText()), await pg.locator('.sp-state').first().innerText());
await pg.fill('#sp-typed', 'OK, I will go on now.'); const b2 = (await lines()).length; await pg.getByRole('button', { name: 'Send' }).click();
await pg.waitForFunction(k => document.querySelectorAll('.sp-line.ai').length > k, b2, { timeout: 15000 }).catch(() => undefined);
ok('   …and the conversation continues after the interruption, spoken again', (await lines()).length > b2 && texts.length === (await lines()).length);
ok('   the browser\'s robotic voice was never used', (await v()).robot === 0, await v());
// 6. leaving the page in the middle of a line
await pg.fill('#sp-typed', 'One more thing.'); await pg.getByRole('button', { name: 'Send' }).click(); await pg.waitForTimeout(250);
pg.once('dialog', d => d.accept()); await pg.getByRole('button', { name: 'End', exact: true }).click();
await pg.getByText('Session report').waitFor({ timeout: 30000 });
const paused = await pg.evaluate(() => [...document.querySelectorAll('audio')].every(a => a.paused) && true);
ok('6. leaving the session stops the voice (nothing keeps talking on the report page)', paused);
await pg.getByRole('button', { name: 'Speaking home' }).click();

// 2. IELTS
const t0 = texts.length; await pg.getByRole('button', { name: /IELTS Speaking/ }).click(); await pg.getByRole('button', { name: /Part 1 · Interview/ }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
await pg.locator('.sp-line.ai').first().waitFor(); await pg.waitForTimeout(500);
await pg.fill('#sp-typed', 'I live in a flat with my family.'); await pg.getByRole('button', { name: 'Send' }).click();
await pg.waitForFunction(() => document.querySelectorAll('.sp-line.ai').length > 1, null, { timeout: 15000 }).catch(() => undefined); await pg.waitForTimeout(300);
const il = await lines(); ok('2. IELTS: the examiner speaks with the examiner’s voice, exact text', texts.slice(t0).every(t => t.role === 'examiner') && texts.length - t0 === il.length && il.every((t, i) => texts[t0 + i].text === t), { sent: texts.slice(t0).map(t => t.text), il });
pg.once('dialog', d => d.accept()); await pg.getByRole('button', { name: 'End', exact: true }).click(); await pg.getByText('Session report').waitFor({ timeout: 30000 }); await pg.getByRole('button', { name: 'Speaking home' }).click();

// 3. Real-Life Situations
const t1 = texts.length; await pg.getByRole('button', { name: /Real-Life Situations/ }).click(); await pg.locator('label:has-text("or choose") select').selectOption('airport');
await pg.getByRole('button', { name: 'Play this situation' }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
await pg.locator('.sp-line.ai').first().waitFor(); await pg.fill('#sp-typed', 'Here is my passport.'); await pg.getByRole('button', { name: 'Send' }).click();
await pg.waitForFunction(() => document.querySelectorAll('.sp-line.ai').length > 1, null, { timeout: 15000 }).catch(() => undefined); await pg.waitForTimeout(300);
const sl = await lines(); ok('3. Situations: the check-in agent speaks with the partner’s voice, exact text', texts.slice(t1).every(t => t.role === 'partner') && texts.length - t1 === sl.length && sl.every((t, i) => texts[t1 + i].text === t), { sent: texts.slice(t1).map(t => t.text), sl });
// switching pages while it talks
await pg.fill('#sp-typed', 'Which gate is it?'); await pg.getByRole('button', { name: 'Send' }).click(); await pg.waitForTimeout(200);
pg.once('dialog', d => d.accept()); await pg.getByRole('button', { name: 'End', exact: true }).click(); await pg.getByText('Session report').waitFor({ timeout: 30000 });
await pg.getByRole('button', { name: 'Speaking home' }).click(); await pg.getByRole('button', { name: /Pronunciation & Fluency/ }).click();
const lt = texts.length; await pg.getByRole('button', { name: /Test phrase/ }).click().catch(() => undefined);
const listenBtn = pg.getByRole('button', { name: /Listen to the model/ }); if (await listenBtn.count()) { await listenBtn.first().click(); await pg.waitForTimeout(800); }
ok('   Pronunciation "Listen to the model" uses the pronunciation voice', texts.length > lt && texts[texts.length - 1].role === 'pronunciation' && texts[texts.length - 1].text.length > 0, texts.slice(lt));
const again = texts.length; if (await listenBtn.count()) { await listenBtn.first().click(); await pg.waitForTimeout(800); }
ok('   listening again to the same line costs nothing (kept in this tab)', texts.length === again, texts.length - again);
// ElevenLabs does not answer: the line stays on the screen, a clear message appears and the browser voice does not start instead
for (const [code, error, said] of [[502, 'voice_failed', /did not load/], [503, 'voice_setup', /not set up correctly/]]) {
  await ctx.unroute('**/api/speaking'); await ctx.route('**/api/speaking', r => { const b = JSON.parse(r.request().postData() || '{}'); return b.op === 'voice' ? r.fulfill({ status: code, contentType: 'application/json', body: JSON.stringify({ error }) }) : r.fallback(); });
  await ctx.route('**/api/speaking', r => { const b = JSON.parse(r.request().postData() || '{}'); if (b.op === 'voice') return r.fallback(); return b.op === 'status' ? r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ dialogue: false, pronunciation: 'off', realtime: 'off', voice: 'elevenlabs', voiceNames: { examiner: 'Finley', partner: 'Eldrin', pronunciation: 'Alicia' } }) }) : r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"not_configured"}' }); });
  await pg.goto(BASE + '#speaking'); await pg.reload(); await pg.waitForFunction(() => /Eldrin/.test(document.querySelector('.sp-engines')?.textContent || ''), null, { timeout: 15000 }).catch(() => undefined);
  await pg.getByRole('button', { name: /^Conversation/ }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click(); await pg.locator('.sp-line.ai').first().waitFor(); await pg.waitForTimeout(1500);
  const w = await v(), t = (await lines())[0]; ok(`no answer from ElevenLabs (${error}): the text is on the screen, the message is clear, no robotic voice`, !!t && said.test(w.note || '') && w.robot === 0, [w, t]);
  await pg.fill('#sp-typed', 'I can still answer.'); await pg.getByRole('button', { name: 'Send' }).click(); await pg.waitForFunction(() => document.querySelectorAll('.sp-line.ai').length > 1, null, { timeout: 15000 }).catch(() => undefined);
  ok('   …and the session goes on with text', (await lines()).length > 1);
}
s = await v(); ok('in all modes the browser\'s robotic voice was never used', s.robot === 0, s);
ok('no script errors', errors.length === 0, errors);
await browser.close();
console.log(`\nStudio voice in Chrome: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
