import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

// Renamed from `middleware` to `proxy` for Next.js 16 (see AGENTS.md — this
// file convention changed; the exported function name did too).
export function proxy(request) {
  return handleI18nRouting(request);
}

export const config = {
  // Skip the API route, the dashboard's preview pages (not public, not
  // locale-prefixed), Next internals, and any request for a static file.
  matcher: ["/((?!api|preview|_next|_vercel|.*\\..*).*)"],
};
