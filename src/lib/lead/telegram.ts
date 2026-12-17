import "server-only";
import type { LeadBranch } from "./options";

/** Branch chat if configured, otherwise the common chat. */
export function resolveChatId(branch: LeadBranch, env: NodeJS.ProcessEnv = process.env): string | undefined {
  const perBranch: Partial<Record<LeadBranch, string | undefined>> = {
    yunusabad: env.TELEGRAM_CHAT_ID_YUNUSABAD,
    mirabad: env.TELEGRAM_CHAT_ID_MIRABAD,
    chirchik: env.TELEGRAM_CHAT_ID_CHIRCHIK,
  };
  return perBranch[branch]?.trim() || env.TELEGRAM_CHAT_ID?.trim() || undefined;
}

export async function sendTelegramMessage(opts: {
  token: string;
  chatId: string;
  text: string;
  timeoutMs?: number;
  /** Override for tests (TELEGRAM_API_BASE); defaults to the real Bot API */
  apiBase?: string;
}): Promise<{ ok: boolean; status: number }> {
  const res = await fetch(`${opts.apiBase ?? "https://api.telegram.org"}/bot${opts.token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: opts.chatId,
      text: opts.text,
      parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
    }),
    signal: AbortSignal.timeout(opts.timeoutMs ?? 8000),
    cache: "no-store",
  });
  return { ok: res.ok, status: res.status };
}
