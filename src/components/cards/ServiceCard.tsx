import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/locales";
import { href, serviceHref } from "@/i18n/routes";
import type { Service } from "@/content/types";
import type { ServicePageId } from "@/content/slugs";
import { Icon } from "@/components/Icon";
import { Rich } from "@/components/ToConfirm";
import { Badge } from "@/components/ui/Badge";
import { BookButton } from "@/components/lead/ActionButtons";

export function ServiceCard({
  service,
  locale,
  labels,
  headingLevel = 3,
}: {
  service: Service;
  locale: Locale;
  labels: { more: string; book: string; draft: string };
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const link =
    service.page === "service"
      ? serviceHref(locale, service.id as ServicePageId)
      : service.page === "kids"
        ? href(locale, "/detskiy-lor")
        : null;
  return (
    <article className="group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-5 transition-[border-color,box-shadow] hover:border-brand-300 hover:shadow-[var(--shadow-card)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <Icon name={service.icon} className="size-6" />
        </span>
        {service.status === "to-confirm" ? <Badge tone="tbc">{labels.draft}</Badge> : null}
      </div>
      <H className="mt-4 text-[1.125rem] font-semibold tracking-normal">
        {link ? (
          <Link href={link} className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-['']">
            {service.title}
          </Link>
        ) : (
          service.title
        )}
      </H>
      <p className="mt-2 flex-1 text-[0.9375rem] text-ink-muted">
        <Rich text={service.short} />
      </p>
      <div className="mt-4">
        {link ? (
          <span className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-600">
            {labels.more}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        ) : (
          <BookButton variant="secondary" size="sm" defaults={{ topic: service.topic }} className="relative z-10">
            {labels.book}
          </BookButton>
        )}
      </div>
    </article>
  );
}
