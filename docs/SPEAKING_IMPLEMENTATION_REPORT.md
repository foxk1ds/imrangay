# LEVEL UP Speaking: implementation report (2026-12-20)

Branch `feat/ai-speaking`, cut from `main` e5e9fbc. Not pushed, not merged, Production untouched.

## 1. Why the voice sounded robotic, and where "Hi there…" came from

- **Text:** "Hi there! Let's talk about learning. What do you find most interesting about learning English?" This is the opening line of the **built-in conversation partner** (`src/speaking/partner.ts`, `open()`) for B-levels: "Hi there!" + "Let's talk about <topic>" + the first topic question. It is not random text and not a test recording. The situation "Clothes shop" also opens with "Hi there!".
- **Engine:** the voice was the **browser's own speech synthesis** (Web Speech API, `speechSynthesis`). On a Mac it uses system voices. The code picked the first en-GB voice that matched a list, which included "Daniel", a dated system voice that sounds robotic.
- **Why it sounded broken ("I like go … right now"):**
  - The words were cut off. While I tested on 2026-12-20, about seven automated Chrome windows played the partner's lines aloud through the Mac speakers.
  - Each line was interrupted by the next test step: the typed answer and barge-in stop the voice mid-word.
  - A bug made this worse. After an interruption, `say()` never finished, so later answers were ignored.
  - What you heard was most likely those test windows. I can't confirm it from logs.
  - Both problems are fixed: tests now run with `--mute-audio`, and the interruption bug is fixed (see 3).
- **No old audio is replayed.** There are no test recordings in the app, and the voice starts only from `partnerSays()` or a "Listen" button.

## 2. The new voice: ElevenLabs

> **Changed on 2026-12-23.** All ElevenLabs Default voices, "Alice" among them, stop working on 31 December 2026. There are now three voices,
> one fixed ID per role: examiner **Finley** `fnYMz3F5gMEDGMWcH1ex`, conversation partner **Eldrin** `6WwXjDDEMyNmFG95zycZ`,
> pronunciation practice **Alicia** `BFd5oBc2DDna33pSi4Gf`. They need a paid ElevenLabs plan. The browser voice never starts by itself any more:
> without ElevenLabs the lines are text, and the learner may switch the browser voice on with a named button.
> The points "Voice", "One voice everywhere" and "Without ElevenLabs" below describe the version of 2026-12-20.

- **Voice:** "Alice" (ElevenLabs voice library, British English, clear and calm, made for teaching), id `Xb7hH8MSUJpSbSDYk0k2`.
- **Model:** `eleven_multilingual_v2`, the most natural. `eleven_flash_v2_5` is a flag for half the price.
- **Settings:** stability 0.5, similarity 0.75, speaker boost, text normalisation on. Speed follows the learner's level: 0.8–1.0, A1 slowest.
- **One voice everywhere:** AI Conversation, IELTS, Situations, the Pronunciation "Listen to the model" button and the report's "Listen" buttons all use one shared player (`CloudSpeaker`). The browser cannot choose the voice or model; the server ignores such fields. If a line fails, the text stays on screen with a short note, and the browser voice is **not** used instead, so you never hear a different voice by surprise.
- **Streaming:**
  - The server streams ElevenLabs' MP3 (`/stream`, mp3 44.1 kHz 64 kb/s) straight to the browser.
  - The browser plays it with MediaSource from the first chunk; where MediaSource is missing, it waits for the whole line.
  - Measured with the real API: first audio after **0.8–1.3 s** for a 70–94-character line.
- **Exact text:** the browser sends exactly the line shown on screen. The server only removes tags and control characters (max 420 characters). A test checks that the text equals the screen line.
- **Interruption:** the learner talks (barge-in through the microphone), types, or presses "Skip the partner's line". The audio stops at once and the request to ElevenLabs is cancelled, so the rest of the line is not paid for. The same happens when leaving a session or page.
- **Without ElevenLabs** (flag off), the browser voice is used, now picking the most natural voice on the device ("Premium/Enhanced/Siri/Google" first; novelty and "compact" voices last). The studio says which voice is active.

## 3. Changes in code and backend

