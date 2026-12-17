import { Home } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { isLocale, type Locale } from "@/i18n/locales";
import { href } from "@/i18n/routes";
import { BookButton, CallButton } from "@/components/lead/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";

export default async function NotFound() {
  const l = await getLocale();
  const locale: Locale = isLocale(l) ? l : "ru";
  const t = await getTranslations({ locale, namespace: "notFound" });
  const tc = await getTranslations({ locale, namespace: "common" });
  return (
    <section className="night-sky text-white">
      <div className="container-x flex min-h-[70vh] flex-col items-start justify-center py-20">
        <p className="text-7xl font-semibold text-brand-300 tabular-nums">404</p>
        <h1 className="h1 mt-4 text-white">{t("title")}</h1>
        <p className="mt-4 max-w-xl text-night-muted">{t("text")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CallButton variant="onDark" size="lg">{tc("call")}</CallButton>
          <BookButton size="lg">{tc("book")}</BookButton>
          <ButtonLink href={href(locale, "/")} variant="outlineOnDark" size="lg">
            <Home aria-hidden className="size-4" /> {t("home")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
