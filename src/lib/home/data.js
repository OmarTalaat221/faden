// What the homepage shows, driven by the "Home Page Features" picks made in
// the admin dashboard.
//
// GET /home-features stores only an ordered list of ids per section — the
// content itself lives in the Gallery / Projects / Services / Clients /
// Equipment records, so the ids are resolved against those here.

import { apiGet } from "@/lib/api";
import { getGalleryList } from "@/lib/gallery/data";
import { getProjects } from "@/lib/projects/data";
import { getAllServices } from "@/lib/services/data";
import { getClientsList } from "@/lib/clients/data";
import { getEquipmentList } from "@/lib/equipment/data";
import { getNewsList } from "@/lib/news/data";
import { getPartners } from "@/sections/partners/data";
import { getServicesPageMeta } from "@/lib/services/data";
import { getSettings } from "@/lib/settings/data";
import { getVisibility } from "@/lib/settings/visibility";
import { getAboutOverview } from "@/sections/about-overview/data";

/**
 * Picks `ids` out of `rows`, in the order they were chosen. Any id with no
 * matching row is reported — that means the dashboard points at something
 * that no longer exists.
 */
function pick(section, rows, ids) {
  if (!Array.isArray(ids)) {
    console.warn(`[home] "${section}" has no picks in /home-features`);
    return [];
  }
  const byId = new Map(rows.map((r) => [String(r.id), r]));
  const missing = ids.filter((id) => !byId.has(String(id)));
  if (missing.length) {
    console.warn(
      `[home] "${section}": ${missing.length}/${ids.length} picked ids do not exist -> ${missing.join(", ")}`,
    );
  }
  const picked = ids.map((id) => byId.get(String(id))).filter(Boolean);
  console.log(
    `[home] "${section}": ${picked.length} of ${rows.length} rows picked`,
  );
  return picked;
}

export async function getHomeContent() {
  const [
    features,
    gallery,
    projects,
    servicesResponse,
    clients,
    equipment,
    partners,
    settings,
    servicesMeta,
    news,
    overview,
  ] = await Promise.all([
    apiGet("/home-features"),
    getGalleryList(),
    getProjects(),
    getAllServices(),
    getClientsList(),
    getEquipmentList(),
    getPartners(),
    getSettings(),
    getServicesPageMeta(),
    getNewsList(),
    getAboutOverview(),
  ]);

  const services = servicesResponse?.items ?? [];

  // Each section is reshaped to the props its component already expects, so
  // the components themselves stay as they are.
  return {
    gallery: pick("gallery", gallery, features.gallery),

    projects: pick("projects", projects, features.projects).map((p) => ({
      id: p.id,
      slug: p.slug,
      status: p.status,
      title: p.title,
      category: p.service?.name ?? "",
      image: p.img,
    })),

    services: pick("services", services, features.services).map((s) => ({
      id: s.id,
      slug: s.slug,
      title: s.name,
      image: s.img,
    })),

    clients: pick("clients", clients, features.clients).map((c) => ({
      id: c.id,
      name: c.name,
      logo: c.logo,
    })),

    equipment: pick("equipment", equipment, features.equipment).map((e) => ({
      id: e.id,
      name: e.name,
    })),

    // The homepage shows the same partner record as /partners — there is one
    // partner, so there is nothing to pick.
    partner: partners.intro,

    // The same block the About page closes on, from the same record, so the
    // two can never say different things.
    whyChoose: servicesMeta.whyChoose,

    // The newest stories, and nothing to pick in the dashboard: a band that
    // always shows the latest is the only one that stays right without
    // somebody remembering to come back and change it.
    news: news.slice(0, 6),

    // The About band's photo is the one on About -> Overview, not a picture
    // of its own: the same photo, replaced in one place.
    aboutImage: overview.intro.image,

    // The four figures over the hero, edited in the dashboard.
    heroStats: Array.isArray(settings?.heroStats) ? settings.heroStats : [],

    // Which sections are switched on, set in the dashboard under Visibility.
    sections: getVisibility(settings).homeSections,
  };
}
