# CHEMISTRY ACADEMY

A multilingual, student-facing chemistry learning platform for grades 7–11, built with Next.js 15 (App Router), React 19 and TypeScript. Student accounts work out of the box with a built-in email/password login; Supabase is optional for a hosted database deployment.

CHEMISTRY ACADEMY is a **student website only**. It contains **no staff accounts and no public admin panel**. The only management surface is a hidden, password-protected page for the site owner at `/{locale}/owner`, used to upload books and PDFs; it is not linked in navigation, is excluded from the sitemap and marked `noindex`. All other content work — publishing lessons, tests and dictionary terms — happens outside this project (see [Connecting a separate content website later](#connecting-a-separate-content-website-later)).

---

## What students get

| Area | Description |
| --- | --- |
| Homepage | Overview of grades, featured books, lessons, dictionary and honest library statistics |
| About / Contact | Mission, privacy principles, contact form stored by the running deployment |
| Chemistry Library | Exactly **100 planned entries** across grades 7–11, with status labels and no invented metadata |
| Book pages | Cover, verified metadata (or an honest “awaiting metadata” notice), bookmarking, reading progress |
| PDF reading | In-app reader for legally hosted PDFs via short-lived signed URLs; otherwise “PDF hali yuklanmagan” |
| Grades | Grade pages 7–11 with categories, books, lessons and tests |
| Lessons | Structured, illustrated text lessons with key terms, facts and practice quizzes |
| Tests & quizzes | Timed tests and lesson practice quizzes, graded **server-side**, with attempt history |
| Chemistry dictionary | A–Z searchable terms with definitions in all three languages |
| Search | Cross-content search (books, lessons, dictionary) with local recent-search history |
| Student account | Built-in registration and login (email + password), persisted across restarts |
| Student dashboard | Progress, milestones, recent lessons, reading history, quiz results, notifications |
| Profile & settings | Name, grade, preferred language, notification preferences, appearance |
| Bookmarks & progress | Saved books and per-book / per-lesson learning progress |
| Owner library page | Hidden, password-protected page to upload books and PDFs (local mode) |
| Languages | Uzbek (default), Russian and English on every route (`/uz`, `/ru`, `/en`) |
| Theme & layout | Light/dark/system themes, fully responsive, accessible navigation |

Public pages work immediately and student accounts are enabled by default: content comes from bundled data and accounts are stored by the running server. Configuring Supabase switches content, auth and progress to a hosted PostgreSQL database.

---

## Tech stack

- **Next.js 15.5** App Router, React 19, TypeScript strict
- **Tailwind CSS 3.4** with CSS-variable design tokens (`canvas`, `surface`, `ink`, `brand`, …)
- **next-themes** for light/dark/system mode
- **Supabase** (`@supabase/ssr`, `@supabase/supabase-js`) — optional hosted auth, PostgreSQL and Storage
- **zod** for server-action validation, **lucide-react** for icons

---

## Project structure

```
.
├── scripts/
│   └── seed-content.ts          # one-off content seeding (service role, local/CI only)
├── src/
│   ├── app/
│   │   ├── [locale]/            # all student pages, localized (uz | ru | en)
│   │   │   ├── page.tsx         # homepage
│   │   │   ├── about|contact|search
│   │   │   ├── library/         # 100-book library + /[slug] detail
│   │   │   ├── grades/          # /grades and /grades/[grade]
│   │   │   ├── lessons/         # /lessons and /lessons/[slug]
│   │   │   ├── tests/           # /tests and /tests/[slug] (quiz runner)
│   │   │   ├── dictionary/
│   │   │   ├── login|register|forgot-password|reset-password
│   │   │   └── dashboard|profile|settings|bookmarks|owner
│   │   ├── api/books/[slug]/pdf # server-side signed PDF URL (service role)
│   │   ├── auth/callback/       # email confirmation / recovery callback (Supabase mode)
│   │   ├── icon.svg, robots.ts, sitemap.ts
│   │   └── globals.css
│   ├── components/              # layout, content, auth, quiz, student, owner, ui
│   ├── data/                    # bundled grades, 100 books, lessons, quizzes, dictionary
│   ├── i18n/                    # locale config + uz/ru/en dictionaries
│   ├── lib/
│   │   ├── auth/                # session helpers, auth server actions, local/ file store
│   │   ├── content/             # content types + DB-or-fallback repository
│   │   ├── library/             # local added books + PDF storage
│   │   ├── owner/               # hidden owner page: auth, actions
│   │   ├── student/             # progress, bookmarking, quiz submission actions
│   │   └── supabase/            # browser/server/service clients, middleware
│   └── middleware.ts            # locale redirect, session refresh, private-route guard
└── supabase/migrations/         # 0001 schema, 0002 RLS (only for Supabase mode)
```

---

## Local setup

### 1. Requirements

- Node.js 20+ and npm
- Optional: a Supabase project (free tier is enough) if you want a hosted database instead of the built-in file store

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment (optional)

```bash
cp .env.example .env.local
```

You can leave `.env.local` empty. Without Supabase values the app runs in **built-in mode**: content is served from `src/data`, and accounts, bookmarks, progress and quiz history are stored by the server (see [Built-in student accounts](#built-in-student-accounts-no-supabase)).

To switch to the hosted database, fill in:

| Variable | Where to find it | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API | Must start with `https://` to enable database mode |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API | Public client key; RLS protects the data |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API | **Server-only.** Used by the seed script, quiz loading and signed PDF URLs. Never expose it to the browser, never commit it |
| `NEXT_PUBLIC_SITE_URL` | You | Public base URL used in auth emails, e.g. `http://localhost:3000` or your production domain (no trailing slash) |
| `AUTH_SECRET` | You | Optional. Random string that signs built-in session cookies. If omitted, a secret is generated once and saved in `.data/auth-secret` |
| `BIOLOGY_DATA_DIR` | You | Optional. Directory for the built-in account store. Defaults to `.data` in the project root |

Database mode also needs the service role key: quiz questions (including answer keys) are never exposed through the public API, and the app reads them server-side only. If the service role key is missing, the app simply falls back to bundled content.

### 4. Apply database migrations (Supabase mode only)

In the Supabase SQL Editor, run these files **in order**:

1. `supabase/migrations/0001_schema.sql`
2. `supabase/migrations/0002_rls.sql`

(Or use the Supabase CLI: `supabase db push` with this project linked.)

### 5. Seed the educational content (Supabase mode only)

```bash
npm run seed:content
```

This upserts grades, categories and lessons, inserts missing books, refreshes quiz questions and inserts missing dictionary terms. Existing books are left untouched so verified metadata is never overwritten.

### 6. Run the app

```bash
npm run dev      # http://localhost:3000 → redirects to /uz
npm run build    # production build (type-checks everything)
npm start        # serve the production build
npm run typecheck
```

---

## Built-in student accounts (no Supabase)

When Supabase environment variables are absent, accounts are handled entirely by the app:

- **Registration** creates a new account, rejects an email that already exists, and signs the student in immediately.
- **Login** accepts only the exact email/password pair of an existing account.
- **Passwords** are hashed with `scrypt` (per-user random salt) and never stored or displayed in plain text.
- **Sessions** use an httpOnly, SameSite=Lax cookie signed with HMAC-SHA256 (30 days). The signing secret comes from `AUTH_SECRET` or is generated once into `.data/auth-secret`.
- **Data** lives in `.data/`. Students, bookmarks, reading, lesson progress, quiz attempts and notifications are in `.data/students/`; books and PDFs uploaded through the owner page are in `.data/library/` (`books.json` + `pdfs/`). Writes are queued and atomic (temp file + rename).
- **Password reset by email is not available** in this mode; the app says so instead of pretending to send an email.
- **Google sign-in** is not included. A real “Continue with Google” button needs a Google Cloud OAuth client (client ID + secret) and a verified redirect URI; adding a button without that would be a non-working placeholder, so none is shown.

### Owner: adding books and PDFs

1. Set `BIO_OWNER_PASSWORD` (at least 8 characters) in `.env.local` and restart the server.
2. Open `/{locale}/owner`, for example `http://localhost:3000/uz/owner`.
3. Enter the password, fill in the title/description, choose the grade and upload a PDF (max 20 MB, must be a real PDF).
4. The book appears immediately in the library and grade pages with a working in-app PDF reader. It can be deleted from the same page.

Rules and limits:

- Upload **only** PDFs you wrote, own, or are licensed to distribute. Do not copy textbooks from other websites — that infringes copyright.
- The owner page works only in local mode (Supabase disabled); in Supabase mode, books and PDFs are managed through the `books` table and the private `book-pdfs` bucket.
- PDFs are not public files: they are served by `/api/books/{slug}/pdf` only for books that exist in the library.
- Deleting a book removes both its record and its PDF file.

Operational notes:

- `.data/` is git-ignored. Back it up; deleting it removes all accounts, added books, PDFs and progress.
- The store requires a **persistent filesystem**. It works on a VPS, Docker, or a local/Node server. On serverless platforms with ephemeral disks (e.g. Vercel), use Supabase mode instead.
- Changing `AUTH_SECRET` invalidates all existing sessions.
- Set `BIOLOGY_DATA_DIR` to move the store outside the project directory.

### Lesson audio (MP3)

Every lesson page has an audio player. The MP3 contains the lesson title, summary, all sections and key terms, read in the page language by a **male** neural voice:

| Locale | Voice |
| --- | --- |
| uz | `uz-UZ-SardorNeural` |
| ru | `ru-RU-DmitryNeural` |
| en | `en-US-AndrewNeural` |

- Files: `public/audio/lessons/<slug>.<locale>.mp3`. The player renders only when the file for the current lesson and locale exists, so there are no dead buttons.
- Regenerate with the open-source `edge-tts` CLI driven by `uv`:
  ```bash
  UV_BIN=/path/to/uv npm run generate:audio
  ```
  Options: `--force` (rebuild all), `--locale=uz`, `--only=<lesson-slug>`. Requires internet; existing files are skipped by default.
- Voices come from Microsoft Edge's read-aloud service through the community `edge-tts` client. Keep sentences in lesson data punctuated normally — natural pauses come from punctuation.

### Admin panel (people management)

A separate, minimal admin site lives in `admin/server.js`. It has no educational content — only accounts, login history and moderation.

1. Set `BIO_OWNER_PASSWORD` (or a separate `BIO_ADMIN_PASSWORD`) in `.env.local`.
2. Start it: `node admin/server.js` (defaults to `http://localhost:3001`, change with `ADMIN_PORT`).
3. Sign in with that password and no email (site owner), or with a user account whose email has admin rights (granted from the user page).
4. Manage users: search, block/unblock, grant/revoke admin, set a new password, delete.

What it shows: every account (name, email, grade, status, admin flag, created date, last login, login count), per-user study activity from `.data/students/`, and an event journal (`.data/auth-events.json`, last 1000 events, also recorded by the main app): registrations, successful/failed logins, logouts, bookmarks, lesson progress, quiz attempts, profile/settings changes, contact messages and admin actions — each with IP address, device and a detail line.

Limits:

- Passwords are stored only as one-way `scrypt` hashes. The original password cannot be displayed — the admin page lets you **set a new one** instead. Never store plain-text passwords.
- The panel has its own password gate, an attempt limit (10 wrong tries → 5-minute lock) and `noindex`. Keep its address private; for public hosting, put it behind a VPN or IP allowlist.

To move to hosted accounts later, fill in the Supabase variables below — the app switches automatically on restart.

---

## Supabase setup details (optional)

### Authentication

- Enable the **Email** provider (Authentication → Providers).
- Keep email confirmation enabled; the app handles `/auth/callback` for signup confirmation and password recovery.
- Add redirect URLs (Authentication → URL Configuration):
  - `http://localhost:3000/auth/callback`
  - `https://your-domain.com/auth/callback`
- Set `NEXT_PUBLIC_SITE_URL` to the same base URL so confirmation links point to the right host.
- Passwords are handled exclusively by Supabase Auth (bcrypt-hashed server-side). This project never stores or displays passwords.

### Storage (PDFs)

- Create a **private** Storage bucket named `book-pdfs`.
- Upload only PDFs you have the rights to host.
- Set `pdf_path` on a `books` row to the object path inside that bucket, and change its status to `verified`.
- The app creates 10-minute signed URLs on the server; the service role key never reaches the browser.
- Books without a PDF show the exact message **“PDF hali yuklanmagan”**.

### Row Level Security

`0002_rls.sql` denies by default and grants the minimum:

- **Public (anon + authenticated):** `select` on published `books`, `lessons`, `quizzes`, `biology_dictionary`, `grades`, `book_categories` — public visitors only ever see published educational content.
- **Students (authenticated):** own-row `select`/`insert`/`update` on `profiles`, `bookmarks`, `reading_progress`, `lesson_progress`, `quiz_attempts`, `notifications`. Students can only read and change their own private data.
- **Contact form:** insert-only, for any visitor.
- **`quiz_questions`:** no public access at all — rows contain answer keys and explanations; the server reads them with the service role and grades submissions server-side.
- **Content writes:** no insert/update/delete policies exist on content tables, so no end-user role can modify educational content through the API. Trusted server tooling uses the service role.

---

## Content honesty rules

These rules are enforced in the bundled data and should be preserved when adding content:

- Exactly **100** library entries at launch, spanning grades 5–11.
- Status values: `verified`, `awaiting_metadata`, `awaiting_pdf`, `translation_incomplete`.
- **Never invent** real book titles, authors, publishers, ISBNs or years. Unknown metadata stays `null` and the UI explains why.
- No fake PDF links. Missing PDFs show **“PDF hali yuklanmagan”**. PDFs uploaded through the owner page are stored only when the uploader has the rights to distribute them.
- Every visible control does something — there are no decorative placeholder buttons.
- No plain-text passwords, no password display, no secrets in source code.

---

## Languages and routing

- Routes are prefixed with the locale: `/uz/...`, `/ru/...`, `/en/...`. Uzbek is the default.
- Unprefixed URLs are redirected by middleware to the visitor’s saved locale.
- The choice is stored in the `biology-locale` cookie and survives refreshes, navigation and login.
- All content tables store `*_uz`, `*_ru`, `*_en` columns; the UI picks the active locale.

---

## Deployment

The app deploys to any Node host.

**Built-in accounts (no Supabase):** deploy to a host with a persistent disk (VPS, Docker, Render/Railway with a volume, or a school server). Set `AUTH_SECRET` and point `BIOLOGY_DATA_DIR` at the persistent volume. Vercel's serverless filesystem is ephemeral, so the file store would lose accounts there — use Supabase mode on Vercel instead.

**Supabase mode:**

1. Push the repository and import it in Vercel.
2. Add the four environment variables from `.env.example` in Project Settings → Environment Variables. Only the two `NEXT_PUBLIC_*` variables are browser-visible; `SUPABASE_SERVICE_ROLE_KEY` must remain server-only.
3. Set `NEXT_PUBLIC_SITE_URL` to the production domain and add `https://<domain>/auth/callback` to Supabase redirect URLs.
4. Apply migrations and run the seed script once against the production project (locally, with production credentials in your shell environment).
5. Create the private `book-pdfs` bucket before linking any PDFs.

The middleware protects `/dashboard`, `/profile`, `/settings` and `/bookmarks` in both modes, redirecting guests to the localized login page. In Supabase mode it also refreshes the Supabase session on every request.

---

## Connecting a separate content website later

This project is architected so a completely separate, administrator-facing website can be built and connected **without changing this codebase**:

- All educational content is written through the service role, which bypasses RLS. A future content-management app would run on trusted servers (or serverless functions) with its own credentials and never expose that key publicly.
- Content is separated from student data: content tables are read-only for site users, while student tables are scoped by `auth.uid()` policies.
- Absolutely no admin-only database objects, routes or UI exist here; the future admin site would be a separate deployment against the same Supabase project.

That admin website is intentionally **not implemented** in this repository.
