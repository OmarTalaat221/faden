"use client";

import PageBannerView from "@/components/common/page-banner-view";
import IntroSection from "@/sections/about-certifications/intro-section";
import IsoCertificationsSection from "@/sections/about-certifications/iso-certifications-section";
import { normalizeCertifications } from "@/sections/about-certifications/normalize";
import OtherCertificationsSection from "@/sections/about-certifications/other-certifications-section";
import PreviewBadge from "@/sections/preview/preview-badge";
import useDraft from "@/sections/preview/use-draft";

export default function CertificationsPreviewClient({ initial }) {
  const draft = useDraft(initial);
  if (!draft) return null;

  // A posted draft is the raw record ({ banner: { image } ...}); the saved
  // one is already normalised. Normalising is safe on both.
  const data = normalizeCertifications(draft);

  return (
    <main className="min-h-screen bg-white">
      <PreviewBadge />
      <PageBannerView {...data.banner} />
      <IntroSection intro={data.intro} />
      <IsoCertificationsSection iso={data.iso} />
      <OtherCertificationsSection other={data.other} />
    </main>
  );
}
