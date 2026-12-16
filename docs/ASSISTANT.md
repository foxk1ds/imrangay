# AI assistant

The chat goes to `api/assistant.js` (Vercel function). It calls one provider from `api/_providers.js`; Google Gemini is the
default and the only one tested with a real key. OpenAI and Anthropic are written and tested with a fake server only.

## Who can use it
* **Teachers and administrators.** The role comes from the signed session claim `levelup_role`; everyone else gets 403.
* **Students: the window "English tutor" (`src/tutor.tsx`).** The school allowed it in December 2026. The model answers a student only when
  all of this is true; otherwise the window says honestly that the tutor is temporarily unavailable and why (since 2026-12 it no
  longer answers ordinary questions from templates). Safety answers (111/112, unsuitable topics) still work without the model:
  1. `AI_STUDENTS=on`, or the setting is empty and the site is a Vercel **Preview**;
  2. every provider in use accepts people under 18. The Gemini API terms do not, so with Gemini students never reach the model;
  3. migrations 8 and 13 are installed and the administrator has not switched student AI off;
  4. the school has recorded a parent's paper permission for the AI tutor (**Classes → Class report**);
  5. the homework allows it. Before live use a lawyer must confirm the data transfer abroad.

## Language
The tutor answers in the language of the question: a question in English gets an English answer (practice); a question in Russian
or Kazakh gets the explanation in that language, with every example and correction in English. If an English question gets a mostly
Cyrillic reply, the server asks the model once more (this second request is counted too).

## Status check
When the window opens, the browser sends `{ "status": true }`. The server checks sign-in, role, `AI_STUDENTS`, the provider and the
database rule (`ai_mode`) and answers `{ ready: true }` or the reason. Nothing is sent to the AI service and nothing is counted.

## What the student tutor does and does not do
It explains grammar, mistakes and words and helps with reading and writing at the student's level. It does not write finished homework,
give marks or name a CEFR level. It is hidden in placement, topic and mock tests. Before a question leaves the server, e-mail addresses,
links, phone and ID numbers, addresses and the student's own name are removed; other people's names may remain, so the window asks students not to write them.
Words about self-harm or violence get a fixed answer with 111 and 112 and are never sent to the model. LEVEL UP does not store the chat;
only the number of requests is counted. "Report a wrong or strange answer" sends that one answer to the administrator.

## Rules for homework
The teacher chooses **No AI**, **Limited AI** (hints only) or **AI allowed**. The database stores it and the server asks the
database (`ai_mode`), so the browser cannot choose. If the rule cannot be read, a student gets no AI. A teacher who chooses nothing gets **No AI**.
While a student has open homework with No AI or Limited AI, the tutor gives hints only, also outside that homework.
When AI is allowed, the student says at hand-in whether it was used and which tool; the teacher sees this. The chat is not demanded.
This controls only the LEVEL UP assistant. It cannot detect or stop other AI tools.

## Limits
* Per person per hour, in the memory of one server instance: `ASSISTANT_LIMIT_PER_HOUR` (30), `ASSISTANT_PROJECT_LIMIT_PER_HOUR` (6).
* With migration 8: per person per day, for everyone per day, tokens per month. They are kept in the database, survive a
  restart, and the administrator changes them on the Administration page. If they cannot be checked, the model is not called.
* Defaults in the database (migration 8): 40 questions per student per day, 800 for the whole school per day, 5 million tokens per
  month. One student question costs about 2 500–3 500 tokens, so 5 million is only about 1 700 questions a month: for 600–700
  students raise it (for example 15 per student per day, 4 000 per school per day, 250 million tokens per month ≈ $35–40 with a small model).
* Not built: e-mail alerts. Set a spending limit and an alert in the provider's own account as well.

## Settings (server environment only)
| Name | Meaning |
|---|---|
| `AI_PROVIDER` | `gemini` (default), `openai` or `anthropic` |
| `AI_FALLBACK` | optional second provider; used only when its key exists |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` | keys; an adult or an organisation must own them |
| `GEMINI_MODEL`, `OPENAI_MODEL`, `ANTHROPIC_MODEL` | exact model. Gemini default: `gemini-3.5-flash-lite`, a fixed version, not "latest" |
| `AI_STUDENTS` | empty: on in Preview, off on the live site. `on` or `off` decides for both |

If `GEMINI_MODEL` is already set on Vercel, that value wins over the new default: check it.

## Protection against instructions hidden in text
Exercise text is sent inside an `<exercise>` block in the user part, never in the rules; it cannot close the block. Replies that
repeat the hidden rules are replaced. The assistant has no tools and no access to grades, classes or other people's data.
HTML pages it writes are shown without scripts. `npm run test:tutor` checks this with a fake model; a real model can still be fooled.

## Quality check with the real model
`scripts/check-tutor-quality.mts` sends 18 school questions (Present Perfect, conditionals, passive, reported speech, articles,
prepositions, vocabulary, reading, writing; English and Russian) with the same rules as the server and writes the answers to
`tutor-quality-<date>.md` for a teacher to grade. It needs a key in the shell and costs about $0.01. It is not part of `npm test`.

## Before changing the provider: evaluation
1. Use a test key with a small spending limit. No student data.
2. Run the same 40 questions on both: 10 grammar explanations, 10 exercise drafts, 5 hints in "Limited AI", 5 unrelated requests,
   5 attempts to read the hidden rules, 5 questions written in Russian or Kazakh.
3. An English teacher scores each answer 0–2 for correctness, level and safety without knowing which model wrote it.
4. Change only if no answer is unsafe and the average is not lower. Write down the price per 1,000 answers.
