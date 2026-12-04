import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.js");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images uploaded from the admin dashboard are served by the API host;
    // without this next/image refuses to render them.
    remotePatterns: [
      { protocol: "https", hostname: "api.faden.digital", pathname: "/uploads/**" },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
  },
  // Partners moved out of the About menu to its own top-level page; keep the
  // old URL working for anything already linking to it.
  async redirects() {
    return [
      { source: "/about/partners", destination: "/partners", permanent: true },
    ];
  },

  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default withNextIntl(nextConfig);