| File | Change |
|---|---|
| `api/_speaking.js` | `VOICE`, `speechText`, `voiceSpeed`, `voiceSeconds`, `ttsRequest` (ElevenLabs streaming request); flags `SPEAKING_VOICE`, `SPEAKING_VOICE_ID`, `SPEAKING_VOICE_MODEL`, `SPEAKING_VOICE_CHARS_PER_HOUR` |
| `api/speaking.js` | New op `voice`: sign-in check, origin check, school permission for students, per-minute and per-hour limits, database limit counted **before** the call, streaming MP3, cancel on disconnect, clear errors (`voice_key`, `quota`). `status` reports the voice. |
| `supabase/migrations/20261220000018_speaking.sql` | `speaking_usage` / `speaking_take` accept the kind `voice` |
| `src/speaking/engines.ts` | `CloudSpeaker` (streaming player, Safari unlock, in-tab cache, stop); `browserVoice()` (best device voice); `BrowserVoice` uses the studio voice. **Bug fix:** `interrupt()` now ends the pending `say()`, so the dialogue no longer freezes after barge-in. |
| `src/speaking/SpeakingHub.tsx` | One shared speaker for all modes; the voice stops when leaving a page. **Bug fixes:** answers that arrive while the partner is thinking are answered (they were dropped); audio from turns with no recognised words is kept for the audio analysis. |
| `scripts/check-speaking-api.ts` | +17 voice tests (fake ElevenLabs) |
| `scripts/e2e-speaking-voice.mjs` | New: the studio voice in real Chrome with a real ElevenLabs MP3 (muted) |
| `scripts/e2e-speaking.mjs` | Whole studio in real Chrome with a fake microphone (muted) |
| `scripts/pron-testset.ts` | Pronunciation test set |
| `.env.example` | All Speaking server variables, without values |

The whole Speaking system (four modes, analyses, report, progress, migration 18) is described in `docs/SPEAKING_PLAN.md`.

## 4. Does the new voice really work?

- **The ElevenLabs request itself: yes, tested for real.** With the owner's existing key (free plan, from macOS Keychain; never printed), the server adapter made 2 real lines. The audio is correct MP3, 5.6 s and 5.0 s long. It used 131 credits.
- **Playback in the browser: yes, tested in real Chrome.** The real MP3 was served by a local stand-in for `/api/speaking`, because Clerk sign-in is off in the local copy. Result: 15/15, run twice.
- **The full chain on Vercel (browser → api/speaking → ElevenLabs): not tested yet.** It needs:
  1. Migration 18 on a Preview database.
  2. Vercel env (Preview first): `SPEAKING_VOICE=elevenlabs`, `ELEVENLABS_API_KEY=<key>`.
  3. `speaking_settings.enabled = true` through `set_speaking_limits`, by an Administrator.
  4. A Preview deploy.
- **The key:** it has only the text-to-speech permission. Its plan could not be read; my notes say Free. The Free plan is non-commercial, and the ElevenLabs account holder must be 18+. A school needs a paid plan in the school's (adult) name. Rotating the key is recommended: it was once pasted in chat.

## 5. Test results (2026-12-20, this computer)

| Check | Result |
|---|---|
| `tsc --noEmit` | clean |
| `npm run build` | OK |
| ESLint (speaking, api, scripts) | clean |
| Engines and analysis (`check-speaking.ts`) | 70/70 |
| Server with fake providers (`check-speaking-api.ts`) | 69/69 |
| Database rules on PGlite (`speaking.test.mts`) | 30/30 |
| Whole studio in Chrome, fake microphone (`e2e-speaking.mjs`) | 41/41 |
| Studio voice in Chrome, real ElevenLabs MP3 (`e2e-speaking-voice.mjs`) | 15/15 (twice) |

### The brief's 20 checks

