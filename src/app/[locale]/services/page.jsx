import { getTranslations } from "next-intl/server";
import PageBanner from "@/components/common/page-banner";
import CtaSection from "@/components/common/cta-section";
import IntroSection from "@/sections/services-listing/intro-section";
import ServicesExplorer from "@/sections/services-listing/services-explorer";
import SectorsSection from "@/sections/services-listing/sectors-section";
import { getAllServices, getServicesPageMeta } from "@/lib/services/data";

export async function generateMetadata() {
  const banner = (await getServicesPageMeta()).banner ?? {};
  return {
    title: banner.title,
    description: banner.subtitle,
    openGraph: {
      title: banner.title,
      description: banner.subtitle,
      images: banner.image ? [banner.image] : [],
    },
  };
}

export default async function ServicesPage() {
  const [meta, servicesResponse, t] = await Promise.all([
    getServicesPageMeta(),
    getAllServices(),
    getTranslations("home.cta"),
  ]);
  const banner = meta.banner ?? {};
  const cta = meta.cta ?? {};

  const services = (servicesResponse?.items || []).sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  return (
    <>
      <PageBanner
        title={banner.title}
        subtitle={banner.subtitle}
        backgroundImage={banner.image}
      />

      <IntroSection intro={meta.intro} />

      <ServicesExplorer heading={meta.coreHeading} services={services} />

      <SectorsSection sectors={meta.sectors} />

      <CtaSection
        title={cta.title}
        subtitle={cta.subtitle}
        backgroundImage={cta.backgroundImage}
        primaryButton={{ label: t("contactUs"), href: "/contact" }}
        secondaryButton={{ label: t("viewProjects"), href: "/projects" }}
      />
    </>
  );
}