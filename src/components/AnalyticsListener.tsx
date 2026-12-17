"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** One delegated listener: any element with data-event fires that event (call_click, telegram_click, route_click). */
export function AnalyticsListener() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-event]");
      if (!el) return;
      const { event, branch, provider } = el.dataset;
      if (event) track(event, { branch, provider, page: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
