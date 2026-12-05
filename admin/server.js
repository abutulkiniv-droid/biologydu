"use strict";

const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs/promises");
const crypto = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.ADMIN_PORT || 3001);
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_BODY = 64 * 1024;

function readEnvFile(file) {
  const out = {};
  try {
    const text = require("node:fs").readFileSync(file, "utf8");
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      out[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    /* optional */
  }
  return out;
}

const fileEnv = readEnvFile(path.join(ROOT, ".env.local"));
const PASSWORD = (process.env.BIO_ADMIN_PASSWORD || fileEnv.BIO_OWNER_PASSWORD || "").trim();
const DATA_DIR = process.env.BIOLOGY_DATA_DIR || path.join(ROOT, ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const EVENTS_FILE = path.join(DATA_DIR, "auth-events.json");
const STUDENTS_DIR = path.join(DATA_DIR, "students");

const sessions = new Map();
const loginFails = new Map();

function clientIp(req) {
  return (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress || "unknown";
}

async function readJson(file, fallback) {
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    return fallback;
  }
}

async function writeJson(file, value) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, file);
}

function normalizeEmail(v) {
  return String(v || "").trim().toLowerCase();
}

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function scryptAsync(password, salt, len) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, len, (err, key) => (err ? reject(err) : resolve(key)));
  });
}

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = await scryptAsync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

async function verifyPassword(password, stored) {
  const [scheme, saltHex, hashHex] = String(stored || "").split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = await scryptAsync(password, Buffer.from(saltHex, "hex"), expected.length);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const TZ = "Asia/Tashkent";
function fmtTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      timeZone: TZ,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return d.toISOString().slice(0, 16).replace("T", " ");
  }
}

function dayKey(d) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

