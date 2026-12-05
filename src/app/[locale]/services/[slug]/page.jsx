import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import PageBanner from "@/components/common/page-banner";
import CtaSection from "@/components/common/cta-section";
import SectionRenderer from "@/sections/service-detail/section-renderer";
import KeyProjectsSection from "@/sections/service-detail/key-projects-section";
import {
  getServiceBySlug,
  getAllServiceSlugs,
  getServicesPageMeta,
} from "@/lib/services/data";

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.name,
    description: service.description,
    openGraph: {
      title: service.name,
      description: service.description,
      images: service.bannerImage ? [service.bannerImage] : [],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  // The Services page record carries the banner a service falls back to when
  // it has none of its own.
  const [service, servicesMeta, t] = await Promise.all([
    getServiceBySlug(slug),
    getServicesPageMeta(),
    getTranslations("services.cta"),
  ]);

  if (!service) notFound();

  const sortedSections = [...(service.sections || [])].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  const beforeProjects = sortedSections.filter((s) => (s.order || 0) < 4);
  const afterProjects = sortedSections.filter((s) => (s.order || 0) >= 4);

  return (
    <>
      <PageBanner
        title={service.name}
        subtitle={service.bannerSubtitle || service.description}
        backgroundImage={service.bannerImage || servicesMeta?.banner?.fallbackImage}
      />

      {beforeProjects.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}

      {service.projects?.length > 0 && (
        <KeyProjectsSection projects={service.projects} />
      )}

      {afterProjects.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}

      <CtaSection
        title={service.ctaTitle || t("title", { name: service.name })}
        subtitle={service.ctaSubtitle || service.description}
        backgroundImage={service.ctaBackgroundImage}
        primaryButton={{ label: t("contactUs"), href: "/contact" }}
        secondaryButton={null}
      />
    </>
  );
}