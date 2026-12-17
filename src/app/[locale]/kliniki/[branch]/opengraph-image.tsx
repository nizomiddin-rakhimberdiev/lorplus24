import { getContent } from "@/content";
import { branchSlugs, type BranchId } from "@/content/slugs";
import type { Locale } from "@/i18n/locales";
import { ogContentType, ogSize, renderOg } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "LOR PLUS 24/7";

export default async function Image({ params }: { params: Promise<{ locale: string; branch: string }> }) {
  const p = await params;
  const locale = p.locale as Locale;
  return renderOg(locale, (() => { const id = (Object.keys(branchSlugs) as BranchId[]).find((k) => branchSlugs[k][locale] === p.branch); return id ? getContent(locale).pages.branchPages[id].h1 : "LOR PLUS"; })());
}

export { generateStaticParams } from "./page";
