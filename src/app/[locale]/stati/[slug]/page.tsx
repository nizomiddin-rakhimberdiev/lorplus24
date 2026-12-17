import { AlertTriangle, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { siteUrl } from "@/config/clinic";
import { getContent, getService } from "@/content";
import { articleSlugs, type ArticleId } from "@/content/slugs";
import { locales, type Locale } from "@/i18n/locales";
import { articleHref, href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { orgId } from "@/lib/seo/schema-org";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { AsideActions } from "@/components/sections/AsideActions";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Rich } from "@/components/ToConfirm";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const list = params?.locale ? [params.locale as Locale] : [...locales];
  return list.flatMap((locale) => (Object.keys(articleSlugs) as ArticleId[]).map((id) => ({ locale, slug: articleSlugs[id][locale] })));
}

function find(locale: Locale, slug: string) {
  const id = (Object.keys(articleSlugs) as ArticleId[]).find((k) => articleSlugs[k][locale] === slug);
  return id ? getContent(locale).articles.find((a) => a.id === id) ?? null : null;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/stati/[slug]">): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const a = find(locale, slug);
  if (!a) return {};
  return pageMetadata({
    locale,
    paths: { ru: articleHref("ru", a.id), uz: articleHref("uz", a.id) },
    title: a.metaTitle,
    description: a.metaDescription,
    type: "article",
  });
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/stati/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const a = find(locale, slug);
  if (!a) notFound();
  const tc = await getTranslations({ locale, namespace: "common" });
  const ta = await getTranslations({ locale, namespace: "article" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const { pages, services } = getContent(locale);
  const related = a.related === "kids" ? services.find((s) => s.id === "kids")! : getService(locale, a.related);
  const date = new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "uz-Latn-UZ", { dateStyle: "long" }).format(new Date(a.updated));
  const [lead, ...rest] = a.body;

  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: tn("articles"), href: href(locale, "/stati") },
          { name: a.title, href: articleHref(locale, a.id) },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={a.title}
        answer={"p" in lead ? lead.p : undefined}
      >
        <p className="mt-4 text-[0.875rem] text-ink-muted">
          {ta("by")} · {tc("updated")}: <time dateTime={a.updated}>{date}</time> · {a.readMinutes} {pages.articles.minutes} ·{" "}
          <Rich text={pages.articles.review} />
        </p>
      </PageHeader>

      <div className="container-x grid gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <article className="prose-lp min-w-0 max-w-[68ch]">
          {rest.map((block, i) => {
            if ("h2" in block) return <h2 key={i}>{block.h2}</h2>;
            if ("ul" in block)
              return (
                <ul key={i}>
                  {block.ul.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              );
            if ("note" in block)
              return (
                <p key={i} className="flex gap-3 rounded-2xl border border-accent-600/25 bg-accent-50 p-4">
                  <AlertTriangle aria-hidden className="mt-1 size-5 shrink-0 text-accent-600" />
                  <span>{block.note}</span>
                </p>
              );
            return <p key={i}>{block.p}</p>;
          })}
          <p className="border-t border-line pt-6 text-[0.875rem] text-ink-muted">{tc("disclaimer")}</p>
          <p>
            <Link href={href(locale, "/stati")} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-600 no-underline">
              <ArrowLeft aria-hidden className="size-4" /> {ta("back")}
            </Link>
          </p>
        </article>
        <aside className="space-y-5">
          <div className="lg:sticky lg:top-24 lg:space-y-5">
            <AsideActions locale={locale} defaults={{ topic: related.topic, forChild: a.related === "kids" }} pageKey={`article_${a.id}`} />
            <div className="mt-5 lg:mt-0">
              <p className="mb-3 font-semibold">{ta("related")}</p>
              <ServiceCard service={related} locale={locale} labels={{ more: tc("more"), book: tc("book"), draft: tc("draft") }} />
            </div>
          </div>
        </aside>
      </div>

      <FormSection
        id="article-form"
        title={pages.home.finalTitle}
        text={pages.home.finalText}
        defaults={{ topic: related.topic }}
        pageKey={`article_${a.id}`}
        labels={{ call: tc("call"), telegram: tc("telegram"), night: pages.home.nightNote }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          headline: a.title,
          description: a.metaDescription,
          inLanguage: locale === "ru" ? "ru" : "uz-Latn",
          dateModified: a.updated,
          url: `${siteUrl}${articleHref(locale, a.id)}`,
          publisher: { "@id": orgId },
          author: { "@id": orgId },
        }}
      />
    </>
  );
}
