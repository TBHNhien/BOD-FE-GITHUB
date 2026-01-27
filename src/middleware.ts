import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { LOCALE_COOKIE } from './constants/cookies'

const PUBLIC_FILE = /\.(.*)$/i
const LOCALES = ['en', 'vn']
const DEFAULT_LOCALE = 'en'

export function middleware(request: NextRequest) {
  const { pathname  } = request.nextUrl;

  if(PUBLIC_FILE.test( pathname ) || pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  const pathnameIsMissingLocale = LOCALES.every(
    (locale) => !pathname.startsWith(`/${locale}`)
  );

  if(pathnameIsMissingLocale) {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const detectedLocale = LOCALES.includes(cookieLocale || '') 
      ? cookieLocale 
      : DEFAULT_LOCALE;

    const url = request.nextUrl.clone();
    url.pathname = `/${detectedLocale}${pathname}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|favicon.ico|manifest.json|images|api).*)',
  ],
}