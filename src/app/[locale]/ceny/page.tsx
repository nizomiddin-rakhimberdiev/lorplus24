import { Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import type { ServicePageId } from "@/content/slugs";
import type { Locale } from "@/i18n/locales";
import { href, serviceHref } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { ToConfirm } from "@/components/ToConfirm";

export async function generateMetadata({ params }: PageProps<"/[locale]/ceny">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.prices;
  return pageMetadata({ locale, paths: { ru: href("ru", "/ceny"), uz: href("uz", "/ceny") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function PricesPage({ params }: PageProps<"/[locale]/ceny">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const { pages, services } = getContent(locale);
  const p = pages.prices;
  const rows = services.filter((s) => s.status === "published");
  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/ceny") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
        answer={p.answer}
      />
      <div className="container-x max-w-4xl pb-16">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{p.h1}</caption>
            <thead className="bg-surface text-[0.9375rem]">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">{p.service}</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">{p.price}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((s) => (
                <tr key={s.id}>
                  <th scope="row" className="px-5 py-4 font-normal">
                    {s.page === "service" ? (
                      <Link href={serviceHref(locale, s.id as ServicePageId)} className="link">{s.title}</Link>
                    ) : s.page === "kids" ? (
                      <Link href={href(locale, "/detskiy-lor")} className="link">{s.title}</Link>
                    ) : (
                      s.title
                    )}
                  </th>
                  <td className="px-5 py-4 text-right"><ToConfirm note={`цена: ${s.title}`} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 flex gap-3 text-[0.9375rem] text-ink-muted">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" /> {p.note}
        </p>
      </div>
      <FormSection
        id="prices-form"
        title={pages.home.finalTitle}
        text={pages.home.finalText}
        pageKey="prices"
        labels={{ call: tc("call"), telegram: tc("telegram"), night: pages.home.nightNote }}
      />
    </>
  );
}
