import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseEnv, isSupabaseConfigured } from "./config";
import {
  getLocalAdminCredentials,
  LOCAL_ADMIN_COOKIE,
  LOCAL_ADMIN_TOKEN,
} from "@/lib/admin/local-auth";
import type { Profile } from "@/types/database";

export async function createClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const cookieStore = await cookies();
  const { url, anonKey } = getSupabaseEnv();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Server Component contexts cannot set cookies directly
        }
      },
    },
  });
}

export async function getAdminUser(): Promise<{
  user: { id: string; email?: string } | null;
  profile: Profile | null;
  isAuthorized: boolean;
}> {
  const supabase = await createClient();
  if (!supabase) {
    const cookieStore = await cookies();
    const session = cookieStore.get(LOCAL_ADMIN_COOKIE)?.value;
    if (session === LOCAL_ADMIN_TOKEN) {
      const { email } = getLocalAdminCredentials();
      const createdAt = "2026-01-01T00:00:00.000Z";
      return {
        user: { id: "local-admin", email },
        profile: {
          id: "local-admin",
          email,
          full_name: "STONE COUPER Admin",
          avatar_url: null,
          role: "admin",
          created_at: createdAt,
          updated_at: createdAt,
        },
        isAuthorized: true,
      };
    }
    return { user: null, profile: null, isAuthorized: false };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, profile: null, isAuthorized: false };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  const isAuthorized = Boolean(
    profile && (profile.role === "admin" || profile.role === "editor")
  );

  return { user, profile: profile ?? null, isAuthorized };
}
