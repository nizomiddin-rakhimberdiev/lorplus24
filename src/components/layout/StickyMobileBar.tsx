"use client";

import { CalendarCheck, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useActions } from "@/components/lead/ActionsProvider";

/** Mobile-only bottom bar: call (3 phones) | book (form) | route (3 branches). */
export function StickyMobileBar() {
  const t = useTranslations("sticky");
  const { openCall, openLead, openRoute } = useActions();
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[0.8125rem] font-semibold";
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur-md pb-safe md:hidden"
      data-testid="sticky-bar"
    >
      <div className="flex items-stretch gap-1 px-2 py-1.5">
        <button type="button" className={`${item} rounded-xl text-ink`} onClick={openCall} data-testid="sticky-call">
          <Phone aria-hidden className="size-5 text-brand-600" />
          {t("call")}
        </button>
        <button
          type="button"
          className={`${item} rounded-xl bg-brand-600 text-white`}
          onClick={() => openLead()}
          data-testid="sticky-book"
        >
          <CalendarCheck aria-hidden className="size-5" />
          {t("book")}
        </button>
        <button type="button" className={`${item} rounded-xl text-ink`} onClick={openRoute} data-testid="sticky-route">
          <MapPin aria-hidden className="size-5 text-brand-600" />
          {t("route")}
        </button>
      </div>
    </div>
  );
}
