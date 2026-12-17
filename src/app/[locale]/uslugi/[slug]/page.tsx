import { Baby, CalendarClock, CheckCircle2, ClipboardList, Info, Wallet } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isDemo } from "@/config/clinic";
import { getContent, getService, servicePages } from "@/content";
import { serviceSlugs, type ServicePageId } from "@/content/slugs";
import { locales, type Locale } from "@/i18n/locales";
import { href, serviceHref } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { procedureLd } from "@/lib/seo/schema-org";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { DoctorCard } from "@/components/cards/DoctorCard";
import { AsideActions } from "@/components/sections/AsideActions";
import { Faq } from "@/components/sections/Faq";
import { FormSection } from "@/components/sections/FormSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Rich } from "@/components/ToConfirm";
import { Badge } from "@/components/ui/Badge";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const list = params?.locale ? [params.locale as Locale] : [...locales];
  return list.flatMap((locale) => servicePages(locale).map((s) => ({ locale, slug: serviceSlugs[s.id][locale] })));
}

function findBySlug(locale: Locale, slug: string) {
  const id = (Object.keys(serviceSlugs) as ServicePageId[]).find((k) => serviceSlugs[k][locale] === decodeURIComponent(slug));
  return id ? getService(locale, id) : null;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/uslugi/[slug]">): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const s = findBySlug(locale, slug);
  if (!s) return {};
  const id = s.id as ServicePageId;
  return pageMetadata({
    locale,
    paths: { ru: serviceHref("ru", id), uz: serviceHref("uz", id) },
    title: s.metaTitle ?? s.title,
    description: s.metaDescription ?? s.short,
    noindex: s.status === "to-confirm",
  });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/uslugi/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const s = findBySlug(locale, slug);
  if (!s) notFound();
  const id = s.id as ServicePageId;
  const t = await getTranslations({ locale, namespace: "service" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const { doctors, services } = getContent(locale);
  const url = serviceHref(locale, id);
  const related = (s.related ?? []).map((r) => services.find((x) => x.id === r)).filter((x) => x && x.page === "service" && (isDemo || x.status === "published"));
  const isDraft = s.status === "to-confirm";

  return (
    <>
      <PageHeader
        crumbs={[
          { name: tc("home"), href: href(locale, "/") },
          { name: tn("services"), href: href(locale, "/uslugi") },
          { name: s.title, href: url },
        ]}
        crumbsLabel={tc("breadcrumbs")}
        h1={s.h1 ?? s.title}
        answer={s.answer}
        badge={isDraft ? <Badge tone="tbc">{tc("draft")}</Badge> : undefined}
      />

      <div className="container-x grid gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <article className="min-w-0 space-y-12">
          {isDraft ? (
            <p className="flex gap-3 rounded-2xl bg-tbc-bg p-4 text-tbc-fg">
              <Info aria-hidden className="mt-0.5 size-5 shrink-0" /> {tc("draftNote")}
            </p>
          ) : null}

          {s.when?.length ? (
            <section aria-labelledby="when">
              <h2 id="when" className="h2">{t("when")}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {s.when.map((w) => (
                  <li key={w} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
                    <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <span><Rich text={w} /></span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {s.steps?.length ? (
            <section aria-labelledby="how">
              <h2 id="how" className="h2">{t("how")}</h2>
              <ol className="mt-5 space-y-3">
                {s.steps.map((st, i) => (
                  <li key={st.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-600 font-semibold text-white">{i + 1}</span>
                    <div>
                      <h3 className="h3">{st.title}</h3>
                      <p className="mt-1 text-ink-muted"><Rich text={st.text} /></p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {s.facts ? (
            <section aria-label={`${t("prep")} · ${t("duration")} · ${t("after")}`}>
              <dl className="grid gap-3 md:grid-cols-3">
                {(
                  [
                    [t("prep"), s.facts.prep, ClipboardList],
                    [t("duration"), s.facts.duration, CalendarClock],
                    [t("after"), s.facts.after, CheckCircle2],
                  ] as const
                ).map(([label, text, I]) => (
                  <div key={label} className="rounded-2xl bg-surface p-5">
                    <dt className="flex items-center gap-2 font-semibold">
                      <I aria-hidden className="size-5 text-brand-600" /> {label}
                    </dt>
                    <dd className="mt-2 text-[0.9375rem] text-ink-muted"><Rich text={text} /></dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {s.kids ? (
            <section aria-labelledby="kids" className="rounded-[var(--radius-card)] bg-warm p-6">
              <h2 id="kids" className="h3 flex items-center gap-2">
                <Baby aria-hidden className="size-6 text-brand-600" /> {t("kids")}
              </h2>
              <p className="mt-2"><Rich text={s.kids} /></p>
            </section>
          ) : null}

          {s.price ? (
            <section aria-labelledby="price">
              <h2 id="price" className="h2">{t("price")}</h2>
              <p className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-white p-5">
                <Wallet aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                <span>
                  <Rich text={s.price} />{" "}
                  <a href={href(locale, "/ceny")} className="link">{t("pricesLink")}</a>
                </span>
              </p>
            </section>
          ) : null}

          <section aria-labelledby="doctors">
            <h2 id="doctors" className="h2">{t("doctors")}</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {doctors.map((d) => (
                <DoctorCard key={d.id} doctor={d} bookLabel={tc("book")} compact />
              ))}
            </div>
          </section>

          {s.faq?.length ? <Faq bare title={t("faq")} items={s.faq} id="service-faq" /> : null}

          <p className="border-t border-line pt-6 text-[0.875rem] text-ink-muted">{tc("disclaimer")}</p>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <AsideActions locale={locale} defaults={{ topic: s.topic }} pageKey={`svc_${id}`} title={s.title} />
          </div>
        </aside>
      </div>

      <FormSection
        id="service-form"
        title={t("formTitle", { title: s.title })}
        text={t("formText")}
        defaults={{ topic: s.topic }}
        pageKey={`svc_${id}`}
        labels={{ call: tc("call"), telegram: tc("telegram"), night: tc("open247") }}
      />

      {related.length ? (
        <section className="section" aria-labelledby="related">
          <div className="container-x">
            <h2 id="related" className="h2 mb-8">{t("related")}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ServiceCard key={r!.id} service={r!} locale={locale} labels={{ more: tc("more"), book: tc("book"), draft: tc("draft") }} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <JsonLd data={procedureLd(s, url)} />
    </>
  );
}
