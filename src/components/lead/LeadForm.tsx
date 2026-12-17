"use client";

import { AlertTriangle, CheckCircle2, Loader2, Phone, Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm, useWatch, type Resolver } from "react-hook-form";
import { branches, botUrl, getBranch, isDemo } from "@/config/clinic";
import type { Locale } from "@/i18n/locales";
import { href } from "@/i18n/routes";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import {
  LEAD_BRANCHES,
  SERVICE_TOPICS,
  SYMPTOM_TOPICS,
  WHEN,
  branchLabels,
  topicLabels,
  whenLabels,
  type LeadBranch,
  type Topic,
} from "@/lib/lead/options";
import { formatPhoneMask } from "@/lib/lead/phone";
import type { LeadErrorCode, LeadFields, LeadFormInput, LeadResponse } from "@/lib/lead/schema";

export type LeadDefaults = { branch?: LeadBranch; topic?: Topic; forChild?: boolean };

type Status =
  | { s: "idle" }
  | { s: "sending" }
  | { s: "success"; demo: boolean; branch: LeadBranch }
  | { s: "error"; code: LeadErrorCode | "network" };

const field =
  "block w-full rounded-xl border border-line bg-white px-4 text-ink placeholder:text-ink-muted/70 transition-colors hover:border-brand-300 focus:border-brand-500 focus:outline-none focus:ring-3 focus:ring-brand-100 aria-[invalid=true]:border-accent-600";

/**
 * zod + resolver are loaded on first validation, not with the page: keeps ~20 KB gz off the
 * critical path. The same schema still validates on the server (/api/lead).
 */
const lazyResolver: Resolver<LeadFormInput, unknown, LeadFields> = async (values, context, options) => {
  const [{ zodResolver }, { leadFieldsSchema }] = await Promise.all([
    import("@hookform/resolvers/zod"),
    import("@/lib/lead/schema"),
  ]);
  return zodResolver(leadFieldsSchema)(values, context, options);
};

