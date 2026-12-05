import { getLocale } from "next-intl/server";
import { apiGet, apiGetOptional } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

// Fixed option lists the filters and sort control render. These are enums
// the API validates against, not editable content, so they stay here rather
// than costing a request on every page load.
export const PROJECTS_PARTNERSHIP_TYPES = ["Faden Only", "With Global Energy"];

// The values above are the enum the API validates against, so they stay as
// they are; only what the filter shows carries the partner's full name.
export const PROJECTS_PARTNERSHIP_LABELS = {
  "With Global Energy": "With Global Energy SAE",
};

export const PROJECTS_STATUS_OPTIONS = ["Finished", "In Progress"];

export const SORT_OPTIONS = [
  { value: "default", label: "Default Sorting" },
  { value: "name-asc", label: "Name (A - Z)" },
  { value: "name-desc", label: "Name (Z - A)" },
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];

export async function getProjects() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/projects"), locale);
}

/**
 * The banner copy, flattened to the top level the way the page reads it, and
 * `audienceCopy` — the line above the grid for each reader, keyed
 * all / corporate / individual.
 */
export async function getProjectsPageMeta() {
  const locale = await getLocale();
  const meta = pickLocaleDeep(await apiGet("/projects/meta"), locale);
  return { ...(meta.banner ?? {}), audienceCopy: meta.audienceCopy ?? null };
}

/** One row per service, with a live count of the projects using it. */
export async function getProjectCategories() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/projects/categories"), locale);
}

/** The project with its detail page and `relatedProjects` resolved. */
export async function getProjectBySlug(slug) {
  const locale = await getLocale();
  // A slug with no project is a 404 from the API: null, so the page renders
  // its not-found state instead of throwing.
  return pickLocaleDeep(await apiGetOptional(`/projects/by-slug/${slug}`), locale);
}

export async function getAllProjectSlugs() {
  // Called from generateStaticParams, which runs at build time with no
  // request in scope — getProjects() resolves a locale via next-intl's
  // getLocale(), which needs one, so the slugs are read directly instead.
  // `slug` is never a bilingual field, so nothing is lost by skipping it.
  const projects = await apiGet("/projects");
  return projects.map((p) => p.slug);
}
