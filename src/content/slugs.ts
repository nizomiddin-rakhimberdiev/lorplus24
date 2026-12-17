/**
 * Slugs for every localized URL. Small on purpose: the language switcher imports
 * it on the client to map a page to its counterpart in the other language.
 */
import type { Locale } from "@/i18n/locales";

type Pair = Record<Locale, string>;

export const serviceSlugs = {
  consultation: { ru: "konsultaciya-lor", uz: "lor-konsultatsiya" },
  endoscopy: { ru: "endoskopiya-lor-organov", uz: "lor-endoskopiya" },
  earwax: { ru: "udalenie-sernoy-probki", uz: "quloq-tiqinini-olish" },
  "nasal-lavage": { ru: "promyvanie-nosa-i-pazuh", uz: "burun-yuvish" },
  nebulizer: { ru: "nebulayzernaya-terapiya", uz: "nebulayzer-terapiya" },
  rhinoplasty: { ru: "rinoplastika", uz: "rinoplastika" },
  // drafts (status "to-confirm")
  sinusitis: { ru: "lechenie-gaymorita", uz: "gaymoritni-davolash" },
  otitis: { ru: "lechenie-otita", uz: "otitni-davolash" },
  adenoids: { ru: "udalenie-adenoidov", uz: "adenoidlarni-olib-tashlash" },
  tonsillitis: { ru: "tonzillit", uz: "tonzillit" },
  septoplasty: { ru: "septoplastika", uz: "septoplastika" },
  snoring: { ru: "lechenie-hrapa", uz: "xurrakni-davolash" },
} satisfies Record<string, Pair>;
export type ServicePageId = keyof typeof serviceSlugs;

export const branchSlugs = {
  yunusabad: { ru: "yunusabad", uz: "yunusobod" },
  mirabad: { ru: "mirabad", uz: "mirobod" },
  chirchik: { ru: "chirchik", uz: "chirchiq" },
} satisfies Record<string, Pair>;
export type BranchId = keyof typeof branchSlugs;
export const branchIds = Object.keys(branchSlugs) as BranchId[];

export const articleSlugs = {
  "cold-drinks": { ru: "deti-i-holodnye-napitki", uz: "bolalar-va-sovuq-ichimliklar" },
  "cotton-swabs": { ru: "pochemu-nelzya-chistit-ushi-vatnymi-palochkami", uz: "quloqni-paxtali-tayoqcha-bilan-tozalash" },
  "night-visit": { ru: "kogda-idti-k-loru-nochyu", uz: "tunda-lor-shifokorga-qachon-borish-kerak" },
} satisfies Record<string, Pair>;
export type ArticleId = keyof typeof articleSlugs;
