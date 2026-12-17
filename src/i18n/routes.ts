/**
 * Single source of truth for URLs. Internal pathnames (folder names under
 * app/[locale]) are the Russian ones; Uzbek URLs are rewritten by next-intl.
 */
import { defaultLocale, locales, type Locale } from "./locales";
import { articleSlugs, branchSlugs, serviceSlugs } from "@/content/slugs";

export const pathnames = {
  "/": "/",
  "/uslugi": { ru: "/uslugi", uz: "/xizmatlar" },
  "/uslugi/[slug]": { ru: "/uslugi/[slug]", uz: "/xizmatlar/[slug]" },
  "/detskiy-lor": { ru: "/detskiy-lor", uz: "/bolalar-lor" },
  "/vrachi": { ru: "/vrachi", uz: "/shifokorlar" },
  "/kliniki": { ru: "/kliniki", uz: "/klinikalar" },
  "/kliniki/[branch]": { ru: "/kliniki/[branch]", uz: "/klinikalar/[branch]" },
  "/ceny": { ru: "/ceny", uz: "/narxlar" },
  "/stati": { ru: "/stati", uz: "/maqolalar" },
  "/stati/[slug]": { ru: "/stati/[slug]", uz: "/maqolalar/[slug]" },
  "/kontakty": { ru: "/kontakty", uz: "/aloqa" },
  "/privacy": { ru: "/privacy", uz: "/maxfiylik" },
} as const;

export type RouteKey = keyof typeof pathnames;

type Params = { slug?: string; branch?: string };

/** Build a localized, prefixed href: href("uz", "/uslugi/[slug]", {slug}) -> "/uz/xizmatlar/..." */
export function href(locale: Locale, key: RouteKey, params: Params = {}): string {
  const def = pathnames[key];
  let path: string = typeof def === "string" ? def : def[locale];
  if (params.slug) path = path.replace("[slug]", params.slug);
  if (params.branch) path = path.replace("[branch]", params.branch);
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  if (path === "/") return prefix || "/";
  return `${prefix}${path}`;
}

export const serviceHref = (locale: Locale, id: keyof typeof serviceSlugs) =>
  href(locale, "/uslugi/[slug]", { slug: serviceSlugs[id][locale] });
export const branchHref = (locale: Locale, id: keyof typeof branchSlugs) =>
  href(locale, "/kliniki/[branch]", { branch: branchSlugs[id][locale] });
export const articleHref = (locale: Locale, id: keyof typeof articleSlugs) =>
  href(locale, "/stati/[slug]", { slug: articleSlugs[id][locale] });

const slugTables: Partial<Record<RouteKey, Record<string, Record<Locale, string>>>> = {
  "/uslugi/[slug]": serviceSlugs,
  "/kliniki/[branch]": branchSlugs,
  "/stati/[slug]": articleSlugs,
};

/** Map any public pathname to the same page in another locale (used by the language switcher). */
export function translatePath(pathname: string, target: Locale): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  let locale: Locale = defaultLocale;
  let rest = clean;
  for (const l of locales) {
    if (l !== defaultLocale && (clean === `/${l}` || clean.startsWith(`/${l}/`))) {
      locale = l;
      rest = clean.slice(l.length + 1) || "/";
    }
  }
  for (const key of Object.keys(pathnames) as RouteKey[]) {
    const def = pathnames[key];
    const pattern: string = typeof def === "string" ? def : def[locale];
    const re = new RegExp("^" + pattern.replace(/\[(slug|branch)\]/, "([^/]+)") + "$");
    const m = rest.match(re);
    if (!m) continue;
    const table = slugTables[key];
    if (!table) return href(target, key);
    const value = decodeURIComponent(m[1]);
    const entry = Object.values(table).find((pair) => pair[locale] === value);
    if (!entry) return href(target, "/");
    return key === "/kliniki/[branch]"
      ? href(target, key, { branch: entry[target] })
      : href(target, key, { slug: entry[target] });
  }
  return href(target, "/");
}
