import RevealImage from "@/components/common/reveal-image";
import Container from "@/components/layout/container";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

// `image` is the photo on About -> Overview, so the one picture the client
// replaces in the dashboard changes both places it appears.
export default async function AboutSection({ image }) {
  const t = await getTranslations("home.about");

  return (
    <section data-preview-anchor="about"
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-white pt-14 pb-0 sm:pt-16 lg:pt-32"
    >

      {/* FADEN outline — bottom-right */}

      <Container
        className="
          grid items-center gap-8 pb-10
          sm:gap-10 sm:pb-14
          md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:pb-16
          lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-18
          xl:gap-20
        "
      >
        {/* النص */}
        <div>
          <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.02em] text-brand-primary sm:mb-3 sm:text-[14px] md:text-[15px] lg:text-[16px]">
            {t("eyebrow")}
          </p>
          <h2
            id="about-heading"
            className="text-balance text-lg font-medium tracking-[-0.025em] text-muted-foreground xs:text-xl sm:text-[22px] md:text-[22px] lg:text-2xl xl:text-[26px]"
          >
            {t("heading")}
          </h2>
          <div
            className="
              mt-6 space-y-4 text-[14px] leading-[1.7] text-[#555555]
              xs:text-[15px]
              sm:mt-7 sm:space-y-5 sm:text-[15px]
              md:mt-8 md:space-y-5 md:text-[15px]
              lg:mt-9 lg:space-y-6 lg:text-[16px]
              xl:text-[18px]
            "
          >
            <p>{t("paragraph1")}</p>
            <p>{t("paragraph2")}</p>
            <p>
              {t("paragraph3Before")}{" "}
              <strong className="font-semibold text-brand-primary">
                Global Energy SAE
              </strong>{" "}
              {t("paragraph3After")}
            </p>
            <p>{t("paragraph4")}</p>
          </div>
        </div>

        {/* الصورة */}
        <RevealImage
          className="
            mx-auto w-full overflow-hidden rounded-[4px] shadow-[0_18px_50px_rgba(0,0,0,0.08)]
            aspect-[4/3.2] max-w-[520px]
            xs:aspect-[4/3.4]
            sm:aspect-[4/3.6] sm:max-w-[560px]
            md:aspect-[4/4.35] md:mx-0 md:max-w-[420px] md:justify-self-end
            lg:max-w-[470px]
          "
        >
          <Image
            src={image || "/images/faden/about-us-section.webp"}
            alt={t("imageAlt")}
            fill
            loading="lazy"
            decoding="async"
            sizes="(max-width: 767px) 92vw, (max-width: 1023px) 45vw, 470px"
            className="object-cover"
          />
        </RevealImage>
      </Container>
    </section>
  );
}
