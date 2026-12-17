import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Rich } from "@/components/ToConfirm";

/** Breadcrumbs → H1 → direct-answer paragraph (GEO: quotable 2–3 sentences). */
export function PageHeader({
  crumbs,
  crumbsLabel,
  h1,
  answer,
  badge,
  children,
}: {
  crumbs: Crumb[];
  crumbsLabel: string;
  h1: string;
  answer?: string;
  badge?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="bg-gradient-to-b from-brand-50 to-white">
      <div className="container-x pt-4 pb-10 lg:pt-6 lg:pb-14">
        <Breadcrumbs items={crumbs} label={crumbsLabel} />
        {badge ? <div className="mt-5">{badge}</div> : null}
        <h1 className="h1 mt-4 max-w-[24ch]">{h1}</h1>
        {answer ? (
          <p className="lead-text mt-4 max-w-3xl" data-answer>
            <Rich text={answer} />
          </p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
