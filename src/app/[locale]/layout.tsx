import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isDemo, siteUrl } from "@/config/clinic";
import { localeTags, type Locale } from "@/i18n/locales";
import { routing } from "@/i18n/routing";
import { ActionsProvider } from "@/components/lead/ActionsProvider";
import { AnalyticsListener } from "@/components/AnalyticsListener";
import { Analytics } from "@/components/Analytics";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import "../globals.css";

const onest = Onest({
  subsets: ["cyrillic", "latin", "latin-ext"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-onest",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return {
    metadataBase: new URL(siteUrl),
    applicationName: "LOR PLUS 24/7",
    formatDetection: { telephone: false },
    robots: isDemo ? { index: false, follow: false } : undefined,
    other: { "content-language": localeTags[(locale as Locale) ?? "ru"]?.lang ?? "ru" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html lang={localeTags[locale].lang} className={onest.variable}>
      <body className="flex min-h-dvh flex-col bg-white pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-brand-600 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <ActionsProvider>
            <DemoBanner />
            <Header locale={locale} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer locale={locale} pageKey="site" />
            <StickyMobileBar />
          </ActionsProvider>
          <AnalyticsListener />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
