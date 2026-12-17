import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";

/** The "24/7" motif: a day/night band from 00:00 to 24:00, fully open. */
export function Band24({ label, dayLabel, nightLabel, className }: { label: string; dayLabel: string; nightLabel: string; className?: string }) {
  return (
    <figure className={cn("w-full max-w-md", className)} aria-label={label}>
      <div className="band-24 relative h-3 rounded-full ring-1 ring-ink/5">
        <span aria-hidden className="absolute top-1/2 left-[2%] flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-night text-white ring-2 ring-white">
          <Moon className="size-3.5" />
        </span>
        <span aria-hidden className="absolute top-1/2 left-1/2 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#d98a1f] ring-2 ring-white shadow">
          <Sun className="size-3.5" />
        </span>
        <span aria-hidden className="absolute top-1/2 right-[2%] flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-night text-white ring-2 ring-white">
          <Moon className="size-3.5" />
        </span>
      </div>
      <figcaption className="mt-2 flex justify-between text-[0.8125rem] text-ink-muted tabular-nums">
        <span>00:00 · {nightLabel}</span>
        <span className="font-semibold text-ink">{label}</span>
        <span>{nightLabel} · 24:00</span>
      </figcaption>
      <span className="sr-only">{dayLabel}</span>
    </figure>
  );
}
