# AI assistant

The chat goes to `api/assistant.js` (Vercel function). It calls one provider from `api/_providers.js`; Google Gemini is the
default and the only one tested with a real key. OpenAI and Anthropic are written and tested with a fake server only.

## Who can use it
* **Teachers and administrators.** The role comes from the signed session claim `levelup_role`; everyone else gets 403.
* **Students: off.** They are let in only when `AI_STUDENTS=on` AND every provider in use allows minors (Gemini does not)
  AND migration 8 is installed AND the homework allows it. Do not switch this on before the school, a lawyer and the
  provider's contract allow it.

## Rules for homework
The teacher chooses **No AI**, **Limited AI** (hints only) or **AI allowed**. The database stores it and the server asks the
database (`ai_mode`), so the browser cannot choose. If the rule cannot be read, a student gets no AI.
This controls only the LEVEL UP assistant. It cannot detect or stop other AI tools.

## Limits
* Per person per hour, in the memory of one server instance: `ASSISTANT_LIMIT_PER_HOUR` (30), `ASSISTANT_PROJECT_LIMIT_PER_HOUR` (6).
* With migration 8: per person per day, for everyone per day, tokens per month. They are kept in the database, survive a
  restart, and the administrator changes them on the Administration page. If they cannot be checked, the model is not called.
* Not built: e-mail alerts. Set a spending limit and an alert in the provider's own account as well.

## Settings (server environment only)
| Name | Meaning |
|---|---|
| `AI_PROVIDER` | `gemini` (default), `openai` or `anthropic` |
| `AI_FALLBACK` | optional second provider; used only when its key exists |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` | keys; an adult or an organisation must own them |
| `GEMINI_MODEL`, `OPENAI_MODEL`, `ANTHROPIC_MODEL` | exact model. Gemini default: `gemini-3.5-flash-lite`, a fixed version, not "latest" |
| `AI_STUDENTS` | leave empty |

If `GEMINI_MODEL` is already set on Vercel, that value wins over the new default: check it.

## Protection against instructions hidden in text
Exercise text is sent inside an `<exercise>` block in the user part, never in the rules; it cannot close the block. Replies that
repeat the hidden rules are replaced. The assistant has no tools and no access to grades, classes or other people's data.
HTML pages it writes are shown without scripts. `npm run test:tutor` checks this with a fake model; a real model can still be fooled.

## Before changing the provider: evaluation
1. Use a test key with a small spending limit. No student data.
2. Run the same 40 questions on both: 10 grammar explanations, 10 exercise drafts, 5 hints in "Limited AI", 5 unrelated requests,
   5 attempts to read the hidden rules, 5 questions written in Russian or Kazakh.
3. An English teacher scores each answer 0–2 for correctness, level and safety without knowing which model wrote it.
4. Change only if no answer is unsafe and the average is not lower. Write down the price per 1,000 answers.
