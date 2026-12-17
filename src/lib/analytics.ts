/**
 * Analytics events: lead_submit, lead_error, call_click, telegram_click, route_click.
 * Links carry data-event / data-branch attributes; AnalyticsListener forwards clicks.
 * GA4 / Yandex Metrika are only loaded when IDs are set and the site is not in demo mode.
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (id: number, method: string, ...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
  const ym = process.env.NEXT_PUBLIC_YM_ID;
  if (ym && window.ym) window.ym(Number(ym), "reachGoal", event, params);
  if (process.env.NODE_ENV !== "production") console.debug("[track]", event, params);
}