function deviceLabel(ua) {
  const s = String(ua || "");
  let browser = "Noma’lum";
  if (/Edg\//.test(s)) browser = "Edge";
  else if (/OPR\/|Opera/.test(s)) browser = "Opera";
  else if (/Firefox\//.test(s)) browser = "Firefox";
  else if (/Chrome\//.test(s)) browser = "Chrome";
  else if (/Safari\//.test(s)) browser = "Safari";
  let os = "";
  if (/Android/.test(s)) os = "Android";
  else if (/iPhone|iPad/.test(s)) os = "iOS";
  else if (/Windows/.test(s)) os = "Windows";
  else if (/Mac OS X/.test(s)) os = "macOS";
  else if (/Linux/.test(s)) os = "Linux";
  return os ? `${browser} · ${os}` : browser;
}

const EVENT_LABELS = {
  register: "Ro‘yxatdan o‘tdi",
  login_ok: "Kirdi",
  login_fail: "Kirish urinishi (xato)",
  logout: "Chiqdi",
  bookmark_add: "Xatcho‘p qo‘shdi",
  bookmark_remove: "Xatcho‘pni olib tashladi",
  lesson_started: "Darsni ochdi",
  lesson_completed: "Darsni tugatdi",
  quiz_attempt: "Test topshirdi",
  profile_update: "Profilni yangiladi",
  settings_update: "Sozlamalarni o‘zgartirdi",
  contact: "Xabar yubordi",
  admin_block: "Admin blokladi",
  admin_unblock: "Admin blokdan chiqardi",
  admin_grant: "Admin huquqi berildi",
  admin_revoke: "Admin huquqi olindi",
  admin_password: "Admin parolni yangiladi",
  admin_delete: "Admin o‘chirdi",
};

const EVENT_BADGE = {
  register: "green",
  login_ok: "blue",
  login_fail: "red",
  logout: "gray",
  bookmark_add: "violet",
  bookmark_remove: "gray",
  lesson_started: "teal",
  lesson_completed: "green",
  quiz_attempt: "violet",
  profile_update: "blue",
  settings_update: "blue",
  contact: "amber",
  admin_block: "red",
  admin_unblock: "green",
  admin_grant: "violet",
  admin_revoke: "gray",
  admin_password: "amber",
  admin_delete: "red",
};

const OK_MESSAGES = {
  blocked: "Foydalanuvchi bloklandi.",
  unblocked: "Foydalanuvchi blokdan chiqarildi.",
  password: "Yangi parol o‘rnatildi.",
  deleted: "Foydalanuvchi o‘chirildi.",
  granted: "Admin huquqi berildi.",
  revoked: "Admin huquqi olindi.",
};

const ERR_MESSAGES = {
  invalid: "Email yoki parol xato.",
  expired: "Seans muddati tugadi. Qayta kiring.",
  csrf: "So‘rov eskirgan. Qayta urinib ko‘ring.",
  notfound: "Foydalanuvchi topilmadi.",
  weak: "Parol kamida 8 belgidan iborat bo‘lsin.",
  notconfigured: "Admin paroli sozlanmagan: .env.local faylida BIO_OWNER_PASSWORD yoki BIO_ADMIN_PASSWORD qo‘ying.",
  self: "Bu amalni o‘zingizga qo‘llab bo‘lmaydi.",
};

function parseCookies(req) {
  const out = {};
  const raw = req.headers.cookie || "";
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function getSession(req) {
  const sid = parseCookies(req).adm_sid;
  if (!sid) return null;
  const session = sessions.get(sid);
  if (!session) return null;
  if (session.exp < Date.now()) {
    sessions.delete(sid);
    return null;
  }
  return { sid, ...session };
}

function startSession(res, identity) {
  const sid = crypto.randomBytes(24).toString("hex");
  const csrf = crypto.randomBytes(16).toString("hex");
  sessions.set(sid, { csrf, exp: Date.now() + SESSION_TTL_MS, ...identity });
  res.setHeader(
    "Set-Cookie",
    `adm_sid=${sid}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_MS / 1000}`,
  );
  return csrf;
}

function endSession(req, res) {
  const sid = parseCookies(req).adm_sid;
  if (sid) sessions.delete(sid);
  res.setHeader("Set-Cookie", "adm_sid=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(new URLSearchParams(Buffer.concat(chunks).toString("utf8"))));
    req.on("error", reject);
  });
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    ...headers,
  });
  res.end(body);
}

const STYLE = `
:root{--bg:#f4f6f8;--card:#fff;--ink:#0f172a;--muted:#64748b;--line:#e2e8f0;--accent:#0d9488;--accent-2:#0f766e;--red:#dc2626;--amber:#b45309;--green:#15803d;--blue:#1d4ed8}
*{box-sizing:border-box}
body{margin:0;font-family:"Segoe UI",system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--ink)}
a{color:var(--accent-2);text-decoration:none}
a:hover{text-decoration:underline}
.shell{display:flex;min-height:100vh}
.side{width:236px;background:#0f172a;color:#cbd5e1;padding:22px 16px;display:flex;flex-direction:column;gap:6px;flex-shrink:0}
.brand{font-size:18px;font-weight:700;color:#fff;margin-bottom:4px}
.brand small{display:block;font-weight:400;color:#94a3b8;font-size:12px;margin-top:3px}
.side a{color:#cbd5e1;padding:10px 12px;border-radius:8px;font-size:14px;display:block}
.side a:hover{background:#1e293b;text-decoration:none}
.side a.active{background:#134e4a;color:#fff}
.side .grow{flex:1}
.mini{font-size:12px;color:#64748b;line-height:1.5}
.main{flex:1;padding:26px 32px;min-width:0}
h1{font-size:24px;margin:0 0 4px}
.sub{color:var(--muted);font-size:14px;margin:0 0 22px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-bottom:24px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.card .k{font-size:13px;color:var(--muted)}
.card .v{font-size:28px;font-weight:700;margin-top:6px}
.card .h{font-size:12px;color:var(--muted);margin-top:4px}
.panel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px 20px;margin-bottom:20px}
.panel h2{font-size:16px;margin:0 0 14px}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);padding:8px;border-bottom:1px solid var(--line)}
td{padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:top}
tr:last-child td{border-bottom:none}
.badge{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:600}
.badge.green{background:#dcfce7;color:#166534}
.badge.red{background:#fee2e2;color:#991b1b}
.badge.blue{background:#dbeafe;color:#1e40af}
.badge.gray{background:#e2e8f0;color:#334155}
.badge.amber{background:#fef3c7;color:#92400e}
.badge.violet{background:#ede9fe;color:#5b21b6}
.badge.teal{background:#ccfbf1;color:#115e59}
.btn{display:inline-block;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--ink);font-size:14px;cursor:pointer;font-family:inherit}
.btn:hover{background:#f8fafc;text-decoration:none}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
.btn.primary:hover{background:var(--accent-2)}
.btn.danger{background:#fff;border-color:#fca5a5;color:var(--red)}
.btn.danger:hover{background:#fef2f2}
input[type=text],input[type=email],input[type=password],select{width:100%;max-width:420px;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;font-family:inherit}
label{display:block;font-size:13px;font-weight:600;margin:0 0 6px}
.field{margin-bottom:14px}
.alert{padding:10px 14px;border-radius:8px;font-size:14px;margin-bottom:16px}
.alert.ok{background:#dcfce7;color:#166534;border:1px solid #bbf7d0}
.alert.err{background:#fee2e2;color:#991b1b;border:1px solid #fecaca}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}
.dl{font-size:14px;line-height:1.8}
.dl b{display:inline-block;min-width:150px;color:var(--muted);font-weight:600}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.mono{font-family:Consolas,monospace;font-size:12px;word-break:break-all;color:var(--muted)}
.login{max-width:380px;margin:12vh auto;background:#fff;border:1px solid var(--line);border-radius:14px;padding:28px}
.login h1{font-size:20px}
.foot{font-size:12px;color:#94a3b8;margin-top:18px}
@media(max-width:760px){.shell{flex-direction:column}.side{width:auto;flex-direction:row;flex-wrap:wrap;padding:12px}.side .grow{display:none}.main{padding:18px}}
`;

function layout(session, active, title, body) {
  const nav = [
    ["/", "Boshqaruv"],
    ["/users", "Foydalanuvchilar"],
    ["/events", "Harakatlar jurnali"],
  ]
    .map(([href, label]) => `<a href="${href}"${active === href ? ' class="active"' : ""}>${label}</a>`)
    .join("");
  return `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)} — Boshqaruv paneli</title><style>${STYLE}</style></head>
<body><div class="shell"><aside class="side"><div class="brand">Boshqaruv paneli<small>faqat administrator uchun</small></div>${nav}<div class="grow"></div>
<form method="post" action="/logout">${
    session ? `<input type="hidden" name="csrf" value="${esc(session.csrf)}">` : ""
  }<button class="btn" style="width:100%">Chiqish</button></form>${
    session && session.name
      ? `<div class="mini" style="padding:8px 12px 0">${esc(session.name)}${session.role === "admin" ? " (admin)" : ""}</div>`
      : ""
  }<div class="foot">Mahalliy server · ${esc(PORT)}</div></aside>
<main class="main"><h1>${esc(title)}</h1>${body}</main></div></body></html>`;
}

function alertBox(query) {
  const ok = query.get("ok");
  const err = query.get("err");
  if (ok && OK_MESSAGES[ok]) return `<div class="alert ok">${OK_MESSAGES[ok]}</div>`;
  if (err && ERR_MESSAGES[err]) return `<div class="alert err">${ERR_MESSAGES[err]}</div>`;
  return "";
}

function loginPage(error) {
  return `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Kirish — Boshqaruv paneli</title><style>${STYLE}</style></head>
<body><div class="login"><h1>Boshqaruv paneli</h1><p class="sub">Faqat administrator uchun</p>
${error ? `<div class="alert err">${esc(error)}</div>` : ""}
<form method="post" action="/login"><div class="field"><label for="email">Email (admin hisobi)</label><input id="email" name="email" type="email" autocomplete="username" placeholder="Sizning hisobingiz emaili"></div>
<div class="field"><label for="password">Parol</label><input id="password" name="password" type="password" autocomplete="current-password" required autofocus></div>
<button class="btn primary" style="width:100%">Kirish</button></form>
<p class="mini" style="margin-top:14px">Sayt egasi bo‘lsangiz, email maydonini bo‘sh qoldirib, boshqaruv parolini kiriting.</p></div></body></html>`;
}

async function loadUsers() {
  const rows = await readJson(USERS_FILE, []);
  return Array.isArray(rows) ? rows : [];
}

async function loadEvents() {
  const rows = await readJson(EVENTS_FILE, []);
  return Array.isArray(rows) ? rows : [];
}

async function recordAdminEvent(type, email, userId, req) {
  const events = await loadEvents();
  events.unshift({
    id: crypto.randomUUID(),
    type,
    email,
    userId: userId || null,
    ip: (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || null,
    userAgent: req.headers["user-agent"] || null,
    at: new Date().toISOString(),
  });
  await writeJson(EVENTS_FILE, events.slice(0, 1000));
}

async function studentStats(userId) {
  const data = await readJson(path.join(STUDENTS_DIR, `${userId}.json`), {});
  const lessons = data.lessons && typeof data.lessons === "object" ? Object.values(data.lessons) : [];
  const attempts = Array.isArray(data.attempts) ? data.attempts : [];
  const bookmarks = Array.isArray(data.bookmarks) ? data.bookmarks : [];
  const scoreTotal = attempts.reduce((sum, a) => sum + (Number(a.total) > 0 ? Number(a.score) / Number(a.total) : 0), 0);
  return {
    bookmarks: bookmarks.length,
    lessonsDone: lessons.filter((l) => l && l.status === "completed").length,
    lessonsStarted: lessons.length,
    attempts: attempts.length,
    avgPercent: attempts.length ? Math.round((scoreTotal / attempts.length) * 100) : null,
  };
}

async function dashboardPage(session) {
  const users = await loadUsers();
  const events = await loadEvents();
  const today = dayKey(new Date());
  const todayEvents = events.filter((e) => dayKey(new Date(e.at)) === today);
  const loginsToday = new Set(todayEvents.filter((e) => e.type === "login_ok").map((e) => e.email)).size;
  const failsToday = todayEvents.filter((e) => e.type === "login_fail").length;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const newWeek = users.filter((u) => Date.parse(u.createdAt) >= weekAgo).length;
  const blocked = users.filter((u) => u.blocked).length;

  const cards = [
    ["Jami foydalanuvchilar", users.length, "ro‘yxatdan o‘tgan hisoblar"],
    ["Bugun kirganlar", loginsToday, "noyob foydalanuvchi"],
    ["Bugungi xato urinishlar", failsToday, "noto‘g‘ri parol"],
    ["Oxirgi 7 kunda yangi", newWeek, "yangi hisoblar"],
    ["Bloklangan", blocked, "kirishi taqiqlangan"],
  ]
    .map(([k, v, h]) => `<div class="card"><div class="k">${k}</div><div class="v">${v}</div><div class="h">${h}</div></div>`)
    .join("");

  const rows = events
    .slice(0, 12)
    .map(
      (e) => `<tr><td>${fmtTime(e.at)}</td><td><span class="badge ${EVENT_BADGE[e.type] || "gray"}">${EVENT_LABELS[e.type] || esc(e.type)}</span></td><td>${esc(e.email || "—")}</td><td>${esc(e.detail || "")}</td><td>${esc(e.ip || "—")}</td><td>${esc(deviceLabel(e.userAgent))}</td></tr>`,
    )
    .join("");

  return layout(
    session,
    "/",
    "Boshqaruv",
    `<p class="sub">Barcha foydalanuvchilar va ularning harakatlari bir joyda.</p><div class="cards">${cards}</div>
<div class="panel"><h2>Oxirgi harakatlar</h2><table><thead><tr><th>Vaqt</th><th>Harakat</th><th>Email</th><th>Tafsilot</th><th>IP</th><th>Qurilma</th></tr></thead><tbody>${rows || '<tr><td colspan="6">Hozircha yozuv yo‘q.</td></tr>'}</tbody></table>
<div class="row" style="margin-top:12px"><a href="/events">Barcha yozuvlar →</a></div></div>`,
  );
}

async function usersPage(session, query) {
  const users = await loadUsers();
  const q = normalizeEmail(query.get("q"));
  const filtered = q ? users.filter((u) => normalizeEmail(u.email).includes(q) || String(u.fullName || "").toLowerCase().includes(q)) : users;

  const rows = filtered
    .slice()
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .map(
      (u) => `<tr><td><a href="/users/${esc(u.id)}">${esc(u.fullName)}</a></td><td>${esc(u.email)}</td><td>${esc(u.grade ?? "—")}</td>
<td>${u.blocked ? '<span class="badge red">Bloklangan</span>' : '<span class="badge green">Faol</span>'}${u.isAdmin ? ' <span class="badge violet">Admin</span>' : ""}</td>
<td>${fmtTime(u.lastLoginAt)}</td><td>${esc(u.loginCount ?? 0)}</td><td>${fmtTime(u.createdAt)}</td></tr>`,
    )
    .join("");

  return layout(
    session,
    "/users",
    "Foydalanuvchilar",
    `<p class="sub">${users.length} ta hisob. Parollar xavfsiz xesh shaklida saqlanadi.</p>
<div class="panel"><form method="get" action="/users" class="row" style="margin-bottom:14px">
<input type="text" name="q" value="${esc(query.get("q") || "")}" placeholder="Ism yoki email bo‘yicha qidirish" style="max-width:320px">
<button class="btn">Qidirish</button>${q ? '<a href="/users" class="btn">Tozalash</a>' : ""}</form>
<table><thead><tr><th>Ism</th><th>Email</th><th>Sinf</th><th>Holat</th><th>Oxirgi kirish</th><th>Kirishlar</th><th>Ro‘yxatdan o‘tgan</th></tr></thead>
<tbody>${rows || '<tr><td colspan="7">Topilmadi.</td></tr>'}</tbody></table></div>`,
  );
}

async function userPage(session, id, query) {
  const users = await loadUsers();
  const user = users.find((u) => u.id === id);
  if (!user) return null;
  const stats = await studentStats(user.id);
  const events = (await loadEvents()).filter((e) => e.userId === user.id || normalizeEmail(e.email) === normalizeEmail(user.email));
  const eventRows = events
    .slice(0, 10)
    .map(
      (e) => `<tr><td>${fmtTime(e.at)}</td><td><span class="badge ${EVENT_BADGE[e.type] || "gray"}">${EVENT_LABELS[e.type] || esc(e.type)}</span></td><td>${esc(e.detail || "")}</td><td>${esc(e.ip || "—")}</td><td>${esc(deviceLabel(e.userAgent))}</td></tr>`,
    )
    .join("");

  const csrf = esc(session.csrf);
  const body = `${alertBox(query)}
<div class="grid2">
<div class="panel"><h2>Hisob ma’lumotlari</h2>
<div class="dl"><div><b>Ism:</b> ${esc(user.fullName)}</div><div><b>Email:</b> ${esc(user.email)}</div>
<div><b>Sinf:</b> ${esc(user.grade ?? "—")}</div><div><b>Holat:</b> ${user.blocked ? '<span class="badge red">Bloklangan</span>' : '<span class="badge green">Faol</span>'}${user.isAdmin ? ' <span class="badge violet">Admin</span>' : ""}</div>
<div><b>Ro‘yxatdan o‘tgan:</b> ${fmtTime(user.createdAt)}</div><div><b>Oxirgi kirish:</b> ${fmtTime(user.lastLoginAt)}</div>
<div><b>Kirishlar soni:</b> ${esc(user.loginCount ?? 0)}</div>
<div><b>Parol:</b> xesh saqlangan (asl parolni ko‘rish mumkin emas — xavfsizlik uchun bir tomonlama shifrlangan)</div>
<div class="mono" style="margin-top:8px">${esc(String(user.passwordHash || "").slice(0, 48))}…</div></div></div>
<div class="panel"><h2>O‘quv faolligi</h2>
<div class="dl"><div><b>Xatcho‘plar:</b> ${stats.bookmarks}</div><div><b>Tugallangan darslar:</b> ${stats.lessonsDone} / ${stats.lessonsStarted}</div>
<div><b>Test urinishlari:</b> ${stats.attempts}</div><div><b>O‘rtacha natija:</b> ${stats.avgPercent === null ? "—" : stats.avgPercent + "%"}</div></div></div>
</div>
<div class="grid2">
<div class="panel"><h2>Amallar</h2>
<form method="post" action="/users/${esc(user.id)}/${user.isAdmin ? "revoke" : "grant"}" style="margin-bottom:12px"><input type="hidden" name="csrf" value="${csrf}"><button class="btn">${user.isAdmin ? "Admin huquqini olish" : "Admin qilish"}</button></form>
<form method="post" action="/users/${esc(user.id)}/${user.blocked ? "unblock" : "block"}" style="margin-bottom:12px"><input type="hidden" name="csrf" value="${csrf}"><button class="btn">${user.blocked ? "Blokdan chiqarish" : "Bloklash"}</button></form>
<form method="post" action="/users/${esc(user.id)}/password"><input type="hidden" name="csrf" value="${csrf}">
<div class="field"><label for="password">Yangi parol</label><input id="password" name="password" type="password" minlength="8" maxlength="72" required autocomplete="new-password"></div>
<button class="btn primary">Parolni o‘rnatish</button></form></div>
<div class="panel"><h2>Hisobni o‘chirish</h2><p class="mini">Hisob va o‘quv ma’lumotlari butunlay o‘chiriladi. Bu amalni qaytarib bo‘lmaydi.</p>
<form method="post" action="/users/${esc(user.id)}/delete" onsubmit="return confirm('${esc(user.email)} — bu hisobni butunlay o‘chirasizmi?')"><input type="hidden" name="csrf" value="${csrf}"><button class="btn danger">O‘chirish</button></form></div>
</div>
<div class="panel"><h2>Bu foydalanuvchi harakatlari</h2><table><thead><tr><th>Vaqt</th><th>Harakat</th><th>Tafsilot</th><th>IP</th><th>Qurilma</th></tr></thead><tbody>${eventRows || '<tr><td colspan="5">Yozuv yo‘q.</td></tr>'}</tbody></table></div>
<div><a href="/users">← Foydalanuvchilarga qaytish</a></div>`;
  return layout(session, "/users", user.fullName || "Foydalanuvchi", body);
}

async function eventsPage(session, query) {
  const type = query.get("type") || "";
  const events = (await loadEvents()).filter((e) => !type || e.type === type);
  const options = [["", "Barcha harakatlar"], ...Object.entries(EVENT_LABELS)]
    .map(([v, l]) => `<option value="${esc(v)}"${v === type ? " selected" : ""}>${esc(l)}</option>`)
    .join("");
  const rows = events
    .slice(0, 300)
    .map(
      (e) => `<tr><td>${fmtTime(e.at)}</td><td><span class="badge ${EVENT_BADGE[e.type] || "gray"}">${EVENT_LABELS[e.type] || esc(e.type)}</span></td><td>${esc(e.email || "—")}</td><td>${esc(e.detail || "")}</td><td>${esc(e.ip || "—")}</td><td>${esc(deviceLabel(e.userAgent))}</td></tr>`,
    )
    .join("");
  return layout(
    session,
    "/events",
    "Harakatlar jurnali",
    `<p class="sub">Kim nima qilgani: kirish, test, dars, xatcho‘p va boshqalar. Eng so‘nggi 300 yozuv.</p>
<div class="panel"><form method="get" action="/events" class="row" style="margin-bottom:14px"><select name="type" style="max-width:260px">${options}</select><button class="btn">Filtrlash</button></form>
<table><thead><tr><th>Vaqt</th><th>Harakat</th><th>Email</th><th>Tafsilot</th><th>IP</th><th>Qurilma</th></tr></thead><tbody>${rows || '<tr><td colspan="6">Yozuv yo‘q.</td></tr>'}</tbody></table></div>`,
  );
}

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  const session = getSession(req);

  if (pathname === "/login") {
    if (req.method === "GET") return send(res, 200, loginPage(null));
    if (req.method === "POST") {
      const ip = clientIp(req);
      const fail = loginFails.get(ip);
      if (fail && fail.until > Date.now()) {
        return send(res, 200, loginPage("Juda ko‘p xato urinish. 5 daqiqadan keyin qayta urinib ko‘ring."));
      }
      const body = await readBody(req);
      const email = normalizeEmail(body.get("email"));
      const password = body.get("password") || "";
      let identity = null;
      if (email) {
        const user = (await loadUsers()).find((u) => normalizeEmail(u.email) === email);
        if (user && user.isAdmin && !user.blocked && (await verifyPassword(password, user.passwordHash))) {
          identity = { name: user.fullName || user.email, email: user.email, role: "admin", userId: user.id };
        }
      } else if (PASSWORD && safeEqual(password, PASSWORD)) {
        identity = { name: "Sayt egasi", role: "owner" };
      } else if (!PASSWORD) {
        return send(res, 200, loginPage(ERR_MESSAGES.notconfigured));
      }
      if (!identity) {
        const count = (fail && fail.until <= Date.now() ? 0 : fail ? fail.count : 0) + 1;
        loginFails.set(ip, { count, until: count >= 10 ? Date.now() + 5 * 60 * 1000 : 0 });
        await new Promise((r) => setTimeout(r, 350));
        return send(res, 200, loginPage(ERR_MESSAGES.invalid));
      }
      loginFails.delete(ip);
      startSession(res, identity);
      return send(res, 303, "", { Location: "/" });
    }
    return send(res, 405, "Method not allowed");
  }

  if (pathname === "/logout" && req.method === "POST") {
    endSession(req, res);
    return send(res, 303, "", { Location: "/login" });
  }

  if (!session) {
    if (req.method === "GET") return send(res, 303, "", { Location: "/login" });
    return send(res, 303, "", { Location: "/login" });
  }

  if (session.role === "admin") {
    const current = (await loadUsers()).find((u) => u.id === session.userId);
    if (!current || !current.isAdmin || current.blocked) {
      endSession(req, res);
      return send(res, 303, "", { Location: "/login" });
    }
  }

  if (req.method === "GET") {
    if (pathname === "/") return send(res, 200, await dashboardPage(session));
    if (pathname === "/users") return send(res, 200, await usersPage(session, url.searchParams));
    if (pathname === "/events") return send(res, 200, await eventsPage(session, url.searchParams));
    const m = pathname.match(/^\/users\/([a-z0-9-]+)$/i);
    if (m) {
      const page = await userPage(session, m[1], url.searchParams);
      if (page) return send(res, 200, page);
      return send(res, 303, "", { Location: "/users?err=notfound" });
    }
    return send(res, 404, layout(session, "", "Topilmadi", "<p>Sahifa topilmadi.</p>"));
  }

  if (req.method === "POST") {
    const body = await readBody(req);
    if (body.get("csrf") !== session.csrf) return send(res, 303, "", { Location: "/?err=csrf" });
    const m = pathname.match(/^\/users\/([a-z0-9-]+)\/(block|unblock|password|delete|grant|revoke)$/i);
    if (!m) return send(res, 404, "Not found");
    const id = m[1];
    const action = m[2].toLowerCase();
    const users = await loadUsers();
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return send(res, 303, "", { Location: "/users?err=notfound" });
    const target = users[index];

    if (action === "grant" || action === "revoke") {
      if (action === "revoke" && target.id === session.userId) {
        return send(res, 303, "", { Location: `/users/${target.id}?err=self` });
      }
      users[index] = { ...target, isAdmin: action === "grant" };
      await writeJson(USERS_FILE, users);
      await recordAdminEvent(action === "grant" ? "admin_grant" : "admin_revoke", target.email, target.id, req);
      return send(res, 303, "", { Location: `/users/${target.id}?ok=${action === "grant" ? "granted" : "revoked"}` });
    }

    if (action === "block" || action === "unblock") {
      if (action === "block" && target.id === session.userId) {
        return send(res, 303, "", { Location: `/users/${target.id}?err=self` });
      }
      users[index] = { ...target, blocked: action === "block" };
      await writeJson(USERS_FILE, users);
      await recordAdminEvent(action === "block" ? "admin_block" : "admin_unblock", target.email, target.id, req);
      return send(res, 303, "", { Location: `/users/${target.id}?ok=${action === "block" ? "blocked" : "unblocked"}` });
    }

    if (action === "password") {
      const password = String(body.get("password") || "");
      if (password.length < 8 || password.length > 72) {
        return send(res, 303, "", { Location: `/users/${target.id}?err=weak` });
      }
      users[index] = { ...target, passwordHash: await hashPassword(password) };
      await writeJson(USERS_FILE, users);
      await recordAdminEvent("admin_password", target.email, target.id, req);
      return send(res, 303, "", { Location: `/users/${target.id}?ok=password` });
    }

    if (action === "delete") {
      if (target.id === session.userId) {
        return send(res, 303, "", { Location: `/users/${target.id}?err=self` });
      }
      users.splice(index, 1);
      await writeJson(USERS_FILE, users);
      await fs.unlink(path.join(STUDENTS_DIR, `${target.id}.json`)).catch(() => {});
      await recordAdminEvent("admin_delete", target.email, target.id, req);
      return send(res, 303, "", { Location: "/users?ok=deleted" });
    }
  }

  return send(res, 405, "Method not allowed");
}

setInterval(() => {
  const now = Date.now();
  for (const [sid, session] of sessions) if (session.exp < now) sessions.delete(sid);
}, 10 * 60 * 1000).unref();

const server = http.createServer((req, res) => {
  handle(req, res).catch((err) => {
    console.error(err);
    send(res, 500, "Server xatosi");
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Admin panel: http://localhost:${PORT}`);
  console.log(PASSWORD ? "Admin paroli .env.local dan o'qildi." : "OGOHLANTIRISH: admin paroli sozlanmagan.");
});
