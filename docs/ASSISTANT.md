# Study assistant (Gemini)

The assistant widget sends the chat to `api/assistant.js`, a Vercel serverless function that calls Google Gemini.
It answers any question in English or Russian: translation, word meanings, grammar, sentence checks, hints.

* The Gemini key is read only on the server (`GEMINI_API_KEY`); it is never in the browser bundle.
* Only signed-in users can use it: the function checks the Clerk session token against Clerk's public JWKS
  (no Clerk secret key is used).
* Limit: `ASSISTANT_LIMIT_PER_HOUR` requests per user per server instance (default 30), max 10 messages of 1,500 characters.
* Hard rules stay in the browser and never reach the model: the assistant is hidden during tests, never grades
  Speaking and never gives the answer to an unanswered task (the correct option and explanation are not sent).
* If the key is missing, the quota is used up or Gemini fails, the built-in rule-based assistant answers instead.

## Switching it on

1. Open https://aistudio.google.com/apikey, sign in with a Google account and create an API key (free tier, no card).
2. Vercel → project → Settings → Environment Variables → add `GEMINI_API_KEY` (Production and Preview).
3. Optional: `GEMINI_MODEL` (default `gemini-flash-lite-latest`), `ASSISTANT_LIMIT_PER_HOUR`.
4. Redeploy.

Free-tier quotas are set by Google per model and can change; check them in AI Studio. On the free tier Google may
use prompts to improve its products, so do not ask students to type personal data into the assistant.
