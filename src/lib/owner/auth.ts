import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

import { OWNER_COOKIE, OWNER_SESSION_MAX_AGE } from "@/lib/owner/constants";
import { createOwnerToken, verifyOwnerToken } from "@/lib/auth/local/store";

function ownerPassword(): string {
  return process.env.BIO_OWNER_PASSWORD?.trim() ?? "";
}

export function isOwnerConfigured(): boolean {
  return ownerPassword().length >= 8;
}

export function verifyOwnerPassword(input: string): boolean {
  const expected = ownerPassword();
  if (!expected) return false;
  const a = createHash("sha256").update(input.trim()).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function setOwnerSession(): Promise<void> {
  const jar = await cookies();
  jar.set(OWNER_COOKIE, await createOwnerToken(OWNER_SESSION_MAX_AGE), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: OWNER_SESSION_MAX_AGE,
  });
}

export async function clearOwnerSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(OWNER_COOKIE);
}

export async function isOwner(): Promise<boolean> {
  const jar = await cookies();
  return verifyOwnerToken(jar.get(OWNER_COOKIE)?.value);
}
