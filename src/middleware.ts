import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["vi", "en"];
const defaultLocale = "vi";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAboutPage =
    pathname === "/about" ||
    pathname.startsWith("/vi/about") ||
    pathname.startsWith("/en/about");

  if (!isAboutPage) {
    return NextResponse.next();
  }

  let cookieLocale = request.cookies.get("LOCALE")?.value;

  if (!cookieLocale || !locales.includes(cookieLocale)) {
    cookieLocale = defaultLocale;

    const response = NextResponse.next();
    response.cookies.set("LOCALE", defaultLocale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });

    return response;
  }

  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] === "vi" || segments[0] === "en") {
    if (segments[0] !== cookieLocale) {
      segments[0] = cookieLocale;

      const url = request.nextUrl.clone();
      url.pathname = "/" + segments.join("/");

      return NextResponse.redirect(url);
    }
  } else {
    const url = request.nextUrl.clone();
    url.pathname = `/${cookieLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|manifest.json|images|api).*)"],
};