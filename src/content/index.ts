import { isDemo } from "@/config/clinic";
import type { Locale } from "@/i18n/locales";
import { articles as articlesRu } from "./articles.ru";
import { articles as articlesUz } from "./articles.uz";
import { doctors as doctorsRu } from "./doctors.ru";
import { doctors as doctorsUz } from "./doctors.uz";
import { homeFaq as faqRu } from "./faq.ru";
import { homeFaq as faqUz } from "./faq.uz";
import { pages as pagesRu } from "./pages.ru";
import { pages as pagesUz } from "./pages.uz";
import { services as servicesRu } from "./services.ru";
import { services as servicesUz } from "./services.uz";
import { symptoms as symptomsRu } from "./symptoms.ru";
import { symptoms as symptomsUz } from "./symptoms.uz";
import type { ServicePageId } from "./slugs";
import type { Service } from "./types";

const content = {
  ru: { services: servicesRu, symptoms: symptomsRu, doctors: doctorsRu, faq: faqRu, pages: pagesRu, articles: articlesRu },
  uz: { services: servicesUz, symptoms: symptomsUz, doctors: doctorsUz, faq: faqUz, pages: pagesUz, articles: articlesUz },
};

export function getContent(locale: Locale) {
  return content[locale];
}

export function getService(locale: Locale, id: ServicePageId): Service {
  const s = content[locale].services.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown service ${id}`);
  return s;
}

/**
 * Services with their own page. Drafts (status "to-confirm") are built only in the demo, where they
 * carry a "draft" note and noindex; in production they do not exist until the clinic confirms them.
 */
export function servicePages(locale: Locale, { includeDrafts = isDemo }: { includeDrafts?: boolean } = {}) {
  return content[locale].services.filter(
    (s) => s.page === "service" && (includeDrafts || s.status === "published"),
  ) as Array<Service & { id: ServicePageId }>;
}

/** Strip [TBC…] tokens for places that need plain text (meta tags, JSON-LD). */
export function plain(text: string): string {
  return text
    .replace(/\s*\[TBC(?::[^\]]*)?\]\.?/g, "")
    .replace(/:\s*$/, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}
