import { getTranslations } from "next-intl/server";
import { requirePageVisible } from "@/lib/settings/data";
import PageBanner from "@/components/common/page-banner";
import { certificationsData } from "@/sections/about-certifications/data";
import IntroSection from "@/sections/about-certifications/intro-section";
import IsoCertificationsSection from "@/sections/about-certifications/iso-certifications-section";
import OtherCertificationsSection from "@/sections/about-certifications/other-certifications-section";

export const metadata = {
  title: "Certifications | FADEN Contracting",
  description:
    "Recognized standards reflecting FADEN Contracting's commitment to quality, safety, and sustainability — ISO 9001, ISO 14001, ISO 45001, and more.",
  keywords: [
    "FADEN certifications",
    "ISO 9001",
    "ISO 14001",
    "ISO 45001",
    "Saudi contracting certifications",
    "quality management",
    "safety certifications",
  ],
  openGraph: {
    title: "Certifications | FADEN Contracting",
    description:
      "Recognized standards reflecting FADEN Contracting's commitment to quality, safety, and sustainability.",
    type: "website",
  },
};

export default async function CertificationsPage() {
  await requirePageVisible("certifications");

  const { banner } = certificationsData;
  const t = await getTranslations("about.certifications.banner");

  return (
    <main className="relative w-full overflow-hidden bg-white">

      {/* Page Banner */}
      <PageBanner
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage={banner.backgroundImage}
      />

      {/* Content */}
      <IntroSection />
      <IsoCertificationsSection />
      <OtherCertificationsSection />
    </main>
  );
}
