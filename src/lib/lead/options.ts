/**
 * Lead form option values. Shared by client (labels) and server (Telegram message, always in Russian).
 * Keep this file tiny: it is bundled into the form.
 */
import type { Locale } from "@/i18n/locales";

type L = Record<Locale, string>;

export const LEAD_BRANCHES = ["yunusabad", "mirabad", "chirchik", "unknown"] as const;
export type LeadBranch = (typeof LEAD_BRANCHES)[number];

export const branchLabels: Record<LeadBranch, L> = {
  yunusabad: { ru: "Юнусабад", uz: "Yunusobod" },
  mirabad: { ru: "Мирабад", uz: "Mirobod" },
  chirchik: { ru: "Чирчик", uz: "Chirchiq" },
  unknown: { ru: "Не знаю, подскажите", uz: "Bilmayman, maslahat bering" },
};

export const SYMPTOM_TOPICS = [
  "blocked-nose",
  "ear-pain",
  "sore-throat",
  "child-snoring",
  "hearing-loss",
  "earwax-plug",
] as const;

export const SERVICE_TOPICS = [
  "consultation",
  "endoscopy",
  "earwax",
  "nasal-lavage",
  "nebulizer",
  "injections",
  "kids",
  "surgery",
  "rhinoplasty",
] as const;

export const TOPICS = [...SYMPTOM_TOPICS, ...SERVICE_TOPICS, "other"] as const;
export type Topic = (typeof TOPICS)[number];
export type SymptomTopic = (typeof SYMPTOM_TOPICS)[number];
export type ServiceTopic = (typeof SERVICE_TOPICS)[number];

export const topicLabels: Record<Topic, L> = {
  "blocked-nose": { ru: "Заложен нос", uz: "Burun bitib qolgan" },
  "ear-pain": { ru: "Болит ухо", uz: "Quloq ogʻriyapti" },
  "sore-throat": { ru: "Болит горло", uz: "Tomoq ogʻriyapti" },
  "child-snoring": { ru: "Храп у ребёнка", uz: "Bola xurrak otadi" },
  "hearing-loss": { ru: "Снизился слух", uz: "Eshitish pasaydi" },
  "earwax-plug": { ru: "Серная пробка", uz: "Quloqda oltingugurt tiqini" },
  consultation: { ru: "ЛОР-консультация", uz: "LOR maslahati" },
  endoscopy: { ru: "Эндоскопия ЛОР-органов", uz: "LOR aʼzolari endoskopiyasi" },
  earwax: { ru: "Промывание уха, удаление серной пробки", uz: "Quloqni yuvish, tiqinni olib tashlash" },
  "nasal-lavage": { ru: "Промывание носа и пазух", uz: "Burun va boʻshliqlarni yuvish" },
  nebulizer: { ru: "Небулайзерная терапия", uz: "Nebulayzer terapiyasi" },
  injections: { ru: "Введение препаратов, снятие отёка", uz: "Dori yuborish, shishni qaytarish" },
  kids: { ru: "Детский ЛОР", uz: "Bolalar LOR shifokori" },
  surgery: { ru: "Операция", uz: "Operatsiya" },
  rhinoplasty: { ru: "Ринопластика", uz: "Rinoplastika" },
  other: { ru: "Другое / не знаю", uz: "Boshqa / bilmayman" },
};

export const WHEN = ["now", "today", "tomorrow", "other"] as const;
export type When = (typeof WHEN)[number];
export const whenLabels: Record<When, L> = {
  now: { ru: "Сейчас", uz: "Hozir" },
  today: { ru: "Сегодня", uz: "Bugun" },
  tomorrow: { ru: "Завтра", uz: "Ertaga" },
  other: { ru: "Другое время", uz: "Boshqa vaqt" },
};
