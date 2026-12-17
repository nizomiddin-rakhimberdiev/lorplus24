import { Clock, Send } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { botUrl } from "@/config/clinic";
import type { Locale } from "@/i18n/locales";
import { BookButton, CallButton } from "@/components/lead/ActionButtons";
import type { LeadDefaults } from "@/components/lead/LeadForm";
import { Badge247 } from "@/components/ui/Badge";

/** Sticky desktop side card: one-click booking / call / Telegram on long pages. */
export async function AsideActions({ locale, defaults, pageKey, title }: { locale: Locale; defaults?: LeadDefaults; pageKey: string; title?: string }) {
  const t = await getTranslations({ locale, namespace: "common" });
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-white p-5 shadow-[var(--shadow-card)]">
      <p className="flex items-center gap-2 text-[0.875rem] font-semibold">
        <Clock aria-hidden className="size-4 text-brand-600" /> {t("open247short")} <Badge247 />
      </p>
      {title ? <p className="mt-3 text-lg font-semibold">{title}</p> : null}
      <div className="mt-4 grid gap-2">
        <BookButton defaults={defaults} size="lg" testId="aside-book">
          {t("book")}
        </BookButton>
        <CallButton variant="secondary">{t("call")}</CallButton>
        <a
          href={botUrl(pageKey)}
          target="_blank"
          rel="noopener noreferrer"
          data-event="telegram_click"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] font-semibold text-brand-600 hover:bg-brand-50"
        >
          <Send aria-hidden className="size-4" /> {t("telegramBot")}
        </a>
      </div>
    </div>
  );
}
