import Container from "@/components/layout/container";
import ButtonLink from "@/components/ui/button-link";
import { getTranslations } from "next-intl/server";

export default async function CtaSection() {
  const t = await getTranslations("home.cta");

  return (
    <section data-preview-anchor="cta"
      className="relative isolate overflow-hidden py-10 text-white sm:py-14"
      style={{
        backgroundImage:
          "linear-gradient(rgba(15, 15, 15, 0.62), rgba(15, 15, 15, 0.62)), url('/images/faden/start-project-section.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        // backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
      }}
      aria-labelledby="cta-heading"
    >
      <Container className="flex flex-col items-start gap-6">
        <div>
          <h2
            id="cta-heading"
            className="text-2xl font-semibold sm:text-3xl lg:text-[32px]"
          >
            {t("heading")}
          </h2>
          <p className="mt-3 max-w-[760px] text-sm leading-7 text-white/70 sm:text-base">
            {t("paragraph")}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" className="min-w-36">
            {t("contactUs")}
          </ButtonLink>
          <ButtonLink
            href="/projects"
            variant="ghost"
            className="min-w-36 border border-white/40 text-white hover:bg-white/10"
          >
            {t("viewProjects")}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
