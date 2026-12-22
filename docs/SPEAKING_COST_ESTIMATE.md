# LEVEL UP Speaking: cost estimate

ElevenLabs prices were checked on **2026-12-23**, the others on **2026-12-20**, on the official pages linked below. They change over time, so check them again before buying.
**Nothing paid is switched on.** Every paid engine is off until the owner sets its server flag and key (see `.env.example`).

## 1. Prices (official)

| Service | What it does in LEVEL UP | Free tier | Paid price | Source |
|---|---|---|---|---|
| **ElevenLabs TTS**, Multilingual v2 (default) | Partner's voice | Free plan: 10,000 credits a month. Non-commercial use only; the account holder must be 18+ | **$0.08 per 1,000 characters** (1 credit per character) | elevenlabs.io/pricing/api, elevenlabs.io/pricing, elevenlabs.io/terms-of-use |
| ElevenLabs TTS, Flash v2.5 (`SPEAKING_VOICE_MODEL=eleven_flash_v2_5`) | Cheaper, lower-delay voice (~75–100 ms) | same | **$0.04 per 1,000 characters** (0.5 credit per character) | same |
| ElevenLabs TTS, Eleven v3 (`SPEAKING_VOICE_MODEL=eleven_v3`) | More expressive voice, slower | same | **$0.08 per 1,000 characters** | same |
| ElevenLabs plans | Credits per month | Free: 10k | Starter $6 (30k) · Creator $22 (121k) · Pro $99 (600k) · Scale $299 (1.8M) · Business $990 (6M) | elevenlabs.io/pricing |
| Azure Speech, real-time speech-to-text | Needed for pronunciation assessment | F0: 5 audio hours a month | $1.00 per audio hour | prices.azure.com Retail Prices API (eastus), azure.microsoft.com/pricing/details/speech |
| Azure pronunciation assessment add-on | Sounds, words, fluency from the original audio | The page does not say whether F0 covers it | +$0.30 per audio hour | same |
| OpenAI gpt-6-luna (text) | AI partner replies and final feedback | none | $0.10 / $0.50 per 1M tokens (in / out) | developers.openai.com/api/docs/pricing |
| OpenAI gpt-realtime-mini | Premium realtime voice (optional) | none | audio $10 in / $20 out per 1M tokens | same |
| Browser speech recognition and built-in partner | Default free path | free | $0 (Chrome sends audio to Google, Safari to Apple) | — |

## 2. Assumptions for one session

- A 10-minute session.
- The partner says about 12 lines of about 100 characters each: **≈1,200 characters**. IELTS Part 2 has fewer lines; situations have fewer turns.
- The learner speaks for about **3.5 minutes**.
- AI partner: 12 calls with a short history (~1,500 tokens each) plus one feedback call.
- Lines heard again in the same tab ("Listen again") are **not paid twice** (they are kept in memory).

## 3. Cost per session and per 100 / 500 / 1,000 sessions

| Engine | Per session | 100 | 500 | 1,000 |
|---|---|---|---|---|
| **ElevenLabs Multilingual v2** (1,200 chars) | **$0.096** | $9.60 (120k credits) | $48 (600k) | $96 (1.2M) |
| ElevenLabs Flash v2.5 | $0.048 | $4.80 (60k credits) | $24 (300k) | $48 (600k) |
| Azure pronunciation (3.5 min of learner audio, $1.30 per hour) | $0.076 | $7.60 | $38 | $76 (after the free 5 h ≈ 85 sessions/month, if F0 applies) |
| OpenAI gpt-6-luna partner and feedback | ≈ $0.003 | $0.30 | $1.50 | $3 |
| OpenAI Realtime mini (instead of browser voice and ElevenLabs) | ≈ $0.15–0.25 (estimate) | $15–25 | $75–125 | $150–250 |

The dollar prices are the same on every ElevenLabs plan. In practice you pay through a monthly plan:

| Sessions per month (Multilingual v2) | Plan that covers it |
|---|---|
| — | Free: **not enough for LEVEL UP**. The three voices come from the Voice Library, and those are not available through the API on the Free plan |
| up to ~25 | Starter $6 |
| up to ~100 | Creator $22 |
| up to ~500 | Pro $99 |
| up to ~1,500 | Scale $299 |

With **Flash v2.5** each plan covers about twice as many sessions: Pro $99 covers ~1,000.

**Three voices, one price.** The examiner (Finley), the conversation partner (Eldrin) and the pronunciation assistant (Alicia) cost the same per character. More roles do not cost more; only more text does.

**Suggested set-up for a school:**
- ElevenLabs Creator or Pro (by number of students).
- The AI text partner on gpt-6-luna.
- Azure only for students who agree.
- No Realtime.
- About **$0.10–0.18 per full session**.

## 4. Spent during development

Two real ElevenLabs lines were generated to check the voice, using the owner's existing free-plan key: **131 credits** (about 1.3% of the free monthly 10,000). Cost: $0. No other paid request was made.

## 5. Extra costs and risks

- **Commercial use:** a school or a paid service is commercial use. The ElevenLabs Free plan does not allow it, so a paid plan with a commercial licence is needed. The ElevenLabs account must belong to an adult (18+); for a school, that is the school.
- **Default voices end on 31 December 2026.** ElevenLabs says all its Default voices expire that day, Alice (used here before), Daniel, George and Lily among them. LEVEL UP now uses the replacements that ElevenLabs names itself.
- **Overage:** the ElevenLabs terms charge usage above the plan "as indicated upon subscribing". Keep usage-based billing **off** in the ElevenLabs dashboard so the plan is a hard cap.
- **Vercel:** each voice line keeps a function busy while it streams (1–6 s). On the current plan this is small, but it is not zero.
- **Supabase:** migration 18 adds small tables. The cost is negligible.

## 6. How the code keeps cost down

- **Off by default.** `SPEAKING_VOICE=elevenlabs` and the key are both needed.
- **Counted before paying.** The database function `speaking_take('voice', seconds)` runs before every line (≈15 characters = 1 second). It enforces a daily limit per learner, a daily limit for the school and a monthly limit. Without migration 18 the voice is refused, never uncounted. The Administrator changes the limits with `set_speaking_limits`.
- **Per-person limits:** characters per hour (`SPEAKING_VOICE_CHARS_PER_HOUR`, default 6,000) and 40 lines a minute.
- **Size caps:** at most 420 characters per line, and the partner's lines are short by design (`CEFR_STYLE.maxWords`).
- **Interrupt stops billing:** when the learner interrupts, the request to ElevenLabs is cancelled, so the rest of the line is not generated.
- **Repeats are free:** repeated lines in a tab are played from memory.
- **Cheaper model:** `SPEAKING_VOICE_MODEL=eleven_flash_v2_5` halves the price.
- **Possible next saving (not built):** a server cache of fixed lines (IELTS questions, situation openers) could cut 30–50% of characters.
