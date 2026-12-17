import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { branches } from "@/config/clinic";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { clinicLd, organizationLd } from "@/lib/seo/schema-org";
import { BranchCard } from "@/components/cards/BranchCard";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[locale]/kliniki">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.clinics;
  return pageMetadata({ locale, paths: { ru: href("ru", "/kliniki"), uz: href("uz", "/kliniki") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function ClinicsPage({ params }: PageProps<"/[locale]/kliniki">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const { pages } = getContent(locale);
  const p = pages.clinics;
  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/kliniki") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
        answer={p.answer}
      />
      <div className="container-x pb-16">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {branches.map((b) => (
            <li key={b.id}>
              <BranchCard branch={b} locale={locale} showMap headingLevel={2} />
            </li>
          ))}
        </ul>
      </div>
      <FormSection
        id="clinics-form"
        title={pages.home.finalTitle}
        text={pages.home.finalText}
        pageKey="clinics"
        labels={{ call: tc("call"), telegram: tc("telegram"), night: pages.home.nightNote }}
      />
      <JsonLd data={[organizationLd(locale), ...branches.map((b) => clinicLd(b, locale))]} />
    </>
  );
}
