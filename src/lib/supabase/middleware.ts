import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv, isSupabaseConfigured } from "./config";
import { LOCAL_ADMIN_COOKIE, LOCAL_ADMIN_TOKEN } from "@/lib/admin/local-auth";

const SUBADMIN_COOKIE = "sc_manager_session";

function hasSubAdminCookieShape(request: NextRequest): boolean {
  const token = request.cookies.get(SUBADMIN_COOKIE)?.value;
  return Boolean(token && token.includes(".") && token.length > 20);
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const isAdminRoute =
    request.nextUrl.pathname === "/sc" ||
    request.nextUrl.pathname.startsWith("/sc/");
  const isLoginRoute = request.nextUrl.pathname === "/sc/login";

  if (!isAdminRoute) {
    return supabaseResponse;
  }

  const hasManagerCookie = hasSubAdminCookieShape(request);

  if (!isSupabaseConfigured()) {
    const hasLocalSession =
      request.cookies.get(LOCAL_ADMIN_COOKIE)?.value === LOCAL_ADMIN_TOKEN;

    if (!isLoginRoute && !hasLocalSession && !hasManagerCookie) {
      const url = request.nextUrl.clone();
      url.pathname = "/sc/login";
      return NextResponse.redirect(url);
    }

    if (isLoginRoute && (hasLocalSession || hasManagerCookie)) {
      const url = request.nextUrl.clone();
      url.pathname = "/sc";
      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  }

  const { url, anonKey } = getSupabaseEnv();
  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!isLoginRoute && !user && !hasManagerCookie) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/sc/login";
    return NextResponse.redirect(redirectUrl);
  }

  if (isLoginRoute && user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile && (profile.role === "admin" || profile.role === "editor")) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/sc";
      return NextResponse.redirect(redirectUrl);
    }
  }

  return supabaseResponse;
}
