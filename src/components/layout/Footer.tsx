import { Clock, MapPin, Phone, Send } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { branches, botUrl, clinic, isDemo } from "@/config/clinic";
import type { Locale } from "@/i18n/locales";
import { branchHref, href } from "@/i18n/routes";
import { Badge247 } from "@/components/ui/Badge";
import { ToConfirm } from "@/components/ToConfirm";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export async function Footer({ locale, pageKey }: { locale: Locale; pageKey: string }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const year = new Date().getFullYear();
  const chirchikIg = branches.find((b) => b.id === "chirchik")?.instagram;

  return (
    <footer className="mt-auto bg-night text-night-muted">
      <div className="container-x grid gap-10 py-12 lg:grid-cols-[1.1fr_2fr] lg:py-16">
        <div>
          <p className="flex items-center gap-2 text-xl font-semibold text-white">
            LOR PLUS <Badge247 />
          </p>
          <p className="mt-3 max-w-sm">{t("about")}</p>
          <p className="mt-4 flex items-center gap-2 text-white">
            <Clock aria-hidden className="size-4 text-brand-300" />
            {tc("hoursValue")}
          </p>
          <div className="mt-6">
            <p className="text-sm font-semibold text-white">{t("social")}</p>
            <ul className="mt-2 space-y-1">
              <li>
                <a href={clinic.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                  <InstagramIcon className="size-5" /> @{clinic.instagram.handle}
                </a>
              </li>
              {chirchikIg ? (
                <li>
                  <a href={chirchikIg} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                    <InstagramIcon className="size-5" /> @lor24_7chirchik
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={botUrl(`footer_${pageKey}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="telegram_click"
                  className="inline-flex min-h-11 items-center gap-2 hover:text-white"
                >
                  <Send aria-hidden className="size-5" /> @{clinic.telegram.username}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* NAP — identical everywhere, sourced from src/config/clinic.ts */}
        <ul className="grid gap-8 sm:grid-cols-3">
          {branches.map((b) => (
            <li key={b.id}>
              <Link href={branchHref(locale, b.id)} className="inline-flex min-h-11 items-center font-semibold text-white hover:underline">
                LOR PLUS · {b.short[locale]}
              </Link>
              <p className="mt-2 flex gap-2">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" />
                <span>
                  {b.city[locale]}, {b.street[locale]}
                </span>
              </p>
              <a
                href={`tel:${b.phone.e164}`}
                data-event="call_click"
                data-branch={b.id}
                className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-white tabular-nums hover:underline"
              >
                <Phone aria-hidden className="size-4 text-brand-300" />
                {b.phone.display}
              </a>
              <p className="text-sm">24/7</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x grid gap-6 py-8 text-sm lg:grid-cols-2">
          <nav aria-label={tc("menu")}>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {(
                [
                  ["/uslugi", "services"],
                  ["/detskiy-lor", "kids"],
                  ["/vrachi", "doctors"],
                  ["/kliniki", "clinics"],
                  ["/ceny", "prices"],
                  ["/stati", "articles"],
                  ["/kontakty", "contacts"],
                  ["/privacy", "privacy"],
                ] as const
              ).map(([k, label]) => (
                <li key={k}>
                  <Link href={href(locale, k)} className="inline-flex min-h-11 min-w-11 items-center hover:text-white">
                    {tn(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-1 lg:text-right">
            <p>
              {t("license")}: {clinic.license ?? <ToConfirm note="номер и дата лицензии" />}
            </p>
            <p>
              {t("legal")}: {clinic.legalName ?? <ToConfirm note="юридическое лицо" />}
            </p>
            <p>{t("disclaimer")}</p>
            <p>{t("rights", { year })}</p>
            {isDemo ? <p className="text-night-muted/80">{tc("demoBanner")}</p> : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
