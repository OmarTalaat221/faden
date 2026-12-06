import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

// Renamed from `middleware` to `proxy` for Next.js 16 (see AGENTS.md — this
// file convention changed; the exported function name did too).
export function proxy(request) {
  const { pathname, searchParams } = request.nextUrl;

  // The dashboard's preview pages are not locale-prefixed: the dashboard
  // picks the language with ?locale=ar|en. That is handed to next-intl the
  // way its own routing would, so getLocale() and the page's labels follow.
  if (pathname === "/preview" || pathname.startsWith("/preview/")) {
    const requested = searchParams.get("locale");
    const locale = routing.locales.includes(requested)
      ? requested
      : routing.defaultLocale;
    const headers = new Headers(request.headers);
    headers.set("X-NEXT-INTL-LOCALE", locale);
    return NextResponse.next({ request: { headers } });
  }

  return handleI18nRouting(request);
}

export const config = {
  // Skip the API route, Next internals, and any request for a static file.
  // The preview pages pass through only to pick up their language.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
