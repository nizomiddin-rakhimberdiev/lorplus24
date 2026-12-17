"use client";

import { MapPin, Phone, Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { branches, botUrl, googleRouteUrl, yandexRouteUrl } from "@/config/clinic";
import type { Locale } from "@/i18n/locales";
import { captureUtm } from "@/lib/utm";
import { Sheet } from "@/components/ui/Sheet";
import { LeadForm, type LeadDefaults } from "./LeadForm";

type Ctx = {
  openLead: (defaults?: LeadDefaults) => void;
  openCall: () => void;
  openRoute: () => void;
};

const ActionsContext = createContext<Ctx | null>(null);

export function useActions(): Ctx {
  const ctx = useContext(ActionsContext);
  if (!ctx) throw new Error("useActions must be used inside <ActionsProvider>");
  return ctx;
}

type Open = { kind: "lead"; defaults: LeadDefaults } | { kind: "call" } | { kind: "route" } | null;

/** Global sheets: lead form (modal / bottom-sheet), call (3 branch phones), route (3 branches). */
export function ActionsProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Open>(null);
  const [leadDefaults, setLeadDefaults] = useState<LeadDefaults>({});
  const t = useTranslations();
  const locale = useLocale() as Locale;

  useEffect(() => {
    captureUtm();
  }, []);

  const openLead = useCallback((defaults: LeadDefaults = {}) => {
    setLeadDefaults(defaults);
    setOpen({ kind: "lead", defaults });
  }, []);
  const openCall = useCallback(() => setOpen({ kind: "call" }), []);
  const openRoute = useCallback(() => setOpen({ kind: "route" }), []);
  const close = useCallback(() => setOpen(null), []);
  const value = useMemo(() => ({ openLead, openCall, openRoute }), [openLead, openCall, openRoute]);

  return (
    <ActionsContext.Provider value={value}>
      {children}

      <Sheet
        open={open?.kind === "lead"}
        onClose={close}
        title={t("lead.dialogTitle")}
        closeLabel={t("common.close")}
        testId="lead-dialog"
      >
        <div className="px-5 pt-4 pb-6">
          <LeadForm idPrefix="dlg" defaults={leadDefaults} />
        </div>
      </Sheet>

      <Sheet
        open={open?.kind === "call"}
        onClose={close}
        title={t("sticky.callTitle")}
        closeLabel={t("common.close")}
        testId="call-sheet"
      >
        <div className="px-5 pt-3 pb-6">
          <p className="mb-3 text-[0.9375rem] text-ink-muted">{t("common.chooseBranch")}</p>
          <ul className="space-y-2">
            {branches.map((b) => (
              <li key={b.id}>
                <a
                  href={`tel:${b.phone.e164}`}
                  data-event="call_click"
                  data-branch={b.id}
                  className="flex min-h-16 items-center gap-4 rounded-2xl border border-line px-4 py-3 hover:border-brand-300 hover:bg-brand-50"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                    <Phone aria-hidden className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold">{b.short[locale]}</span>
                    <span className="text-ink-muted tabular-nums">{b.phone.display}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={botUrl("call_sheet")}
            target="_blank"
            rel="noopener noreferrer"
            data-event="telegram_click"
            className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] text-brand-600 hover:bg-brand-50"
          >
            <Send aria-hidden className="size-4" />
            {t("common.telegramBot")}
          </a>
        </div>
      </Sheet>

      <Sheet
        open={open?.kind === "route"}
        onClose={close}
        title={t("sticky.routeTitle")}
        closeLabel={t("common.close")}
        testId="route-sheet"
      >
        <ul className="space-y-3 px-5 pt-3 pb-6">
          {branches.map((b) => (
            <li key={b.id} className="rounded-2xl border border-line p-4">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin aria-hidden className="size-4 text-brand-600" />
                {b.name[locale]}
              </p>
              <p className="mt-1 text-[0.9375rem] text-ink-muted">
                {b.city[locale]}, {b.street[locale]}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={googleRouteUrl(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="route_click"
                  data-branch={b.id}
                  data-provider="google"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-600 px-3 text-[0.9375rem] font-semibold text-white"
                >
                  {t("common.googleMaps")}
                </a>
                <a
                  href={yandexRouteUrl(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="route_click"
                  data-branch={b.id}
                  data-provider="yandex"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-3 text-[0.9375rem] font-semibold"
                >
                  {t("common.yandexMaps")}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Sheet>
    </ActionsContext.Provider>
  );
}
