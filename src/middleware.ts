import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AFFILIATE_STATUS, MEBI_ACCESS_TOKEN } from "./constants/cookies";
import { COLLABORATOR_STATUS } from "./constants/account.constant";
import { ROUTE_PATHS } from "./constants/route-paths";
const locales = ["vi", "en"];
const defaultLocale = "vi";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isCartPage = pathname.startsWith("/cart");
  const isCheckOutPage = pathname.startsWith("/checkout");
  const isAccountPage = pathname.startsWith(ROUTE_PATHS.ACCOUNT);
  const isAffiliatePage = pathname.startsWith(ROUTE_PATHS.AFFILIATE) && !pathname.startsWith(ROUTE_PATHS.AFFILIATE_PROGRAM);
  const isCongratulationAffiliate = pathname.includes(ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS);
  const isRegisterAffiliate = pathname.includes(ROUTE_PATHS.AFFILIATE_PROGRAM_REGISTER);
  const isContractPage = pathname.includes(ROUTE_PATHS.AFFILIATE_PROGRAM_CONTRACT);

  const token = request.cookies.get(MEBI_ACCESS_TOKEN)?.value;
  const affiliateStatus = request.cookies.get(AFFILIATE_STATUS)?.value;

  if (isContractPage) {
    const searchParams = request.nextUrl.searchParams;
    const hasToken = searchParams.has("token") || Array.from(searchParams.keys()).length > 0;
    if (!hasToken) {
      const url = request.nextUrl.clone();
      url.pathname = ROUTE_PATHS.HOME;
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  if(isAccountPage || isCongratulationAffiliate || isRegisterAffiliate || isAffiliatePage) {
    const token = request.cookies.get(MEBI_ACCESS_TOKEN)?.value;
    if(!token){
      const url = request.nextUrl.clone();
      url.pathname = isCongratulationAffiliate || isRegisterAffiliate ? ROUTE_PATHS.AFFILIATE_PROGRAM : ROUTE_PATHS.HOME;
      return NextResponse.redirect(url);
    }
  }

  if (token) {
    if (isRegisterAffiliate) {
      if (affiliateStatus === COLLABORATOR_STATUS.PENDING || affiliateStatus === COLLABORATOR_STATUS.APPROVED) {
        const url = request.nextUrl.clone();
        url.pathname = ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS;
        return NextResponse.redirect(url);
      } else if (affiliateStatus === COLLABORATOR_STATUS.ACTIVE) {
        const url = request.nextUrl.clone();
        url.pathname = ROUTE_PATHS.AFFILIATE;
        return NextResponse.redirect(url);
      }
    }

    if (isCongratulationAffiliate) {
      if (affiliateStatus === COLLABORATOR_STATUS.DRAFT || !affiliateStatus) {
        const url = request.nextUrl.clone();
        url.pathname = ROUTE_PATHS.AFFILIATE_PROGRAM_REGISTER;
        return NextResponse.redirect(url);
      } else if (affiliateStatus === COLLABORATOR_STATUS.ACTIVE) {
        const url = request.nextUrl.clone();
        url.pathname = ROUTE_PATHS.AFFILIATE;
        return NextResponse.redirect(url);
      }
    }

    if (isAffiliatePage) {
      if (affiliateStatus === COLLABORATOR_STATUS.PENDING || affiliateStatus === COLLABORATOR_STATUS.APPROVED) {
        const url = request.nextUrl.clone();
        url.pathname = ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS;
        return NextResponse.redirect(url);
      } else if (affiliateStatus === COLLABORATOR_STATUS.DRAFT || !affiliateStatus) {
        const url = request.nextUrl.clone();
        url.pathname = ROUTE_PATHS.AFFILIATE_PROGRAM_REGISTER;
        return NextResponse.redirect(url);
      }
    }
  }

  const isLocalePage =
    pathname === "/about" ||
    pathname.startsWith("/about/") ||
    pathname.startsWith("/vi/about") ||
    pathname.startsWith("/en/about") ||
    pathname === "/media-news" ||
    pathname.startsWith("/media-news/") ||
    pathname === "/news" ||
    pathname.startsWith("/news/") ||
    pathname.startsWith("/vi/media-news") ||
    pathname.startsWith("/vi/news") ||
    pathname.startsWith("/en/news") ||
    pathname.startsWith("/en/media-news") ||
    pathname === "/nutrition" ||
    pathname.startsWith("/nutrition/") ||
    pathname.startsWith("/vi/nutrition") ||
    pathname.startsWith("/en/nutrition");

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