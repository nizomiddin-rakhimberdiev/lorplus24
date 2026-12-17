import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { articleHref, href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/sections/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[locale]/stati">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.articles;
  return pageMetadata({ locale, paths: { ru: href("ru", "/stati"), uz: href("uz", "/stati") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function ArticlesPage({ params }: PageProps<"/[locale]/stati">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const { pages, articles } = getContent(locale);
  const p = pages.articles;
  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/stati") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
        answer={p.answer}
      />
      <div className="container-x pb-20">
        <ul className="grid gap-5 md:grid-cols-3">
          {articles.map((a) => (
            <li key={a.id}>
              <article className="group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 hover:border-brand-300">
                <p className="text-[0.875rem] text-ink-muted">
                  {a.readMinutes} {p.minutes}
                </p>
                <h2 className="h3 mt-2">
                  <Link href={articleHref(locale, a.id)} className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-600">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-ink-muted">{a.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand-600">
                  {tc("readArticle")} <ArrowRight aria-hidden className="size-4" />
                </span>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
