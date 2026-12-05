import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

// What the page shows until something is uploaded on the About page
// (About -> Overview -> Intro -> Photo).
const DEMO_OVERVIEW_IMAGE = "/images/faden/about-us-section.webp";

// The company profile (intro.companyProfile) is a file uploaded on the About
// page. With none saved, there is no download button.
export async function getAboutOverview() {
  const locale = await getLocale();
  const data = pickLocaleDeep(await apiGet("/about/overview"), locale);
  const intro = data.intro ?? {};

  return {
    ...data,
    intro: {
      ...intro,
      image: intro.image || DEMO_OVERVIEW_IMAGE,
      imageAlt: intro.imageAlt || intro.lead,
    },
  };
}
