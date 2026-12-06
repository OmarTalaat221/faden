import { getLocale, getTranslations } from "next-intl/server";

import { apiGetOptional } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";
import { normalizeCertifications } from "./normalize";

/**
 * The Certifications page, as edited on the dashboard (About ->
 * Certifications).
 *
 * Until the API has the record (a 404), the page is drawn from what shipped
 * with the site instead: the copy in messages/{en,ar}.json under
 * "about.certifications" and the pictures below. Both stay until the record
 * is live everywhere; then they can go.
 */
export async function getCertifications() {
  const locale = await getLocale();
  const data = await apiGetOptional("/about/certifications");
  if (data) return normalizeCertifications(pickLocaleDeep(data, locale));
  return normalizeCertifications(await shippedCertifications(locale));
}

async function shippedCertifications(locale) {
  const t = await getTranslations({ locale, namespace: "about.certifications" });
  const pictures = (list, i) => list[i] ?? {};

  return {
    banner: {
      title: t("banner.title"),
      subtitle: t("banner.subtitle"),
      image: certificationsData.banner.backgroundImage,
    },
    intro: t.raw("intro"),
    iso: {
      eyebrow: t("isoCertifications.eyebrow"),
      subtitle: t("isoCertifications.subtitle"),
      items: t.raw("isoCertifications.items").map((item, i) => ({
        ...item,
        ...pictures(certificationsData.isoCertifications.items, i),
      })),
    },
    other: {
      eyebrow: t("otherCertifications.eyebrow"),
      subtitle: t("otherCertifications.subtitle"),
      items: t.raw("otherCertifications.items").map((item, i) => ({
        ...item,
        ...pictures(certificationsData.otherCertifications.items, i),
      })),
    },
  };
}

// What the page shows until the API has the record: the pictures that shipped
// with the site, indexed to line up with the matching messages array by
// position.
export const certificationsData = {
  banner: {
    backgroundImage: "/images/faden/banner-certifications.webp",
  },

  isoCertifications: {
    items: [
      {
        image: "/images/faden/cert-iso-9001-badge.webp",
        fullImage: "/images/faden/cert-iso-9001-full-2.webp",
      },
      {
        image: "/images/faden/cert-iso-14001-badge.webp",
        fullImage: "/images/faden/cert-iso-14001-full.webp",
      },
      {
        image: "/images/faden/cert-iso-45001-badge.webp",
        fullImage: "/images/faden/cert-iso-45001-full-2.webp",
      },
    ],
  },

  otherCertifications: {
    items: [
      // Row 1 - Landscape (wide certificates)
      { orientation: "landscape", image: "/images/faden/cert-other-1.webp", fullImage: "/images/faden/cert-other-1.webp" },
      { orientation: "landscape", image: "/images/faden/cert-other-2.webp", fullImage: "/images/faden/cert-other-2.webp" },
      { orientation: "landscape", image: "/images/faden/cert-other-3.webp", fullImage: "/images/faden/cert-other-3.webp" },
      // Row 2+ - Portrait (tall certificates)
      { orientation: "portrait", image: "/images/faden/cert-other-4.webp", fullImage: "/images/faden/cert-other-4.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-5.webp", fullImage: "/images/faden/cert-other-5.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-6.webp", fullImage: "/images/faden/cert-other-6.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-7.webp", fullImage: "/images/faden/cert-other-7.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-8.webp", fullImage: "/images/faden/cert-other-8.webp" },
    ],
  },
};
