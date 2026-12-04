"use client";

import Container from "@/components/layout/container";
import ButtonLink from "@/components/ui/button-link";
import { useTranslations } from "next-intl";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

export default function EquipmentSection({ equipment = [] }) {
  const t = useTranslations("home.equipment");

  return (
    <section data-preview-anchor="equipment"
      id="equipment"
      className="relative overflow-hidden bg-[#F9FAFB] py-10 sm:py-14 lg:py-16"
      aria-labelledby="equipment-heading"
    >
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--brand-primary)] sm:text-[16px]">
              {t("eyebrow")}
            </p>
            <h2
              id="equipment-heading"
              className="mt-3 text-lg font-normal leading-relaxed text-[var(--muted-foreground)] sm:text-xl md:text-[22px] lg:text-2xl xl:text-[24px]"
            >
              {t("heading")}
            </h2>
          </div>

          <div className="shrink-0">
            <ButtonLink
              href="/equipment"
              variant="outline"
              className="border-[var(--brand-primary)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white"
            >
              {t("viewDetails")}
            </ButtonLink>
          </div>
        </div>

        {/* Equipment Swiper — width auto. pt so the hover lift (-translate-y)
            on each card doesn't get clipped by the swiper's overflow-hidden. */}
        <div className="mt-10 pt-2 sm:mt-12 sm:pt-3 lg:mt-14">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={16}
            slidesPerView="auto"
            loop={true}
            speed={3000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            allowTouchMove={true}
            className="equipment-swiper"
          >
            {equipment.map((item) => (
              <SwiperSlide key={item.id} className="!w-auto">
                <div className="flex h-14 items-center whitespace-nowrap rounded-xl border border-[var(--border)] bg-white px-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-primary)] hover:shadow-md sm:h-16 sm:px-8">
                  <span className="text-sm font-medium text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--brand-primary)] sm:text-[15px]">
                    {item.name}
                  </span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}
