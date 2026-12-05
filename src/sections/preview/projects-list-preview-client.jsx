"use client";

import PageBannerView from "@/components/common/page-banner-view";
import ProjectsGridSection from "@/sections/projects/projects-grid-section";
import PreviewBadge from "@/sections/preview/preview-badge";
import useDraft from "@/sections/preview/use-draft";

/** The projects listing, from the table being edited beside it. */
export default function ProjectsListPreviewClient({ items, categories, meta }) {
  const draft = useDraft(null);

  // A draft may post the record as saved, banner nested, or as the page
  // reads it, banner flattened; either draws the same.
  const rawMeta = draft?.meta ?? meta ?? {};
  const pageMeta = { ...rawMeta, ...(rawMeta.banner ?? {}) };
  const projects = draft?.items ?? items ?? [];

  return (
    <main>
      <PreviewBadge />
      <PageBannerView
        title={pageMeta.title}
        subtitle={pageMeta.subtitle}
        backgroundImage={pageMeta.bannerImage}
      />
      <ProjectsGridSection
        projects={projects}
        categories={categories}
        audienceCopy={pageMeta.audienceCopy}
      />
    </main>
  );
}
