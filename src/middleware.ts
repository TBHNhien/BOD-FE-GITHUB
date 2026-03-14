// import { NextResponse } from 'next/server'
// import type { NextRequest } from 'next/server'

// const PUBLIC_FILE = /\.(.*)$/i

// export function middleware(request: NextRequest) {
//   const { pathname } = request.nextUrl

//   if (
//     PUBLIC_FILE.test(pathname) ||
//     pathname.startsWith('/api') ||
//     pathname.startsWith('/_next')
//   ) {
//     return NextResponse.next()
//   }

//   return NextResponse.next()
// }

// export const config = {
//   matcher: [
//     '/((?!_next|favicon.ico|manifest.json|images|api).*)',
//   ],
// }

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

  const cookieLocale = request.cookies.get("LOCALE")?.value ?? defaultLocale;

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