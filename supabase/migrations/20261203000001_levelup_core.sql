-- LEVEL UP · core schema (migration 1)
-- Additive and safe to run on an empty or existing project: every object is created with IF NOT EXISTS,
-- nothing is dropped and no data is deleted. Rollback notes are at the end of the file.
--
-- Identity: users sign in with Clerk. Supabase is configured with Clerk as a third-party auth provider,
-- so auth.jwt() ->> 'sub' is the Clerk user id (e.g. "user_2abc…"). Every private row belongs to a
-- profile, and a profile belongs to exactly one Clerk user.

-- gen_random_uuid() is built into Postgres 13+, no extension needed

-- ---------------------------------------------------------------- helpers
create or replace function public.clerk_user_id() returns text
language sql stable as $$ select nullif(auth.jwt() ->> 'sub', '') $$;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  clerk_id text not null unique,
  display_name text not null default 'Student' check (char_length(display_name) between 1 and 80),
  role text not null default 'Student' check (role in ('Student', 'Teacher', 'Moderator', 'Admin')),
  cefr_level text not null default 'A1' check (cefr_level in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  placed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- the profile id of the signed-in user (null when signed out); security definer so policies can use it
create or replace function public.current_profile_id() returns uuid
language sql stable security definer set search_path = public as $$
  select id from public.profiles where clerk_id = public.clerk_user_id()
$$;
create or replace function public.current_role_name() returns text
language sql stable security definer set search_path = public as $$
  select role from public.profiles where clerk_id = public.clerk_user_id()
$$;

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- shared learning content (read-only for users)
create table if not exists public.cefr_levels (
  code text primary key check (code in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  title text not null, position smallint not null unique, can_do text not null
);
create table if not exists public.lessons (
  id text primary key,                         -- same ids as the app (e.g. N-C2-31, R-B1-3)
  level text not null references public.cefr_levels(code),
  skill text not null check (skill in ('grammar', 'vocab', 'reading', 'listening')),
  title text not null, topic text,
  theory jsonb, passage text, script jsonb,
  position int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists lessons_level_idx on public.lessons(level, position);
create table if not exists public.lesson_activities (
  id text primary key,                         -- same ids as the app items
  lesson_id text not null references public.lessons(id) on delete cascade,
  position int not null,
  kind text not null check (kind in ('mcq', 'fill', 'order')),
  tag text, question text not null, options jsonb, words jsonb,
  answer jsonb not null, explanation text not null,
  unique (lesson_id, position)
);
create table if not exists public.question_bank (
  id text primary key,                         -- placement items (p-B2-r4 …)
  level text not null references public.cefr_levels(code),
  skill text not null, sub text not null, difficulty smallint not null check (difficulty between 1 and 3),
  type text not null check (type in ('mcq', 'gap', 'tfng')),
  question text not null, options jsonb, answer jsonb not null, explanation text not null,
  passage text, script jsonb, item_group text, source text not null
);
create index if not exists question_bank_level_idx on public.question_bank(level, skill);
create table if not exists public.books (
  id text primary key,
  title text not null, author text, publisher text,
  level text not null references public.cefr_levels(code),
  language text not null default 'English', category text,
  format text not null check (format in ('text', 'pdf', 'plan')),   -- plan = study plan only, no file
  words int, about text,
  source_url text, license text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.book_files (
  id uuid primary key default gen_random_uuid(),
  book_id text not null references public.books(id) on delete cascade,
  storage_bucket text not null, storage_path text not null,
  mime_type text not null check (mime_type in ('text/plain', 'application/pdf')),
  bytes bigint, unique (storage_bucket, storage_path)
);

-- ---------------------------------------------------------------- private student data
-- full app snapshot for cross-device sync (the app keeps working offline and merges by updated_at)
create table if not exists public.user_state (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null,
  client_version int not null default 5,
  updated_at timestamptz not null default now()
);
create table if not exists public.skill_progress (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  level text not null references public.cefr_levels(code),
  skill text not null, done int not null default 0 check (done >= 0), correct int not null default 0 check (correct >= 0),
  updated_at timestamptz not null default now(),
  primary key (profile_id, level, skill)
);
create table if not exists public.test_attempts (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('placement', 'mock')),
  exam_id text,                                 -- mock exam id (ar2, li2 …); null for placement
  client_id text,                               -- id created in the browser, for idempotent upserts
  started_at timestamptz, finished_at timestamptz not null default now(),
  score numeric, max_score numeric, cefr_estimate text, confidence text,
  result jsonb,
  unique (profile_id, kind, client_id)
);
create index if not exists test_attempts_profile_idx on public.test_attempts(profile_id, finished_at desc);
create table if not exists public.test_answers (
  attempt_id uuid not null references public.test_attempts(id) on delete cascade,
  position int not null, question_id text not null,
  value jsonb, correct boolean not null, skipped boolean not null default false, ms int,
  primary key (attempt_id, position)
);
create table if not exists public.writing_submissions (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  task_id text not null, text text not null check (char_length(text) <= 12000),
  words int not null, estimate text, feedback jsonb,
  created_at timestamptz not null default now()
);
create table if not exists public.speaking_submissions (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  teacher_id uuid references public.profiles(id) on delete set null,   -- optional teacher review
  prompt text not null, level text references public.cefr_levels(code),
  recording_bucket text, recording_path text, duration_seconds int,
  self_check jsonb,
  status text not null default 'practice' check (status in ('practice', 'pending', 'graded')),
  score smallint check (score between 0 and 100), teacher_comment text,
  created_at timestamptz not null default now()
);
create index if not exists speaking_teacher_idx on public.speaking_submissions(teacher_id, status);
create table if not exists public.reading_progress (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  book_id text not null references public.books(id) on delete cascade,
  position int not null default 0 check (position >= 0),     -- paragraph index of the current page
  percent numeric not null default 0 check (percent between 0 and 1),
  updated_at timestamptz not null default now(),
  primary key (profile_id, book_id)
);
create table if not exists public.bookmarks (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  book_id text not null references public.books(id) on delete cascade,
  position int not null check (position >= 0),
  note text check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  primary key (profile_id, book_id, position)
);

-- ---------------------------------------------------------------- privileges
-- Supabase exposes the public schema to the anon and authenticated roles; tighten what they can touch.
revoke all on all tables in schema public from anon;
grant select on public.cefr_levels, public.lessons, public.lesson_activities, public.books, public.book_files to anon, authenticated;
-- the placement bank holds answers: only signed-in users may read it (the app needs it to run the test)
grant select on public.question_bank to authenticated;
grant select, insert, update, delete on public.user_state, public.skill_progress, public.test_attempts, public.test_answers,
  public.writing_submissions, public.speaking_submissions, public.reading_progress, public.bookmarks to authenticated;
-- profiles: users may create and edit only harmless columns; role and clerk_id cannot be changed by the client
grant select on public.profiles to authenticated;
grant insert (clerk_id, display_name, cefr_level, placed) on public.profiles to authenticated;
grant update (display_name, cefr_level, placed) on public.profiles to authenticated;
-- teachers may grade, but only through these columns
revoke update on public.speaking_submissions from authenticated;
grant update (status, score, teacher_comment, teacher_id, self_check, recording_bucket, recording_path, duration_seconds) on public.speaking_submissions to authenticated;

-- ---------------------------------------------------------------- row level security
alter table public.profiles enable row level security;
alter table public.cefr_levels enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_activities enable row level security;
alter table public.question_bank enable row level security;
alter table public.books enable row level security;
alter table public.book_files enable row level security;
alter table public.user_state enable row level security;
alter table public.skill_progress enable row level security;
alter table public.test_attempts enable row level security;
alter table public.test_answers enable row level security;
alter table public.writing_submissions enable row level security;
alter table public.speaking_submissions enable row level security;
alter table public.reading_progress enable row level security;
alter table public.bookmarks enable row level security;

-- shared content: read for everyone who has the grant; no write policies (writes only with the service role)
drop policy if exists "content read" on public.cefr_levels;      create policy "content read" on public.cefr_levels for select using (true);
drop policy if exists "content read" on public.lessons;          create policy "content read" on public.lessons for select using (true);
drop policy if exists "content read" on public.lesson_activities; create policy "content read" on public.lesson_activities for select using (true);
drop policy if exists "content read" on public.books;            create policy "content read" on public.books for select using (true);
drop policy if exists "content read" on public.book_files;       create policy "content read" on public.book_files for select using (true);
drop policy if exists "bank read signed in" on public.question_bank;
create policy "bank read signed in" on public.question_bank for select to authenticated using (public.clerk_user_id() is not null);

-- profiles: see your own profile; teachers also see the students who sent them work; create only your own
drop policy if exists "profile self read" on public.profiles;
create policy "profile self read" on public.profiles for select to authenticated using (
  clerk_id = public.clerk_user_id()
  or exists (select 1 from public.speaking_submissions s where s.profile_id = profiles.id and s.teacher_id = public.current_profile_id())
);
drop policy if exists "profile self insert" on public.profiles;
create policy "profile self insert" on public.profiles for insert to authenticated with check (clerk_id = public.clerk_user_id());
drop policy if exists "profile self update" on public.profiles;
create policy "profile self update" on public.profiles for update to authenticated using (clerk_id = public.clerk_user_id()) with check (clerk_id = public.clerk_user_id());

-- owner-only tables: one policy per command so each can be tested separately
do $$
declare t text;
begin
  foreach t in array array['user_state', 'skill_progress', 'test_attempts', 'writing_submissions', 'reading_progress', 'bookmarks'] loop
    execute format('drop policy if exists "own select" on public.%I', t);
    execute format('drop policy if exists "own insert" on public.%I', t);
    execute format('drop policy if exists "own update" on public.%I', t);
    execute format('drop policy if exists "own delete" on public.%I', t);
    execute format('create policy "own select" on public.%I for select to authenticated using (profile_id = public.current_profile_id())', t);
    execute format('create policy "own insert" on public.%I for insert to authenticated with check (profile_id = public.current_profile_id())', t);
    execute format('create policy "own update" on public.%I for update to authenticated using (profile_id = public.current_profile_id()) with check (profile_id = public.current_profile_id())', t);
    execute format('create policy "own delete" on public.%I for delete to authenticated using (profile_id = public.current_profile_id())', t);
  end loop;
end $$;

-- answers follow their attempt
drop policy if exists "own select" on public.test_answers;
create policy "own select" on public.test_answers for select to authenticated using (exists (select 1 from public.test_attempts a where a.id = attempt_id and a.profile_id = public.current_profile_id()));
drop policy if exists "own insert" on public.test_answers;
create policy "own insert" on public.test_answers for insert to authenticated with check (exists (select 1 from public.test_attempts a where a.id = attempt_id and a.profile_id = public.current_profile_id()));
drop policy if exists "own delete" on public.test_answers;
create policy "own delete" on public.test_answers for delete to authenticated using (exists (select 1 from public.test_attempts a where a.id = attempt_id and a.profile_id = public.current_profile_id()));
-- (no update policy: answers are immutable once stored)

-- speaking: the student owns the row; an assigned teacher can read it and grade it
drop policy if exists "speaking read" on public.speaking_submissions;
create policy "speaking read" on public.speaking_submissions for select to authenticated using (
  profile_id = public.current_profile_id() or (teacher_id is not null and teacher_id = public.current_profile_id()));
drop policy if exists "speaking insert" on public.speaking_submissions;
create policy "speaking insert" on public.speaking_submissions for insert to authenticated with check (
  profile_id = public.current_profile_id() and status in ('practice', 'pending') and score is null);
drop policy if exists "speaking student update" on public.speaking_submissions;
create policy "speaking student update" on public.speaking_submissions for update to authenticated
  using (profile_id = public.current_profile_id() and status <> 'graded')
  with check (profile_id = public.current_profile_id() and status in ('practice', 'pending') and score is null);
drop policy if exists "speaking teacher grade" on public.speaking_submissions;
create policy "speaking teacher grade" on public.speaking_submissions for update to authenticated
  using (teacher_id = public.current_profile_id() and public.current_role_name() in ('Teacher', 'Admin'))
  with check (teacher_id = public.current_profile_id());
drop policy if exists "speaking delete" on public.speaking_submissions;
create policy "speaking delete" on public.speaking_submissions for delete to authenticated using (profile_id = public.current_profile_id());

-- ---------------------------------------------------------------- reference data
insert into public.cefr_levels (code, title, position, can_do) values
  ('A1', 'Beginner', 1, 'Understands and uses familiar everyday expressions and very basic phrases.'),
  ('A2', 'Elementary', 2, 'Understands frequently used expressions about immediate needs and describes simple matters.'),
  ('B1', 'Intermediate', 3, 'Deals with most situations while travelling and gives reasons and explanations for opinions.'),
  ('B2', 'Upper Intermediate', 4, 'Understands complex texts and interacts with fluency and spontaneity.'),
  ('C1', 'Advanced', 5, 'Uses language flexibly and effectively for social, academic and professional purposes.'),
  ('C2', 'Proficient', 6, 'Understands virtually everything heard or read and expresses fine shades of meaning precisely.')
on conflict (code) do nothing;

-- Rollback / recovery: this migration only adds objects. To undo it on a project that has no real data yet,
-- drop the tables above in reverse dependency order. On a project with student data, do NOT drop anything:
-- restore from the daily backup (Supabase dashboard → Database → Backups) or write a forward migration.
