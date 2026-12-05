import PageBanner from "@/components/common/page-banner";
import ContactSection from "@/sections/contact/contact-section";
import MapSection from "@/sections/contact/map-section";
import PartnerContactSection from "@/sections/contact/partner-contact-section";
import { getContactPageData } from "@/lib/contact/data";
import { getPartners } from "@/sections/partners/data";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with FADEN Contracting Company. Visit our office in Riyadh, Saudi Arabia, or send us a message and we'll get back to you.",
};

export default async function ContactPage() {
  const [data, partners] = await Promise.all([
    getContactPageData(),
    getPartners(),
  ]);
  const banner = data.banner ?? {};

  return (
    <>
      <PageBanner
        title={banner.title}
        subtitle={banner.subtitle}
        backgroundImage={banner.image}
      />

      <ContactSection info={data.info} form={data.form} />

      {/* The partner's mark is the one saved on the Partners page. */}
      <PartnerContactSection
        partner={data.partner}
        logo={data.partner?.logo || partners.intro?.logo}
      />

      <MapSection map={data.map} />
    </>
  );
}