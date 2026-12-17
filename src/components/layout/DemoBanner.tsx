import { getTranslations } from "next-intl/server";
import { isDemo } from "@/config/clinic";

export async function DemoBanner() {
  if (!isDemo) return null;
  const t = await getTranslations("common");
  return (
    <div className="bg-night px-4 py-1.5 text-center text-[0.8125rem] leading-snug text-night-muted" role="note">
      {t("demoBanner")}
    </div>
  );
}
