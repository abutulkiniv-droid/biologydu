import "server-only";

import { createHmac, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

import type { GradeNumber } from "@/lib/content/types";
import type { Localized, Locale } from "@/i18n/types";
import { LOCAL_SESSION_MAX_AGE } from "@/lib/auth/local/constants";

const scryptAsync = promisify(scrypt);

const dataDir = process.env.BIOLOGY_DATA_DIR?.trim() || path.join(process.cwd(), ".data");
const usersFile = path.join(dataDir, "users.json");
const studentsDir = path.join(dataDir, "students");
const messagesFile = path.join(dataDir, "messages.json");
const eventsFile = path.join(dataDir, "auth-events.json");
const secretFile = path.join(dataDir, "auth-secret");

export interface LocalUserRecord {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  grade: GradeNumber | null;
  preferredLocale: Locale;
  notifyLessons: boolean;
  notifyQuizzes: boolean;
  notifyNews: boolean;
  createdAt: string;
  blocked?: boolean;
  isAdmin?: boolean;
  lastLoginAt?: string | null;
  loginCount?: number;
}

export type AuthEventType =
  | "register"
  | "login_ok"
  | "login_fail"
  | "logout"
  | "bookmark_add"
  | "bookmark_remove"
  | "lesson_started"
  | "lesson_completed"
  | "quiz_attempt"
  | "profile_update"
  | "settings_update"
  | "contact"
  | "admin_block"
  | "admin_unblock"
  | "admin_grant"
  | "admin_revoke"
  | "admin_password"
  | "admin_delete";

export interface AuthEvent {
  id: string;
  type: AuthEventType;
  email: string;
  userId?: string | null;
  detail?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  at: string;
}

export interface LocalBookmark {
  slug: string;
  createdAt: string;
}

export interface LocalReading {
  percent: number;
  updatedAt: string;
}

export interface LocalLessonProgress {
  status: "in_progress" | "completed";
  updatedAt: string;
}

export interface LocalAttempt {
  id: string;
  quizSlug: string;
  score: number;
  total: number;
  answers: number[];
  createdAt: string;
}

export interface LocalNotification {
  id: string;
  title: Localized;
  body: Localized;
  link: string | null;
  readAt: string | null;
  createdAt: string;
}

export interface LocalStudentData {
  bookmarks: LocalBookmark[];
  reading: Record<string, LocalReading>;
  lessons: Record<string, LocalLessonProgress>;
  attempts: LocalAttempt[];
  notifications: LocalNotification[];
}

export interface LocalContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  locale: Locale;
  createdAt: string;
}

// All writes go through one in-process queue so concurrent requests cannot clobber files.
let queue: Promise<unknown> = Promise.resolve();

