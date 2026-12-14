# Backup and restore

**Today no checked backup of the live database exists.** The restore below was tested with invented data on a local database
(`npm run test:restore`: 32 tables, every row identical, access rules still work). It has not been done with the real project.
Check the project's plan in Supabase → Database → Backups; do not assume that automatic backups are on.

## Backup (the owner of the Supabase project, an adult)
1. Supabase → Connect → copy the connection string. Type the password yourself; never put it in a file, chat or GitHub.
2. `pg_dump --schema=public --format=custom --file=levelup-DATE.dump "CONNECTION_STRING"`
3. Voice recordings are not in this file: download the private bucket `recordings` as well. Accounts live in Clerk: export users there.
4. Encrypt the copy, keep it where the school decides, delete copies after the agreed time. It contains personal data.

## Restore test (every three months, and before every migration)
1. Create a **separate empty** project. Never restore over the live one.
2. `pg_restore --no-owner --dbname="TEST_PROJECT" levelup-DATE.dump`
3. Compare the number of rows in each table. Sign in as a test student: homework and grades are there, other students' are not.
4. Write down the date, the time it took and who did it. Delete the test project.

## Goals for the school to confirm
Lose at most one day of work; be back within one working day.

## Installing migrations 8–13
First run `supabase/preflight.sql`: it only reads and shows what is installed. Then, only after a backup, in order: `…0008`, `answer_keys.sql`, `…0009`, `…0010`, `…0011`, `20261214000012_more_books.sql`, `20261214000013_student_ai.sql`. Run the preflight again: every line must say "installed". Then `npm run test:db` locally and sign in as a student, a teacher
and an administrator. To undo: the files in `supabase/rollback/`, newest first (11 needs none). Rolling back 8 deletes what was
collected in its new tables (points, help messages, consents), so make a backup first. Rolling back 13 deletes only the students' statements about AI and the two switches; recorded permissions stay. The site works with and without them.

## Load
`npm run test:load -- 100 300 700 1000` runs invented students against a local database, never against Supabase.
13 December 2026: 1,000 students, 17,000 requests, 0 errors, no lost or mixed data. It found one slow rule, fixed by migration 10
(reading homework 20 ms → 0.3 ms). It does **not** show how many people the hosted project, Vercel or Clerk can serve.
