import { getContactPageData } from "@/lib/contact/data";
import { getPartners } from "@/sections/partners/data";
import ContactPreviewClient from "@/sections/preview/contact-preview-client";

export const metadata = { title: "Preview", robots: { index: false, follow: false } };

export default async function ContactPreviewPage() {
  const [data, partners] = await Promise.all([
    getContactPageData(),
    getPartners(),
  ]);
  const partnerLogo = data.partner?.logo || partners.intro?.logo;
  return <ContactPreviewClient initial={data} partnerLogo={partnerLogo} />;
}
