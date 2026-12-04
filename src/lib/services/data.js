import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";
import { withServicesDefaults } from "./meta-defaults";

// ========================================
// FETCH HELPERS (LIST + PAGE META)
// ========================================
export async function getAllServices() {
  const locale = await getLocale();
  // The API returns a bare array; this site has always consumed the
  // { items: [...] } envelope, so it is re-applied here.
  const items = await apiGet("/services");
  return { items: pickLocaleDeep(items, locale) };
}

export async function getServicesPageMeta() {
  const locale = await getLocale();
  // The intro and the core heading have nowhere to live in services_meta yet,
  // so demo copy fills them in; everything the API sends wins.
  return pickLocaleDeep(withServicesDefaults(await apiGet("/services/meta")), locale);
}

// ========================================
// SERVICE DETAIL DATA — ALL 5 SERVICES
// ========================================

// Shared "Why Choose FADEN" section (same across all services)
export async function getServiceBySlug(slug) {
  const locale = await getLocale();
  // The API resolves the shared "Why Choose FADEN" block into `sections`.
  return pickLocaleDeep(await apiGet(`/services/by-slug/${slug}`), locale);
}

export async function getAllServiceSlugs() {
  // Called from generateStaticParams, which runs at build time with no
  // request in scope — getAllServices() resolves a locale via next-intl's
  // getLocale(), which needs one, so the slugs are read directly instead.
  // `slug` is never a bilingual field, so nothing is lost by skipping it.
  const items = await apiGet("/services");
  return items.map((s) => s.slug);
}