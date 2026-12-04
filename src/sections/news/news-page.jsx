import CtaSection from "@/components/common/cta-section";
import PageBanner from "@/components/common/page-banner";
import { getTranslations } from "next-intl/server";
import NewsListSection from "./news-list-section";

/**
 * The news page: a banner, the list, and the contact band every other page
 * ends on.
 *
 * There is no separate intro paragraph. The banner's subtitle already says
 * what the page is, and a second block of scene-setting above a list of
 * headlines only delays them.
 */
export default async function NewsPage({ items, meta }) {
  const banner = meta?.banner ?? {};
  const cta = meta?.cta ?? {};
  const t = await getTranslations("news.page");

  return (
    <>
      <PageBanner
        title={banner.title || t("bannerTitleFallback")}
        subtitle={banner.subtitle}
        backgroundImage={banner.image}
      />

      <NewsListSection items={items} />

      <CtaSection
        title={cta.title}
        subtitle={cta.subtitle}
        backgroundImage={cta.image}
        primaryButton={
          cta.primaryButton || { label: t("contactUs"), href: "/contact" }
        }
        secondaryButton={null}
      />
    </>
  );
}
