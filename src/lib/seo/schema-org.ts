import { branches, clinic, fullAddress, siteUrl, type Branch } from "@/config/clinic";
import { plain } from "@/content";
import type { Doctor, QA, Service } from "@/content/types";
import type { Locale } from "@/i18n/locales";
import { branchHref } from "@/i18n/routes";

export const orgId = `${siteUrl}/#organization`;
const clinicId = (b: Branch) => `${siteUrl}/#clinic-${b.id}`;
const abs = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

const ALL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function organizationLd(locale: Locale) {
  const sameAs = [
    clinic.instagram.url,
    ...branches.map((b) => b.instagram).filter(Boolean),
    clinic.google.mapsUrl,
    clinic.telegram.url,
  ];
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": orgId,
    name: "LOR PLUS",
    alternateName: [clinic.networkName[locale], "LOR+24", "LOR PLUS 24/7"],
    url: abs(locale === "ru" ? "/" : "/uz"),
    logo: `${siteUrl}/img/logo/logo-1200.png`,
    medicalSpecialty: "Otolaryngologic",
    sameAs,
    subOrganization: branches.map((b) => ({ "@id": clinicId(b) })),
  };
}

export function clinicLd(b: Branch, locale: Locale) {
  const mapUrl =
    b.googleMapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`LOR PLUS, ${b.city.ru}, ${b.street.ru}`)}`;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": clinicId(b),
    name: `LOR PLUS — ${b.name[locale]}`,
    url: abs(branchHref(locale, b.id)),
    image: `${siteUrl}${b.photo.src}`,
    telephone: b.phone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.street[locale],
      addressLocality: b.city[locale],
      addressRegion: b.postalRegion,
      addressCountry: "UZ",
    },
    ...(b.geo ? { geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng } } : {}),
    hasMap: mapUrl,
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ALL_DAYS, opens: "00:00", closes: "23:59" },
    ],
    medicalSpecialty: "Otolaryngologic",
    parentOrganization: { "@id": orgId },
    description: `${fullAddress(b, locale)}. 24/7`,
  };
}

export function physicianLd(d: Doctor) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: d.name,
    image: `${siteUrl}${d.photo}`,
    description: [d.category, d.degree].filter(Boolean).join(", "),
    memberOf: { "@id": orgId },
  };
}

/** FAQPage; questions whose answer is only "[TBC]" are left out of structured data. */
export function faqLd(items: QA[]) {
  const usable = items.map((x) => ({ q: plain(x.q), a: plain(x.a) })).filter((x) => x.a.length > 10);
  if (!usable.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: usable.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}

export function procedureLd(s: Service, url: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: s.title,
      description: plain(s.answer ?? s.short),
      url: abs(url),
      ...(s.steps ? { howPerformed: s.steps.map((x) => `${x.title}: ${plain(x.text)}`).join(" ") } : {}),
      ...(s.facts ? { preparation: plain(s.facts.prep), followup: plain(s.facts.after) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      serviceType: s.title,
      url: abs(url),
      provider: { "@id": orgId },
      areaServed: [
        { "@type": "City", name: "Tashkent" },
        { "@type": "City", name: "Chirchiq" },
      ],
    },
  ];
}
