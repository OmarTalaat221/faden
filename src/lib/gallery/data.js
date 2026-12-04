/**
 * Gallery items — Manual Masonry pattern is decided in the component
 * based on column index + row index (not per item).
 *
 * Optional per-item override: `position` for objectPosition (e.g. "center top").
 *
 * Real images available: gallery-page-1.webp -> gallery-page-12.webp
 * The rest recycle 1-12 until more images are added.
 */

import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

export async function getGalleryList() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/gallery"), locale);
}

export async function getGalleryPageMeta() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/gallery/meta"), locale);
}
