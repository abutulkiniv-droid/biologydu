-- BIOLOGY ACADEMY — core schema
-- Student-facing platform. Educational content is read-only for site visitors.
-- Content writes are performed only by trusted server tooling using the service role
-- (the future, separate content-management website will connect with the same model).

create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'book_status') then
    create type public.book_status as enum (
      'verified',
      'awaiting_metadata',
      'awaiting_pdf',
      'translation_incomplete'
    );
  end if;
end $$;

-- ---------------------------------------------------------------------------
-- Reference data
-- ---------------------------------------------------------------------------
create table if not exists public.grades (
  grade smallint primary key check (grade between 5 and 11),
  name_uz text not null,
  name_ru text not null,
  name_en text not null,
  focus_uz text not null default '',
  focus_ru text not null default '',
  focus_en text not null default ''
);

create table if not exists public.book_categories (
  id text primary key,
  grade smallint not null references public.grades (grade) on delete cascade,
  name_uz text not null,
  name_ru text not null,
  name_en text not null,
  position smallint not null default 0
);
create index if not exists book_categories_grade_idx on public.book_categories (grade);

-- ---------------------------------------------------------------------------
-- Educational content
-- ---------------------------------------------------------------------------
create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  grade smallint not null references public.grades (grade),
  category_id text not null references public.book_categories (id),
  title_uz text not null,
  title_ru text not null,
  title_en text not null,
  description_uz text not null default '',
  description_ru text not null default '',
  description_en text not null default '',
  author text,
  publisher text,
  publication_year integer check (publication_year is null or publication_year between 1500 and 2100),
  isbn text,
  languages text[] not null default array['uz'],
  pdf_path text,
  status public.book_status not null default 'awaiting_metadata',
  featured boolean not null default false,
  palette text not null default 'emerald',
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists books_grade_idx on public.books (grade);
create index if not exists books_category_idx on public.books (category_id);
create index if not exists books_status_idx on public.books (status);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  grade smallint not null references public.grades (grade),
  order_index integer not null default 0,
  title_uz text not null,
  title_ru text not null,
  title_en text not null,
  summary_uz text not null default '',
  summary_ru text not null default '',
  summary_en text not null default '',
  content_uz jsonb not null default '{}'::jsonb,
  content_ru jsonb not null default '{}'::jsonb,
  content_en jsonb not null default '{}'::jsonb,
  duration_minutes integer not null default 8 check (duration_minutes between 1 and 240),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists lessons_grade_idx on public.lessons (grade);

create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  grade smallint references public.grades (grade),
  lesson_slug text references public.lessons (slug) on delete set null,
  title_uz text not null,
  title_ru text not null,
  title_en text not null,
  description_uz text not null default '',
  description_ru text not null default '',
  description_en text not null default '',
  duration_minutes integer check (duration_minutes is null or duration_minutes between 1 and 240),
  pass_percent integer not null default 60 check (pass_percent between 0 and 100),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists quizzes_grade_idx on public.quizzes (grade);
create index if not exists quizzes_lesson_idx on public.quizzes (lesson_slug);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_slug text not null references public.quizzes (slug) on delete cascade,
  position integer not null,
  prompt_uz text not null,
  prompt_ru text not null,
  prompt_en text not null,
  options_uz jsonb not null,
  options_ru jsonb not null,
  options_en jsonb not null,
  correct_index integer not null check (correct_index between 0 and 9),
  explanation_uz text not null default '',
  explanation_ru text not null default '',
  explanation_en text not null default '',
  unique (quiz_slug, position)
);
create index if not exists quiz_questions_quiz_idx on public.quiz_questions (quiz_slug);

create table if not exists public.biology_dictionary (
  id text primary key,
  term_uz text not null,
  term_ru text not null,
  term_en text not null,
  definition_uz text not null,
  definition_ru text not null,
  definition_en text not null,
  topic_uz text not null default '',
  topic_ru text not null default '',
  topic_en text not null default '',
  letter char(1) not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists dictionary_letter_idx on public.biology_dictionary (letter);

-- ---------------------------------------------------------------------------
-- Student data
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  grade smallint check (grade is null or grade between 5 and 11),
  preferred_locale text not null default 'uz' check (preferred_locale in ('uz', 'ru', 'en')),
  notify_lessons boolean not null default true,
  notify_quizzes boolean not null default true,
  notify_news boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  book_slug text not null references public.books (slug) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, book_slug)
);

create table if not exists public.reading_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  book_slug text not null references public.books (slug) on delete cascade,
  progress_percent integer not null default 0 check (progress_percent between 0 and 100),
  updated_at timestamptz not null default now(),
  primary key (user_id, book_slug)
);

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_slug text not null references public.lessons (slug) on delete cascade,
  status text not null default 'in_progress' check (status in ('in_progress', 'completed')),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_slug)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  quiz_slug text not null references public.quizzes (slug) on delete cascade,
  score integer not null check (score >= 0),
  total integer not null check (total > 0),
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists quiz_attempts_user_idx on public.quiz_attempts (user_id, created_at desc);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title_uz text not null,
  title_ru text not null,
  title_en text not null,
  body_uz text not null default '',
  body_ru text not null default '',
  body_en text not null default '',
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 5 and 254),
  message text not null check (char_length(message) between 10 and 4000),
  locale text not null default 'uz' check (locale in ('uz', 'ru', 'en')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Updated-at helper
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists books_set_updated_at on public.books;
create trigger books_set_updated_at
  before update on public.books
  for each row execute function public.set_updated_at();

drop trigger if exists lessons_set_updated_at on public.lessons;
create trigger lessons_set_updated_at
  before update on public.lessons
  for each row execute function public.set_updated_at();

drop trigger if exists quizzes_set_updated_at on public.quizzes;
create trigger quizzes_set_updated_at
  before update on public.quizzes
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- New student profile + welcome notification
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_grade smallint;
  v_locale text;
  v_name text;
begin
  begin
    v_grade := nullif(new.raw_user_meta_data ->> 'grade', '')::smallint;
  exception when others then
    v_grade := null;
  end;

  if v_grade is not null and (v_grade < 5 or v_grade > 11) then
    v_grade := null;
  end if;

  v_locale := coalesce(nullif(new.raw_user_meta_data ->> 'preferred_locale', ''), 'uz');
  if v_locale not in ('uz', 'ru', 'en') then
    v_locale := 'uz';
  end if;

  v_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), '');

  insert into public.profiles (id, full_name, email, grade, preferred_locale)
  values (new.id, v_name, coalesce(new.email, ''), v_grade, v_locale)
  on conflict (id) do nothing;

  insert into public.notifications (user_id, title_uz, title_ru, title_en, body_uz, body_ru, body_en, link)
  values (
    new.id,
    'Biologiya Akademiyasiga xush kelibsiz!',
    'Добро пожаловать в Академию биологии!',
    'Welcome to Biology Academy!',
    'Kutubxonani ko‘rib chiqing va birinchi darsni boshlang.',
    'Откройте библиотеку и начните первый урок.',
    'Explore the library and start your first lesson.',
    '/library'
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Private PDF storage bucket (no public policies)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('book-pdfs', 'book-pdfs', false, 52428800)
on conflict (id) do nothing;
