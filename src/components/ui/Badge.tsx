import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "brand" | "accent" | "neutral" | "ok" | "tbc" | "night";
const tones: Record<Tone, string> = {
  brand: "bg-brand-50 text-brand-700",
  accent: "bg-accent-500 text-white",
  neutral: "bg-surface text-ink-muted",
  ok: "bg-[#e7f5ee] text-ok",
  tbc: "bg-tbc-bg text-tbc-fg",
  night: "bg-white/10 text-white",
};

export function Badge({ tone = "brand", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** The red 24/7 mark — the only place the accent red is used as a fill. */
export function Badge247({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-accent-500 px-2 py-0.5 text-[0.75rem] font-bold tracking-wide text-white",
        className,
      )}
    >
      24/7
    </span>
  );
}
