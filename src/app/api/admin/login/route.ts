import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getLocalAdminCredentials,
  LOCAL_ADMIN_COOKIE,
  LOCAL_ADMIN_TOKEN,
} from "@/lib/admin/local-auth";
import { localList, localUpdate } from "@/lib/admin/local-store";
import {
  signSubAdminToken,
  SUBADMIN_COOKIE,
  verifyManagerPassword,
} from "@/lib/admin/subadmin-auth";
import { recordAdminActivity } from "@/lib/admin/activity-log";
import {
  checkRateLimit,
  getClientIp,
  resetRateLimit,
} from "@/lib/security/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  createClient,
  invalidateManagerAuthCache,
  invalidateOwnerAuthCache,
} from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";

const LOGIN_MAX_ATTEMPTS = 6;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

interface ManagerRow {
  id: string;
  full_name: string;
  password_hash: string;
  is_active: boolean;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rateKey = `admin-login:${ip}`;
  const rate = checkRateLimit(rateKey, LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MS);

  if (!rate.allowed) {
    const minutes = Math.ceil(rate.retryAfterSec / 60);
    return NextResponse.json(
      {
        error: `Çok fazla başarısız deneme yapıldı. Lütfen ${minutes} dakika sonra tekrar deneyin.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSec),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    const body = (await request.json()) as {
      password?: string;
    };

    const inputPassword = (body.password ?? "").trim();
    if (!inputPassword || inputPassword.length > 200) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir şifre girin." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 1. Try Primary Owner login first (Supabase Auth when configured, or local fallback)
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      if (supabase) {
        const adminEmail = (
          process.env.ADMIN_EMAIL || "stonecouper0@gmail.com"
        ).trim();

        const { error } = await supabase.auth.signInWithPassword({
          email: adminEmail,
          password: inputPassword,
        });

        if (!error) {
          resetRateLimit(rateKey);
          invalidateOwnerAuthCache();
          await recordAdminActivity({
            actorName: "Ana Yönetici",
            actorRole: "owner",
            actionType: "login",
            summary: "Yönetim paneline giriş yaptı",
          });
          const res = NextResponse.json(
            { ok: true, role: "owner" },
            { headers: { "Cache-Control": "no-store" } }
          );
          // Clear any old manager cookie if present
          res.cookies.set(SUBADMIN_COOKIE, "", {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 0,
          });
          return res;
        }
      }

      // 2. Fallback: Check active sub-admins (admin_access_keys) via service client
      const service = createServiceClient();
      if (service) {
        const { data: managers } = await service
          .from("admin_access_keys")
          .select("id, full_name, password_hash, is_active")
          .eq("is_active", true)
          .returns<ManagerRow[]>();

        const matched = (managers ?? []).find((m) =>
          verifyManagerPassword(inputPassword, m.password_hash)
        );

        if (matched) {
          // Clear any existing Owner Supabase session so manager identity (e.g. Burak) takes effect cleanly
          if (supabase) {
            await supabase.auth.signOut();
          }
          invalidateOwnerAuthCache();
          invalidateManagerAuthCache(matched.id);

          await service
            .from("admin_access_keys")
            .update({ last_login_at: new Date().toISOString() })
            .eq("id", matched.id);

          resetRateLimit(rateKey);
          await recordAdminActivity({
            actorName: matched.full_name,
            actorRole: "manager",
            actionType: "login",
            summary: "Yönetim paneline giriş yaptı",
          });
          const token = signSubAdminToken(matched.id, matched.full_name);
          const res = NextResponse.json(
            { ok: true, role: "manager", name: matched.full_name },
            { headers: { "Cache-Control": "no-store" } }
          );
          res.cookies.set(SUBADMIN_COOKIE, token, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
          });
          res.cookies.set(LOCAL_ADMIN_COOKIE, "", {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 0,
          });
          return res;
        }
      }

      return NextResponse.json(
        { error: "Şifre hatalı." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    // Local fallback mode (when Supabase env vars are not set)
    const creds = getLocalAdminCredentials();
    if (safeCompare(inputPassword, creds.password)) {
      resetRateLimit(rateKey);
      await recordAdminActivity({
        actorName: "Ana Yönetici",
        actorRole: "owner",
        actionType: "login",
        summary: "Yönetim paneline giriş yaptı",
      });
      const res = NextResponse.json(
        { ok: true, role: "owner" },
        { headers: { "Cache-Control": "no-store" } }
      );
      res.cookies.set(LOCAL_ADMIN_COOKIE, LOCAL_ADMIN_TOKEN, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      res.cookies.set(SUBADMIN_COOKIE, "", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
      });
      return res;
    }

    const localManagers = localList("admin_access_keys") as unknown as ManagerRow[];
    const matchedLocal = localManagers.find(
      (m) =>
        m.is_active !== false &&
        verifyManagerPassword(inputPassword, m.password_hash)
    );

    if (matchedLocal) {
      localUpdate("admin_access_keys", matchedLocal.id, {
        last_login_at: new Date().toISOString(),
      });
      resetRateLimit(rateKey);
      await recordAdminActivity({
        actorName: matchedLocal.full_name,
        actorRole: "manager",
        actionType: "login",
        summary: "Yönetim paneline giriş yaptı",
      });
      const token = signSubAdminToken(matchedLocal.id, matchedLocal.full_name);
      const res = NextResponse.json(
        { ok: true, role: "manager", name: matchedLocal.full_name },
        { headers: { "Cache-Control": "no-store" } }
      );
      res.cookies.set(SUBADMIN_COOKIE, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      res.cookies.set(LOCAL_ADMIN_COOKIE, "", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
      });
      return res;
    }

    return NextResponse.json(
      { error: "Şifre hatalı." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Geçersiz giriş isteği." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
