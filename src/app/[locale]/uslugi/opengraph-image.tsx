import { getContent } from "@/content";
import { locales, type Locale } from "@/i18n/locales";
import { ogContentType, ogSize, renderOg } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "LOR PLUS 24/7";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const p = await params;
  const locale = p.locale as Locale;
  return renderOg(locale, getContent(locale).pages.services.h1);
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
