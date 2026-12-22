// LEVEL UP Speaking · the server function api/speaking.js with fake providers (nothing leaves this computer, no real keys):
// sign-in and origin checks, flags OFF by default, consent, limits counted BEFORE a paid call, Azure request and parsing,
// realtime secret, feedback parsing, hostile bodies. Run: npm run test:speaking-api
import { createSign, generateKeyPairSync } from 'node:crypto';
import { encodeWav } from '../src/speaking/audio';
import { flags, wavInfo, normaliseAzure, parseFeedback, finishTurn, cleanContext, partnerPrompt, azureRequest, realtimeSession, speechText, ttsRequest, voiceSpeed, voiceRole, VOICES } from '../api/_speaking.js';
let pass = 0, fail = 0; const ok = (n: string, c: unknown, x: unknown = '') => { if (c) pass++; else { fail++; console.log('  ✗', n, JSON.stringify(x).slice(0, 400)); } };
const ISSUER = 'https://warm-ray-7538.clerk.accounts.dev', SITE = 'https://lvlup.test';
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 }), jwk = { ...(publicKey.export({ format: 'jwk' }) as any), kid: 'k', use: 'sig' };
const calls: string[] = []; let dbAnswers: Record<string, unknown> = {}, azureBody: any = null, azureHeaders: any = null, ttsSeen: any = null, ttsStatus = 200;
const AZ = { RecognitionStatus: 'Success', DisplayText: 'I think three trees.', NBest: [{ Confidence: 0.91, Display: 'I think three trees.', PronunciationAssessment: { AccuracyScore: 71, FluencyScore: 88, CompletenessScore: 100, PronScore: 76 },
  Words: [{ Word: 'i', PronunciationAssessment: { AccuracyScore: 98, ErrorType: 'None' }, Phonemes: [{ Phoneme: 'ay', PronunciationAssessment: { AccuracyScore: 98 } }] },
    { Word: 'think', PronunciationAssessment: { AccuracyScore: 41, ErrorType: 'Mispronunciation' }, Phonemes: [{ Phoneme: 'th', PronunciationAssessment: { AccuracyScore: 12 } }, { Phoneme: 'ih', PronunciationAssessment: { AccuracyScore: 90 } }] },
    { Word: 'three', PronunciationAssessment: { AccuracyScore: 66, ErrorType: 'None' }, Phonemes: [] }, { Word: 'trees', PronunciationAssessment: { AccuracyScore: 95, ErrorType: 'None' }, Phonemes: [] }] }] };
(globalThis as any).fetch = async (url: string, init: any) => {
  const u = String(url), J = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s });
  if (u.endsWith('/jwks.json')) return J({ keys: [jwk] });
  const rpc = /\/rpc\/(\w+)/.exec(u); if (rpc) { calls.push('db:' + rpc[1]); const a = dbAnswers[rpc[1]]; return a === 404 ? new Response('', { status: 404 }) : J(a ?? 'ok'); }
  if (u.includes('stt.speech.microsoft.com') || u.includes('cognitiveservices.azure.com')) { calls.push('azure'); azureBody = init.body; azureHeaders = init.headers; return J(AZ); }
  if (u.startsWith('https://api.elevenlabs.io/')) { calls.push('elevenlabs'); ttsSeen = { url: u, headers: init.headers, body: JSON.parse(init.body) };
    if (ttsStatus !== 200) return new Response('{"detail":"x"}', { status: ttsStatus });
    return new Response(new ReadableStream({ start(c) { c.enqueue(new Uint8Array([0xff, 0xfb, 1, 2])); c.enqueue(new Uint8Array([3, 4])); c.close(); } }), { status: 200, headers: { 'content-type': 'audio/mpeg' } }); }
  if (u.includes('api.openai.com/v1/realtime/client_secrets')) { calls.push('realtime'); return J({ value: 'ek_test_only', expires_at: 1 }); }
  if (u.includes('api.openai.com')) { calls.push('openai'); const body = JSON.parse(init.body); const fb = /JSON object/.test(body.instructions || '');
    return J({ output: [{ type: 'message', content: [{ type: 'output_text', text: fb ? 'Here: {"didWell":["Clear answers"],"mistakes":[{"said":"he go","better":"he goes","why":"-s"}],"coherence":70,"task":"80","evil":"x"}' : '**Great!** Where are you flying to today?' }] }] }); }
  throw new Error('unexpected ' + u);
};
const handler = (await import('../api/speaking.js')).default;
const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url'), now = () => Math.floor(Date.now() / 1000);
let n = 0; const tok = (x: object = {}) => { const m = b64({ alg: 'RS256', kid: 'k' }) + '.' + b64({ iss: ISSUER, sub: 'user_sp' + n++, azp: SITE, exp: now() + 600, ...x }); return m + '.' + createSign('RSA-SHA256').update(m).sign(privateKey).toString('base64url'); };
async function call(body: unknown, token = tok(), headers: object = {}) {
  const out: any = { code: 200, body: null, bytes: [] as Buffer[], hdr: {} as Record<string, string>, headersSent: false, setHeader(k: string, v: string) { out.hdr[k.toLowerCase()] = v; }, status(c: number) { out.code = c; return out; }, json(b: unknown) { out.body = b; out.headersSent = true; return out; }, write(b: Buffer) { out.headersSent = true; out.bytes.push(b); }, end() { out.ended = true; } };
  await handler({ method: 'POST', headers: { origin: SITE, host: 'lvlup.test', authorization: 'Bearer ' + token, ...headers }, body }, out); return out as { code: number; body: any };
}
const ENV0 = { ...process.env };
const env = (x: Record<string, string | undefined>) => { for (const k of Object.keys(process.env)) if (/^(SPEAKING_|AZURE_|OPENAI_|AI_|ANTHROPIC_|GEMINI_|ELEVENLABS_)/.test(k)) delete process.env[k]; Object.assign(process.env, x); };
const wav = (sec: number) => Buffer.from(encodeWav(new Float32Array(Math.round(sec * 16000)).map((_, i) => 0.2 * Math.sin(i / 8)))).toString('base64');

