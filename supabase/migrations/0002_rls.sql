-- BIOLOGY ACADEMY — Row Level Security
-- Principles:
--   * Public visitors and students may only read published educational content.
--   * A student may only read and write their own private rows.
--   * No role in this database can manage content through the public API.
--   * Educational content is written only by trusted server tooling (service role),
--     which is how a future, separate content-management website will connect.

alter table public.grades enable row level security;
alter table public.book_categories enable row level security;
alter table public.books enable row level security;
alter table public.lessons enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.biology_dictionary enable row level security;
alter table public.profiles enable row level security;
alter table public.bookmarks enable row level security;
alter table public.reading_progress enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.notifications enable row level security;
alter table public.contact_messages enable row level security;

-- Deny by default, then grant the minimum required privileges.
revoke all on all tables in schema public from anon, authenticated;

grant select on public.grades to anon, authenticated;
grant select on public.book_categories to anon, authenticated;
grant select on public.books to anon, authenticated;
grant select on public.lessons to anon, authenticated;
grant select on public.quizzes to anon, authenticated;
grant select on public.biology_dictionary to anon, authenticated;

-- quiz_questions is intentionally NOT granted to the public API: rows include the
-- answer key and explanations. The server reads them with the service role and
-- grades submissions server-side, so answers are never exposed before submission.

grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.bookmarks to authenticated;
grant select, insert, update on public.reading_progress to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant select, insert on public.quiz_attempts to authenticated;
grant select, update, delete on public.notifications to authenticated;
grant insert on public.contact_messages to anon, authenticated;

revoke execute on function public.handle_new_user() from anon, authenticated;
revoke execute on function public.set_updated_at() from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Published educational content (read-only for the public API)
-- ---------------------------------------------------------------------------
drop policy if exists "published grades are public" on public.grades;
create policy "published grades are public"
  on public.grades for select
  to anon, authenticated
  using (true);

drop policy if exists "published categories are public" on public.book_categories;
create policy "published categories are public"
  on public.book_categories for select
  to anon, authenticated
  using (true);

drop policy if exists "published books are public" on public.books;
create policy "published books are public"
  on public.books for select
  to anon, authenticated
  using (published = true);

drop policy if exists "published lessons are public" on public.lessons;
create policy "published lessons are public"
  on public.lessons for select
  to anon, authenticated
  using (published = true);

drop policy if exists "published quizzes are public" on public.quizzes;
create policy "published quizzes are public"
  on public.quizzes for select
  to anon, authenticated
  using (published = true);

-- No public policy for quiz_questions: the table holds answer keys, so only the
-- service role (trusted server tooling) can read it.

drop policy if exists "published dictionary terms are public" on public.biology_dictionary;
create policy "published dictionary terms are public"
  on public.biology_dictionary for select
  to anon, authenticated
  using (published = true);

-- There are intentionally NO insert/update/delete policies on content tables.
-- Trusted server tooling uses the service role; the public API cannot mutate content.

-- ---------------------------------------------------------------------------
-- Student profiles
-- ---------------------------------------------------------------------------
drop policy if exists "students read their own profile" on public.profiles;
create policy "students read their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "students insert their own profile" on public.profiles;
create policy "students insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "students update their own profile" on public.profiles;
create policy "students update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- Bookmarks
-- ---------------------------------------------------------------------------
drop policy if exists "students read their own bookmarks" on public.bookmarks;
create policy "students read their own bookmarks"
  on public.bookmarks for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "students add their own bookmarks" on public.bookmarks;
create policy "students add their own bookmarks"
  on public.bookmarks for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "students remove their own bookmarks" on public.bookmarks;
create policy "students remove their own bookmarks"
  on public.bookmarks for delete
  to authenticated
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Reading progress
-- ---------------------------------------------------------------------------
drop policy if exists "students read their own reading progress" on public.reading_progress;
create policy "students read their own reading progress"
  on public.reading_progress for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "students insert their own reading progress" on public.reading_progress;
create policy "students insert their own reading progress"
  on public.reading_progress for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "students update their own reading progress" on public.reading_progress;
create policy "students update their own reading progress"
  on public.reading_progress for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Lesson progress
-- ---------------------------------------------------------------------------
drop policy if exists "students read their own lesson progress" on public.lesson_progress;
create policy "students read their own lesson progress"
  on public.lesson_progress for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "students insert their own lesson progress" on public.lesson_progress;
create policy "students insert their own lesson progress"
  on public.lesson_progress for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "students update their own lesson progress" on public.lesson_progress;
create policy "students update their own lesson progress"
  on public.lesson_progress for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Quiz attempts
-- ---------------------------------------------------------------------------
drop policy if exists "students read their own quiz attempts" on public.quiz_attempts;
create policy "students read their own quiz attempts"
  on public.quiz_attempts for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "students insert their own quiz attempts" on public.quiz_attempts;
create policy "students insert their own quiz attempts"
  on public.quiz_attempts for insert
  to authenticated
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Notifications
-- ---------------------------------------------------------------------------
drop policy if exists "students read their own notifications" on public.notifications;
create policy "students read their own notifications"
  on public.notifications for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "students update their own notifications" on public.notifications;
create policy "students update their own notifications"
  on public.notifications for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "students delete their own notifications" on public.notifications;
create policy "students delete their own notifications"
  on public.notifications for delete
  to authenticated
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Contact messages: write-only for visitors, readable only by trusted tooling
-- ---------------------------------------------------------------------------
drop policy if exists "visitors can send a contact message" on public.contact_messages;
create policy "visitors can send a contact message"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    char_length(name) between 2 and 120
    and char_length(email) between 5 and 254
    and char_length(message) between 10 and 4000
  );

-- No select policy on contact_messages: messages are private to the operator.
