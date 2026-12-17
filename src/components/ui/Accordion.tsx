import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export type AccordionItem = { q: string; a: ReactNode };

/** Zero-JS accordion on <details>. */
export function Accordion({ items, headingLevel = 3 }: { items: AccordionItem[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
      {items.map((it, i) => (
        <details key={i} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
            <H className="text-[1.0625rem] font-semibold tracking-normal">{it.q}</H>
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 text-brand-600 transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="max-w-[68ch] px-5 pb-5 text-ink-muted">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
