import Link from "next/link";
import type { Locale } from "@/i18n/locales";
import { href, serviceHref } from "@/i18n/routes";
import type { Symptom } from "@/content/types";
import { Icon } from "@/components/Icon";
import { BookButton } from "@/components/lead/ActionButtons";

export function SymptomCard({ symptom, locale, bookLabel }: { symptom: Symptom; locale: Locale; bookLabel: string }) {
  const link = symptom.link.type === "kids" ? href(locale, "/detskiy-lor") : serviceHref(locale, symptom.link.id);
  return (
    <article className="relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-5 transition-colors hover:border-brand-300 hover:bg-brand-50/40">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600">
          <Icon name={symptom.icon} className="size-5" />
        </span>
        <h3 className="text-[1.0625rem] font-semibold tracking-normal">
          <Link href={link} className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-['']">
            {symptom.title}
          </Link>
        </h3>
      </div>
      <p className="mt-3 flex-1 text-[0.9375rem] text-ink-muted">{symptom.text}</p>
      <BookButton
        variant="ghost"
        size="sm"
        defaults={{ topic: symptom.topic, forChild: symptom.topic === "child-snoring" }}
        className="relative z-10 mt-2 -ml-3 self-start"
      >
        {bookLabel} →
      </BookButton>
    </article>
  );
}
