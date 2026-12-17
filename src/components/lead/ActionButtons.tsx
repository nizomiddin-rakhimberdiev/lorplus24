"use client";

import { MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { useActions } from "./ActionsProvider";
import type { LeadDefaults } from "./LeadForm";

type Common = { variant?: ButtonVariant; size?: ButtonSize; className?: string; children: ReactNode; testId?: string };

/** Opens the lead form (modal on desktop, bottom-sheet on mobile) with optional preselection. */
export function BookButton({ defaults, variant = "primary", size = "md", className, children, testId }: Common & { defaults?: LeadDefaults }) {
  const { openLead } = useActions();
  return (
    <button
      type="button"
      className={buttonClass(variant, size, className)}
      onClick={() => openLead(defaults)}
      data-testid={testId ?? "book-button"}
    >
      {children}
    </button>
  );
}

/** Opens the sheet with the three branch phones. */
export function CallButton({ variant = "secondary", size = "md", className, children, icon = true }: Common & { icon?: boolean }) {
  const { openCall } = useActions();
  return (
    <button type="button" className={buttonClass(variant, size, className)} onClick={openCall}>
      {icon ? <Phone aria-hidden className="size-[1.1em]" /> : null}
      {children}
    </button>
  );
}

export function RouteButton({ variant = "secondary", size = "md", className, children }: Common) {
  const { openRoute } = useActions();
  return (
    <button type="button" className={buttonClass(variant, size, className)} onClick={openRoute}>
      <MapPin aria-hidden className="size-[1.1em]" />
      {children}
    </button>
  );
}
