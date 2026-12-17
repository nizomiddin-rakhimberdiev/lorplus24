import { ArrowRight, MapPin, Navigation, Phone, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { googleRouteUrl, mapEmbedUrl, yandexRouteUrl, type Branch } from "@/config/clinic";
import type { Locale } from "@/i18n/locales";
import { branchHref } from "@/i18n/routes";
import { BookButton } from "@/components/lead/ActionButtons";
import { MapFacade } from "@/components/MapFacade";
import { Badge247 } from "@/components/ui/Badge";

export async function BranchCard({
  branch: b,
  locale,
  showMap = false,
  headingLevel = 3,
  linkToPage = true,
}: {
  branch: Branch;
  locale: Locale;
  showMap?: boolean;
  headingLevel?: 2 | 3;
  linkToPage?: boolean;
}) {
  const t = await getTranslations({ locale, namespace: "common" });
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
      <div className="relative aspect-[4/3] bg-surface">
        <Image
          src={b.photo.src}
          alt={`${b.name[locale]} LOR PLUS — ${b.city[locale]}, ${b.street[locale]}`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute top-3 right-3">
          <Badge247 />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <H className="text-xl font-semibold tracking-normal">
          {linkToPage ? (
            <Link href={branchHref(locale, b.id)} className="inline-flex min-h-11 items-center hover:text-brand-600 hover:underline">
              {b.name[locale]}
            </Link>
          ) : (
            b.name[locale]
          )}
        </H>
        <p className="mt-2 flex gap-2">
          <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
          <span>
            {b.city[locale]}, {b.street[locale]}
          </span>
        </p>
        <p className="mt-2 text-[0.9375rem] text-ink-muted">
          <span className="font-semibold text-ink">{t("landmark")}:</span> {b.landmark[locale]}
        </p>
        {b.google ? (
          <a
            href={b.googleMapsUrl ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 self-start text-[0.9375rem] text-ink-muted hover:text-brand-600"
          >
            <Star aria-hidden className="size-4 fill-[#f5a524] text-[#f5a524]" />
            {t("rating", { rating: b.google.rating.toString().replace(".", locale === "ru" ? "," : "."), count: b.google.reviews })}
          </a>
        ) : null}

        <a
          href={`tel:${b.phone.e164}`}
          data-event="call_click"
          data-branch={b.id}
          className="mt-3 inline-flex min-h-12 items-center gap-2 self-start rounded-xl text-lg font-semibold text-brand-600 tabular-nums hover:underline"
        >
          <Phone aria-hidden className="size-5" />
          {b.phone.display}
        </a>

        {showMap ? (
          <div className="mt-4">
            <MapFacade src={mapEmbedUrl(b)} title={t("mapTitle", { name: b.name[locale] })} buttonLabel={t("showMap")} />
          </div>
        ) : null}

        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <a
            href={googleRouteUrl(b)}
            target="_blank"
            rel="noopener noreferrer"
            data-event="route_click"
            data-branch={b.id}
            data-provider="google"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-line px-3 text-[0.9375rem] font-semibold hover:border-brand-300 hover:bg-brand-50"
          >
            <Navigation aria-hidden className="size-4 text-brand-600" />
            {t("googleMaps")}
          </a>
          <a
            href={yandexRouteUrl(b)}
            target="_blank"
            rel="noopener noreferrer"
            data-event="route_click"
            data-branch={b.id}
            data-provider="yandex"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-line px-3 text-[0.9375rem] font-semibold hover:border-brand-300 hover:bg-brand-50"
          >
            <Navigation aria-hidden className="size-4 text-brand-600" />
            {t("yandexMaps")}
          </a>
          <BookButton defaults={{ branch: b.id }} className="col-span-2" testId={`book-${b.id}`}>
            {t("bookHere")}
          </BookButton>
          {linkToPage ? (
            <Link
              href={branchHref(locale, b.id)}
              className="col-span-2 inline-flex min-h-11 items-center justify-center gap-1.5 text-[0.9375rem] font-semibold text-brand-600 hover:underline"
            >
              {t("more")} <ArrowRight aria-hidden className="size-4" />
              <span className="sr-only">— {b.name[locale]}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
