import { defineRouting } from "next-intl/routing";

// English keeps today's existing, already-indexed URLs with no prefix
// (`/services`, `/news/...`). Arabic lives under `/ar/...`. Changing this to
// "always" later would move every English URL and break existing SEO.
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});
