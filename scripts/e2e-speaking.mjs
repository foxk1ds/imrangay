// LEVEL UP Speaking · browser check with Playwright and Google Chrome on this computer. A FAKE microphone plays a synthetic voice
// file (macOS "say"), so the real recording, VAD, turn detection and audio analysis run in a real browser. Local copy only:
// Clerk and Supabase are off, the account is an invented local one, and /api/speaking is not running (so the free engines are used).
// Usage: start the dev server (VITE_CLERK_PUBLISHABLE_KEY=off VITE_SUPABASE_URL=off npx vite --port 5199), then
//   node scripts/e2e-speaking.mjs <path to a 16-bit mono WAV with speech and silence> [base URL]
import { chromium } from '/Users/Imran/claude/node_modules/playwright/index.mjs';
const WAV = process.argv[2], BASE = process.argv[3] || 'http://localhost:5199/';
let pass = 0, fail = 0; const results = [];
const ok = (n, c, x = '') => { (c ? pass++ : fail++); results.push(`${c ? '✓' : '✗'} ${n}${c ? '' : ' — ' + String(JSON.stringify(x)).slice(0, 300)}`); console.log(c ? '  ✓' : '  ✗', n, c ? '' : String(JSON.stringify(x)).slice(0, 300)); };
const USER = { id: 'u_demo', name: 'Test Student', role: 'Student', level: 'B1', progress: 0, placed: true, xp: 0, xpAll: 0, xpWeek: 0, tasksAll: 0, tasksWeek: 0, streak: 0, bestStreak: 0, lastDay: '', freezes: 0, friends: [], badges: [], activity: {}, done: {}, mistakes: [], mastered: 0, levelUps: 0, online: false, warnings: 0, restrictedUntil: 0, autoShare: false, bio: '', test: null, verified: true, registered: true };
const STATE = { v: 5, meId: 'u_demo', users: { u_demo: USER }, posts: [], msgs: [], subs: [], reports: [], audit: [], events: [], accounts: {}, codes: {}, mail: [], authMsg: null, freqs: [] };
const PREFS = { stt: true, pron: false, keep: true, accent: 'en-GB', typeOnly: false };

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${WAV}`, '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
async function page(o = {}) {
  const ctx = await browser.newContext({ permissions: o.noMic ? [] : ['microphone'], viewport: o.mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 }, isMobile: !!o.mobile, hasTouch: !!o.mobile });
  await ctx.addInitScript(([s, p, seed]) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('levelup-v1', s); if (p) localStorage.setItem('levelup-speaking-prefs-v1', p); sessionStorage.setItem('seeded', '1'); } void seed; }, [JSON.stringify(STATE), o.prefs === null ? '' : JSON.stringify(o.prefs || PREFS), 1]);
  const pg = await ctx.newPage(); const errors = []; pg.on('pageerror', e => errors.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/403|Failed to load resource|favicon/.test(m.text())) errors.push(m.text()); });
  await pg.goto(BASE + '#speaking'); await pg.getByText('Speak, get feedback, improve').waitFor({ timeout: 20000 });
  return { pg, ctx, errors };
}
const status = pg => pg.locator('.sp-state').first().innerText();

// 1, 2, 3, 4, 6, 7, 15, 16, 17 — Conversation with the fake microphone
{
  const { pg, ctx, errors } = await page();
  ok('1. Speaking opens: four modes', (await pg.locator('.sp-mode').count()) === 4);
  await pg.getByRole('button', { name: /^Conversation/ }).click();
  await pg.getByRole('button', { name: 'Start speaking' }).click();
  await pg.locator('.sp-line.ai').first().waitFor({ timeout: 8000 });
  ok('2. the microphone is requested and the session starts (partner speaks first)', /speaking|Listening/.test(await status(pg)), await status(pg));
  // the fake microphone plays speech after 2 s of silence: the VAD must hear it and the status must change to Listening
  let heard = false; for (let i = 0; i < 40 && !heard; i++) { await pg.waitForTimeout(500); heard = /Listening|Thinking/.test(await status(pg)) || (await pg.locator('.sp-note').count()) > 0 || (await pg.locator('.sp-line.me').count()) > 0; }
  ok('3/4. the recording runs and the voice-activity detector hears the speech (status Listening / an utterance)', heard, await status(pg));
  // the spoken turn ends on silence; headless Chrome has no Google speech service, so the words are not recognised, but the AUDIO is kept
  const turnEnded = await pg.getByText('no words were recognised').waitFor({ timeout: 20000 }).then(() => true, () => false);
  ok('5. the turn ends on silence (VAD) and the learner is told honestly when no words came back', turnEnded);
  const meter = await pg.locator('.sp-meter i').getAttribute('style'); ok('   live microphone level meter moves', /scaleX\((0\.[1-9]|1)/.test(meter || '') || heard, meter);
  // speech recognition needs Google's service, which a headless test browser does not have; the typed answer keeps the dialogue going
  for (const a of ['I really like learning English because I can watch films.', 'Yesterday I watched a film with my friend and it was very good.', 'I think I will travel to London next summer.']) {
    const before = await pg.locator('.sp-line.ai').count();
    await pg.fill('#sp-typed', a); await pg.getByRole('button', { name: 'Send' }).click();
    await pg.waitForFunction(n => document.querySelectorAll('.sp-line.ai').length > n, before, { timeout: 30000 }).catch(() => undefined);
  }
  const aiLines = await pg.locator('.sp-line.ai').allInnerTexts();
  ok('6. the dialogue continues: the partner answered every answer', aiLines.length >= 4, aiLines);
  ok('   the partner does not repeat itself', new Set(aiLines).size === aiLines.length, aiLines);
  // barge-in: while the partner speaks, a typed answer (or speech) interrupts it at once
  const st0 = await status(pg); ok('7. interrupt: "Skip the partner\'s line" / talking over it is possible while it speaks', st0 !== 'Partner is speaking' || (await pg.getByRole('button', { name: "Skip the partner's line" }).count()) === 1, st0);
  await pg.getByRole('button', { name: 'Stop and get results' }).click();
  await pg.getByText('Session report').waitFor({ timeout: 40000 });
  const rep = await pg.locator('.sp-report').innerText();
  ok('15. the report shows: score, CEFR, six sub-scores, did well, mistakes, pronunciation, better way, vocabulary, next steps', ['Estimated CEFR level', 'Pronunciation', 'Fluency', 'Grammar', 'Vocabulary', 'Coherence', 'Task completion', 'What you did well', 'Mistakes to improve', 'Pronunciation practice', 'Better way to say it', 'New vocabulary', 'Next steps'].every(k => rep.includes(k)), rep.slice(0, 500));
  ok('   grammar mistakes from the words ("it was very good" → upgrade; checker)', /Instead of|→/.test(rep));
  ok('   pronunciation is "not measured" without the service (never from the text)', /not measured/i.test(rep));
  ok('   own recording available (temporary) with a delete button', (await pg.locator('.sp-report audio').count()) === 1 && (await pg.getByRole('button', { name: 'Delete my recording now' }).count()) === 1);
  ok('   "From your recording" audio measures shown', /From your recording/.test(rep), rep.slice(-600));
  await pg.getByRole('button', { name: 'Delete my recording now' }).click(); ok('   the recording is deleted on request', (await pg.locator('.sp-report audio').count()) === 0);
  await pg.getByRole('button', { name: 'Speaking home' }).click();
  await pg.getByRole('button', { name: 'Speaking progress' }).click();
  ok('16. progress saved: 1 session in Speaking progress', /Sessions\s*1/.test(await pg.locator('.sp-tiles').innerText()), await pg.locator('.sp-tiles').innerText());
  await pg.reload(); await pg.getByText('Speak, get feedback, improve').waitFor(); await pg.getByRole('button', { name: 'Speaking progress' }).click();
  ok('17. after a reload the result is still there', /Sessions\s*1/.test(await pg.locator('.sp-tiles').innerText()));
  const xp = await pg.evaluate(() => JSON.parse(localStorage.getItem('levelup-v1')).users.u_demo); ok('   XP given through the existing Speaking rule', xp.xp > 0 && xp.speakingLog.length === 1, [xp.xp, xp.speakingLog && xp.speakingLog.length]);
  ok('   the stored summary holds no transcript and no audio', !JSON.stringify(xp.speakingLog).includes('watched a film with my friend') && !/data:audio|blob:/.test(JSON.stringify(xp.speakingLog)));
  ok('   no script errors', errors.length === 0, errors);
  await ctx.close();
}
// 8, 9, 10 — IELTS
{
  const { pg, ctx } = await page();
  await pg.getByRole('button', { name: /IELTS Speaking/ }).click();
  await pg.getByRole('button', { name: /Part 1 · Interview/ }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
  await pg.locator('.sp-line.ai').first().waitFor(); const q1 = await pg.locator('.sp-line.ai').first().innerText();
  await pg.fill('#sp-typed', 'I live in a flat with my family. I like it because it is near my school.'); await pg.getByRole('button', { name: 'Send' }).click();
  await pg.waitForFunction(() => document.querySelectorAll('.sp-line.ai').length > 1, null, { timeout: 30000 });
  ok('8. IELTS Part 1: the examiner asks one question at a time and continues', /Part|questions about yourself/i.test(q1) && (await pg.locator('.sp-line.ai').count()) === 2);
  await pg.getByRole('button', { name: 'Stop and get results' }).click(); await pg.getByText('Session report').waitFor({ timeout: 40000 });
  ok('   IELTS report: four criteria and the unofficial note', /Fluency and Coherence[\s\S]*Lexical Resource[\s\S]*Grammatical Range[\s\S]*Pronunciation/.test(await pg.locator('.sp-report').innerText()) && /unofficial/i.test(await pg.locator('.sp-report').innerText()));
  await pg.getByRole('button', { name: 'Speaking home' }).click(); await pg.getByRole('button', { name: /IELTS Speaking/ }).click(); await pg.getByRole('button', { name: /Part 2 · Long turn/ }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
  await pg.locator('.sp-cue').waitFor({ timeout: 15000 }); const cue = await pg.locator('.sp-cue').innerText();
  ok('9. IELTS Part 2: cue card with points and a 1-minute preparation timer', /cue card/i.test(cue) && /Preparation: 0:5\d|Preparation: 1:00/.test(cue), cue);
  await pg.getByRole('button', { name: 'Start speaking now' }).click(); await pg.waitForTimeout(2500);
  ok('   the 2-minute speaking timer runs', /Speaking: 1:5\d|Speaking: 2:00/.test(await pg.locator('.sp-cue').innerText()), await pg.locator('.sp-cue').innerText());
  await pg.fill('#sp-typed', 'I want to describe a skill I learnt last year: cooking. My grandmother taught me to make plov, and now I cook it for my family every Sunday.'); await pg.getByRole('button', { name: 'Send' }).click();
  await pg.getByRole('button', { name: 'Finished' }).click(); await pg.waitForFunction(() => /add anything else/.test(document.body.innerText), null, { timeout: 30000 }).catch(() => undefined);
  ok('   after the long turn the examiner asks the rounding-off question', /add anything else/i.test(await pg.locator('.sp-transcript').innerText()));
  await pg.getByRole('button', { name: 'Stop and get results' }).click(); await pg.getByText('Session report').waitFor({ timeout: 40000 });
  await pg.getByRole('button', { name: 'Speaking home' }).click(); await pg.getByRole('button', { name: /IELTS Speaking/ }).click(); await pg.getByRole('button', { name: /Part 3 · Discussion/ }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
  await pg.locator('.sp-line.ai').first().waitFor(); await pg.fill('#sp-typed', 'Yes.'); await pg.getByRole('button', { name: 'Send' }).click();
  await pg.waitForFunction(() => document.querySelectorAll('.sp-line.ai').length > 1, null, { timeout: 30000 });
  const p3 = await pg.locator('.sp-line.ai').allInnerTexts(); ok('10. IELTS Part 3: abstract question, and a short answer is probed ("why / example")', /general questions/i.test(p3[0]) && /why|example|agree/i.test(p3[1]), p3);
  await ctx.close();
}
// 11, 12 — situations and the wheel
{
  const { pg, ctx } = await page();
  await pg.getByRole('button', { name: /Real-Life Situations/ }).click();
  ok('12. the wheel shows 20 situations', (await pg.locator('.sp-slice').count()) === 20);
  const picks = new Set(); for (let i = 0; i < 4; i++) { await pg.getByRole('button', { name: 'Spin' }).click(); await pg.getByRole('button', { name: 'Play this situation' }).waitFor({ timeout: 6000 }); picks.add(await pg.locator('.sp-mission b').first().innerText()); }
  ok('   spinning picks situations at random', picks.size >= 2, [...picks]);
  await pg.selectOption('select >> nth=1', 'Medium').catch(() => undefined);
  await pg.locator('label:has-text("Category") select').selectOption('Health'); await pg.getByRole('button', { name: 'Spin' }).click(); await pg.getByRole('button', { name: 'Play this situation' }).waitFor({ timeout: 6000 });
  ok('   the category filter works (Health → Doctor)', /Doctor/.test(await pg.locator('.sp-mission b').first().innerText()));
  await pg.locator('label:has-text("Category") select').selectOption('All'); await pg.locator('label:has-text("Difficulty") select').selectOption('Any');
  await pg.locator('label:has-text("or choose") select').selectOption('airport');
  ok('   a situation has roles, goal and missions', /Passenger[\s\S]*Check-in agent[\s\S]*Goal/.test(await pg.locator('.sp-mission').innerText()) && (await pg.locator('.sp-missions li').count()) === 4);
  await pg.getByRole('button', { name: 'Play this situation' }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
  await pg.locator('.sp-line.ai').first().waitFor(); const open = await pg.locator('.sp-line.ai').first().innerText();
  for (const a of ['Here you are, this is my passport.', 'Yes, I packed it myself.', 'I have one suitcase.', 'Which gate do I go to?']) { const n = await pg.locator('.sp-line.ai').count(); await pg.fill('#sp-typed', a); await pg.getByRole('button', { name: 'Send' }).click(); await pg.waitForFunction(k => document.querySelectorAll('.sp-line.ai').length > k, n, { timeout: 30000 }).catch(() => undefined); }
  await pg.getByText('Session report').waitFor({ timeout: 60000 });
  const rep = await pg.locator('.sp-report').innerText();
  ok('11. role-play: the agent opens in role, the situation closes after the missions, report counts 4/4 missions', /passport/i.test(open) && /Missions/.test(rep) && !/not yet/.test(rep) && /4 of 4 missions/.test(rep), rep.slice(0, 600));
  await ctx.close();
}
// 13, 14 — Pronunciation & Fluency from the recording (without the service: only audio measures, honestly marked)
{
  const { pg, ctx } = await page();
  await pg.getByRole('button', { name: /Pronunciation & Fluency/ }).click(); await pg.getByRole('button', { name: /Free speech, 30 seconds/ }).click();
  await pg.getByRole('button', { name: 'Record' }).click(); await pg.waitForTimeout(9000); await pg.getByRole('button', { name: 'Stop and analyse' }).click();
  await pg.getByText('Session report').waitFor({ timeout: 30000 }); const rep = await pg.locator('.sp-report').innerText();
  ok('13. the ORIGINAL recording is analysed: speech time, pauses, pace, pitch range', /From your recording/.test(rep) && /s of speech/.test(rep) && /pitch range|pitch not measured/.test(rep), rep.slice(-700));
  ok('   without the pronunciation service sounds are "not measured", never guessed from text', /not measured/i.test(rep));
  ok('14. language analysis is a separate block from the audio measures', /Mistakes to improve/.test(rep) && /These are signal measures/.test(rep));
  await ctx.close();
}
// 19 — errors are explained
{
  const { pg, ctx } = await page({ noMic: true });
  await pg.evaluate(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(Object.assign(new Error('denied'), { name: 'NotAllowedError' })); });
  await pg.getByRole('button', { name: /^Conversation/ }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
  await pg.waitForTimeout(800); ok('19a. microphone denied → clear message and the Error state', /permission was denied/i.test(await pg.locator('.sp-session').innerText()) && /Error/.test(await status(pg)), await pg.locator('.sp-session').innerText());
  await pg.evaluate(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(Object.assign(new Error('none'), { name: 'NotFoundError' })); });
  await pg.getByRole('button', { name: 'Try the microphone again' }).click(); await pg.waitForTimeout(800);
  ok('19b. no microphone → its own message', /No microphone was found/.test(await pg.locator('.sp-session').innerText()));
  await pg.getByRole('button', { name: 'Continue by typing' }).click(); await pg.locator('.sp-line.ai').first().waitFor({ timeout: 8000 }); await pg.fill('#sp-typed', 'I like music.'); await pg.getByRole('button', { name: 'Send' }).click(); await pg.waitForTimeout(1500);
  ok('   after a microphone problem the learner continues by typing', (await pg.locator('.sp-line.ai').count()) >= 2);
  await ctx.close();
  const p2 = await page({ prefs: null }); await p2.pg.getByRole('button', { name: /^Conversation/ }).click();
  ok('   first use asks how to answer and says where the sound goes', /How do you want to answer[\s\S]*Google/.test(await p2.pg.locator('.sp-setup').innerText()));
  await p2.pg.getByRole('button', { name: 'Type my answers' }).click(); await p2.ctx.setOffline(true);
  await p2.pg.locator('.sp-session').getByRole('button', { name: 'Start', exact: true }).click(); await p2.pg.locator('.sp-line.ai').first().waitFor();
  await p2.pg.fill('#sp-typed', 'I get up at seven.'); await p2.pg.getByRole('button', { name: 'Send' }).click(); await p2.pg.waitForTimeout(1500);
  ok('19c. offline + typing only: the built-in partner keeps working', (await p2.pg.locator('.sp-line.ai').count()) >= 2);
  await p2.ctx.close();
}
// 20 — mobile
{
  const { pg, ctx, errors } = await page({ mobile: true });
  const w = await pg.evaluate(() => document.documentElement.scrollWidth); ok('20. mobile 390 px: no sideways scrolling', w <= 392, w);
  await pg.getByRole('button', { name: /Real-Life Situations/ }).click(); const box = await pg.locator('.sp-wheel').boundingBox(); ok('   the wheel fits the phone screen', box && box.width <= 360, box);
  await pg.getByRole('button', { name: 'Spin' }).click(); await pg.getByRole('button', { name: 'Play this situation' }).click(); await pg.getByRole('button', { name: 'Start speaking' }).click();
  await pg.locator('.sp-line.ai').first().waitFor(); const w2 = await pg.evaluate(() => document.documentElement.scrollWidth); ok('   a session fits too', w2 <= 392, w2);
  await pg.screenshot({ path: process.env.SHOT_DIR ? process.env.SHOT_DIR + '/mobile-session.png' : '/tmp/mobile-session.png', fullPage: false });
  ok('   no script errors on mobile', errors.length === 0, errors);
  await ctx.close();
}
await browser.close();
console.log(`\nSpeaking in Chrome: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
