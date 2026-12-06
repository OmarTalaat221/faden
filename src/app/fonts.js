import { Almarai, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";

// Shared by the site's layout and the dashboard preview's layout, so both
// draw Arabic and English text with the same faces.

export const inter = Inter({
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
export const almarai = Almarai({
  variable: "--font-almarai",
  weight: ["300", "400", "700", "800"],
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
});

// Headings only (see globals.css) — a sturdier, more geometric companion to
// Almarai's body text, so Arabic titles read with the same two-font contrast
// the Latin side already gets from Inter's own weight range.
export const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-heading-arabic",
  weight: ["600", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
});

export const fontVariables = `${inter.variable} ${almarai.variable} ${ibmPlexSansArabic.variable}`;
