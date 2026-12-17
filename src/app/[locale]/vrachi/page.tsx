import { Info } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { physicianLd } from "@/lib/seo/schema-org";
import { DoctorCard } from "@/components/cards/DoctorCard";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Rich } from "@/components/ToConfirm";

export async function generateMetadata({ params }: PageProps<"/[locale]/vrachi">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.doctors;
  return pageMetadata({ locale, paths: { ru: href("ru", "/vrachi"), uz: href("uz", "/vrachi") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function DoctorsPage({ params }: PageProps<"/[locale]/vrachi">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const { pages, doctors } = getContent(locale);
  const p = pages.doctors;
  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/vrachi") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
        answer={p.answer}
      />
      <div className="container-x pb-16">
        <p className="mb-8 flex max-w-3xl gap-3 rounded-2xl bg-surface p-4 text-ink-muted">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
          <span><Rich text={p.incomplete} /></span>
        </p>
        <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => (
            <li key={d.id}>
              <DoctorCard doctor={d} bookLabel={p.book} headingLevel={2} />
            </li>
          ))}
        </ul>
      </div>
      <FormSection
        id="doctors-form"
        title={pages.home.finalTitle}
        text={pages.home.finalText}
        pageKey="doctors"
        labels={{ call: tc("call"), telegram: tc("telegram"), night: pages.home.nightNote }}
      />
      <JsonLd data={doctors.map(physicianLd)} />
    </>
  );
}
