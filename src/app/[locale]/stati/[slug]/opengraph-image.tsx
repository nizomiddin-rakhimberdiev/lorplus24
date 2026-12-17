import { getContent } from "@/content";
import { articleSlugs } from "@/content/slugs";
import type { Locale } from "@/i18n/locales";
import { ogContentType, ogSize, renderOg } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "LOR PLUS 24/7";

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const p = await params;
  const locale = p.locale as Locale;
  return renderOg(locale, getContent(locale).articles.find((a) => articleSlugs[a.id][locale] === p.slug)?.title ?? "LOR PLUS");
}

export { generateStaticParams } from "./page";
