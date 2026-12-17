import { ArrowRight, Clock, MapPin, Navigation, Phone, Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { branches, fullAddress, googleRouteUrl, mapEmbedUrl, yandexRouteUrl } from "@/config/clinic";
import { getContent } from "@/content";
import { branchSlugs, type BranchId } from "@/content/slugs";
import { locales, type Locale } from "@/i18n/locales";
import { branchHref, href, serviceHref } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { clinicLd } from "@/lib/seo/schema-org";
import { BranchCard } from "@/components/cards/BranchCard";
import { LeadForm } from "@/components/lead/LeadForm";
import { MapFacade } from "@/components/MapFacade";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Rich } from "@/components/ToConfirm";
import { Badge247 } from "@/components/ui/Badge";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const list = params?.locale ? [params.locale as Locale] : [...locales];
  return list.flatMap((locale) => branches.map((b) => ({ locale, branch: branchSlugs[b.id][locale] })));
}

function find(locale: Locale, slug: string) {
  const id = (Object.keys(branchSlugs) as BranchId[]).find((k) => branchSlugs[k][locale] === slug);
  return id ? branches.find((b) => b.id === id) ?? null : null;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/kliniki/[branch]">): Promise<Metadata> {
  const { locale: l, branch } = await params;
  const locale = l as Locale;
  const b = find(locale, branch);
  if (!b) return {};
  const p = getContent(locale).pages;
  return pageMetadata({
    locale,
    paths: { ru: branchHref("ru", b.id), uz: branchHref("uz", b.id) },
    title: p.branchPages[b.id].metaTitle,
    description: p.branch.metaDescription(b.short[locale], fullAddress(b, locale)),
  });
}

export default async function BranchPage({ params }: PageProps<"/[locale]/kliniki/[branch]">) {
  const { locale: l, branch } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const b = find(locale, branch);
  if (!b) notFound();
  const tc = await getTranslations({ locale, namespace: "common" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tl = await getTranslations({ locale, namespace: "lead" });
  const { pages, services } = getContent(locale);
  const bp = pages.branch;
  const others = branches.filter((x) => x.id !== b.id);
  const svc = services.filter((s) => s.status === "published" && s.page === "service");

  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: tn("clinics"), href: href(locale, "/kliniki") },
          { name: b.name[locale], href: branchHref(locale, b.id) },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={pages.branchPages[b.id].h1}
        answer={bp.answer(b.name[locale], fullAddress(b, locale), b.phone.display)}
      />

      <div className="container-x grid gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-14">
        <div className="min-w-0 space-y-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-surface">
            <Image
              src={b.photo.src}
              alt={`LOR PLUS — ${b.name[locale]}, ${fullAddress(b, locale)}`}
              fill
              priority
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
            <span className="absolute top-3 right-3"><Badge247 /></span>
          </div>
          <p className="-mt-6 text-[0.875rem] text-ink-muted"><Rich text={bp.photoNote} /></p>

          <section aria-labelledby="nap" className="rounded-[var(--radius-card)] border border-line bg-white p-6">
            <h2 id="nap" className="sr-only">{b.name[locale]}</h2>
            <dl className="grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 font-semibold"><MapPin aria-hidden className="size-4 text-brand-600" /> {b.city[locale]}</dt>
                <dd className="mt-1">{b.street[locale]}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-semibold"><Phone aria-hidden className="size-4 text-brand-600" /> {tc("reception")}</dt>
                <dd>
                  <a href={`tel:${b.phone.e164}`} data-event="call_click" data-branch={b.id} className="inline-flex min-h-11 items-center text-lg font-semibold text-brand-600 tabular-nums hover:underline">
                    {b.phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-semibold"><Clock aria-hidden className="size-4 text-brand-600" /> {tc("hours")}</dt>
                <dd className="mt-1">{tc("hoursValue")}</dd>
              </div>
              {b.google ? (
                <div>
                  <dt className="flex items-center gap-2 font-semibold"><Star aria-hidden className="size-4 fill-[#f5a524] text-[#f5a524]" /> Google</dt>
                  <dd className="mt-1">
                    <a href={b.googleMapsUrl!} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
                      {tc("rating", { rating: b.google.rating.toString().replace(".", locale === "ru" ? "," : "."), count: b.google.reviews })}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section aria-labelledby="how-to-get">
            <h2 id="how-to-get" className="h2">{bp.howTitle}</h2>
            <p className="mt-4 max-w-2xl">{b.landmark[locale]}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <a href={googleRouteUrl(b)} target="_blank" rel="noopener noreferrer" data-event="route_click" data-branch={b.id} data-provider="google" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-brand-600 px-4 font-semibold text-white hover:bg-brand-700">
                <Navigation aria-hidden className="size-4" /> {tc("route")}: {tc("googleMaps")}
              </a>
              <a href={yandexRouteUrl(b)} target="_blank" rel="noopener noreferrer" data-event="route_click" data-branch={b.id} data-provider="yandex" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-line px-4 font-semibold hover:bg-brand-50">
                <Navigation aria-hidden className="size-4 text-brand-600" /> {tc("route")}: {tc("yandexMaps")}
              </a>
            </div>
            <div className="mt-5">
              <MapFacade src={mapEmbedUrl(b)} title={tc("mapTitle", { name: b.name[locale] })} buttonLabel={tc("showMap")} />
            </div>
          </section>

          <section aria-labelledby="branch-services">
            <h2 id="branch-services" className="h2">{bp.servicesTitle}</h2>
            <p className="mt-2 text-ink-muted"><Rich text={bp.servicesNote} /></p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {svc.map((s) => (
                <li key={s.id}>
                  <Link href={serviceHref(locale, s.id as Parameters<typeof serviceHref>[1])} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line px-4 hover:border-brand-300 hover:bg-brand-50">
                    {s.title} <ArrowRight aria-hidden className="size-4 text-brand-600" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href={href(locale, "/detskiy-lor")} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line px-4 hover:border-brand-300 hover:bg-brand-50">
                  {tn("kids")} <ArrowRight aria-hidden className="size-4 text-brand-600" />
                </Link>
              </li>
            </ul>
          </section>
        </div>

        <aside aria-labelledby="branch-form" className="lg:order-none">
          <div className="night-sky rounded-[1.75rem] p-3 sm:p-4 lg:sticky lg:top-24">
            <div className="rounded-[1.25rem] bg-white p-5 sm:p-6">
              <h2 id="branch-form" className="text-xl font-semibold tracking-normal">{bp.formTitle}</h2>
              <p className="mt-1 mb-5 text-[0.9375rem] text-ink-muted">{tl("subtitle")}</p>
              <LeadForm idPrefix="branch" compact defaults={{ branch: b.id }} />
            </div>
          </div>
        </aside>
      </div>

      <section className="section bg-surface" aria-labelledby="other-branches">
        <div className="container-x">
          <h2 id="other-branches" className="h2 mb-8">{bp.otherTitle}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <BranchCard key={o.id} branch={o} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={clinicLd(b, locale)} />
    </>
  );
}
