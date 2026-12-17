/**
 * SINGLE SOURCE OF TRUTH for NAP (name, address, phone), contacts and social links.
 * Never retype any of these values elsewhere — import from here.
 * Facts come only from the client brief; unknowns are null and listed in docs/TO-CONFIRM.md.
 */
import type { Locale } from "@/i18n/locales";
import type { BranchId } from "@/content/slugs";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://lorplus.uz").replace(/\/$/, "");
export const isDemo = process.env.NEXT_PUBLIC_DEMO !== "false";

export type Phone = { e164: string; display: string };

export type Branch = {
  id: BranchId;
  name: Record<Locale, string>;
  /** Short district / city name for chips */
  short: Record<Locale, string>;
  city: Record<Locale, string>;
  /** Street address WITHOUT city, used verbatim everywhere (NAP) */
  street: Record<Locale, string>;
  landmark: Record<Locale, string>;
  phone: Phone;
  /** Only Yunusabad coordinates are confirmed (Google profile) */
  geo: { lat: number; lng: number } | null;
  plusCode: string | null;
  googleMapsUrl: string | null;
  google: { rating: number; reviews: number } | null;
  instagram: string | null;
  photo: { src: string; width: number; height: number };
  postalRegion: string;
};

const ADDR_COUNTRY = "UZ";

export const branches: Branch[] = [
  {
    id: "yunusabad",
    name: { ru: "Юнусабадский филиал", uz: "Yunusobod filiali" },
    short: { ru: "Юнусабад", uz: "Yunusobod" },
    city: { ru: "Ташкент", uz: "Toshkent" },
    street: { ru: "массив Минор (Ц-6), дом 84", uz: "Minor mavzesi (Markaz-6), 84-uy" },
    landmark: {
      ru: "Метро «Минор», 9-этажный жилой дом рядом с ЖК «Казахстан», вход со стороны проспекта Амира Темура.",
      uz: "«Minor» metrosi, «Qozogʻiston» turar-joy majmuasi yonidagi 9 qavatli uy, kirish Amir Temur shoh koʻchasi tomonidan.",
    },
    phone: { e164: "+998712353804", display: "+998 71 235-38-04" },
    geo: { lat: 41.3282787, lng: 69.2826853 },
    plusCode: "87HM+83",
    googleMapsUrl: "https://maps.app.goo.gl/Swo9VFZ9QzLjfPqT8",
    google: { rating: 4.2, reviews: 40 },
    instagram: null,
    photo: { src: "/img/branches/yunusabad.jpg", width: 640, height: 480 },
    postalRegion: "Tashkent",
  },
  {
    id: "mirabad",
    name: { ru: "Мирабадский филиал", uz: "Mirobod filiali" },
    short: { ru: "Мирабад", uz: "Mirobod" },
    city: { ru: "Ташкент", uz: "Toshkent" },
    street: { ru: "6-й проезд Мироншох, дом 18Б", uz: "Mironshoh 6-tor koʻchasi, 18B-uy" },
    landmark: {
      ru: "Остановка «Посольство России» в сторону Мирабадского рынка, пройти между домами по указателю.",
      uz: "«Rossiya elchixonasi» bekati, Mirobod bozori tomon, uylar orasidan koʻrsatkich boʻyicha yuring.",
    },
    phone: { e164: "+998712550150", display: "+998 71 255-01-50" },
    geo: null,
    plusCode: null,
    googleMapsUrl: null,
    google: null,
    instagram: null,
    photo: { src: "/img/branches/mirabad.jpg", width: 640, height: 480 },
    postalRegion: "Tashkent",
  },
  {
    id: "chirchik",
    name: { ru: "Чирчикский филиал", uz: "Chirchiq filiali" },
    short: { ru: "Чирчик", uz: "Chirchiq" },
    city: { ru: "Чирчик", uz: "Chirchiq" },
    street: { ru: "ул. А. Навои, дом 204, 1-й этаж", uz: "A. Navoiy koʻchasi, 204-uy, 1-qavat" },
    landmark: {
      ru: "Остановка «площадь А. Навои» в сторону горпарка, вход с улицы А. Навои.",
      uz: "«A. Navoiy maydoni» bekati, shahar bogʻi tomon, kirish A. Navoiy koʻchasidan.",
    },
    phone: { e164: "+998959091003", display: "+998 95 909-10-03" },
    geo: null,
    plusCode: null,
    googleMapsUrl: null,
    google: null,
    instagram: "https://www.instagram.com/lor24_7chirchik/",
    photo: { src: "/img/branches/chirchik.jpg", width: 640, height: 480 },
    postalRegion: "Tashkent Region",
  },
];

export const clinic = {
  /** Final brand spelling is in docs/TO-CONFIRM.md */
  brand: "LOR PLUS",
  brandTag: "24/7",
  networkName: { ru: "Сеть ЛОР-клиник LOR PLUS", uz: "LOR PLUS LOR-klinikalar tarmogʻi" },
  experienceYears: 15,
  branchCount: branches.length,
  country: ADDR_COUNTRY,
  telegram: {
    username: "LOR_PLUS_24_bot",
    url: "https://t.me/LOR_PLUS_24_bot",
  },
  instagram: {
    handle: "lor_plus_service",
    url: "https://www.instagram.com/lor_plus_service/",
  },
  /** Only the Yunusabad Google profile is known */
  google: {
    rating: 4.2,
    reviews: 40,
    mapsUrl: "https://maps.app.goo.gl/Swo9VFZ9QzLjfPqT8",
  },
  /** Unknown — shown as [УТОЧНИТЬ] */
  legalName: null as string | null,
  license: null as string | null,
} as const;

export function getBranch(id: BranchId): Branch {
  const b = branches.find((x) => x.id === id);
  if (!b) throw new Error(`Unknown branch ${id}`);
  return b;
}

export function fullAddress(b: Branch, locale: Locale): string {
  return locale === "ru" ? `г. ${b.city.ru}, ${b.street.ru}` : `${b.city.uz} sh., ${b.street.uz}`;
}

/** Telegram deep link with a start parameter: site_<page> (only [A-Za-z0-9_-], max 64) */
export function botUrl(page: string): string {
  const safe = `site_${page}`.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64);
  return `${clinic.telegram.url}?start=${safe}`;
}

export function googleRouteUrl(b: Branch): string {
  const dest = b.geo ? `${b.geo.lat},${b.geo.lng}` : `LOR PLUS, ${b.street.ru}, ${b.city.ru}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
}

export function yandexRouteUrl(b: Branch): string {
  if (b.geo) return `https://yandex.uz/maps/?rtext=~${b.geo.lat},${b.geo.lng}&rtt=auto`;
  return `https://yandex.uz/maps/?text=${encodeURIComponent(`${b.city.ru}, ${b.street.ru}`)}`;
}

export function mapEmbedUrl(b: Branch): string {
  const q = b.geo ? `${b.geo.lat},${b.geo.lng}` : `${b.city.ru}, ${b.street.ru}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
}
