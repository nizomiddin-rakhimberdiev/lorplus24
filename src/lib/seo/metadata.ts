import type { Metadata } from "next";
import { isDemo, siteUrl } from "@/config/clinic";
import { defaultLocale, localeTags, type Locale } from "@/i18n/locales";

export type Paths = Record<Locale, string>;

/**
 * Per-page metadata: unique title (<=60) & description (<=155), canonical, hreflang ru/uz/x-default,
 * Open Graph (image comes from the route's opengraph-image file).
 */
export function pageMetadata({
  locale,
  paths,
  title,
  description,
  noindex = false,
  type = "website",
}: {
  locale: Locale;
  paths: Paths;
  title: string;
  description: string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  if (process.env.NODE_ENV !== "production") {
    if (title.length > 60) console.warn(`[seo] title > 60 (${title.length}): ${title}`);
    if (description.length > 155) console.warn(`[seo] description > 155 (${description.length}): ${title}`);
  }
  const canonical = paths[locale];
  const robots = isDemo || noindex ? { index: false, follow: !isDemo } : { index: true, follow: true };
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: {
        ru: paths.ru,
        uz: paths.uz,
        "x-default": paths[defaultLocale],
      },
    },
    robots,
    openGraph: {
      type,
      siteName: "LOR PLUS 24/7",
      title,
      description,
      url: `${siteUrl}${canonical === "/" ? "" : canonical}`,
      locale: localeTags[locale].og,
      alternateLocale: Object.entries(localeTags)
        .filter(([l]) => l !== locale)
        .map(([, v]) => v.og),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
