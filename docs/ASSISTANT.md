# Teacher assistant (Google Gemini)

The assistant widget sends the chat to `api/assistant.js`, a Vercel serverless function that calls Google Gemini.

## Who can use it

* **Teachers and administrators only.** The role comes from the signed Clerk session claim `levelup_role`; the server
  answers 403 to everyone else. Students have no AI button and no AI access.
* Before the first message the teacher reads the rules and confirms them (18 or older, no student names, AI can be wrong,
  messages go to Google outside Kazakhstan). The confirmation is kept in the browser and removed at sign-out. It is
  checked in the browser only, not on the server.

## What it does

* Helps with English teaching: explanations, examples, drafts of exercises. It answers **in English only**.
* Requests that are clearly not about English are redirected without calling the model (`api/_tutor.js`).
* It never grades: every grade is given by the teacher. It has no access to the database, classes or grades.
* It is hidden during tests, and an unanswered task is sent without the correct option.

## Limits and errors

* `ASSISTANT_LIMIT_PER_HOUR` requests per user (default 30), `ASSISTANT_PROJECT_LIMIT_PER_HOUR` HTML pages (default 6),
  at most 10 messages of 1,500 characters. The counters live in the memory of one server instance, so they restart with it;
  there is no overall spending limit yet.
* If the key is missing, the quota is used up or Gemini fails, the built-in rules answer instead and the chat says so.
  The technical cause is written to the server log only, never shown to the user.

## Settings (Vercel → project → Settings → Environment Variables)

| Name | Needed | Meaning |
|---|---|---|
| `GEMINI_API_KEY` | yes | read only on the server, never in the browser bundle |
| `GEMINI_MODEL` | no | default `gemini-flash-lite-latest`; Google can change what "latest" points to |
| `ASSISTANT_LIMIT_PER_HOUR`, `ASSISTANT_PROJECT_LIMIT_PER_HOUR` | no | see above |

Redeploy after a change. The key must belong to an adult or an organisation.

## Open questions

* Gemini API terms require users to be 18+ and do not allow apps directed at minors, so Gemini must not be opened to students.
  Whether a teacher-only helper inside a school site is acceptable still has to be confirmed.
* On the free tier Google may use prompts to improve its products: never type personal data of students.
