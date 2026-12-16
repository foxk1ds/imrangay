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
* Emergency switch: `AI_ENABLED=off` in the Vercel environment stops every AI request at once (teachers too). The person sees
  "The school has paused the AI tutor for now." Nothing goes to the provider or the database. Remove it or set `on` to resume
  (a new deployment is needed for a changed environment variable to take effect).
* Per person, in the memory of one server instance: `ASSISTANT_LIMIT_PER_MINUTE` (6, against scripts),
  `ASSISTANT_LIMIT_PER_HOUR` (30), `ASSISTANT_PROJECT_LIMIT_PER_HOUR` (6). Best effort only: several instances count apart.
* With migration 8, in the database (hold across instances and restarts): questions per person per day, questions for the whole
  school per day, counted tokens per month, and an on/off switch. If they cannot be checked, the model is not called.
  The administrator changes them on the Administration page (`set_ai_limits`).
* Defaults of migration 8 (40 / 800 / 5 million) are not a plan for students. Set them from the calculation below.
* Also set a hard monthly spend limit in the provider's own console (OpenAI: project budget; Anthropic: workspace spend limit).
  That limit stops the spending even if this code has a mistake.

### How the numbers are calculated (pilot, 16.12.2026)
Measured in this repository: tutor rules 3 673 characters + student rules about 1 500 → about 1 300–1 400 tokens.
A student message about 150 tokens; an answer 60–180 words, on average about 350 tokens (Russian needs more tokens than English);
the answer is capped at 700 tokens.

| Formula | Value |
|---|---|
| input of turn k of a dialog = system + (k−1) × (question + answer) + question | turn 1 ≈ 1 550, turn 2 ≈ 2 050, turn 3 ≈ 2 550 |
| average input per request (3-turn dialog) | ≈ 2 050 tokens |
| average output per request | ≈ 350 tokens |
| repeats (one regeneration when the language is wrong, retries) | + 5 % |
| real cost per request = (2 050 × input price + 350 × output price) × 1.05 | Haiku 5.5 or gpt-6-luna ($0.10 / $0.50 per million): ≈ $0.0004 |
| tokens counted by the database per request = characters ÷ 3 + 700 (the cap, not the real answer) | ≈ 3 000 |
| worst-case cost of 1 million counted tokens (every answer uses all 700 tokens) | ≈ $0.19 |
| requests per month (expected) = students × active share × questions per active student per day × school days | |

Expected use: half of the students use the tutor on a school day, 5 questions each, 22 school days.
Worst case: every student uses the full daily limit (15) on every day of a 30-day month.

| Students | Expected requests / month | Expected cost / month | Worst case requests | Worst case cost |
|---|---|---|---|---|
| 200 | 11 000 | ≈ $4.4 | 90 000 | ≈ $36 |
| 300 | 16 500 | ≈ $6.6 | 135 000 | ≈ $54 |
| 650 (600–700) | 35 750 | ≈ $14.3 | 292 500 | ≈ $117 |

With a large model (for example $2 / $10 per million) every number is about 20 times higher.

Recommended database limits (the worst case above is stopped by the school limit and the monthly limit):
`user_day` = 15; `all_day` = students × 5 (twice the expected use); `month_tokens` = monthly budget ÷ $0.19 × 1 000 000.

| Students | user_day | all_day | month_tokens | Spend at most about | Provider hard limit |
|---|---|---|---|---|---|
| 200 | 15 | 1 000 | 66 000 000 | $13 | $20 |
| 300 | 15 | 1 500 | 100 000 000 | $19 | $25 |
| 650 | 15 | 3 250 | 215 000 000 | $41 | $50 |

Peak load: three classes of 30 asking in the same minute ≈ 90 requests and about 270 000 input tokens per minute, far below
the lowest published rate limits of both providers (thousands of requests and about 2 million input tokens per minute).
Prices must be checked again on the provider's pricing page on the day the account is opened.

## Settings (server environment only)
| Name | Meaning |
|---|---|
| `AI_PROVIDER` | `gemini` (default), `openai` or `anthropic` |
| `AI_FALLBACK` | optional second provider; used only when its key exists |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` | keys; an adult or an organisation must own them |
| `GEMINI_MODEL`, `OPENAI_MODEL`, `ANTHROPIC_MODEL` | exact model. Gemini default: `gemini-3.5-flash-lite`, a fixed version, not "latest" |
| `AI_STUDENTS` | empty: on in Preview, off on the live site. `on` or `off` decides for both |
| `AI_ENABLED` | `off` = emergency stop of all AI requests; empty or `on` = normal |
| `ASSISTANT_LIMIT_PER_MINUTE` | questions per person per minute (6) |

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
