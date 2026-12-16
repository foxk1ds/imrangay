# Server grading for Placement and Mock Tests

**Why:** the normal build ships the answers to the Placement Test and the Mock Tests inside the site's JavaScript.
Anyone could read them.

**With `VITE_SERVER_GRADING=on`:**
* 421 questions reach the browser without answers or explanations:
  * Placement: 110 questions;
  * IELTS-style exams: 144 questions;
  * A1–C2 Mock Tests: 239 questions.
* The browser sends each answer to the database (`record_answers`). The database replies only right or wrong (migration 16).
* After the test the student sees "Correct" or "Not correct". The right answer is not shown.
* Practice exercises (lessons, Topic Tests, Listening practice) keep their answers on purpose: they give instant feedback and explanations.

## Order (adult owner of Vercel and Supabase)
1. Install migrations 8 to 16 on a copy of the database, run the tests, then install them on the live database.
2. Load the answer keys: `npm run db:keys`, then run `supabase/answer_keys.sql` in the SQL editor.
3. Set `VITE_SERVER_GRADING=on` in Vercel.
   * First for Preview: test a Placement Test and one Mock Test there.
   * Then for Production.
4. Make the GitHub repository private. Until then the answers are still visible in the source code.

**Do not turn the flag on before step 2.** Without the answer keys, every answer is refused and students see "could not be checked".

## Checks
* `npm run test:grading`. It strips the 421 questions, then checks through the local database that every right answer is marked right and a wrong answer is marked wrong.
* Compare a normal build with a server-graded build: `npm run test:grading -- <server-graded dist> <normal dist>`. No explanation may stay in the server-graded build.

## Limits
* The database tells a student whether one answer is right. Someone who tries every option could still find the answers.
  `record_answers` allows at most 600 answers per hour per person, which slows this down.
* The placement level is still calculated in the browser. A student who changes the page's code can still change their own level.
  Teachers see the level and can check it.
