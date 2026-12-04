"use client";

import Container from "@/components/layout/container";
import { useTranslations } from "next-intl";

// A client component, not a server one: the dashboard's preview renders this
// straight from a Client Component (`ContactPreviewClient`), and an async
// Server Component cannot be imported and rendered from inside client code.
export default function MapSection({ map }) {
  if (!map) return null;
  const t = useTranslations("contact");

  return (
    <section data-preview-anchor="map" className="relative overflow-hidden bg-white pb-10 sm:pb-10 md:pb-14 lg:pb-16">
      <Container>
        <div className="max-w-3xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-[var(--brand-primary)] sm:text-sm md:text-[15px] lg:text-base">
            {map.eyebrow}
          </p>
          {map.subtitle && (
            <p className="mt-3 text-base font-normal text-[var(--muted-foreground)] sm:text-lg md:text-xl lg:text-[22px] xl:text-2xl">
              {map.subtitle}
            </p>
          )}
        </div>
        <div className="mt-6 overflow-hidden rounded-lg border border-[var(--border)] md:mt-8">
          <iframe
            src={map.embedUrl}
            title={t("mapTitle")}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full"
          />
        </div>
      </Container>
    </section>
  );
}
