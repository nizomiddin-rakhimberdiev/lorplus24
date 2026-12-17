import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { branches } from "@/config/clinic";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { articleHref, href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { BranchCard } from "@/components/cards/BranchCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { BookButton, CallButton } from "@/components/lead/ActionButtons";
import { Faq } from "@/components/sections/Faq";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeader } from "@/components/sections/SectionHeader";

export async function generateMetadata({ params }: PageProps<"/[locale]/detskiy-lor">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.kids;
  return pageMetadata({ locale, paths: { ru: href("ru", "/detskiy-lor"), uz: href("uz", "/detskiy-lor") }, title: p.metaTitle, description: p.metaDescription });
}

export default async function KidsPage({ params }: PageProps<"/[locale]/detskiy-lor">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tc = await getTranslations({ locale, namespace: "common" });
  const { pages, services, articles } = getContent(locale);
  const p = pages.kids;
  const kidServices = services.filter((s) => ["consultation", "endoscopy", "earwax", "nasal-lavage", "nebulizer"].includes(s.id));
  const tips = articles.filter((a) => a.id === "cold-drinks" || a.id === "cotton-swabs" || a.id === "night-visit");
  const kidsDefaults = { forChild: true, topic: "kids" as const };

  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: p.h1, href: href(locale, "/detskiy-lor") },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={p.h1}
        answer={p.answer}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <BookButton size="lg" defaults={kidsDefaults}>{p.cta}</BookButton>
          <CallButton size="lg">{tc("call")}</CallButton>
        </div>
      </PageHeader>

      <div className="container-x space-y-16 pb-16">
        <section aria-labelledby="kids-when" className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="kids-when" className="h2">{p.whenTitle}</h2>
            <ul className="mt-5 space-y-3">
              {p.when.map((w) => (
                <li key={w} className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="kids-urgent" className="rounded-[var(--radius-card)] border border-accent-600/25 bg-accent-50 p-6">
            <h2 id="kids-urgent" className="h3 flex items-center gap-2 text-accent-600">
              <AlertTriangle aria-hidden className="size-5" /> {p.urgentTitle}
            </h2>
            <p className="mt-3">{p.urgentText}</p>
            <CallButton variant="primary" className="mt-5 w-full">{tc("callNow")}</CallButton>
          </aside>
        </section>

        <section aria-labelledby="kids-visit">
          <SectionHeader id="kids-visit" title={p.visitTitle} />
          <ol className="grid gap-4 md:grid-cols-3">
            {p.visit.map((v, i) => (
              <li key={v.title} className="rounded-[var(--radius-card)] bg-warm p-6">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-600 font-semibold text-white">{i + 1}</span>
                <h3 className="h3 mt-4">{v.title}</h3>
                <p className="mt-2 text-ink-muted">{v.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="kids-services">
          <SectionHeader id="kids-services" title={p.servicesTitle} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kidServices.map((s) => (
              <ServiceCard key={s.id} service={s} locale={locale} labels={{ more: tc("more"), book: tc("book"), draft: tc("draft") }} />
            ))}
          </div>
        </section>

        <section aria-labelledby="kids-tips">
          <SectionHeader id="kids-tips" title={p.tipsTitle} />
          <ul className="grid gap-4 md:grid-cols-3">
            {tips.map((a) => (
              <li key={a.id}>
                <Link href={articleHref(locale, a.id)} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 hover:border-brand-300">
                  <span className="text-lg font-semibold group-hover:text-brand-600">{a.title}</span>
                  <span className="mt-2 flex-1 text-[0.9375rem] text-ink-muted">{a.excerpt}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand-600">
                    {tc("readArticle")} <ArrowRight aria-hidden className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Faq bare title={tc("faq")} items={p.faq} id="kids-faq" />

        <section aria-labelledby="kids-branches">
          <SectionHeader id="kids-branches" title={pages.home.branchesTitle} sub={pages.home.branchesSub} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {branches.map((b) => (
              <BranchCard key={b.id} branch={b} locale={locale} />
            ))}
          </div>
        </section>

        <p className="border-t border-line pt-6 text-[0.875rem] text-ink-muted">{tc("disclaimer")}</p>
      </div>

      <FormSection
        id="kids-form"
        title={pages.home.kidsTitle}
        text={pages.home.kidsText}
        defaults={kidsDefaults}
        pageKey="kids"
        labels={{ call: tc("call"), telegram: tc("telegram"), night: pages.home.nightNote }}
      />
    </>
  );
}
