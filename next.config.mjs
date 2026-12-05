import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.js");

// The API host the site is pointed at (a staging or local API included), so
// its /uploads are allowed through next/image alongside production's.
const apiHost = (() => {
  try {
    const { protocol, hostname, port } = new URL(process.env.NEXT_PUBLIC_FADEN_API_URL);
    return { protocol: protocol.replace(":", ""), hostname, port, pathname: "/uploads/**" };
  } catch {
    return null;
  }
})();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images uploaded from the admin dashboard are served by the API host;
    // without this next/image refuses to render them.
    remotePatterns: [
      { protocol: "https", hostname: "api.faden.digital", pathname: "/uploads/**" },
      ...(apiHost && apiHost.hostname !== "api.faden.digital" ? [apiHost] : []),
    ],
    // Next 16 refuses to optimise anything that resolves to a private address,
    // so an API running on this machine needs it switched on — and only then.
    dangerouslyAllowLocalIP: ["localhost", "127.0.0.1"].includes(apiHost?.hostname),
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
