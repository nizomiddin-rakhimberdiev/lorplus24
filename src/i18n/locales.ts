export const locales = ["ru", "uz"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** BCP-47 tags for <html lang>, hreflang and og:locale */
export const localeTags: Record<Locale, { lang: string; hreflang: string; og: string }> = {
  ru: { lang: "ru", hreflang: "ru", og: "ru_RU" },
  uz: { lang: "uz-Latn", hreflang: "uz", og: "uz_UZ" },
};
