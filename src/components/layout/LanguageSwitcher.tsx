"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { localeTags, type Locale } from "@/i18n/locales";
import { translatePath } from "@/i18n/routes";
import { cn } from "@/lib/cn";

/** Links to the same page in the other language (slugs are translated). */
export function LanguageSwitcher({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("common");
  const pathname = usePathname() || "/";
  const target: Locale = locale === "ru" ? "uz" : "ru";
  return (
    <nav aria-label={t("language")} className={cn("flex items-center", className)}>
      <span
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-l-full border px-3 text-sm font-semibold",
          onDark ? "border-white/30 bg-white text-night" : "border-brand-600 bg-brand-600 text-white",
        )}
        aria-current="true"
      >
        {locale.toUpperCase()}
      </span>
      <Link
        href={translatePath(pathname, target)}
        hrefLang={localeTags[target].hreflang}
        lang={localeTags[target].lang}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-r-full border border-l-0 px-3 text-sm font-semibold",
          onDark ? "border-white/30 text-white hover:bg-white/10" : "border-line text-ink hover:bg-brand-50",
        )}
        title={t("switchTo")}
      >
        {/* visible code stays part of the accessible name (WCAG 2.5.3): "UZ Oʻzbekcha" */}
        {target.toUpperCase()}
        <span className="sr-only"> {t("switchTo")}</span>
      </Link>
    </nav>
  );
}
