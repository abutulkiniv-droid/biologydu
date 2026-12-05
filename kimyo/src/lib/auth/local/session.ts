import "server-only";

import { cookies } from "next/headers";

import {
  LOCAL_SESSION_COOKIE,
  LOCAL_SESSION_MAX_AGE,
} from "@/lib/auth/local/constants";
import { createSessionToken, verifySessionToken } from "@/lib/auth/local/store";

export async function setLocalSession(userId: string): Promise<void> {
  const jar = await cookies();
  jar.set(LOCAL_SESSION_COOKIE, await createSessionToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: LOCAL_SESSION_MAX_AGE,
  });
}

export async function clearLocalSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(LOCAL_SESSION_COOKIE);
}

export async function getLocalUserId(): Promise<string | null> {
  const jar = await cookies();
  return verifySessionToken(jar.get(LOCAL_SESSION_COOKIE)?.value);
}
