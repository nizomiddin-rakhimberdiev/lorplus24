import { ArrowRight, Baby, Building2, CalendarClock, Clock, Moon, Send, Star } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { branches, botUrl, clinic } from "@/config/clinic";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { branchHref, href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { clinicLd, organizationLd } from "@/lib/seo/schema-org";
import { Band24 } from "@/components/Band24";
import { BranchCard } from "@/components/cards/BranchCard";
import { DoctorCard } from "@/components/cards/DoctorCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SymptomCard } from "@/components/cards/SymptomCard";
import { BookButton, CallButton } from "@/components/lead/ActionButtons";
import { LeadForm } from "@/components/lead/LeadForm";
import { Faq } from "@/components/sections/Faq";
import { FormSection } from "@/components/sections/FormSection";
import { Reviews } from "@/components/sections/Reviews";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonClass, ButtonLink } from "@/components/ui/Button";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const p = getContent(locale).pages.home;
  return pageMetadata({
    locale,
    paths: { ru: href("ru", "/"), uz: href("uz", "/") },
    title: p.metaTitle,
    description: p.metaDescription,
  });
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });
  const tl = await getTranslations({ locale, namespace: "lead" });
  const { pages, services, symptoms, doctors, faq } = getContent(locale);
  const p = pages.home;
  const cardServices = services.filter((s) => s.status === "published");
  const rating = clinic.google.rating.toString().replace(".", locale === "ru" ? "," : ".");

  return (
    <>
      {/* 1. HERO — day (text) / night (form) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white" aria-labelledby="hero-title">
        <div className="container-x grid gap-8 pt-6 pb-12 sm:pt-10 lg:grid-cols-[1.1fr_minmax(0,30rem)] lg:gap-14 lg:pt-14 lg:pb-20">
          <div className="lg:py-4">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-[0.875rem] font-semibold shadow-sm ring-1 ring-line">
              <span aria-hidden className="size-2.5 animate-pulse-dot rounded-full bg-ok" />
              {t("open247")}
            </p>
            <h1 id="hero-title" className="h1 mt-5 max-w-[20ch]">
              {p.h1}
            </h1>
            <p className="lead-text mt-4 max-w-xl">{p.sub}</p>
            <Band24 className="mt-7" label={t("band")} dayLabel={t("day")} nightLabel={t("night")} />
            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton variant="primary" size="lg">
                {t("call")}
              </CallButton>
              <a
                href={botUrl("home_hero")}
                target="_blank"
                rel="noopener noreferrer"
                data-event="telegram_click"
                className={buttonClass("secondary", "lg")}
              >
                <Send aria-hidden className="size-[1.1em] text-brand-600" />
                {t("telegram")}
              </a>
            </div>
            <nav aria-label={p.branchChipsLabel} className="mt-7">
              <p className="mb-2 text-[0.875rem] font-semibold text-ink-muted">{p.branchChipsLabel}</p>
              <ul className="flex flex-wrap gap-2">
                {branches.map((b) => (
                  <li key={b.id}>
                    <Link
                      href={branchHref(locale, b.id)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-[0.9375rem] font-medium hover:border-brand-300 hover:bg-brand-50"
                    >
                      <span aria-hidden className="size-2 rounded-full bg-ok" />
                      {b.short[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="night-sky relative rounded-[1.75rem] p-3 sm:p-4">
            <p className="flex items-center gap-2 px-2 pt-1 pb-3 text-[0.875rem] font-semibold text-white">
              <Moon aria-hidden className="size-4 text-brand-300" />
              {p.nightNote}
              <span className="ml-auto rounded-full bg-accent-500 px-2 py-0.5 text-[0.75rem] font-bold">24/7</span>
            </p>
            <div className="rounded-[1.25rem] bg-white p-5 shadow-[var(--shadow-pop)] sm:p-6">
              <h2 className="text-xl font-semibold tracking-normal">{tl("title")}</h2>
              <p className="mt-1 mb-5 text-[0.9375rem] text-ink-muted">{tl("subtitle")}</p>
              <LeadForm idPrefix="hero" compact />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section aria-label="LOR PLUS" className="border-y border-line bg-surface">
        <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-5 py-7 sm:grid-cols-3 lg:grid-cols-5">
          {p.trust.map((x, i) => (
            <li key={i} className="flex items-center gap-3">
                <span aria-hidden className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-line">
                  {[<Clock key="c" className="size-5" />, <Building2 key="b" className="size-5" />, <CalendarClock key="y" className="size-5" />, <Baby key="k" className="size-5" />][i]}
                </span>
                <span className="leading-tight">
                  {x.value ? <span className="block text-xl font-semibold">{x.value}</span> : null}
                  <span className={x.value ? "text-[0.875rem] text-ink-muted" : "font-semibold"}>{x.label}</span>
                </span>
            </li>
          ))}
          <li className="col-span-2 flex items-center gap-3 sm:col-span-1">
              <a href={clinic.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-center gap-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-line">
                  <Star aria-hidden className="size-5 fill-[#f5a524] text-[#f5a524]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xl font-semibold">Google {rating}★</span>
                  <span className="text-[0.875rem] text-ink-muted group-hover:text-brand-600 group-hover:underline">
                    {clinic.google.reviews} {p.trustGoogle}
                  </span>
                </span>
              </a>
          </li>
        </ul>
      </section>

      {/* 3. SYMPTOMS */}
      <section className="section" aria-labelledby="symptoms-title">
        <div className="container-x">
          <SectionHeader id="symptoms-title" title={p.symptomsTitle} sub={p.symptomsSub} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {symptoms.map((s) => (
              <SymptomCard key={s.topic} symptom={s} locale={locale} bookLabel={p.symptomBook} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section className="section bg-surface" aria-labelledby="services-title">
        <div className="container-x">
          <SectionHeader
            id="services-title"
            title={p.servicesTitle}
            sub={p.servicesSub}
            action={
              <ButtonLink href={href(locale, "/uslugi")} variant="secondary">
                {t("allServices")} <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cardServices.map((s) => (
              <ServiceCard key={s.id} service={s} locale={locale} labels={{ more: t("more"), book: p.bookService, draft: t("draft") }} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. KIDS */}
      <section className="section" aria-labelledby="kids-title">
        <div className="container-x">
          <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-warm p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
            <div>
              <p className="eyebrow text-[#9a5b00]">{p.kidsEyebrow}</p>
              <h2 id="kids-title" className="h2 mt-2">
                {p.kidsTitle}
              </h2>
              <p className="mt-4 max-w-xl text-ink-muted">{p.kidsText}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {p.kidsPoints.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-brand-500" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <BookButton size="lg" defaults={{ forChild: true, topic: "kids" }}>
                  {p.kidsCta}
                </BookButton>
                <ButtonLink href={href(locale, "/detskiy-lor")} variant="secondary" size="lg">
                  {p.kidsMore}
                </ButtonLink>
              </div>
            </div>
            <div aria-hidden className="night-sky relative mx-auto flex aspect-square w-full max-w-xs flex-col items-center justify-center rounded-full text-white shadow-[var(--shadow-pop)]">
              <Moon className="size-10 text-brand-300" />
              <span className="mt-3 text-6xl font-semibold tabular-nums">03:00</span>
              <span className="mt-2 rounded-full bg-ok px-3 py-1 text-sm font-semibold">{t("open247")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="section pt-0" aria-labelledby="how-title">
        <div className="container-x">
          <SectionHeader id="how-title" title={p.howTitle} />
          <ol className="grid gap-4 md:grid-cols-3">
            {p.how.map((s, i) => (
              <li key={s.title} className="relative rounded-[var(--radius-card)] border border-line bg-white p-6">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-600 font-semibold text-white">{i + 1}</span>
                <h3 className="h3 mt-4">{s.title}</h3>
                <p className="mt-2 text-ink-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. DOCTORS */}
      <section className="section bg-surface" aria-labelledby="doctors-title">
        <div className="container-x">
          <SectionHeader
            id="doctors-title"
            title={p.doctorsTitle}
            sub={p.doctorsSub}
            action={
              <ButtonLink href={href(locale, "/vrachi")} variant="secondary">
                {p.doctorsAll} <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            }
          />
          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {doctors.map((d) => (
              <DoctorCard key={d.id} doctor={d} bookLabel={t("book")} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. BRANCHES */}
      <section className="section" id="clinics" aria-labelledby="branches-title">
        <div className="container-x">
          <SectionHeader id="branches-title" title={p.branchesTitle} sub={p.branchesSub} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {branches.map((b) => (
              <BranchCard key={b.id} branch={b} locale={locale} showMap />
            ))}
          </div>
        </div>
      </section>

      {/* 9. REVIEWS — Google rating only, no invented reviews */}
      <div className="bg-surface">
        <Reviews
          locale={locale}
          t={{
            title: p.reviewsTitle,
            text: p.reviewsText,
            read: p.reviewsRead,
            write: p.reviewsWrite,
            branch: p.reviewsBranch,
            countLabel: p.trustGoogle,
          }}
        />
      </div>

      {/* 10. FACTS (GEO) */}
      <section className="section" aria-labelledby="facts-title">
        <div className="container-x max-w-4xl">
          <SectionHeader id="facts-title" title={p.factsTitle} />
          <dl className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
            {(
              [
                ["what", p.factsValues.what],
                ["hours", p.factsValues.hours],
                ["branches", branches.map((b) => `${b.short[locale]}: ${b.city[locale]}, ${b.street[locale]}`).join(" · ")],
                ["phones", branches.map((b) => `${b.short[locale]} ${b.phone.display}`).join(" · ")],
                ["patients", p.factsValues.patients],
                ["services", p.factsValues.services],
                ["booking", p.factsValues.booking],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-semibold">{p.factsLabels[k]}</dt>
                <dd className="text-ink-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 11. FAQ */}
      <div className="bg-surface">
        <Faq title={p.faqTitle} items={faq} />
      </div>

      {/* 12. FINAL CTA */}
      <FormSection
        id="final"
        title={p.finalTitle}
        text={p.finalText}
        pageKey="home_final"
        labels={{ call: t("call"), telegram: t("telegram"), night: p.nightNote }}
      />

      <JsonLd data={[organizationLd(locale), ...branches.map((b) => clinicLd(b, locale))]} />
    </>
  );
}