| # | Check | Status |
|---|---|---|
| 1 | Speaking opens | ✓ Chrome |
| 2 | Mic permission | ✓ Chrome (fake prompt). Denied and missing paths ✓ |
| 3 | Recording starts | ✓ the level meter moves, audio kept |
| 4 | AI gets audio | ✓ the speech detector hears it and the turn ends on silence. Speech-to-text needs Google's service: **not testable in headless Chrome**; typed answers used instead |
| 5 | Voice reply | ✓ ElevenLabs MP3 played (stand-in server). Full Vercel chain not tested |
| 6 | Dialogue continues | ✓ (a bug that dropped answers was fixed) |
| 7 | Interrupt AI | ✓ skip, typing and microphone barge-in (a bug that froze the dialogue was fixed) |
| 8–10 | IELTS Parts 1, 2, 3 | ✓ (cue card, 60 s preparation, 120 s talk, rounding-off question, probing) |
| 11 | Situations | ✓ airport role-play, 4/4 missions |
| 12 | Wheel | ✓ 20 situations, random, filters |
| 13 | Pronunciation from original audio | ✓ timing, pauses, pace, pitch from the recording. **Sounds need Azure: not tested with a real key** |
| 14 | Language analysed separately | ✓ |
| 15 | Results shown | ✓ |
| 16 | Progress saved | ✓ locally and in the profile. Cloud table needs migration 18 (tested on PGlite) |
| 17 | Survives reload | ✓ |
| 18 | Others can't see results | ✓ row-level security on PGlite (30 tests). Not tested on the real Supabase |
| 19 | API errors handled | ✓ microphone denied, no microphone, offline; server errors in unit tests |
| 20 | Mobile | ✓ Chrome at 390 px (emulated). **Real iPhone/Safari not tested** |

### Pronunciation test set (`scripts/pron-testset.ts`)

Synthetic macOS voice (not a learner), no pronunciation service:

| recording | speech | pauses / long | longest | syll/s | fluency | pronunciation |
|---|---|---|---|---|---|---|
| correct | 2.4 s | 0 / 0 | 0.0 s | 4.2 | 78 | not measured |
| wrong sounds (same transcript) | 2.4 s | 0 / 0 | 0.0 s | 4.2 | 78 | not measured |
| long pauses | 2.9 s | 3 / 3 | 1.6 s | 3.7 | 39 | not measured |
| repetitions | 3.6 s | 1 / 0 | 0.3 s | 3.8 | 66 | not measured |
| self-correction | 3.4 s | 0 / 0 | 0.0 s | 3.8 | 78 | not measured |
| slow | 2.9 s | 0 / 0 | 0.0 s | 3.5 | 78 | not measured |
| fast | 1.8 s | 0 / 0 | 0.0 s | 5.7 | 72 | not measured |

What this shows:
- Pauses and repetitions lower **fluency only**. Pronunciation is never inferred from them or from the text.
- With the same transcript, "wrong sounds" **cannot** be told apart without the pronunciation service. The report says "not measured" instead of guessing.
- A self-correction with "sorry" was not detected (a known limit).
- The real Azure test needs the owner's key.

## 6. New environment variables (server only, no values)

`SPEAKING_ENABLED`, `SPEAKING_VOICE`, `ELEVENLABS_API_KEY`, `SPEAKING_VOICE_ID`, `SPEAKING_VOICE_MODEL`, `SPEAKING_VOICE_CHARS_PER_HOUR`, `SPEAKING_AI`, `SPEAKING_PRONUNCIATION`, `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION`, `AZURE_SPEECH_ENDPOINT`, `SPEAKING_REALTIME`, `SPEAKING_REALTIME_MODEL`, `SPEAKING_MAX_SESSION_SECONDS`, `SPEAKING_MAX_TURNS`, `SPEAKING_TURNS_PER_HOUR`, `SPEAKING_TURNS_PER_MINUTE`, `SPEAKING_PRON_PER_HOUR`

## 7. New migration

`supabase/migrations/20261220000018_speaking.sql`, with rollback `supabase/rollback/20261220000018_down.sql`. It is not installed anywhere yet. Install it on Preview first, only with the owner's yes.

## 8. Known limits

- The full Vercel chain (Clerk → api/speaking → ElevenLabs, Azure, OpenAI) was not tested: it needs a deploy, env vars and migration 18.
- Azure pronunciation and OpenAI Realtime were never called with real keys.
- Safari and iPhone were not tested, not even emulated. The Safari unlock for audio is in the code but unverified.
- Browser speech recognition sends audio to Google (Chrome) or Apple (Safari). The learner is told so and can type instead.
- en-GB phoneme labels in Azure may be empty, and Azure prosody is en-US only.
- **ElevenLabs terms:** the account holder must be 18+, and Free is non-commercial. Only the partner's text is sent, never the learner's voice or name.
- **Kazakhstan personal-data law:** needs the adult owner and the school's IT. This report does not claim legal compliance.
