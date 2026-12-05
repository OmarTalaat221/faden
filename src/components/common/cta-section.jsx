import { getTranslations } from "next-intl/server";
import CtaSectionView from "./cta-section-view";
import { siteImage } from "@/lib/site-images";

export default async function CtaSection({
  title,
  subtitle,
  backgroundImage,
  primaryButton,
  secondaryButton,
}) {
  const t = await getTranslations("home.cta");

  return (
    <CtaSectionView
      title={title || t("heading")}
      subtitle={subtitle || t("paragraph")}
      backgroundImage={backgroundImage || (await siteImage("ctaBackground"))}
      primaryButton={
        primaryButton === undefined
          ? { label: t("contactUs"), href: "#contact" }
          : primaryButton
      }
      secondaryButton={
        secondaryButton === undefined
          ? { label: t("viewProjects"), href: "#projects" }
          : secondaryButton
      }
    />
  );
}
