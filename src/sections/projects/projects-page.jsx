import PageBanner from "@/components/common/page-banner";
import CtaSection from "@/components/common/cta-section";
import ProjectsGridSection from "./projects-grid-section";
import { getTranslations } from "next-intl/server";
import {
  getProjects,
  getProjectCategories,
  getProjectsPageMeta,
} from "@/lib/projects/data";

export default async function ProjectsPage() {
  const [projects, categories, PROJECTS_PAGE_META, t] = await Promise.all([
    getProjects(),
    getProjectCategories(),
    getProjectsPageMeta(),
    getTranslations("projects"),
  ]);

  return (
    <>
      <PageBanner
        title={PROJECTS_PAGE_META.title}
        subtitle={PROJECTS_PAGE_META.subtitle}
        backgroundImage={PROJECTS_PAGE_META.bannerImage}
      />
      <ProjectsGridSection
        projects={projects}
        categories={categories}
        audienceCopy={PROJECTS_PAGE_META.audienceCopy}
      />
      <CtaSection
        title={t("cta.title")}
        subtitle={t("cta.subtitle")}
        primaryButton={{ label: t("cta.contactUs"), href: "/contact" }}
        secondaryButton={null}
      />
    </>
  );
}