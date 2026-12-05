# Project Overview — BIOLOGY ACADEMY (va `kimyo/` moduli)

Ushbu hujjat `sayt bio` ishchi papkasidagi loyihaning arxitekturasi, funksional imkoniyatlari, ma'lumotlar tuzilmasi, xavfsizlik modeli va ishga tushirish tartibi haqidagi barcha asosiy ma'lumotlarni jamlaydi.

---

## 1. Umumiy tavsif

Papkada bir xil arxitekturaga ega **ikkita mustaqil ko‘p tilli o‘quv platformasi** joylashgan:

1. **Asosiy loyiha (ildiz papka `.`) — BIOLOGY ACADEMY** (`biology-academy`, `v1.0.0`)
   - **Maqsadi:** 5–11-sinf o‘quvchilari uchun biologiya fanidan darsliklar kutubxonasi, matnli/audioli darslar, testlar va atamalar lug‘atini taqdim etuvchi ta'lim platformasi.
2. **Ichki loyiha (`kimyo/` papkasi) — CHEMISTRY ACADEMY** (`chemistry-academy`, `v1.0.0`)
   - **Maqsadi:** 7–11-sinf o‘quvchilari uchun xuddi shu texnologik asosda qurilgan kimyo o‘quv platformasi (o‘zining `src/`, `admin/`, `public/`, `supabase/`, `.data/` va `package.json` fayllariga ega).

### Asosiy tamoyillar
- **Faqat o‘quvchilar uchun sayt:** Ommaviy admin paneli va xodimlar rollari mavjud emas.
- **Kontent halolligi:** Boshlang‘ich holatda aynan **100 ta rejalashtirilgan kutubxona yozuvi** mavjud. Soxta muallif, nashriyot, ISBN yoki yil ma'lumotlari yozilmaydi (`null` qoldiriladi); PDF yuklanmagan kitoblarda `"PDF hali yuklanmagan"` xabari ko‘rsatiladi.
- **Ikki rejimda ishlash:** Supabase sozlanmagan holatda ham ilova to‘liq ishlaydi (**Built-in / Lokal rejim**); Supabase env o‘zgaruvchilari kiritilganda esa avtomatik ravishda **Supabase (PostgreSQL + Auth + Storage)** rejimiga o‘tadi.

---

## 2. Texnologik stek

| Qatlam | Texnologiya / Kutubxona | Izoh |
| --- | --- | --- |
| Framework | **Next.js `^15.5.6`** (App Router) | `reactStrictMode: true`, `poweredByHeader: false`, Server Actions `bodySizeLimit: "25mb"` |
| UI & Til | **React `^19.2.0`**, **TypeScript `^5.9.2`** (`strict: true`) | `@/*` aliasi `./src/*` ga yo‘naltirilgan |
| Styling | **Tailwind CSS `^3.4.17`**, `postcss`, `autoprefixer` | CSS-o‘zgaruvchili dizayn tokenlari (`canvas`, `surface`, `elevated`, `ink`, `muted`, `line`, `brand`, `accent`) |
| Mavzu (Theme) | **next-themes `^0.4.6`** | Light / Dark / System rejimlari (`darkMode: "class"`) |
| Ikonkalar & CSS | **lucide-react `^0.545.0`**, **clsx `^2.1.1`** | — |
| Validatsiya | **zod `^3.25.76`** | Server Action kirish ma'lumotlarini tekshirish |
| Backend / DB (ixtiyoriy) | **@supabase/ssr `^0.7.0`**, **@supabase/supabase-js `^2.58.0`** | PostgreSQL, Auth, Row Level Security, Private Storage |
| Audio TTS | **edge-tts** (`uv` CLI orqali) | `scripts/generate-audio.mjs` bilan MP3 generatsiya |
| Skriptlar | **tsx `^4.20.6`**, Node.js 20+ | Seeding va alohida `admin/server.js` HTTP serveri |

---

## 3. Loyiha tuzilmasi

