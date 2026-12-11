import { createHash } from "node:crypto";
import { cache } from "react";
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

export interface AdminAuthResult {
  user: { id: string; email?: string } | null;
  profile: Profile | null;
  isAuthorized: boolean;
  isOwner: boolean;
  adminRole: "owner" | "manager" | null;
}

// Short-lived in-memory auth cache to avoid 2-3 Supabase roundtrips on every click/API call
const AUTH_CACHE_TTL_MS = 45 * 1000; // 45 seconds
const ownerAuthCache = new Map<
  string,
  { result: AdminAuthResult; expiresAt: number }
>();
const managerActiveCache = new Map<
  string,
  { fullName: string; isActive: boolean; expiresAt: number }
>();

export function invalidateManagerAuthCache(managerId?: string) {
  if (managerId) {
    managerActiveCache.delete(managerId);
  } else {
    managerActiveCache.clear();
  }
}

export function invalidateOwnerAuthCache() {
  ownerAuthCache.clear();
}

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

function getSupabaseCookieFingerprint(
  allCookies: Array<{ name: string; value: string }>
): string | null {
  const sbParts = allCookies
    .filter((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => `${c.name}=${c.value}`);
  if (sbParts.length === 0) return null;
  return createHash("sha256").update(sbParts.join(";")).digest("hex");
}

async function resolveAdminUser(): Promise<AdminAuthResult> {
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  const now = Date.now();

  // 1. Fast-path: Check signed sub-admin (manager) cookie FIRST (<0.1ms HMAC check)
  // This avoids a wasted Supabase Auth network roundtrip when a manager like "Burak" is logged in!
  const subToken = cookieStore.get(SUBADMIN_COOKIE)?.value;
  const subPayload = verifySubAdminToken(subToken);

  if (subPayload) {
    const createdAt = "2026-01-01T00:00:00.000Z";
    if (isSupabaseConfigured()) {
      const cachedMgr = managerActiveCache.get(subPayload.id);
      if (cachedMgr && cachedMgr.expiresAt > now) {
        if (cachedMgr.isActive) {
          return {
            user: { id: subPayload.id, email: cachedMgr.fullName },
            profile: {
              id: subPayload.id,
              email: cachedMgr.fullName,
              full_name: cachedMgr.fullName,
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
      } else {
        const service = createServiceClient();
        if (service) {
          const { data: mgr } = await service
            .from("admin_access_keys")
            .select("id, full_name, is_active")
            .eq("id", subPayload.id)
            .single<{ id: string; full_name: string; is_active: boolean }>();

          managerActiveCache.set(subPayload.id, {
            fullName: mgr?.full_name || subPayload.name,
            isActive: Boolean(mgr && mgr.is_active),
            expiresAt: now + AUTH_CACHE_TTL_MS,
          });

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

  // 2. Check Supabase Auth owner session (with 45s in-memory fingerprint cache)
  if (isSupabaseConfigured()) {
    const fingerprint = getSupabaseCookieFingerprint(allCookies);
    if (!fingerprint) {
      return {
        user: null,
        profile: null,
        isAuthorized: false,
        isOwner: false,
        adminRole: null,
      };
    }

    const cachedOwner = ownerAuthCache.get(fingerprint);
    if (cachedOwner && cachedOwner.expiresAt > now) {
      return cachedOwner.result;
    }

    const supabase = await createClient();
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

        const result: AdminAuthResult = isAuthorized
          ? {
              user,
              profile: profile ?? null,
              isAuthorized: true,
              isOwner: true,
              adminRole: "owner",
            }
          : {
              user,
              profile: profile ?? null,
              isAuthorized: false,
              isOwner: false,
              adminRole: null,
            };

        if (isAuthorized) {
          ownerAuthCache.set(fingerprint, {
            result,
            expiresAt: now + AUTH_CACHE_TTL_MS,
          });
        }
        return result;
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
          full_name: "Ana Yönetici",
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

  return {
    user: null,
    profile: null,
    isAuthorized: false,
    isOwner: false,
    adminRole: null,
  };
}

// Per-request deduplication via React.cache so Layout + Page never run auth twice
export const getAdminUser = cache(resolveAdminUser);
