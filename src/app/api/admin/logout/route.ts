import { NextResponse } from "next/server";
import { LOCAL_ADMIN_COOKIE } from "@/lib/admin/local-auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(LOCAL_ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
