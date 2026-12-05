import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { defaultLocale, isLocale } from "@/i18n/config";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const nextParam = url.searchParams.get("next") ?? "";
  const localeSegment = nextParam.split("/")[1];
  const locale = isLocale(localeSegment) ? localeSegment : defaultLocale;

  const destination =
    nextParam.startsWith("/") && !nextParam.startsWith("//") && !nextParam.startsWith("/api")
      ? nextParam
      : `/${locale}/dashboard`;

  const supabase = await createServerSupabaseClient();
  if (supabase) {
    if (code) {
      await supabase.auth.exchangeCodeForSession(code);
    } else if (tokenHash && type) {
      await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    }
  }

  return NextResponse.redirect(new URL(destination, url.origin));
}
