"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";

/** Map iframe loads only after a click (facade pattern) — keeps Google Maps JS off the critical path. */
export function MapFacade({ src, title, buttonLabel }: { src: string; title: string; buttonLabel: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-brand-50">
      {active ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 size-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex size-full flex-col items-center justify-center gap-3 text-brand-700"
          style={{
            backgroundImage:
              "linear-gradient(#dbeaf5 1px, transparent 1px), linear-gradient(90deg, #dbeaf5 1px, transparent 1px), linear-gradient(35deg, transparent 47%, #c6dff0 47%, #c6dff0 53%, transparent 53%)",
            backgroundSize: "28px 28px, 28px 28px, 100% 100%",
          }}
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-accent-500 text-white shadow-lg transition-transform group-hover:-translate-y-0.5">
            <MapPin aria-hidden className="size-6" />
          </span>
          <span className="rounded-full bg-white px-4 py-2 text-[0.9375rem] font-semibold shadow-sm">{buttonLabel}</span>
        </button>
      )}
    </div>
  );
}
