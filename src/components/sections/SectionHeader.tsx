import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionHeader({
  id,
  eyebrow,
  title,
  sub,
  action,
  className,
  onDark,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  sub?: ReactNode;
  action?: ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <div className={cn("mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10", className)}>
      <div className="max-w-2xl">
        {eyebrow ? <p className={cn("eyebrow mb-2", onDark && "text-brand-300")}>{eyebrow}</p> : null}
        <h2 id={id} className={cn("h2", onDark && "text-white")}>
          {title}
        </h2>
        {sub ? <p className={cn("mt-3", onDark ? "text-night-muted" : "text-ink-muted")}>{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}
