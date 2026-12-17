import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { LeadForm } from "@/components/lead/LeadForm";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return (
    <div className="container-x section">
      <h1 className="h1">Stub</h1>
      <div className="max-w-xl">
        <LeadForm idPrefix="hero" />
      </div>
    </div>
  );
}
