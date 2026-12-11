import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv, isSupabaseConfigured } from "./config";

export function isServiceRoleConfigured(): boolean {
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();
  return isSupabaseConfigured() && serviceKey.length > 10;
}

/**
 * Server-only Supabase client with elevated service-role privileges.
 * NEVER import this in client components. Always verify `getAdminUser()` first.
 */
export function createServiceClient() {
  if (!isServiceRoleConfigured()) return null;
  const { url } = getSupabaseEnv();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();

  return createSupabaseClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
