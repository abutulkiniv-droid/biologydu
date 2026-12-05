import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";
import { defaultLocale, isLocale, localeCookie } from "@/i18n/config";
import { LOCAL_SESSION_COOKIE, LOCAL_SESSION_MAX_AGE } from "@/lib/auth/local/constants";
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";

const protectedSections = ["dashboard", "profile", "settings", "bookmarks"];

function pathnameLocale(pathname: string) {
  const first = pathname.split("/")[1];
  return isLocale(first) ? first : null;
}

export async function runMiddleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const cookieLocale = request.cookies.get(localeCookie)?.value;
  const activeLocale = pathnameLocale(pathname) ?? (isLocale(cookieLocale) ? cookieLocale : defaultLocale);

  // Localize non-localized, non-asset routes.
  const needsLocalePrefix =
    !pathnameLocale(pathname) &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/auth") &&
    !pathname.startsWith("/_next") &&
    !/\/[^/]+\.[a-zA-Z0-9]+$/.test(pathname);

  if (needsLocalePrefix) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? `/${activeLocale}` : `/${activeLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  let response = NextResponse.next({ request });
  response.cookies.set(localeCookie, activeLocale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  const section = pathnameLocale(pathname) ? pathname.split("/")[2] : undefined;
  const requiresAuth = Boolean(section && protectedSections.includes(section));

  if (!isSupabaseConfigured()) {
    // Local accounts: presence check only for redirects. Pages verify the signed
    // session cookie server-side, so a forged cookie cannot open private data.
    const localSession = request.cookies.get(LOCAL_SESSION_COOKIE)?.value;
    if (localSession) {
      // Sliding expiry: every visit keeps the browser remembered for a year.
      response.cookies.set(LOCAL_SESSION_COOKIE, localSession, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: LOCAL_SESSION_MAX_AGE,
      });
    }
    if (requiresAuth && !localSession) {
      const url = request.nextUrl.clone();
      url.pathname = `/${activeLocale}/login`;
      url.search = "";
      url.searchParams.set("next", `${pathname}${search}`);
      return NextResponse.redirect(url);
    }
    return response;
  }

  let user: User | null = null;

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
        response.cookies.set(localeCookie, activeLocale, {
          path: "/",
          maxAge: 60 * 60 * 24 * 365,
          sameSite: "lax",
        });
      },
    },
  });

  try {
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();
    user = currentUser;
  } catch {
    user = null;
  }

  if (requiresAuth && !user) {
    const url = request.nextUrl.clone();
    url.pathname = `/${activeLocale}/login`;
    url.search = "";
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }

  return response;
}
