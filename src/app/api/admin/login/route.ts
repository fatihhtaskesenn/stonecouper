import { NextResponse } from "next/server";
import {
  getLocalAdminCredentials,
  LOCAL_ADMIN_COOKIE,
  LOCAL_ADMIN_TOKEN,
} from "@/lib/admin/local-auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      password?: string;
    };

    const inputPassword = (body.password ?? "").trim();
    if (!inputPassword) {
      return NextResponse.json(
        { error: "Lütfen şifre girin." },
        { status: 400 }
      );
    }

    // Supabase Auth mode: sign in behind the scenes with the configured admin email
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      if (!supabase) {
        return NextResponse.json(
          { error: "Veritabanı bağlantısı başlatılamadı." },
          { status: 503 }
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
          { status: 401 }
        );
      }

      return NextResponse.json({ ok: true });
    }

    // Local fallback mode (before Supabase env vars are configured)
    const creds = getLocalAdminCredentials();
    if (inputPassword !== creds.password) {
      return NextResponse.json(
        { error: "Şifre hatalı." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ ok: true });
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
      { status: 400 }
    );
  }
}
