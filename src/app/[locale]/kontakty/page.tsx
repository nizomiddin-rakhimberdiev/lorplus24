import { Clock, MapPin, Navigation, Phone, Send } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { branches, botUrl, clinic, googleRouteUrl, yandexRouteUrl } from "@/config/clinic";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { branchHref, href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { clinicLd, organizationLd } from "@/lib/seo/schema-org";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[locale]/kontakty">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.contacts;
  return pageMetadata({ locale, paths: { ru: href("ru", "/kontakty"), uz: href("uz", "/kontakty") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function ContactsPage({ params }: PageProps<"/[locale]/kontakty">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const tct = await getTranslations({ locale, namespace: "contacts" });
  const { pages } = getContent(locale);
  const p = pages.contacts;
  const chirchikIg = branches.find((b) => b.id === "chirchik")?.instagram;
  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/kontakty") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
        answer={p.answer}
      />
      <div className="container-x grid gap-6 pb-16 lg:grid-cols-[1fr_1fr_1fr_0.9fr]">
        {branches.map((b) => (
          <section key={b.id} aria-labelledby={`c-${b.id}`} className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-6">
            <h2 id={`c-${b.id}`} className="h3">
              <Link href={branchHref(locale, b.id)} className="hover:text-brand-600 hover:underline">{b.name[locale]}</Link>
            </h2>
            <p className="mt-3 flex gap-2"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" /> {b.city[locale]}, {b.street[locale]}</p>
            <p className="mt-2 text-[0.9375rem] text-ink-muted">{b.landmark[locale]}</p>
            <p className="mt-2 flex items-center gap-2 text-[0.9375rem]"><Clock aria-hidden className="size-4 text-brand-600" /> 24/7</p>
            <a href={`tel:${b.phone.e164}`} data-event="call_click" data-branch={b.id} className="mt-3 inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-brand-600 tabular-nums hover:underline">
              <Phone aria-hidden className="size-5" /> {b.phone.display}
            </a>
            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
              <a href={googleRouteUrl(b)} target="_blank" rel="noopener noreferrer" data-event="route_click" data-branch={b.id} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-line text-[0.9375rem] font-semibold hover:bg-brand-50">
                <Navigation aria-hidden className="size-4 text-brand-600" /> Google
              </a>
              <a href={yandexRouteUrl(b)} target="_blank" rel="noopener noreferrer" data-event="route_click" data-branch={b.id} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-line text-[0.9375rem] font-semibold hover:bg-brand-50">
                <Navigation aria-hidden className="size-4 text-brand-600" /> Yandex
              </a>
            </div>
          </section>
        ))}
        <section aria-labelledby="c-online" className="rounded-[var(--radius-card)] bg-surface p-6">
          <h2 id="c-online" className="h3">{p.onlineTitle}</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={botUrl("contacts")} target="_blank" rel="noopener noreferrer" data-event="telegram_click" className="flex min-h-12 items-center gap-3 rounded-xl bg-white px-4 font-semibold hover:bg-brand-50">
                <Send aria-hidden className="size-5 text-brand-600" />
                <span>{tct("telegram")}<span className="block text-[0.875rem] font-normal text-ink-muted">@{clinic.telegram.username}</span></span>
              </a>
            </li>
            <li>
              <a href={clinic.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-xl bg-white px-4 font-semibold hover:bg-brand-50">
                <span aria-hidden className="text-brand-600">◎</span>
                <span>{tct("instagram")}<span className="block text-[0.875rem] font-normal text-ink-muted">@{clinic.instagram.handle}</span></span>
              </a>
            </li>
            {chirchikIg ? (
              <li>
                <a href={chirchikIg} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-xl bg-white px-4 font-semibold hover:bg-brand-50">
                  <span aria-hidden className="text-brand-600">◎</span>
                  <span>{tct("instagram")} · {branches[2].short[locale]}<span className="block text-[0.875rem] font-normal text-ink-muted">@lor24_7chirchik</span></span>
                </a>
              </li>
            ) : null}
          </ul>
        </section>
      </div>
      <FormSection
        id="contacts-form"
        title={pages.home.finalTitle}
        text={pages.home.finalText}
        pageKey="contacts"
        labels={{ call: tc("call"), telegram: tc("telegram"), night: pages.home.nightNote }}
      />
      <JsonLd data={[organizationLd(locale), ...branches.map((b) => clinicLd(b, locale))]} />
    </>
  );
}
