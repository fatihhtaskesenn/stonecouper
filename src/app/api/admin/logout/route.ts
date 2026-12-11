import { NextResponse } from "next/server";
import { LOCAL_ADMIN_COOKIE } from "@/lib/admin/local-auth";
import { SUBADMIN_COOKIE } from "@/lib/admin/subadmin-auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  createClient,
  invalidateManagerAuthCache,
  invalidateOwnerAuthCache,
} from "@/lib/supabase/server";

export async function POST() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }
  invalidateOwnerAuthCache();
  invalidateManagerAuthCache();

  const res = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  const expiredOpts = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  };
  res.cookies.set(LOCAL_ADMIN_COOKIE, "", expiredOpts);
  res.cookies.set(SUBADMIN_COOKIE, "", expiredOpts);
  return res;
}
