import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getLocalAdminCredentials,
  LOCAL_ADMIN_COOKIE,
  LOCAL_ADMIN_TOKEN,
} from "@/lib/admin/local-auth";
import {
  checkRateLimit,
  getClientIp,
  resetRateLimit,
} from "@/lib/security/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

const LOGIN_MAX_ATTEMPTS = 6;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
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

    // Supabase Auth mode: sign in behind the scenes with the configured admin email
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      if (!supabase) {
        return NextResponse.json(
          { error: "Veritabanı bağlantısı başlatılamadı." },
          { status: 503, headers: { "Cache-Control": "no-store" } }
        );
      }

      const adminEmail = (
        process.env.ADMIN_EMAIL || "stonecouper0@gmail.com"
      ).trim();

      const { error } = await supabase.auth.signInWithPassword({
        email: adminEmail,
        password: inputPassword,
      });

      if (error) {
        return NextResponse.json(
          { error: "Şifre hatalı." },
          { status: 401, headers: { "Cache-Control": "no-store" } }
        );
      }

      resetRateLimit(rateKey);
      return NextResponse.json(
        { ok: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    // Local fallback mode (before Supabase env vars are configured)
    const creds = getLocalAdminCredentials();
    if (!safeCompare(inputPassword, creds.password)) {
      return NextResponse.json(
        { error: "Şifre hatalı." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    resetRateLimit(rateKey);
    const res = NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } }
    );
    res.cookies.set(LOCAL_ADMIN_COOKIE, LOCAL_ADMIN_TOKEN, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Geçersiz giriş isteği." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
