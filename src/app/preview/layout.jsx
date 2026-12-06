import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import GlobalEnergyLinks from "@/components/common/global-energy-links";
import PreviewAnchors from "@/components/preview/preview-anchors";
import { fontVariables } from "@/app/fonts";
import "../globals.css";

// This tree is shown only inside the dashboard's own preview iframe, never
// indexed and never linked to from the public site, so it is its own root
// layout: no header/footer chrome. It is drawn in the language the dashboard
// asks for with ?locale=ar|en (English when absent); proxy.js turns that into
// the request's locale, so the saved content, the fixed labels and the draft
// (resolve-draft.js) all come out in the same language.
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

export default async function PreviewLayout({ children }) {
  const locale = await getLocale();
  const rtl = locale === "ar";
  return (
    <html lang={locale} dir={rtl ? "rtl" : "ltr"} className={fontVariables}>
      <body className={rtl ? "font-arabic antialiased" : "font-sans antialiased"}>
        <NextIntlClientProvider>
          {children}
          <GlobalEnergyLinks />
          <PreviewAnchors />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
