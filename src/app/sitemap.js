import { getSiteVisibility } from "@/lib/settings/data";
import { HIDEABLE_PAGES } from "@/lib/settings/visibility";

// Reads the visibility flags from the API, so it is built per request rather
// than frozen at build time.
export const dynamic = "force-dynamic";

export default async function sitemap() {
  const baseUrl = "https://www.fadensa.com";
  const lastModified = new Date();

  // A page switched off in the dashboard 404s, so it must not be listed.
  const visibility = await getSiteVisibility();
  const hidden = Object.entries(HIDEABLE_PAGES)
    .filter(([key]) => visibility.pages[key] === false)
    .map(([, route]) => `${baseUrl}${route}`);

  // English keeps its existing unprefixed URLs; Arabic is the same path
  // under /ar (next-intl's "as-needed" prefixing — see src/i18n/routing.js).
  const paths = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/#about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/#services", changeFrequency: "monthly", priority: 0.8 },
    { path: "/#projects", changeFrequency: "weekly", priority: 0.9 },
    { path: "/#clients", changeFrequency: "monthly", priority: 0.6 },
    { path: "/partners", changeFrequency: "monthly", priority: 0.6 },
    { path: "/news", changeFrequency: "weekly", priority: 0.6 },
    { path: "/#contact", changeFrequency: "monthly", priority: 0.7 },
  ];

  const entries = paths.flatMap(({ path, changeFrequency, priority }) => [
    {
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency,
      priority,
    },
    {
      url: `${baseUrl}/ar${path}`,
      lastModified,
      changeFrequency,
      priority: priority * 0.9,
    },
  ]);

  return entries.filter(
    (e) => !hidden.some((hiddenUrl) => e.url === hiddenUrl || e.url === `${baseUrl}/ar${hiddenUrl.slice(baseUrl.length)}`),
  );
}