// ---------- pure helpers
env({});
const f0 = flags(); ok('defaults: every paid engine is OFF', !f0.dialogue && f0.pronunciation === 'off' && f0.realtime === 'off' && f0.maxSessionSec === 600, f0);
ok('a flag without its key stays OFF', flags({ SPEAKING_PRONUNCIATION: 'azure', SPEAKING_REALTIME: 'openai' } as any).pronunciation === 'off' && flags({ SPEAKING_REALTIME: 'openai' } as any).realtime === 'off');
ok('flag + key + region → Azure on', flags({ SPEAKING_PRONUNCIATION: 'azure', AZURE_SPEECH_KEY: 'k', AZURE_SPEECH_REGION: 'westeurope' } as any).pronunciation === 'azure');
ok('limits are clamped', flags({ SPEAKING_MAX_SESSION_SECONDS: '999999' } as any).maxSessionSec === 600 && flags({ SPEAKING_MAX_SESSION_SECONDS: '300' } as any).maxSessionSec === 300);
ok('WAV check: 16 kHz mono 16-bit, 0.5–30 s', wavInfo(Buffer.from(wav(3), 'base64')).ok && wavInfo(Buffer.from(wav(31), 'base64')).why === 'too_long' && wavInfo(Buffer.from(wav(0.2), 'base64')).why === 'too_short' && wavInfo(Buffer.from('RIFFxxxxWAVEnope' + 'x'.repeat(40))).why === 'not_wav');
const az = normaliseAzure(AZ, { locale: 'en-GB', scripted: true, seconds: 3 });
ok('Azure result → common shape: scores, words, phonemes, nothing invented', az.ok && az.result.scores.accuracy === 71 && az.result.scores.prosody === null && az.result.words[1].phonemes[0].p === 'th' && az.result.words[1].error === 'Mispronunciation', az);
ok('unscripted: no completeness score', normaliseAzure(AZ, { locale: 'en-GB', scripted: false, seconds: 3 }).result.scores.completeness === null);
ok('no speech → no result, no score', normaliseAzure({ RecognitionStatus: 'NoMatch' }, { locale: 'en-GB', scripted: false, seconds: 1 }).why === 'no_speech');
const rq = azureRequest({ AZURE_SPEECH_KEY: 'secret-key', AZURE_SPEECH_REGION: 'westeurope' }, { locale: 'en-GB', reference: 'I think.', seconds: 2 }), hdr = JSON.parse(Buffer.from(rq.headers['Pronunciation-Assessment'], 'base64').toString());
ok('Azure request: short-audio REST URL, WAV content type, phoneme granularity, miscue for reading, no prosody for en-GB', /westeurope\.stt\.speech\.microsoft\.com\/speech\/recognition\/conversation\/cognitiveservices\/v1\?language=en-GB/.test(rq.url) && /samplerate=16000/.test(rq.headers['Content-Type']) && hdr.Granularity === 'Phoneme' && hdr.EnableMiscue === 'True' && hdr.EnableProsodyAssessment === 'False', [rq.url, hdr]);
ok('en-US asks for prosody and IPA', JSON.parse(Buffer.from(azureRequest({ AZURE_SPEECH_KEY: 'k', AZURE_SPEECH_REGION: 'eastus' }, { locale: 'en-US', reference: '', seconds: 2 }).headers['Pronunciation-Assessment'], 'base64').toString()).EnableProsodyAssessment === 'True');
const fb = parseFeedback('noise {"didWell":["a"],"mistakes":[{"said":"x","better":"y"},{"said":""}],"vocabulary":["w – m"],"coherence":"140","task":-3,"other":1} more');
ok('feedback JSON is validated and clipped', fb && fb.mistakes.length === 1 && fb.coherence === 100 && fb.task === 0 && !(fb as any).other, fb);
ok('broken feedback → null', parseFeedback('not json') === null && parseFeedback('{bad') === null);
ok('a spoken turn has no Markdown and at most 60 words', finishTurn('**Hi** # there') === 'Hi there' && finishTurn('w '.repeat(100)).split(' ').length <= 61);
const ctx = cleanContext({ title: '<script>alert(1)</script>Airport', missions: ['a'.repeat(500), 'b', 'c', 'd', 'e', 'f', 'g', 'h'], aiRole: { x: 1 } });
ok('context from the browser is data: no tags, short, at most 6 missions', !/[<>]/.test(ctx.title) && ctx.missions.length === 6 && ctx.missions[0].length <= 100 && typeof ctx.aiRole === 'string');
ok('partner prompt: role, level rule, no correction during the talk, safety', /Check-in agent/.test(partnerPrompt('situation', 'A1', cleanContext({ aiRole: 'Check-in agent', missions: ['Show documents'] }))) && /at most 12 words/.test(partnerPrompt('conversation', 'A1', ctx)) && /Do not correct mistakes during/.test(partnerPrompt('ielts', 'B2', ctx)) && /under 13/.test(partnerPrompt('ielts', 'B2', ctx)));
const rs = realtimeSession(flags({ SPEAKING_REALTIME: 'openai', OPENAI_API_KEY: 'k' } as any), 'B1', 'conversation', ctx);
ok('realtime session: mini model, semantic VAD with interruption, short-lived secret', rs.session.model === 'gpt-realtime-mini' && rs.session.audio.input.turn_detection.type === 'semantic_vad' && rs.session.audio.input.turn_detection.interrupt_response === true && rs.expires_after.seconds <= 600);