function serial<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${randomUUID()}.tmp`;
  await writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await rename(tmp, file);
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = (await scryptAsync(password, salt, 64)) as Buffer;
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = (await scryptAsync(password, Buffer.from(saltHex, "hex"), expected.length)) as Buffer;
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

let secretPromise: Promise<Buffer> | null = null;

function getSecret(): Promise<Buffer> {
  const fromEnv = process.env.AUTH_SECRET?.trim();
  if (fromEnv) return Promise.resolve(Buffer.from(fromEnv, "utf8"));
  if (!secretPromise) {
    secretPromise = (async () => {
      const existing = await readFile(secretFile, "utf8").catch(() => "");
      if (existing.trim()) return Buffer.from(existing.trim(), "utf8");
      const generated = randomBytes(32).toString("hex");
      await mkdir(dataDir, { recursive: true });
      await writeFile(secretFile, generated, "utf8");
      return Buffer.from(generated, "utf8");
    })();
  }
  return secretPromise;
}

function sign(payload: string, secret: Buffer): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export async function createSessionToken(userId: string): Promise<string> {
  const secret = await getSecret();
  const payload = Buffer.from(
    JSON.stringify({ uid: userId, exp: Date.now() + LOCAL_SESSION_MAX_AGE * 1000 }),
  ).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export async function verifySessionToken(token: string | undefined): Promise<string | null> {
  const claims = await readToken(token);
  return claims && typeof claims.uid === "string" ? claims.uid : null;
}

export async function createOwnerToken(maxAgeSeconds: number): Promise<string> {
  const secret = await getSecret();
  const payload = Buffer.from(
    JSON.stringify({ role: "owner", exp: Date.now() + maxAgeSeconds * 1000 }),
  ).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export async function verifyOwnerToken(token: string | undefined): Promise<boolean> {
  const claims = await readToken(token);
  return Boolean(claims && claims.role === "owner");
}

async function readToken(token: string | undefined): Promise<Record<string, unknown> | null> {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const secret = await getSecret();
  const expected = Buffer.from(sign(payload, secret));
  const provided = Buffer.from(signature);
  if (expected.length !== provided.length || !timingSafeEqual(expected, provided)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Record<string, unknown>;
    if (typeof parsed.exp !== "number" || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function loadUsers(): Promise<LocalUserRecord[]> {
  return readJson<LocalUserRecord[]>(usersFile, []);
}

export async function findLocalUserByEmail(email: string): Promise<LocalUserRecord | null> {
  const rows = await loadUsers();
  const needle = normalizeEmail(email);
  return rows.find((row) => row.email === needle) ?? null;
}

export async function findLocalUserById(id: string): Promise<LocalUserRecord | null> {
  const rows = await loadUsers();
  return rows.find((row) => row.id === id) ?? null;
}

export async function createLocalUser(input: {
  fullName: string;
  email: string;
  password: string;
  grade: GradeNumber;
  preferredLocale: Locale;
}): Promise<LocalUserRecord> {
  return serial(async () => {
    const rows = await loadUsers();
    const email = normalizeEmail(input.email);
    if (rows.some((row) => row.email === email)) {
      throw new Error("EMAIL_TAKEN");
    }
    const user: LocalUserRecord = {
      id: randomUUID(),
      fullName: input.fullName.trim(),
      email,
      passwordHash: await hashPassword(input.password),
      grade: input.grade,
      preferredLocale: input.preferredLocale,
      notifyLessons: true,
      notifyQuizzes: true,
      notifyNews: false,
      createdAt: new Date().toISOString(),
    };
    rows.push(user);
    await writeJson(usersFile, rows);
    return user;
  });
}

export async function updateLocalUser(
  id: string,
  patch: Partial<Omit<LocalUserRecord, "id" | "email" | "passwordHash" | "createdAt">>,
): Promise<LocalUserRecord | null> {
  return serial(async () => {
    const rows = await loadUsers();
    const index = rows.findIndex((row) => row.id === id);
    if (index === -1) return null;
    rows[index] = { ...rows[index], ...patch };
    await writeJson(usersFile, rows);
    return rows[index];
  });
}

export async function setLocalPassword(id: string, password: string): Promise<boolean> {
  return serial(async () => {
    const rows = await loadUsers();
    const index = rows.findIndex((row) => row.id === id);
    if (index === -1) return false;
    rows[index] = { ...rows[index], passwordHash: await hashPassword(password) };
    await writeJson(usersFile, rows);
    return true;
  });
}

export async function verifyLocalCredentials(email: string, password: string): Promise<LocalUserRecord | null> {
  const user = await findLocalUserByEmail(email);
  if (!user) return null;
  const valid = await verifyPassword(password, user.passwordHash);
  return valid ? user : null;
}

export async function markLocalLogin(id: string): Promise<void> {
  return serial(async () => {
    const rows = await loadUsers();
    const index = rows.findIndex((row) => row.id === id);
    if (index === -1) return;
    rows[index] = {
      ...rows[index],
      lastLoginAt: new Date().toISOString(),
      loginCount: (rows[index].loginCount ?? 0) + 1,
    };
    await writeJson(usersFile, rows);
  });
}

export async function appendAuthEvent(event: Omit<AuthEvent, "id" | "at">): Promise<void> {
  return serial(async () => {
    const rows = await readJson<AuthEvent[]>(eventsFile, []);
    rows.unshift({ ...event, id: randomUUID(), at: new Date().toISOString() });
    await writeJson(eventsFile, rows.slice(0, 1000));
  });
}

function studentFile(userId: string): string {
  return path.join(studentsDir, `${userId}.json`);
}

export async function getLocalStudentData(userId: string): Promise<LocalStudentData> {
  const raw = await readJson<Partial<LocalStudentData>>(studentFile(userId), {});
  return {
    bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks : [],
    reading: raw.reading && typeof raw.reading === "object" ? raw.reading : {},
    lessons: raw.lessons && typeof raw.lessons === "object" ? raw.lessons : {},
    attempts: Array.isArray(raw.attempts) ? raw.attempts : [],
    notifications: Array.isArray(raw.notifications) ? raw.notifications : [],
  };
}

export async function updateLocalStudentData(
  userId: string,
  mutate: (data: LocalStudentData) => LocalStudentData,
): Promise<LocalStudentData> {
  return serial(async () => {
    const data = await getLocalStudentData(userId);
    const next = mutate(data);
    await writeJson(studentFile(userId), next);
    return next;
  });
}

export async function appendContactMessage(message: Omit<LocalContactMessage, "id" | "createdAt">): Promise<void> {
  return serial(async () => {
    const rows = await readJson<LocalContactMessage[]>(messagesFile, []);
    rows.push({ ...message, id: randomUUID(), createdAt: new Date().toISOString() });
    await writeJson(messagesFile, rows);
  });
}
