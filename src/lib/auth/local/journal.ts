import "server-only";

import { headers } from "next/headers";
import { appendAuthEvent } from "@/lib/auth/local/store";
import type { AuthEvent } from "@/lib/auth/local/store";

export async function logEvent(
  event: Omit<AuthEvent, "id" | "at" | "ip" | "userAgent">,
): Promise<void> {
  try {
    const h = await headers();
    await appendAuthEvent({
      ...event,
      ip: (h.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || null,
      userAgent: h.get("user-agent") ?? null,
    });
  } catch {
    // Journaling must never block the action itself.
  }
}
