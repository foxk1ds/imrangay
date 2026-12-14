# Review by English teachers

**Nothing in LEVEL UP has been approved by a teacher yet.** The page **Material review** (teachers and administrators) lists
topics, stories and mock exams, keeps every decision with its date and comment, and counts an approval only for the exact
text that was checked: when the text changes, the approval expires. It needs migration 8.

## For each topic, story or mock exam
- [ ] The level is right (CEFR); words and grammar are not much harder than the level.
- [ ] The explanation is correct and British English is consistent.
- [ ] Every question has one correct answer; wrong options are really wrong; no answer is missing.
- [ ] The text suits school students in Kazakhstan: no unsafe, unfair or offensive content.
- [ ] The text matches the audio.

## Audio: 728 files
Nobody has listened to all of them. Start with names, numbers, dates and prices, then one file per topic. Note the file name,
the second, what is heard and what should be heard. Most lesson audio is a synthetic voice and is marked "AI voice".

## Other correct answers (14 December 2026)
All 371 typed questions, 571 choice questions on words and grammar, 187 "find the mistake" and 172 "put in order" tasks were read once more.
38 tasks refused a correct answer (for example *scarf* for "Put on a warm ___. It's made of wool"). The extra answers are in
`src/topics/alsoRight.ts`; a teacher can remove any of them. After a change run `npm run db:keys` so that the server pays points for them.
- [ ] A teacher agrees with the 38 additions.
- [ ] Decide: "We ___ be late" (also *'ll*), "insisted that the factory installs" (allowed in British English), "She hates ___ (swim)" (also *to swim*).
- [ ] C1 and C2 reading texts are shorter than B2 texts (137-195 and 104-156 words against 228-283): are longer ones needed?

## Also needed
- [ ] Six stories written for LEVEL UP (3 × A1, 3 × A2), with their questions.
- [ ] Five short versions of classics in easy English (`RETOLD` in `src/stories.ts`: A1, 2 × A2, 2 × B1), with their questions.
- [ ] **Everything above was made with AI help.** The school standard (order 283-НҚ, p. 10) wants a teacher's check before such material is used and a notice for students; the notice is shown under each story.
- [ ] Book levels B1, B1, C1, C1 for Peter Rabbit, The Happy Prince, Alice and Sherlock Holmes.
- [ ] Levels of the 25 classics added on 14 December 2026 (`MORE_CLASSICS` in `src/readers.ts`): set from sentence length and style, not yet read by a teacher. Old books hold old words and views (for example about "savages" in Treasure Island and The Jungle Book): choose with that in mind. Five books show a warning about old insulting words. *The Adventures of Tom Sawyer* is prepared but **not added**: its text has a racist word nine times, so the school should decide.
- [ ] Russian and Kazakh interface texts: `src/i18n/texts.ts`. **A teacher of Kazakh must read the whole Kazakh column.**

## Amount of material (from the database seed, 13 December 2026)
| | A1 | A2 | B1 | B2 | C1 | C2 |
|---|---|---|---|---|---|---|
| Reading lessons | 3 | 3 | 3 | 3 | 3 | 3 |
| Listening lessons | 3 | 3 | 3 | 3 | 3 | 2 |
| Real recordings | 1 | 1 | 1 | 1 | 1 | 1 |
| Free books online (14 December) | 4 | 5 | 8 | 6 | 14 | 5 |

Every one of the 87 topics also has its own practice and test. Gap: listening lessons (about 3 per level is little for a
school year). New ones need a script, a voice and a teacher; they were not added only to raise the number.

# Checking the Placement Test
The test has 110 questions: 18 for A1, 18 for A2, 15 for B1, 16 for B2, 20 for C1, 23 for C2. Simulated students are placed
correctly (120 of 120 results accepted by the database rule), but **no real person's level has been compared with it**, so its accuracy is unknown.
Weak point: only 2 listening questions per level, so the listening result is the least reliable.

1. With the school's permission and consent, 30–60 students take the test; two teachers give each a level without seeing the result.
2. Count: exact match, match within one level, and how often the two teachers agree with each other.
3. Suggested goal (the school decides): 60% exact and 95% within one level. These numbers are a proposal, not a standard.
4. For each question compare strong and weak students. A question that weak students answer better is ambiguous: rewrite it.
5. Ten students repeat the test after two weeks: the level should not move by more than one.
