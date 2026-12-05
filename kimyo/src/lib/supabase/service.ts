import "server-only";

import { createClient } from "@supabase/supabase-js";
import { isServiceRoleConfigured, supabaseServiceKey, supabaseUrl } from "@/lib/supabase/env";

// Server-only client. Bypasses RLS and must never be imported into client code.
export function createServiceSupabaseClient() {
  if (!isServiceRoleConfigured()) return null;
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
