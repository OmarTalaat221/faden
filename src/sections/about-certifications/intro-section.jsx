import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/container";

export default async function IntroSection() {
  const t = await getTranslations("about.certifications.intro");

  return (
    <section className="relative w-full bg-white py-7 sm:py-8 md:py-10 lg:py-10">
      <Container>
        <div className="relative z-10">
          {/* Eyebrow - max 16px */}
          <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-[var(--brand-primary)] sm:text-sm md:text-[15px] lg:text-base">
            {t("eyebrow")}
          </p>
          {/* Subtitle - max 24px */}
          <p className="mt-3 text-base font-normal text-[var(--muted-foreground)] sm:text-lg md:text-xl lg:text-[22px] xl:text-2xl">
            {t("subtitle")}
          </p>

          {/* Body - max 20px */}
          <p className="mt-9 text-sm font-normal leading-relaxed text-[var(--foreground)] sm:text-[15px] md:text-base lg:text-[18px] xl:text-lg">
            {t("body")}
          </p>
        </div>
      </Container>
    </section>
  );
}
