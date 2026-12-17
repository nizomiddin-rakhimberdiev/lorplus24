import { getContent } from "@/content";
import { serviceSlugs, type ServicePageId } from "@/content/slugs";
import type { Locale } from "@/i18n/locales";
import { ogContentType, ogSize, renderOg } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "LOR PLUS 24/7";

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const p = await params;
  const locale = p.locale as Locale;
  return renderOg(locale, getContent(locale).services.find((s) => s.page === "service" && serviceSlugs[s.id as ServicePageId][locale] === p.slug)?.h1 ?? "LOR PLUS");
}

export { generateStaticParams } from "./page";
