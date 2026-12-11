import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "./config";
import { LOCAL_ADMIN_COOKIE, LOCAL_ADMIN_TOKEN } from "@/lib/admin/local-auth";

const SUBADMIN_COOKIE = "sc_manager_session";

function hasSubAdminCookieShape(request: NextRequest): boolean {
  const token = request.cookies.get(SUBADMIN_COOKIE)?.value;
  return Boolean(token && token.includes(".") && token.length > 20);
}

function hasSupabaseAuthCookie(request: NextRequest): boolean {
  return request.cookies
    .getAll()
    .some(
      (c) =>
        c.name.startsWith("sb-") &&
        c.name.includes("auth-token") &&
        c.value.length > 10
    );
}

/**
 * Fast, zero-network Edge gatekeeper for /sc routes.
 * Full cryptographic & database role verification happens in `getAdminUser()`
 * inside Server Components and API Route Handlers.
 */
export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname === "/sc" || pathname.startsWith("/sc/");

  if (!isAdminRoute) {
    return NextResponse.next({ request });
  }

  const isLoginRoute = pathname === "/sc/login";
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

    return NextResponse.next({ request });
  }

  const hasSbCookie = hasSupabaseAuthCookie(request);

  // Instant 0ms redirect when no auth cookie is present at all
  if (!isLoginRoute && !hasSbCookie && !hasManagerCookie) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/sc/login";
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next({ request });
}
