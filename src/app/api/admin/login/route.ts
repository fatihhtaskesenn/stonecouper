import { NextResponse } from "next/server";
import {
  getLocalAdminCredentials,
  LOCAL_ADMIN_COOKIE,
  LOCAL_ADMIN_TOKEN,
} from "@/lib/admin/local-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const creds = getLocalAdminCredentials();
    const inputEmail = (body.email ?? "").trim().toLowerCase();
    const inputPassword = body.password ?? "";

    if (
      inputEmail !== creds.email.toLowerCase() ||
      inputPassword !== creds.password
    ) {
      return NextResponse.json(
        { error: "Giriş başarısız: E-posta veya şifre hatalı." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      email: creds.email,
    });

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
