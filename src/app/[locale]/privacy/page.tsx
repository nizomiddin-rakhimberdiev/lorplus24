import { AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import { privacy as privacyRu } from "@/content/privacy.ru";
import { privacy as privacyUz } from "@/content/privacy.uz";
import type { Locale } from "@/i18n/locales";
import { href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/sections/PageHeader";
import { Rich } from "@/components/ToConfirm";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.privacy;
  return pageMetadata({ locale, paths: { ru: href("ru", "/privacy"), uz: href("uz", "/privacy") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const p = getContent(locale).pages.privacy;
  const doc = locale === "ru" ? privacyRu : privacyUz;
  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/privacy") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
      >
        <p className="mt-3 text-[0.875rem] text-ink-muted">
          {tc("updated")}: <time dateTime={doc.updated}>{doc.updated.split("-").reverse().join(".")}</time>
        </p>
      </PageHeader>
      <div className="container-x pb-20">
        <div className="prose-lp max-w-[70ch]">
          {doc.body.map((b, i) => {
            if ("h2" in b) return <h2 key={i}>{b.h2}</h2>;
            if ("ul" in b)
              return (
                <ul key={i}>
                  {b.ul.map((x) => (
                    <li key={x}><Rich text={x} /></li>
                  ))}
                </ul>
              );
            if ("note" in b)
              return (
                <p key={i} className="flex gap-3 rounded-2xl bg-tbc-bg p-4 text-tbc-fg">
                  <AlertTriangle aria-hidden className="mt-1 size-5 shrink-0" />
                  <span><Rich text={b.note} /></span>
                </p>
              );
            return <p key={i}><Rich text={b.p} /></p>;
          })}
        </div>
      </div>
    </>
  );
}
