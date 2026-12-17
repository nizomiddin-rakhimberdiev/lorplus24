import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { isDemo } from "@/config/clinic";

export async function generateMetadata({ params }: PageProps<"/[locale]/uslugi">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.services;
  return pageMetadata({ locale, paths: { ru: href("ru", "/uslugi"), uz: href("uz", "/uslugi") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/uslugi">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const { pages, services } = getContent(locale);
  const p = pages.services;
  const published = services.filter((s) => s.status === "published");
  const drafts = services.filter((s) => s.status === "to-confirm");
  const labels = { more: tc("more"), book: tc("book"), draft: tc("draft") };
  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/uslugi") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
        answer={p.answer}
      />
      <div className="container-x pb-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {published.map((s) => (
            <li key={s.id}>
              <ServiceCard service={s} locale={locale} labels={labels} headingLevel={2} />
            </li>
          ))}
        </ul>
        {isDemo && drafts.length ? (
          <section className="mt-16" aria-labelledby="drafts">
            <h2 id="drafts" className="h2">{p.draftsTitle}</h2>
            <p className="mt-2 max-w-2xl text-ink-muted">{p.draftsText}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {drafts.map((s) => (
                <li key={s.id}>
                  <ServiceCard service={s} locale={locale} labels={labels} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
      <FormSection
        id="services-form"
        title={pages.home.finalTitle}
        text={pages.home.finalText}
        pageKey="services"
        labels={{ call: tc("call"), telegram: tc("telegram"), night: pages.home.nightNote }}
      />
    </>
  );
}
