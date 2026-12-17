import { getTranslations } from "next-intl/server";
import { isDemo } from "@/config/clinic";

/**
 * Marks a fact the clinic must confirm. Demo: yellow [УТОЧНИТЬ] badge.
 * Production (NEXT_PUBLIC_DEMO=false): neutral "уточняйте в регистратуре".
 * Every usage is listed in docs/TO-CONFIRM.md.
 */
export async function ToConfirm({ note }: { note?: string }) {
  const t = await getTranslations("common");
  if (!isDemo) return <span className="text-ink-muted">{t("tbcProd")}</span>;
  return (
    <mark
      title={note ? `${t("tbcHint")}: ${note}` : t("tbcHint")}
      className="rounded bg-tbc-bg px-1.5 py-0.5 text-[0.8125rem] font-semibold whitespace-nowrap text-tbc-fg"
    >
      {t("tbc")}
    </mark>
  );
}

/** Render text where "[TBC]" or "[TBC: note]" tokens become <ToConfirm/>. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[TBC(?::[^\]]*)?\])/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = p.match(/^\[TBC(?::\s*([^\]]*))?\]$/);
        return m ? <ToConfirm key={i} note={m[1]} /> : <span key={i}>{p}</span>;
      })}
    </>
  );
}