export function LeadForm({
  idPrefix,
  defaults = {},
  compact = false,
}: {
  idPrefix: string;
  defaults?: LeadDefaults;
  compact?: boolean;
}) {
  const t = useTranslations("lead");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;
  const [status, setStatus] = useState<Status>({ s: "idle" });
  const mountedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  const {
    register,
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<LeadFormInput, unknown, LeadFields>({
    resolver: lazyResolver,
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      branch: (defaults.branch ?? "") as LeadBranch,
      topic: defaults.topic ?? "",
      when: "now",
      forChild: defaults.forChild ?? false,
      comment: "",
      consent: false as unknown as true,
    },
  });

  const comment = useWatch({ control, name: "comment" }) ?? "";
  const id = (name: string) => `${idPrefix}-${name}`;
  const err = (name: keyof LeadFormInput) => {
    const m = errors[name]?.message;
    return m ? t(`errors.${m}` as "errors.name_short") : null;
  };
  const describedBy = (name: keyof LeadFormInput, extra?: string) =>
    [errors[name] ? id(`${name}-err`) : null, extra].filter(Boolean).join(" ") || undefined;

  async function onSubmit(values: LeadFields) {
    setStatus({ s: "sending" });
    const payload = {
      ...values,
      website: honeypot.current?.value ?? "",
      elapsedMs: Math.round(performance.now() - mountedAt.current),
      page: window.location.pathname + window.location.search,
      locale,
      utm: (await import("@/lib/utm")).readUtm(),
    };
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({ ok: false, error: "telegram_failed" }))) as LeadResponse;
      if (data.ok) {
        track("lead_submit", { branch: values.branch, service: values.topic || "none", locale });
        setStatus({ s: "success", demo: Boolean(data.demo), branch: values.branch });
      } else {
        track("lead_error", { code: data.error, branch: values.branch });
        setStatus({ s: "error", code: data.error });
      }
    } catch {
      track("lead_error", { code: "network", branch: values.branch });
      setStatus({ s: "error", code: "network" });
    }
  }

  const sending = status.s === "sending";

  if (status.s === "success") {
    const b = status.branch !== "unknown" ? getBranch(status.branch) : null;
    return (
      <div role="status" aria-live="polite" className="py-2 text-center" data-testid="lead-success">
        <CheckCircle2 aria-hidden className="mx-auto size-12 text-ok" />
        <p className="mt-3 text-xl font-semibold">{t("successTitle")}</p>
        <p className="mt-1 text-ink-muted">
          {t("successText")}{" "}
          {isDemo ? (
            <mark title={tc("tbcHint")} className="rounded bg-tbc-bg px-1.5 py-0.5 text-[0.8125rem] font-semibold text-tbc-fg">
              {tc("tbc")}
            </mark>
          ) : null}
        </p>
        {status.demo ? (
          <p className="mt-3 rounded-xl bg-tbc-bg px-3 py-2 text-[0.875rem] text-tbc-fg">{t("successDemo")}</p>
        ) : null}
        <FallbackActions branch={b?.id} locale={locale} />
        <button
          type="button"
          className="mt-3 min-h-11 text-[0.9375rem] text-brand-600 underline underline-offset-4"
          onClick={() => {
            reset();
            mountedAt.current = performance.now();
            setStatus({ s: "idle" });
          }}
        >
          {t("newRequest")}
        </button>
      </div>
    );
  }

  const errorCode = status.s === "error" ? status.code : null;
  const errorText =
    errorCode === "spam" || errorCode === "rate_limited" || errorCode === "network"
      ? t(`errors.${errorCode}`)
      : errorCode
        ? t("errors.generic")
        : null;

  return (
    <form
      noValidate
      onSubmit={(e) => void handleSubmit(onSubmit)(e)}
      className="space-y-4"
      aria-busy={sending}
      data-testid={`lead-form-${idPrefix}`}
    >
      {errorCode ? (
        <div role="alert" className="rounded-2xl border border-accent-600/30 bg-accent-50 p-4" data-testid="lead-error">
          <p className="flex items-center gap-2 font-semibold text-accent-600">
            <AlertTriangle aria-hidden className="size-5" />
            {t("errorTitle")}
          </p>
          <p className="mt-1 text-[0.9375rem]">
            {errorText} {t("errorText")}
          </p>
          <FallbackActions branch={getValues("branch") as LeadBranch} locale={locale} />
        </div>
      ) : null}

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={id("name")} className="mb-1.5 block text-[0.9375rem] font-semibold">
            {t("name")} <Req label={t("required")} />
          </label>
          <input
            id={id("name")}
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            placeholder={t("namePh")}
            maxLength={50}
            className={cn(field, "min-h-12")}
            aria-invalid={Boolean(errors.name)}
            aria-required
            aria-describedby={describedBy("name")}
            {...register("name")}
          />
          <FieldError id={id("name-err")} text={err("name")} />
        </div>

        <div>
          <label htmlFor={id("phone")} className="mb-1.5 block text-[0.9375rem] font-semibold">
            {t("phone")} <Req label={t("required")} />
          </label>
          <Controller
            control={control}
            name="phone"
            render={({ field: f }) => (
              <input
                id={id("phone")}
                ref={f.ref}
                name={f.name}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                placeholder="+998 (__) ___-__-__"
                className={cn(field, "min-h-12 tabular-nums")}
                aria-invalid={Boolean(errors.phone)}
                aria-required
                aria-describedby={describedBy("phone")}
                value={f.value}
                onBlur={f.onBlur}
                onFocus={() => {
                  if (!f.value) f.onChange("+998 (");
                }}
                onChange={(e) => {
                  const raw = e.target.value;
                  // let the user erase the prefix completely
                  f.onChange(raw.replace(/\D/g, "").length <= 3 && raw.length < 6 ? "" : formatPhoneMask(raw));
                }}
              />
            )}
          />
          <FieldError id={id("phone-err")} text={err("phone")} />
        </div>
      </div>

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={id("branch")} className="mb-1.5 block text-[0.9375rem] font-semibold">
            {t("branch")} <Req label={t("required")} />
          </label>
          <select
            id={id("branch")}
            className={cn(field, "min-h-12 appearance-none bg-[length:1.25rem] bg-[right_0.85rem_center] bg-no-repeat pr-10")}
            style={{ backgroundImage: chevron }}
            aria-invalid={Boolean(errors.branch)}
            aria-required
            aria-describedby={describedBy("branch")}
            {...register("branch")}
          >
            <option value="" disabled>
              {t("branchPh")}
            </option>
            {LEAD_BRANCHES.map((b) => (
              <option key={b} value={b}>
                {branchLabels[b][locale]}
              </option>
            ))}
          </select>
          <FieldError id={id("branch-err")} text={err("branch")} />
        </div>

        <div>
          <label htmlFor={id("topic")} className="mb-1.5 block text-[0.9375rem] font-semibold">
            {t("topic")}
          </label>
          <select
            id={id("topic")}
            className={cn(field, "min-h-12 appearance-none bg-[length:1.25rem] bg-[right_0.85rem_center] bg-no-repeat pr-10")}
            style={{ backgroundImage: chevron }}
            {...register("topic")}
          >
            <option value="">{t("topicPh")}</option>
            <optgroup label={t("topicSymptoms")}>
              {SYMPTOM_TOPICS.map((s) => (
                <option key={s} value={s}>
                  {topicLabels[s][locale]}
                </option>
              ))}
            </optgroup>
            <optgroup label={t("topicServices")}>
              {SERVICE_TOPICS.map((s) => (
                <option key={s} value={s}>
                  {topicLabels[s][locale]}
                </option>
              ))}
            </optgroup>
            <option value="other">{topicLabels.other[locale]}</option>
          </select>
        </div>
      </div>

      <fieldset aria-describedby={describedBy("when")}>
        <legend className="mb-1.5 text-[0.9375rem] font-semibold">{t("when")}</legend>
        <div className="flex flex-wrap gap-2">
          {WHEN.map((w) => (
            <label key={w} className="relative">
              <input type="radio" value={w} className="peer sr-only" {...register("when")} />
              <span className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line bg-white px-4 text-[0.9375rem] font-medium transition-colors peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:border-brand-300">
                {whenLabels[w][locale]}
              </span>
            </label>
          ))}
        </div>
        <FieldError id={id("when-err")} text={err("when")} />
      </fieldset>

      <label className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-xl bg-warm px-4 py-2">
        <span className="font-medium">👶 {t("forChild")}</span>
        <input type="checkbox" role="switch" className="peer sr-only" {...register("forChild")} />
        <span
          aria-hidden
          className="relative h-7 w-12 shrink-0 rounded-full bg-[#c5d2dd] transition-colors peer-checked:bg-brand-600 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
        />
      </label>

      <div>
        <div className="mb-1.5 flex items-baseline justify-between gap-2">
          <label htmlFor={id("comment")} className="text-[0.9375rem] font-semibold">
            {t("comment")}
          </label>
          <span className="text-[0.8125rem] text-ink-muted tabular-nums" aria-hidden>
            {comment.length}/300
          </span>
        </div>
        <textarea
          id={id("comment")}
          rows={compact ? 2 : 3}
          maxLength={300}
          placeholder={t("commentPh")}
          className={cn(field, "resize-y py-3")}
          aria-invalid={Boolean(errors.comment)}
          aria-describedby={describedBy("comment")}
          {...register("comment")}
        />
        <FieldError id={id("comment-err")} text={err("comment")} />
      </div>

      {/* Honeypot: invisible to people, attractive to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>{t("honeypot")}</label>
        <input ref={honeypot} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-snug">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-brand-600"
            aria-invalid={Boolean(errors.consent)}
            aria-required
            aria-describedby={describedBy("consent")}
            {...register("consent")}
          />
          <span>
            {t.rich("consent", {
              link: (chunks) => (
                <a href={href(locale, "/privacy")} target="_blank" className="link">
                  {chunks}
                </a>
              ),
            })}
          </span>
        </label>
        <FieldError id={id("consent-err")} text={err("consent")} />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-brand-600 px-6 text-[1.0625rem] font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? (
          <>
            <Loader2 aria-hidden className="size-5 animate-spin" />
            {t("sending")}
          </>
        ) : (
          t("submit")
        )}
      </button>
    </form>
  );
}

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230071ae' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

function Req({ label }: { label: string }) {
  return (
    <span className="text-accent-600">
      <span aria-hidden>*</span>
      <span className="sr-only">({label})</span>
    </span>
  );
}

function FieldError({ id, text }: { id: string; text: string | null }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1.5 text-[0.875rem] font-medium text-accent-600">
      {text}
    </p>
  );
}

/** Call + Telegram buttons shown after success and as a fallback on error. */
function FallbackActions({ branch, locale }: { branch?: LeadBranch | ""; locale: Locale }) {
  const tc = useTranslations("common");
  const chosen = branch && branch !== "unknown" ? getBranch(branch) : null;
  const list = chosen ? [chosen] : branches;
  return (
    <div className="mt-4 grid gap-2">
      {list.map((b) => (
        <a
          key={b.id}
          href={`tel:${b.phone.e164}`}
          data-event="call_click"
          data-branch={b.id}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-brand-600 px-4 font-semibold text-white hover:bg-brand-700"
        >
          <Phone aria-hidden className="size-4" />
          {chosen ? tc("callNow") : b.short[locale]} · <span className="tabular-nums">{b.phone.display}</span>
        </a>
      ))}
      <a
        href={botUrl("lead_fallback")}
        target="_blank"
        rel="noopener noreferrer"
        data-event="telegram_click"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-line bg-white px-4 font-semibold hover:bg-brand-50"
      >
        <Send aria-hidden className="size-4 text-brand-600" />
        {tc("telegramBot")}
      </a>
    </div>
  );
}
