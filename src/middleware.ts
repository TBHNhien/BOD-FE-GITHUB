import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { MEBI_ACCESS_TOKEN } from "./constants/cookies";

const locales = ["vi", "en"];
const defaultLocale = "vi";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isCartPage = pathname.startsWith("/cart");
  const isAccountPage = pathname.startsWith("/account");

  if(isCartPage || isAccountPage) {
    const token = request.cookies.get(MEBI_ACCESS_TOKEN)?.value;
    if(!token){
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url)
    }
  }

  const isLocalePage =
    pathname === "/about" ||
    pathname.startsWith("/vi/about") ||
    pathname.startsWith("/en/about") ||
    pathname === "/media-news" ||
    pathname.startsWith("/vi/media-news") ||
    pathname.startsWith("/en/media-news");

  if (!isLocalePage) {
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