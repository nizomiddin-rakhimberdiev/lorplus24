import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "./locales";
import { pathnames } from "./routes";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
  pathnames,
  // Russian is the default for everyone; no Accept-Language redirects (better for SEO & caching)
  localeDetection: false,
  // We do not set cookies (see /privacy) and emit hreflang ourselves in <head>
  localeCookie: false,
  alternateLinks: false,
});
