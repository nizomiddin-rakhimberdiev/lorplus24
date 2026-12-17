import type { MetadataRoute } from "next";
import { isDemo, siteUrl } from "@/config/clinic";

export default function robots(): MetadataRoute.Robots {
  if (isDemo) {
    // Concept/demo deployment: keep it out of search engines entirely.
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