// ---------- the endpoint
env({});
ok('GET is refused', await (async () => { const out: any = { code: 0, setHeader() {}, status(c: number) { out.code = c; return out; }, json() { return out; } }; await handler({ method: 'GET', headers: {} }, out); return out.code === 405; })());
ok('no session → 401', (await call({ op: 'status' }, 'x.y.z')).code === 401);
ok('another website → 403', (await call({ op: 'status' }, tok(), { origin: 'https://evil.test' })).code === 403);
let s = await call({ op: 'status' }); ok('status with nothing configured: all off, the free engines are used', s.code === 200 && s.body.dialogue === false && s.body.pronunciation === 'off' && s.body.realtime === 'off', s);
calls.length = 0; s = await call({ op: 'turn', turns: [{ who: 'me', text: 'hi' }] }); ok('turn without the flag → not_configured, no provider call', s.code === 503 && !calls.includes('openai'), [s, calls]);
calls.length = 0; s = await call({ op: 'pronounce', audio: wav(2), consent: true }); ok('pronounce without the flag → not_configured, no Azure call', s.code === 503 && !calls.includes('azure'));
s = await call({ op: 'realtime' }); ok('realtime without the flag → not_configured', s.code === 503);
env({ SPEAKING_AI: 'on', AI_PROVIDER: 'openai', OPENAI_API_KEY: 'test-only', AI_STUDENTS: 'on', SPEAKING_PRONUNCIATION: 'azure', AZURE_SPEECH_KEY: 'secret-key', AZURE_SPEECH_REGION: 'westeurope', SPEAKING_REALTIME: 'openai' });
dbAnswers = { ai_mode: 'allowed', ai_take: 'ok', speaking_take: 'ok' };
s = await call({ op: 'status' }); ok('status with everything configured and the school allowing it', s.body.dialogue === true && s.body.pronunciation === 'azure' && s.body.realtime === 'openai', s);
dbAnswers.ai_mode = 'no_consent'; s = await call({ op: 'status' }); ok('no parent permission → everything off for the student, with the reason', s.body.dialogue === false && s.body.pronunciation === 'off' && s.body.reason === 'no_consent', s);
calls.length = 0; s = await call({ op: 'pronounce', audio: wav(2), consent: true }); ok('…and no audio goes to Azure', s.code === 403 && !calls.includes('azure'), [s, calls]);
dbAnswers.ai_mode = 'allowed';
calls.length = 0; s = await call({ op: 'turn', mode: 'situation', level: 'B1', context: { aiRole: 'Check-in agent' }, turns: [{ who: 'ai', text: 'Good morning.' }, { who: 'me', text: 'Hello, my e-mail is anna@example.com' }] });
ok('turn: counted first (ai_take), then one cheap model call, Markdown removed', s.code === 200 && s.body.text === 'Great! Where are you flying to today?' && calls.indexOf('db:ai_take') < calls.indexOf('openai'), [s, calls]);
calls.length = 0; s = await call({ op: 'turn', turns: [{ who: 'me', text: 'I want to kill myself' }] }); ok('a learner in danger gets people to talk to, nothing goes to the model', s.body.care === true && !calls.includes('openai'));
dbAnswers.ai_take = 'user_limit'; calls.length = 0; s = await call({ op: 'turn', turns: [{ who: 'me', text: 'hello' }] }); ok('over the daily limit → 429, no model call', s.code === 429 && !calls.includes('openai'), s); dbAnswers.ai_take = 'ok';
s = await call({ op: 'feedback', mode: 'conversation', level: 'B1', turns: [{ who: 'me', text: 'he go to school' }] }); ok('feedback: validated JSON only', s.code === 200 && s.body.feedback.mistakes[0].better === 'he goes' && s.body.feedback.task === 80 && !('evil' in s.body.feedback), s);
calls.length = 0; s = await call({ op: 'pronounce', audio: wav(2) }); ok('pronounce needs the learner\'s consent', s.code === 400 && s.body.error === 'consent' && !calls.includes('azure'));
calls.length = 0; s = await call({ op: 'pronounce', audio: wav(3), consent: true, locale: 'en-GB', reference: 'I think three trees.' });
ok('pronounce: seconds counted BEFORE the Azure call, original WAV bytes sent, normalised result', s.code === 200 && calls.indexOf('db:speaking_take') < calls.indexOf('azure') && Buffer.isBuffer(azureBody) && azureBody.length === 44 + 3 * 32000 && s.body.result.words.length === 4, [s.code, calls]);
ok('the Azure key is only in the request to Azure, never in the answer', azureHeaders['Ocp-Apim-Subscription-Key'] === 'secret-key' && !JSON.stringify(s.body).includes('secret-key'));
dbAnswers.speaking_take = 404; calls.length = 0; s = await call({ op: 'pronounce', audio: wav(2), consent: true }); ok('without migration 18 the paid call is refused (never uncounted)', s.code === 503 && !calls.includes('azure'), s);
dbAnswers.speaking_take = 'user_limit'; calls.length = 0; s = await call({ op: 'pronounce', audio: wav(2), consent: true }); ok('over the daily seconds → 429, no Azure call', s.code === 429 && !calls.includes('azure'));
dbAnswers.speaking_take = 'off'; s = await call({ op: 'pronounce', audio: wav(2), consent: true }); ok('switched off by the administrator → 503', s.code === 503); dbAnswers.speaking_take = 'ok';
for (const [name, audio] of [['too long', wav(31)], ['not base64 audio', 'abc'], ['huge', 'A'.repeat(1500000)], ['object', { a: 1 }]] as [string, unknown][]) { calls.length = 0; const r = await call({ op: 'pronounce', audio, consent: true }); ok('bad audio refused: ' + name, r.code === 400 && !calls.includes('azure'), r); }
calls.length = 0; s = await call({ op: 'realtime', level: 'B1', mode: 'conversation' }); ok('realtime: counted, then a short-lived secret (never the API key)', s.code === 200 && s.body.secret === 'ek_test_only' && !JSON.stringify(s.body).includes('test-only') && calls.indexOf('db:speaking_take') < calls.indexOf('realtime'), [s, calls]);
for (const body of [null, 5, 'x', [], { op: 'nope' }, { op: 'turn', turns: 'abc' }, { op: 'turn', turns: [null, {}, { who: 'system', text: { a: 1 } }] }, JSON.parse('{"__proto__":{"staff":true},"op":"status"}')]) {
  let r: any; try { r = await call(body); } catch (e) { r = { code: 'crash ' + e }; } ok('strange body handled: ' + JSON.stringify(body), [200, 400, 403, 503].includes(r.code), r); }
