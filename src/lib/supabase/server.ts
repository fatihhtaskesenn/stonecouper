import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseEnv, isSupabaseConfigured } from "./config";
import { createServiceClient } from "./service";
import {
  getLocalAdminCredentials,
  LOCAL_ADMIN_COOKIE,
  LOCAL_ADMIN_TOKEN,
} from "@/lib/admin/local-auth";
import { localList } from "@/lib/admin/local-store";
import {
  SUBADMIN_COOKIE,
  verifySubAdminToken,
} from "@/lib/admin/subadmin-auth";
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

/**
 * Returns a Supabase client for verified admin API/Server routes.
 * Uses Service Role when available (required so sub-admins can query RLS-protected tables
 * after server-side auth verification), falling back to the user-scoped SSR client.
 */
export async function getAdminDbClient() {
  const service = createServiceClient();
  if (service) return service;
  return await createClient();
}

export async function getAdminUser(): Promise<{
  user: { id: string; email?: string } | null;
  profile: Profile | null;
  isAuthorized: boolean;
  isOwner: boolean;
  adminRole: "owner" | "manager" | null;
}> {
  const cookieStore = await cookies();
  const supabase = await createClient();

  // 1. Check Supabase Auth owner session first
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const db = createServiceClient() ?? supabase;
      const { data: profile } = await db
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single<Profile>();

      const isAuthorized = Boolean(
        profile && (profile.role === "admin" || profile.role === "editor")
      );

      if (isAuthorized) {
        return {
          user,
          profile: profile ?? null,
          isAuthorized: true,
          isOwner: true,
          adminRole: "owner",
        };
      }
    }
  } else {
    // Local fallback mode: primary owner cookie
    const session = cookieStore.get(LOCAL_ADMIN_COOKIE)?.value;
    if (session === LOCAL_ADMIN_TOKEN) {
      const { email } = getLocalAdminCredentials();
      const createdAt = "2026-01-01T00:00:00.000Z";
      return {
        user: { id: "local-admin", email },
        profile: {
          id: "local-admin",
          email,
          full_name: "STONE COUPER Yönetici",
          avatar_url: null,
          role: "admin",
          created_at: createdAt,
          updated_at: createdAt,
        },
        isAuthorized: true,
        isOwner: true,
        adminRole: "owner",
      };
    }
  }

  // 2. Check signed sub-admin (manager) cookie and verify active status in DB
  const subToken = cookieStore.get(SUBADMIN_COOKIE)?.value;
  const subPayload = verifySubAdminToken(subToken);

  if (subPayload) {
    const createdAt = "2026-01-01T00:00:00.000Z";
    if (isSupabaseConfigured()) {
      const service = createServiceClient();
      if (service) {
        const { data: mgr } = await service
          .from("admin_access_keys")
          .select("id, full_name, is_active")
          .eq("id", subPayload.id)
          .single<{ id: string; full_name: string; is_active: boolean }>();

        if (mgr && mgr.is_active) {
          return {
            user: { id: mgr.id, email: mgr.full_name },
            profile: {
              id: mgr.id,
              email: mgr.full_name,
              full_name: mgr.full_name,
              avatar_url: null,
              role: "editor",
              created_at: createdAt,
              updated_at: createdAt,
            },
            isAuthorized: true,
            isOwner: false,
            adminRole: "manager",
          };
        }
      }
    } else {
      const localManagers = localList("admin_access_keys") as unknown as Array<{
        id: string;
        full_name: string;
        is_active?: boolean;
      }>;
      const mgr = localManagers.find(
        (m) => m.id === subPayload.id && m.is_active !== false
      );
      if (mgr) {
        return {
          user: { id: mgr.id, email: mgr.full_name },
          profile: {
            id: mgr.id,
            email: mgr.full_name,
            full_name: mgr.full_name,
            avatar_url: null,
            role: "editor",
            created_at: createdAt,
            updated_at: createdAt,
          },
          isAuthorized: true,
          isOwner: false,
          adminRole: "manager",
        };
      }
    }
  }

  return {
    user: null,
    profile: null,
    isAuthorized: false,
    isOwner: false,
    adminRole: null,
  };
}
