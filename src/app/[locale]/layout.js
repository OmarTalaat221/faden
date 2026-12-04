import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Almarai, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import Footer from "@/components/layout/footer";
import GlobalEnergyLinks from "@/components/common/global-energy-links";
import WhatsAppButton from "@/components/common/whatsapp-button";
import Header from "@/components/layout/header";
import { getSettings } from "@/lib/settings/data";
import { siteImage } from "@/lib/site-images";
import { getVisibility, hiddenRoutes } from "@/lib/settings/visibility";
import { routing } from "@/i18n/routing";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// Paired with Inter for Arabic text. Inter has no Arabic glyphs at all, so
// this isn't just a style pick, it's the only thing standing between an
// Arabic page and the browser's default serif fallback. Almarai over Cairo:
// a cleaner, more neutral corporate grotesk that sits closer to Inter's own
// weight and x-height instead of Cairo's rounder, more decorative shapes.
const almarai = Almarai({
  variable: "--font-almarai",
  weight: ["300", "400", "700", "800"],
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
});

// Headings only (see globals.css) — a sturdier, more geometric companion to
// Almarai's body text, so Arabic titles read with the same two-font contrast
// the Latin side already gets from Inter's own weight range.
const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-heading-arabic",
  weight: ["600", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://faden-wine.vercel.app";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("title"),
      template: `%s | ${t("titleShort")}`,
    },
    description: t("description"),
    keywords: [
      "FADEN Contracting",
      "Saudi construction company",
      "Riyadh contractors",
      "engineering works Saudi Arabia",
      "MEP works",
      "construction Saudi Arabia",
      "شركة فادن للمقاولات",
      "مقاولات الرياض",
      "مقاولات السعودية",
    ],
    authors: [{ name: "FADEN Contracting Company" }],
    creator: "FADEN Contracting Company",
    publisher: "FADEN Contracting Company",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
      languages: {
        "en-SA": "/",
        "ar-SA": "/ar",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_SA",
      url: "https://www.fadensa.com",
      siteName: t("title"),
      title: t("title"),
      description: t("ogDescription"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("titleShort"),
      description: t("ogDescription"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "construction",
  };
}

// TEMPORARY, while the client is reviewing content: nothing is cached, so
// every page build runs against the admin API on each request and a change
// saved in the dashboard shows up on the next refresh.
//
// This costs a round trip to the API per page view. Once the content is
// signed off, put the line below back to 'export const revalidate = 60'
// to go back to prerendered pages that refresh once a minute, and restore
// the fetch cache in src/lib/api.js.
export const dynamic = "force-dynamic";

export const viewport = {
  themeColor: "#e42421",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

function buildOrganizationSchema(settings) {
  const contact = settings?.footer?.contact ?? {};
  const social = (settings?.socialLinks ?? [])
    .map((s) => s.href)
    .filter((href) => href && href.startsWith("http"));

  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "FADEN Contracting Company",
    alternateName: "شركة فادن للمقاولات",
    url: "https://www.fadensa.com",
    logo: "https://www.fadensa.com/images/faden/logo.webp",
    image: "https://www.fadensa.com/images/faden/image-05.jpg",
    description:
      "Leading Saudi construction and contracting company established in 1976, headquartered in Riyadh. Specialized in engineering works, construction, and MEP services.",
    foundingDate: "1976",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phone,
      contactType: "customer service",
      email: contact.email,
      areaServed: "SA",
      availableLanguage: ["en", "ar"],
    },
    sameAs: social,
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 1000,
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const dir = locale === "ar" ? "rtl" : "ltr";

  const [settings, pageBanner] = await Promise.all([
    getSettings(),
    // Preloaded because it is the banner on most inner pages, and it is
    // whatever the dashboard has set rather than a fixed file.
    siteImage("pageBanner"),
  ]);
  const organizationSchema = buildOrganizationSchema(settings);
  const hidden = hiddenRoutes(getVisibility(settings));

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${almarai.variable} ${ibmPlexSansArabic.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href={pageBanner}
          fetchPriority="high"
        />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={dir === "rtl" ? "font-arabic antialiased" : "font-sans antialiased"}>
        <NextIntlClientProvider>
          <Header socialLinks={settings.socialLinks} hiddenRoutes={hidden} />
          {children}
          <Footer />
          <GlobalEnergyLinks />
          <WhatsAppButton
            number={
              settings.footer.contact.whatsapp ||
              settings.footer.contact.phone
            }
            message="Hello FADEN, I'd like to know more about your services."
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
