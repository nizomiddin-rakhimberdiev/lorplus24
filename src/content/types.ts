import type { Topic } from "@/lib/lead/options";
import type { ArticleId, BranchId, ServicePageId } from "./slugs";

/**
 * Content conventions:
 * - "[TBC]" or "[TBC: note]" inside any string renders as the [УТОЧНИТЬ] badge (see components/ToConfirm.tsx)
 *   and must be listed in docs/TO-CONFIRM.md.
 * - Facts only from the client brief. No prices, guarantees, statistics or invented reviews.
 */

export type IconKey =
  | "stethoscope"
  | "scan"
  | "ear"
  | "droplets"
  | "wind"
  | "syringe"
  | "baby"
  | "scalpel"
  | "nose"
  | "throat"
  | "moon"
  | "hearing";

export type QA = { q: string; a: string };
export type Step = { title: string; text: string };

export type ServiceCardId = ServicePageId | "kids" | "injections" | "surgery";

export type Service = {
  id: ServiceCardId;
  status: "published" | "to-confirm";
  /** where the card links: its own page, the kids landing, or nowhere (opens the form) */
  page: "service" | "kids" | null;
  icon: IconKey;
  topic: Topic;
  title: string;
  short: string;
  // full page fields (service pages only)
  h1?: string;
  metaTitle?: string;
  metaDescription?: string;
  /** 2–3 sentence direct answer at the top (quotable by AI search) */
  answer?: string;
  when?: string[];
  steps?: Step[];
  facts?: { prep: string; duration: string; after: string };
  kids?: string;
  price?: string;
  faq?: QA[];
  related?: ServicePageId[];
};

export type Symptom = {
  topic: Topic;
  icon: IconKey;
  title: string;
  text: string;
  link: { type: "service"; id: ServicePageId } | { type: "kids" };
};

export type Doctor = {
  id: string;
  photo: string;
  name: string;
  /** e.g. "Врач высшей категории" */
  category: string;
  degree?: string;
  /** shown as [УТОЧНИТЬ] next to the title */
  tbc?: string;
  branches?: BranchId[];
};

export type Article = {
  id: ArticleId;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  /** ISO date of the last review */
  updated: string;
  readMinutes: number;
  related: ServicePageId | "kids";
  /** simple block list: paragraphs, h2 headings, bullet lists, notes */
  body: Array<{ p: string } | { h2: string } | { ul: string[] } | { note: string }>;
};