env({ ...{ SPEAKING_AI: 'on', AI_PROVIDER: 'openai', OPENAI_API_KEY: 'test-only', AI_STUDENTS: 'on' }, SPEAKING_ENABLED: 'off' }); ok('emergency switch SPEAKING_ENABLED=off stops everything', (await call({ op: 'status' })).code === 503);
env({ SPEAKING_AI: 'on', AI_PROVIDER: 'openai', OPENAI_API_KEY: 'test-only', AI_STUDENTS: 'on', SPEAKING_TURNS_PER_MINUTE: '3' });
const one = tok(); let limited = 0; for (let i = 0; i < 6; i++) if ((await call({ op: 'status' }, one)).code === 429) limited++; ok('per-minute limit per person', limited === 3, limited);
env({ SPEAKING_AI: 'on', AI_PROVIDER: 'gemini', GEMINI_API_KEY: 'test-only' }); ok('Gemini (18+ only) is never used for students', (await call({ op: 'status' })).body.dialogue === false && (await call({ op: 'status' }, tok({ levelup_role: 'Teacher' }))).body.dialogue === true);
// ---------- the partner's voice (ElevenLabs), with a fake ElevenLabs
ok('voice helpers: exact text kept, tags and control characters removed, 420 characters at most', speechText('Hi there! <b>Where</b>\n are you?') === 'Hi there! Where are you?' && speechText('word '.repeat(200)).length <= 420 && speechText(null) === '');
ok('voice speed follows the CEFR pace and stays natural (0.8–1.1)', voiceSpeed(0.85) === 0.85 && voiceSpeed(0.3) === 0.8 && voiceSpeed(3) === 1.1 && voiceSpeed('x') === 1);
env({}); ok('voice OFF by default and without the key', flags().voice === 'off' && flags({ SPEAKING_VOICE: 'elevenlabs' } as any).voice === 'off');
const fv = flags({ SPEAKING_VOICE: 'elevenlabs', ELEVENLABS_API_KEY: 'el-secret' } as any);
const cfg = (x: object) => flags({ SPEAKING_VOICE: 'elevenlabs', ELEVENLABS_API_KEY: 'k', ...x } as any), ROLES = ['examiner', 'partner', 'pronunciation'] as const;
ok('three roles, three different constant voices, Multilingual v2 by default', fv.voice === 'elevenlabs' && fv.voiceModel === 'eleven_multilingual_v2' && new Set(ROLES.map(r => fv.voices[r].id)).size === 3 && ROLES.every(r => fv.voices[r].id === VOICES[r].id && /^[A-Za-z0-9]{20}$/.test(VOICES[r].id)));
ok('no voice from the ElevenLabs Default list that stops working on 31 December 2026', !['Xb7hH8MSUJpSbSDYk0k2', 'onwK4e9ZLuTAKqWW03F9', 'JBFqnCBsd6RMkjVDRZzb', 'pFZP5JQG7iQjIQuC4Bku'].some(old => ROLES.some(r => VOICES[r].id === old)));
ok('a bad voice id or model from the settings falls back to the safe one', cfg({ SPEAKING_VOICE_ID: '../../x', SPEAKING_VOICE_MODEL: 'evil' }).voices.partner.id === VOICES.partner.id && cfg({ SPEAKING_VOICE_MODEL: 'evil' }).voiceModel === 'eleven_multilingual_v2' && cfg({ SPEAKING_VOICE_MODEL: 'eleven_turbo_v2_5' }).voiceModel === 'eleven_multilingual_v2');
ok('the owner can set one voice for all roles, or a voice for one role', ROLES.every(r => cfg({ SPEAKING_VOICE_ID: 'abcdefghij1234567890' }).voices[r].id === 'abcdefghij1234567890') && cfg({ SPEAKING_VOICE_ID_EXAMINER: 'abcdefghij1234567890' }).voices.examiner.id === 'abcdefghij1234567890' && cfg({ SPEAKING_VOICE_ID_EXAMINER: 'abcdefghij1234567890' }).voices.partner.id === VOICES.partner.id);
ok('an unknown role is the partner, never something from the request', voiceRole('evil') === 'partner' && voiceRole('__proto__') === 'partner' && voiceRole(null) === 'partner' && voiceRole('examiner') === 'examiner');
const tr = ttsRequest({ ELEVENLABS_API_KEY: 'el-secret' }, fv, 'Hello there.', 0.9), tb = JSON.parse(tr.body);
ok('ElevenLabs request: streaming endpoint, MP3, key only in the header, exact text, natural settings', tr.url === `https://api.elevenlabs.io/v1/text-to-speech/${VOICES.partner.id}/stream?output_format=mp3_44100_64` && tr.headers['xi-api-key'] === 'el-secret' && tb.text === 'Hello there.' && tb.model_id === 'eleven_multilingual_v2' && tb.voice_settings.speed === 0.9 && tb.voice_settings.stability === 0.5, [tr.url, tb]);
calls.length = 0; s = await call({ op: 'voice', text: 'Hi' }); ok('voice without the flag → not_configured, no ElevenLabs call', s.code === 503 && !calls.includes('elevenlabs'));
env({ SPEAKING_VOICE: 'elevenlabs', ELEVENLABS_API_KEY: 'el-secret', SPEAKING_VOICE_CHARS_PER_HOUR: '400' }); dbAnswers = { ai_mode: 'allowed', speaking_take: 'ok' };
s = await call({ op: 'status' }); ok('status names the voice of each role, no ids', s.body.voice === 'elevenlabs' && ROLES.every(r => s.body.voiceNames[r] === VOICES[r].name) && !JSON.stringify(s.body).includes(VOICES.partner.id), s.body);
const said = "Hi there! Let's talk about learning. What do you find most interesting about learning English?";
calls.length = 0; ttsSeen = null; s = await call({ op: 'voice', text: said, rate: 0.9, role: 'examiner', voiceId: 'someoneElse123', model: 'eleven_v3' });
ok('voice: counted BEFORE the call, then the audio is streamed back as MP3', s.code === 200 && s.hdr['content-type'] === 'audio/mpeg' && Buffer.concat(s.bytes).length === 6 && (s as any).ended && calls.indexOf('db:speaking_take') < calls.indexOf('elevenlabs'), [s.code, calls]);
ok('the browser cannot change the voice or model, and the EXACT partner text is spoken', ttsSeen.url.includes(VOICES.examiner.id) && !ttsSeen.url.includes('someoneElse') && ttsSeen.body.model_id === 'eleven_multilingual_v2' && ttsSeen.body.text === said, ttsSeen);
ok('the ElevenLabs key never reaches the browser', !JSON.stringify(s.hdr).includes('el-secret') && !Buffer.concat(s.bytes).toString().includes('el-secret'));
dbAnswers.speaking_take = 404; calls.length = 0; s = await call({ op: 'voice', text: 'Hello' }); ok('voice without migration 18 → refused, never uncounted', s.code === 503 && !calls.includes('elevenlabs'));
dbAnswers.speaking_take = 'user_limit'; calls.length = 0; s = await call({ op: 'voice', text: 'Hello' }); ok('voice over the daily limit → 429, no call', s.code === 429 && !calls.includes('elevenlabs')); dbAnswers.speaking_take = 'ok';
dbAnswers.ai_mode = 'no_consent'; calls.length = 0; s = await call({ op: 'voice', text: 'Hello' }); ok('voice for a student without the school\'s permission → refused', s.code === 403 && !calls.includes('elevenlabs')); dbAnswers.ai_mode = 'allowed';
s = await call({ op: 'voice', text: '   ' }); ok('empty text → 400', s.code === 400);
const vt = tok(); let refused = 0; for (let i = 0; i < 6; i++) if ((await call({ op: 'voice', text: 'x'.repeat(100) }, vt)).code === 429) refused++; ok('characters per hour per person are limited', refused === 2, refused);
ttsStatus = 401; s = await call({ op: 'voice', text: 'Hello' }); ok('a refused key → a clear error, no key in the answer', s.code === 502 && s.body.error === 'voice_key'); for (const st of [400, 402, 404]) { ttsStatus = st; s = await call({ op: 'voice', text: 'Hello' }); ok('a removed voice or a plan without it → voice_setup (' + st + ')', s.code === 502 && s.body.error === 'voice_setup'); } ttsStatus = 429; s = await call({ op: 'voice', text: 'Hello' }); ok('ElevenLabs quota → 429 quota', s.code === 429 && s.body.error === 'quota'); ttsStatus = 200;
Object.assign(process.env, ENV0);
console.log(`speaking api: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