```text
.
├── admin/
│   └── server.js                # Alohida minimal foydalanuvchi va jurnal boshqaruv serveri (port 3001)
├── kimyo/                       # Chemistry Academy (7–11-sinflar uchun parallel Next.js loyihasi)
├── public/
│   └── audio/lessons/           # 36 ta MP3 audio darslar (<slug>.<locale>.mp3)
├── scripts/
│   ├── generate-audio.mjs       # edge-tts orqali darslar uchun audio yaratish skripti
│   └── seed-content.ts          # Bundled kontentni Supabase bazasiga yuklash skripti
├── src/
│   ├── app/
│   │   ├── [locale]/            # Barcha lokalizatsiyalangan sahifalar (uz | ru | en)
│   │   ├── api/books/[slug]/pdf/route.ts  # PDF fayllarni uzatish / signed URL endpointi
│   │   ├── auth/callback/route.ts         # Supabase email tasdiqlash / tiklash callbacki
│   │   ├── globals.css, icon.svg, robots.ts, sitemap.ts
│   ├── components/              # auth, brand, contact, content, dashboard, layout, owner, providers, quiz, student, ui
│   ├── data/                    # O‘rnatilgan kontent (grades, books, lessons, quizzes, dictionary)
│   ├── i18n/                    # Til konfiguratsiyasi (uz, ru, en) va lug‘atlar
│   ├── lib/
│   │   ├── auth/                # Sessiya boshqaruvi, auth Server Actions, local/ fayl ombori
│   │   ├── content/             # Kontent tiplari va DB-yoki-fallback repository
│   │   ├── library/             # Lokal yuklangan kitoblar va PDF saqlash moduli
│   │   ├── owner/               # Yashirin /owner sahifasi autentifikatsiyasi va amallari
│   │   ├── student/             # Xatcho‘p, o‘qish/dars progressi, test baholash, bildirishnomalar
│   │   └── supabase/            # client, server, service, env, middleware
│   └── middleware.ts            # Til yo‘naltirish, sessiya yangilash, shaxsiy sahifalarni himoyalash
├── supabase/
│   └── migrations/
│       ├── 0001_schema.sql      # Jadvallar, triggerlar, storage bucket
│       └── 0002_rls.sql         # Row Level Security qoidalari
├── .env.example                 # Muhit o‘zgaruvchilari shabloni
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. Tillar, Routing va Sahifalar

### Lokalizatsiya (`src/i18n/config.ts`, `src/middleware.ts`)
- Qo‘llab-quvvatlanadigan tillar: **`uz`** (`O‘zbekcha`, standart), **`ru`** (`Русский`), **`en`** (`English`).
- Tanlangan til `biology-locale` cookie’sida saqlanadi (1 yil).
- Til prefiksi bo‘lmagan URL manzillar middleware tomonidan avtomatik ravishda `/{activeLocale}/...` ga yo‘naltiriladi (`/api`, `/auth`, `/_next` va statik fayllardan tashqari).

### Sahifalar xaritasi (`src/app/[locale]/`)
- **Ommaviy sahifalar:**
  - `/` — Bosh sahifa (sinflar, tanlangan kitoblar, darslar, lug‘at va kutubxona statistikasi)
  - `/about` — Platforma haqida va maxfiylik tamoyillari
  - `/contact` — Aloqa formasi (lokal rejimda `.data/messages.json`, Supabase rejimida `contact_messages` jadvaliga yoziladi)
  - `/library` va `/library/[slug]` — 100 ta kitob katalogi, status belgilari, xatcho‘p, o‘qish progressi va in-app PDF o‘quvchi
  - `/grades` va `/grades/[grade]` — Sinflar kesimida kategoriyalar, kitoblar, darslar va testlar
  - `/lessons` va `/lessons/[slug]` — Bo‘limlar, asosiy atamalar, qiziqarli faktlar, MP3 audio pleyer va amaliy test
  - `/tests` va `/tests/[slug]` — Vaqtli sinf testlari va amaliy mashq testlari (natija serverda hisoblanadi)
  - `/dictionary` — A–Z biologik (yoki kimyoviy) atamalar lug‘ati
  - `/search` — Kitoblar, darslar va lug‘at bo‘yicha umumiy qidiruv
- **Autentifikatsiya sahifalari:**
  - `/login`, `/register`, `/forgot-password`, `/reset-password`
- **Himoyalangan o‘quvchi sahifalari** (middleware orqali mehmonlar `/{locale}/login` ga yo‘naltiriladi):
  - `/dashboard` — Progress, natijalar, oxirgi darslar, test tarixi va bildirishnomalar
  - `/profile` — Ism, sinf va shaxsiy ma'lumotlar
  - `/settings` — Til, bildirishnoma va ko‘rinish (theme) sozlamalari
  - `/bookmarks` — Saqlangan kitoblar ro‘yxati
- **Yashirin egasi (Owner) sahifasi:**
  - `/[locale]/owner` — Navigatsiyaga qo‘shilmagan, `noindex` bilan belgilangan. Faqat lokal rejimda `BIO_OWNER_PASSWORD` orqali yangi kitob va PDF (maks. 20 MB, `%PDF-` sarlavhasi tekshiriladi) yuklash hamda o‘chirish imkonini beradi.
- **API & Tizim marshrutlari:**
  - `/api/books/[slug]/pdf` — Lokal rejimda `.data/library/pdfs/` dan oqim uzatadi; Supabase rejimida `book-pdfs` bucket’dan 10 daqiqalik signed URL qaytaradi.
  - `/auth/callback` — Supabase signup va parol tiklash tasdiqlash callbacki.
  - `robots.ts` va `sitemap.ts` — Qidiruv tizimlari uchun indeksatsiya qoidalari (shaxsiy sahifalar va `/api/` yopilgan).

---

## 5. O‘quv kontenti hajmi (Bundled Data)

### Biology Academy (`src/data/`)
| Ko‘rsatkich | Miqdor / Tafsilot |
| --- | --- |
| Sinflar (`grades.ts`) | **7 ta** (5–11-sinflar) |
| Kitob kategoriyalari (`grades.ts`) | **35 ta** |
| Kitoblar (`books.ts`) | **100 ta** rejalashtirilgan modul (5-sinf: 10, 6-sinf: 12, 7-sinf: 13, 8-sinf: 15, 9-sinf: 15, 10-sinf: 17, 11-sinf: 18) |
| Kitob statuslari | `verified`, `awaiting_metadata`, `awaiting_pdf`, `translation_incomplete` |
| Darslar (`lessons/`) | **12 ta** (`grade5-6.ts`: 4, `grade7-8.ts`: 4, `grade9-11.ts`: 4) |
| Testlar (`quizzes.ts`) | **19 ta** jami: **7 ta** sinf testi (`grade-5-test` … `grade-11-test`, 10 daqiqa, o‘tish 60%) + **12 ta** dars amaliy testi (`practice-<slug>`, vaqt cheklovisiz, o‘tish 60%) |
| Lug‘at (`dictionary.ts`) | **60 ta** atama (3 tilda ta'rif va mavzu bilan) |
| Audio darslar (`public/audio/lessons/`) | **36 ta MP3** (12 dars × 3 til: `uz-UZ-SardorNeural`, `ru-RU-DmitryNeural`, `en-US-AndrewNeural`) |

### Chemistry Academy (`kimyo/src/data/`)
| Ko‘rsatkich | Miqdor / Tafsilot |
| --- | --- |
| Sinflar | **5 ta** (7–11-sinflar) |
| Kitob kategoriyalari | **25 ta** |
| Kitoblar | **100 ta** rejalashtirilgan modul (har bir sinfda 20 tadan) |
| Darslar | **12 ta** (`grade7-8.ts`: 6, `grade9-10.ts`: 4, `grade11.ts`: 2) |
| Testlar | **17 ta** jami: **5 ta** sinf testi + **12 ta** dars amaliy testi |
| Lug‘at | **29 ta** atama |
| Audio darslar (`kimyo/public/audio/lessons/`) | **36 ta MP3** (12 dars × 3 til) |

---

## 6. Autentifikatsiya, Ma'lumotlar saqlash va Xavfsizlik

### A. Built-in (Lokal) rejim (Supabase bo‘lmaganda)
- **Parollar:** `crypto.scrypt` va har bir foydalanuvchi uchun tasodifiy salt bilan xashlanadi (`scrypt$<salt>$<hash>`). Ochiq matnda hech qachon saqlanmaydi.
- **Sessiya:** `biology-session` nomli `httpOnly`, `SameSite=Lax` cookie, HMAC-SHA256 bilan imzolanadi. Imzo kaliti `AUTH_SECRET` dan olinadi yoki birinchi ishga tushganda `.data/auth-secret` fayliga yaratiladi.
- **Ma'lumotlar ombori (`.data/` yoki `BIOLOGY_DATA_DIR`):**
  - `users.json` — Ro‘yxatdan o‘tgan o‘quvchilar va `blocked` / `isAdmin` holatlari
  - `students/<userId>.json` — Xatcho‘plar, kitob o‘qish progressi, dars progressi, test urinishlari, bildirishnomalar
  - `auth-events.json` — Kirish/chiqish, ro‘yxatdan o‘tish, o‘qish, test va admin amallari jurnali (IP va User-Agent bilan)
  - `messages.json` — Aloqa formasidan kelgan xabarlar
  - `library/books.json` va `library/pdfs/` — Owner sahifasidan yuklangan kitoblar va PDF fayllar
- Yozish operatsiyalari navbatga qo‘yilib (serialized queue), vaqtinchalik fayl + `rename` orqali atomik tarzda bajariladi.
- **Cheklov:** Ephemeral fayl tizimiga ega platformalarda (masalan, Vercel) ma'lumotlar yo‘qoladi; bunday muhitda Supabase rejimi ishlatilishi kerak. Email orqali parol tiklash lokal rejimda mavjud emas.

### B. Supabase rejimi (`supabase/migrations/`)
- **`0001_schema.sql`:**
  - Kontent jadvallari: `grades`, `book_categories`, `books`, `lessons`, `quizzes`, `quiz_questions`, `biology_dictionary`.
  - O‘quvchi jadvallari: `profiles`, `bookmarks`, `reading_progress`, `lesson_progress`, `quiz_attempts`, `notifications`, `contact_messages`.
  - Triggerlar: `set_updated_at()` va `handle_new_user()` (yangi foydalanuvchi yaratilganda avtomatik profil va 3 tilli xush kelibsiz bildirishnomasi yaratadi).
  - Storage: `book-pdfs` nomli **private** bucket (fayl limiti 50 MB).
- **`0002_rls.sql` (Row Level Security):**
  - Barcha jadvallarda RLS yoqilgan va standart holatda ruxsatlar bekor qilingan.
  - Ommaviy foydalanuvchilar (`anon`, `authenticated`) faqat chop etilgan (`published = true`) kontentni o‘qiy oladi (`SELECT`).
  - `quiz_questions` jadvaliga ommaviy API orqali umuman ruxsat yo‘q — savollar va javob kalitlari faqat serverda `SUPABASE_SERVICE_ROLE_KEY` orqali o‘qiladi va baholanadi.
  - O‘quvchilar faqat `auth.uid() = user_id` (yoki `id`) sharti bilan o‘z ma'lumotlarini o‘qishi va yangilashi mumkin.
  - `contact_messages` jadvaliga faqat `INSERT` ruxsati berilgan (o‘qish ommaga yopiq).
- **Kelajakdagi kengaytirish:** Kontent jadvallariga public API orqali yozish siyosatlari ataylab qo‘yilmagan. Kelajakda alohida kontent boshqaruv (admin/CMS) sayti `SUPABASE_SERVICE_ROLE_KEY` orqali ushbu bazaga to‘g‘ridan-to‘g‘ri ulanishi mumkin.

---

## 7. Alohida Admin Panel (`admin/server.js`)

Lokal rejimdagi foydalanuvchilar va faollik jurnalini boshqarish uchun asosiy Next.js ilovasidan alohida Node.js HTTP serveri mavjud (`admin/server.js`, shuningdek `kimyo/admin/server.js`):
- **Port:** `3001` (`ADMIN_PORT` orqali o‘zgartiriladi).
- **Kirish va himoya:** `BIO_ADMIN_PASSWORD` yoki `BIO_OWNER_PASSWORD` (yoki `users.json` dagi `isAdmin: true` foydalanuvchi) bilan kiriladi. 10 marta xato urinishdan keyin 5 daqiqalik bloklash, 12 soatlik sessiya, `noindex` va CSRF tekshiruvi mavjud.
- **Imkoniyatlari:** Foydalanuvchilarni qidirish, bloklash/blokdan chiqarish, admin huquqini berish/olish, yangi parol o‘rnatish, akkauntni o‘chirish, har bir o‘quvchining dars/test faolligini va `.data/auth-events.json` jurnalini (IP, brauzer/OS, vaqt) ko‘rish.

---

## 8. Muhit o‘zgaruvchilari (`.env.example`)

| O‘zgaruvchi | Majburiyligi | Vazifasi |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Ixtiyoriy | Supabase loyiha URL manzili (`https://...` bo‘lsa DB rejimi yoqiladi) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Ixtiyoriy | Supabase ommaviy anon kaliti (RLS himoyasida) |
| `SUPABASE_SERVICE_ROLE_KEY` | Ixtiyoriy (DB rejimida kerak) | **Faqat serverda!** Seeding, test savollarini o‘qish va signed PDF URL uchun |
| `NEXT_PUBLIC_SITE_URL` | Ixtiyoriy | Auth redirect va sitemap uchun asosiy URL (standart `http://localhost:3000`) |
| `AUTH_SECRET` | Ixtiyoriy | Lokal sessiya cookie imzo kaliti (bo‘lmasa `.data/auth-secret` yaratiladi) |
| `BIO_OWNER_PASSWORD` | Ixtiyoriy | `/{locale}/owner` sahifasi paroli (kamida 8 belgi) |
| `BIO_ADMIN_PASSWORD` | Ixtiyoriy | `admin/server.js` uchun alohida parol (bo‘lmasa `BIO_OWNER_PASSWORD` ishlatiladi) |
| `BIOLOGY_DATA_DIR` | Ixtiyoriy | Lokal `.data` ombori joylashuvini o‘zgartirish uchun |
| `ADMIN_PORT` | Ixtiyoriy | `admin/server.js` porti (standart `3001`) |
| `UV_BIN` | Ixtiyoriy | `generate:audio` skripti uchun `uv` binary yo‘li |

---

## 9. Ishga tushirish buyruqlari

```bash
# 1. Bog‘liqliklarni o‘rnatish
npm install

# 2. Ilovani ishga tushirish (development)
npm run dev              # http://localhost:3000 -> /uz ga yo‘naltiriladi

# 3. Tip tekshiruvi va production build
npm run typecheck
npm run build
npm start

# 4. Supabase rejimida kontentni bazaga yuklash (migratsiyalardan keyin)
npm run seed:content

# 5. Darslar uchun MP3 audio generatsiya qilish (internet va uv/edge-tts kerak)
npm run generate:audio   # Qo‘shimcha flaglar: --force, --locale=uz, --only=<slug>

# 6. Alohida admin panelini ishga tushirish (lokal rejim uchun)
node admin/server.js     # http://localhost:3001
```

*(Xuddi shu buyruqlar `kimyo/` papkasi ichida **Chemistry Academy** loyihasi uchun ham amal qiladi.)*
