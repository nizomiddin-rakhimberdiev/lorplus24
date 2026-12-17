"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Modal on >=768px, bottom-sheet below — one native <dialog>.
 * showModal() gives inert background + focus containment, Esc closes (native),
 * backdrop click closes, page scroll is locked while open.
 */
export function Sheet({
  open,
  onClose,
  title,
  closeLabel,
  children,
  className,
  testId,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
  className?: string;
  testId?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add("scroll-locked");
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handle = () => {
      document.documentElement.classList.remove("scroll-locked");
      onCloseRef.current();
    };
    d.addEventListener("close", handle);
    return () => {
      d.removeEventListener("close", handle);
      document.documentElement.classList.remove("scroll-locked");
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="lp-dialog"
      aria-labelledby={titleId}
      data-testid={testId}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className={cn("lp-dialog__panel", className)}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-3">
          <span aria-hidden className="absolute top-1.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-line md:hidden" />
          <h2 id={titleId} className="text-lg font-semibold tracking-normal">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-ink-muted hover:bg-surface"
            aria-label={closeLabel}
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        {open ? children : null}
      </div>
    </dialog>
  );
}
