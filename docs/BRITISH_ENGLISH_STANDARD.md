# LEVEL UP — British English content standard

LEVEL UP teaches **contemporary British English** (General British / Modern RP as the pronunciation
model). Every new lesson, test item, transcript and AI-voiced recording follows this page.
`npm run test:british` checks the parts a script can check.

## 1. Spelling

British spelling by default: colour, favourite, organise, realise, analyse, centre, theatre, metre,
travelling, cancelled, behaviour, neighbour, defence, licence (noun), practise (verb), programme
(TV/plan; *program* only for software), grey, catalogue, judgement, enrol, fulfil, skilful.

Use **-ise** (organise), not Oxford -ize, so the platform is consistent.

**Typed answers:** a valid American spelling of the correct word is never marked wrong
(`ukSpelling()` in `src/assessment.ts`). Only a task that explicitly asks for the British form may
reject the American one, and it must say so in the question.

## 2. Vocabulary

| Use (British) | Not as the default (American) |
|---|---|
| flat | apartment |
| lift | elevator |
| holiday | vacation |
| queue | line |
| trainers | sneakers |
| biscuit | cookie |
| petrol | gas / gasoline |
| mobile (phone) | cell phone |
| pavement | sidewalk |
| car park | parking lot |
| rubbish, bin | trash, garbage |
| ground floor / first floor | first floor / second floor |
| pounds (£), pence | dollars, cents |
| timetable, return ticket | schedule, round trip |
| chips / crisps | fries / chips |
| term, Year 9 | semester, 9th grade |

Choose words that a British speaker would naturally use in that situation; do not stuff British words
in just to look British. Where the difference matters for learners, add a short note in the form
`(US: apartment)`.

## 3. Voices and audio

* Every `Line` in a listening script has `accent: 'en-GB'` (enforced by the type in `src/assessment.ts`).
* Scripts are pre-rendered with **Kokoro-82M** British voices (`scripts/listening-audio.mjs`):
  * female: `bf_isabella` (main), `bf_alice`, `bf_lily`, `bf_emma`
  * male: `bm_george` (main), `bm_fable`, `bm_daniel`, `bm_lewis`
  * each speaker in a script gets a distinct voice; the same speaker keeps one voice.
* Speaking rate rises with the level: A1 0.85 · A2 0.9 · B1 0.95 · B2 1.0 · C1 1.05 · C2 1.15.
* After rendering, run `scripts/listening-normalise.mjs` (−20 dBFS, no clipping).
* Kokoro has **no regional UK voices** (Scottish, Welsh, Northern English). Regional accents come only
  from real recordings (BBC Learning English, British TED speakers) in Learn → Listening.

## 4. How each level should sound and read

| Level | Language | Listening |
|---|---|---|
| A1 | short sentences, present simple, everyday nouns (flat, lift, queue, biscuit) | slow, clear, one idea per line, 2 speakers |
| A2 | longer sentences, past and future, basic phrasal verbs (pick up, sort out) | clear, everyday situations: train, hotel, café |
| B1 | linked sentences, opinions and reasons, common idioms | natural pace, longer conversations, 2–3 speakers |
| B2 | collocations, hedging, less predictable expressions | natural speed, discussions with disagreement |
| C1 | academic and abstract language, register shifts, understatement | lectures, interviews, spontaneous speech |
| C2 | irony, implication, cultural references, precise low-frequency vocabulary | fast natural discussion, rhetoric, nuance |

Difficulty comes from the language and the thinking, never from distorted audio or trick questions.

## 5. Assessment

* CEFR levels follow the official framework; British flavour never changes what A1–C2 mean.
* Speaking and pronunciation are judged on **intelligibility**: sounds, word and sentence stress,
  intonation, fluency. A clear Kazakh, Russian, American or other accent is never penalised.

## 6. Real recordings

Use only sources that allow it: VOA (US public domain — American accent, label it), BBC Learning
English, British Council and TED **through their official YouTube embeds**. Never download or rehost
their audio. Always state the speakers' accent in `speakers`.
