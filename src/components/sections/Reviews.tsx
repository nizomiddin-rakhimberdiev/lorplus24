import { ExternalLink, Star } from "lucide-react";
import { clinic } from "@/config/clinic";
import { reviews } from "@/content/reviews";
import type { Locale } from "@/i18n/locales";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "./SectionHeader";

export function Reviews({
  locale,
  t,
}: {
  locale: Locale;
  t: { title: string; text: string; read: string; write: string; branch: string; countLabel: string };
}) {
  const rating = clinic.google.rating.toString().replace(".", locale === "ru" ? "," : ".");
  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHeader id="reviews-title" title={t.title} sub={t.text} />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <div className="rounded-[var(--radius-card)] border border-line bg-white p-6">
            <p className="text-sm font-semibold text-ink-muted">Google · {t.branch}</p>
            <p className="mt-2 flex items-end gap-3">
              <span className="text-5xl font-semibold tabular-nums">{rating}</span>
              <span className="mb-1.5 flex" role="img" aria-label={`${rating} / 5`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    aria-hidden
                    className={i <= Math.round(clinic.google.rating) ? "size-5 fill-[#f5a524] text-[#f5a524]" : "size-5 text-line"}
                  />
                ))}
              </span>
            </p>
            <p className="mt-1 text-ink-muted">
              {clinic.google.reviews} {t.countLabel}
            </p>
            <div className="mt-5 grid gap-2">
              <ButtonLink href={clinic.google.mapsUrl} variant="primary">
                {t.read} <ExternalLink aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href={clinic.google.mapsUrl} variant="secondary">
                {t.write}
              </ButtonLink>
            </div>
          </div>
          {reviews.length ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {reviews.map((r) => (
                <li key={r.sourceUrl} className="rounded-[var(--radius-card)] border border-line bg-white p-5">
                  <blockquote>
                    <p>{r.text}</p>
                    <footer className="mt-3 text-sm text-ink-muted">
                      — {r.author}, <a className="link" href={r.sourceUrl}>Google</a>
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          ) : (
            <div className="hidden rounded-[var(--radius-card)] border border-dashed border-line bg-surface p-6 text-ink-muted lg:flex lg:items-center">
              <p className="max-w-md">{t.text}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
