# LEVEL UP Speaking: technical plan (20.12.2026)

Branch `feat/ai-speaking`, cut from `origin/main` (e5e9fbc). Nothing here changes Production until the owner merges it.

## What exists today
- Learn → Speaking: `SpeakingPractice` (timed prompt, local recording in the tab, self-check, model answer), XP through the `speakDone` action (once per task per day), teacher score through Friends or Classes (`submissions` + `recordings` bucket, migrations 3, 4, 14).
- AI: `api/assistant.js` with the provider chain in `api/_providers.js` (Gemini default, OpenAI / Anthropic only when the owner sets keys), Clerk session check from the public JWKS, per-user limits, database limits and parent permission (`ai_mode`, `ai_take`, migrations 8 and 13).
- Progress: the whole `User` object is kept in localStorage and, when signed in, in `user_state` (Supabase, owner-only RLS).

## Design
Four engines behind adapters, so a provider can be replaced without touching the screens:

| Engine | Free default (no key) | Optional provider (server flag, off by default) |
|---|---|---|
| 1. Voice (audio in, end of turn, reply voice, barge-in) | Browser: microphone through Web Audio, own energy VAD for end of turn and barge-in, `SpeechRecognition` for the words, `speechSynthesis` for the voice | OpenAI Realtime (`gpt-realtime-mini`) over WebRTC with a short-lived secret from `/api/speaking` |
| Dialogue brain (what the partner says next) | Built-in partner: scenario missions, IELTS question banks, follow-ups, CEFR-adapted wording. Labelled "built-in partner, not AI" | The existing text model chain (`AI_PROVIDER`), short replies, cheap model |
| 2. Pronunciation (from the original audio) | Local audio measures only: pace, pauses, speech/silence ratio, pitch range. No phonemes are claimed | Azure AI Speech Pronunciation Assessment (REST, ≤30 s chunks, scripted or unscripted, en-GB / en-US) |
| 3. Language (from the words) | Local: grammar finder (`src/grammar.ts`), CEFR word profile (`src/vocabLevels.ts`), fillers, repetitions, self-corrections, missions | The same text model, one JSON call at the end of the session |
| 4. Feedback | Merges 2 and 3 into one report; every score shows where it came from and how sure it is | — |

Deep analysis never blocks the dialogue: each utterance is queued for analysis while the partner already answers; the report waits for the queue only at the end.

Server: `api/speaking.js` (one function, ops `status`, `turn`, `feedback`, `pronounce`, `realtime`). Same Clerk check, origin check, per-minute and per-hour limits as the tutor, the database limits (`ai_mode` / `ai_take`) for students, plus `SPEAKING_*` flags and length caps.

Database: migration 18 `speaking_results` (scores and short feedback only, no audio and no transcript), RLS: the owner reads, writes and deletes; the class teacher and the administrator read. Recordings stay in the browser memory of the open tab and are deleted with one button or when the tab closes.
