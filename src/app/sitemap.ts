import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/clinic";
import { articleSlugs, branchIds, branchSlugs, serviceSlugs, type ServicePageId } from "@/content/slugs";
import { servicePages } from "@/content";
import { defaultLocale, locales } from "@/i18n/locales";
import { href, type RouteKey } from "@/i18n/routes";

type Entry = { key: RouteKey; params?: (l: (typeof locales)[number]) => { slug?: string; branch?: string }; priority: number };

/** Published pages only: draft services ([TBC] content) are not listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const published = servicePages(defaultLocale, { includeDrafts: false }).map((s) => s.id as ServicePageId);
  const entries: Entry[] = [
    { key: "/", priority: 1 },
    { key: "/uslugi", priority: 0.9 },
    ...published.map((id) => ({ key: "/uslugi/[slug]" as const, params: (l: (typeof locales)[number]) => ({ slug: serviceSlugs[id][l] }), priority: 0.8 })),
    { key: "/detskiy-lor", priority: 0.8 },
    { key: "/kliniki", priority: 0.8 },
    ...branchIds.map((id) => ({ key: "/kliniki/[branch]" as const, params: (l: (typeof locales)[number]) => ({ branch: branchSlugs[id][l] }), priority: 0.8 })),
    { key: "/vrachi", priority: 0.6 },
    { key: "/ceny", priority: 0.6 },
    { key: "/stati", priority: 0.5 },
    ...(Object.keys(articleSlugs) as (keyof typeof articleSlugs)[]).map((id) => ({
      key: "/stati/[slug]" as const,
      params: (l: (typeof locales)[number]) => ({ slug: articleSlugs[id][l] }),
      priority: 0.5,
    })),
    { key: "/kontakty", priority: 0.7 },
    { key: "/privacy", priority: 0.2 },
  ];
  const abs = (p: string) => `${siteUrl}${p === "/" ? "" : p}`;
  return entries.flatMap((e) =>
    locales.map((locale) => ({
      url: abs(href(locale, e.key, e.params?.(locale))),
      changeFrequency: "monthly" as const,
      priority: e.priority,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [l, abs(href(l, e.key, e.params?.(l)))]),
          ["x-default", abs(href(defaultLocale, e.key, e.params?.(defaultLocale)))],
        ]),
      },
    })),
  );
}
