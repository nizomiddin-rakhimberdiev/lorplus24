/**
 * ONE schema for the lead form — used by react-hook-form on the client
 * and re-checked in app/api/lead/route.ts on the server.
 * Error messages are i18n keys (messages.*.lead.errors.<key>).
 */
import { z } from "zod";
import { locales } from "@/i18n/locales";
import { LEAD_BRANCHES, TOPICS, WHEN } from "./options";
import { isValidUzPhone } from "./phone";

export const MIN_FILL_MS = 3000;

export const leadFieldsSchema = z.object({
  name: z.string().trim().min(2, { error: "name_short" }).max(50, { error: "name_long" }),
  phone: z.string().refine(isValidUzPhone, { error: "phone_invalid" }),
  branch: z.enum(LEAD_BRANCHES, { error: "branch_required" }),
  topic: z.union([z.enum(TOPICS), z.literal("")]).optional(),
  when: z.enum(WHEN, { error: "when_required" }),
  forChild: z.boolean(),
  comment: z.string().trim().max(300, { error: "comment_long" }).optional(),
  consent: z.literal(true, { error: "consent_required" }),
});

export const leadMetaSchema = z.object({
  /** honeypot: must stay empty */
  website: z.string().max(500).optional(),
  /** ms between form render and submit, measured on the client */
  elapsedMs: z.number().int().nonnegative(),
  page: z.string().max(500),
  locale: z.enum(locales),
  utm: z.record(z.string().max(40), z.string().max(150)).optional(),
});

export const leadRequestSchema = leadFieldsSchema.extend(leadMetaSchema.shape);

export type LeadFormInput = z.input<typeof leadFieldsSchema>;
export type LeadFields = z.output<typeof leadFieldsSchema>;
export type LeadRequest = z.output<typeof leadRequestSchema>;

export type LeadErrorCode =
  | "bad_request"
  | "validation"
  | "spam"
  | "rate_limited"
  | "not_configured"
  | "telegram_failed";

export type LeadResponse = { ok: true; demo?: boolean } | { ok: false; error: LeadErrorCode };
