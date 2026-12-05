import type { NextRequest } from "next/server";
import { runMiddleware } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return runMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
  ],
};
