# LEVEL UP · Supabase

Status: **schema, security policies, tests and client code are ready; no live Supabase project is connected yet.**
Until `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are set, the app keeps all data in the browser (localStorage), as before.

## What is here

| Path | Purpose |
|---|---|
| `migrations/20261203000001_levelup_core.sql` | Tables, privileges and Row Level Security (additive, idempotent, nothing is dropped) |
| `migrations/20261203000002_levelup_storage.sql` | Buckets `book-files` (public), `audio` (public), `recordings` (private) and their policies |
| `tests/rls.test.mjs` | 55 checks of SELECT / INSERT / UPDATE / DELETE rules for students, teachers and anonymous users, run on PGlite (`npm run test:db`) |
| `export-seed.ts` → `seed.sql` | Learning content, placement bank and books, generated from the app's own source (`npm run db:seed`) |
| `../src/cloud.ts` | Browser sync: profile, full progress snapshot, reading progress, bookmarks, placement and mock history |

## Tables

Shared content (read-only for users): `cefr_levels`, `lessons`, `lesson_activities`, `question_bank` (signed-in only, it contains answers), `books`, `book_files`.

Private, one owner each (RLS: `profile_id = current_profile_id()` for every command): `user_state`, `skill_progress`, `test_attempts`, `test_answers` (no updates), `writing_submissions`, `reading_progress`, `bookmarks`.
`speaking_submissions`: the student owns the row; an assigned Teacher/Admin can read it and grade only `status`, `score`, `teacher_comment`.
`profiles`: users may create and edit only their own name/level/placed flag — never `role` or `clerk_id`.

## Connecting a project (owner steps — free plan is enough)

1. Create a project at supabase.com (Free plan). Note the **Project URL** and the **Publishable key**.
2. Supabase → Authentication → Sign In / Providers → **Third-Party Auth → Add provider → Clerk**, and enter your Clerk domain.
3. Clerk dashboard → **Integrations → Supabase → Activate** (this adds the `role: authenticated` claim to Clerk session tokens).
4. Supabase → SQL Editor: run the two files in `migrations/` in order, then `seed.sql`.
5. Storage: upload the six files from `public/books/` into the `book-files` bucket (optional — the app also serves them itself).
6. Vercel → Project → Settings → Environment Variables: add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`, then redeploy.

The service-role / secret key is never needed by this app; do not add it to Vercel or to any `VITE_` variable.

## Migrating existing data

Nothing is lost when sync is switched on: at the first sign-in on a device, the app creates the profile and uploads that
browser's progress. If a newer copy already exists in Supabase (from another device), the newer copy wins and the
student sees "Progress restored from your account".

## Rollback

Migrations only add objects. Before real data exists, you can drop the tables. After that, never drop: use Supabase
backups (Database → Backups) or write a forward migration.
