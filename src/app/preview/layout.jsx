import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import GlobalEnergyLinks from "@/components/common/global-energy-links";
import PreviewAnchors from "@/components/preview/preview-anchors";
import enMessages from "../../../messages/en.json";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// This tree is shown only inside the dashboard's own preview iframe, never
// indexed and never linked to from the public site, so it is its own root
// layout: no header/footer chrome, no locale switching, fixed to English
// (the dashboard admin's language) regardless of what /ar is doing elsewhere.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://faden-wine.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Preview",
  robots: { index: false, follow: false },
};

// Every preview page hits the API with no-store so a dashboard edit shows up
// immediately; this used to come from the layout the whole site shared, and
// needs restating here now that preview has its own root layout.
export const dynamic = "force-dynamic";

export default function PreviewLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={inter.variable}>
      <body className="font-sans antialiased">
        <NextIntlClientProvider locale="en" messages={enMessages}>
          {children}
          <GlobalEnergyLinks />
          <PreviewAnchors />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
