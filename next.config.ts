import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const isDemo = process.env.NEXT_PUBLIC_DEMO !== "false";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const base = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    if (isDemo) base.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [{ source: "/:path*", headers: base }];
  },
  // Redirect plan for the old site — see docs/REDIRECTS.md
  async redirects() {
    return [
      // Old Uzbek subdomain -> /uz (works once uz.lorplus.uz points to this deployment)
      {
        source: "/:path*",
        has: [{ type: "host", value: "uz.lorplus.uz" }],
        destination: "https://lorplus.uz/uz",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      // "/ru/..." -> "/..." is handled by next-intl (localePrefix: "as-needed")
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
export default withNextIntl(nextConfig);
