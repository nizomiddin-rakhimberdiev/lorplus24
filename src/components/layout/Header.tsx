import { getTranslations } from "next-intl/server";
import { branches } from "@/config/clinic";
import type { Locale } from "@/i18n/locales";
import { href } from "@/i18n/routes";
import { HeaderShell } from "./HeaderShell";
import { Logo } from "./Logo";

export async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const nav = [
    { href: href(locale, "/uslugi"), label: t("services") },
    { href: href(locale, "/detskiy-lor"), label: t("kids") },
    { href: href(locale, "/vrachi"), label: t("doctors") },
    { href: href(locale, "/kliniki"), label: t("clinics") },
    { href: href(locale, "/ceny"), label: t("prices") },
    { href: href(locale, "/stati"), label: t("articles") },
  ];
  const menuNav = [...nav, { href: href(locale, "/kontakty"), label: t("contacts") }];
  const phones = branches.map((b) => ({
    label: b.short[locale],
    e164: b.phone.e164,
    display: b.phone.display,
    branch: b.id,
  }));
  return (
    <HeaderShell
      logo={<Logo homeHref={href(locale, "/")} label={`LOR PLUS — ${tc("home")}`} />}
      nav={nav}
      menuNav={menuNav}
      phones={phones}
    />
  );
}
