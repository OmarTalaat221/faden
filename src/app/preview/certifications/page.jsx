import { getCertifications } from "@/sections/about-certifications/data";
import CertificationsPreviewClient from "@/sections/preview/certifications-preview-client";

export const metadata = { title: "Preview", robots: { index: false, follow: false } };

export default async function CertificationsPreviewPage() {
  return <CertificationsPreviewClient initial={await getCertifications()} />;
}
