import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import { PATHS } from "@/shared/config/paths";

const PUBLIC_PATHS = [PATHS.AUTH.LOGIN];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/") || pathname.startsWith("/_next/") || pathname.includes(".")) {
    return NextResponse.next();
  }

  const hasAccessToken = Boolean(request.cookies.get(SESSION_COOKIE_NAME)?.value);
  const hasRefreshToken = Boolean(request.cookies.get(REFRESH_COOKIE_NAME)?.value);
  const hasRecoverableSession = hasAccessToken || hasRefreshToken;

  const isPublicPath = PUBLIC_PATHS.some(
    (publicPath) => pathname === publicPath || pathname.startsWith(`${publicPath}/`),
  );

  if (!hasRecoverableSession && !isPublicPath) {
    const loginUrl = new URL(PATHS.AUTH.LOGIN, request.url);
    if (pathname !== PATHS.HOME) {
      loginUrl.searchParams.set("redirect", pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  if (hasRecoverableSession && isPublicPath) {
    return NextResponse.redirect(new URL(PATHS.HOME, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
