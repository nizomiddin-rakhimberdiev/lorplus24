import { branchLabels, topicLabels, whenLabels } from "./options";
import { prettyPhone, normalizePhone } from "./phone";
import type { LeadRequest } from "./schema";

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

/** Escape for Telegram parse_mode=HTML */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (c) => ESC[c]);
}

const dash = "—";
const v = (s: string | undefined | null) => {
  const t = (s ?? "").trim();
  return t ? escapeHtml(t) : dash;
};

/** "17.12.2026 21:05" in Asia/Tashkent */
export function formatTashkentTime(date: Date): string {
  const parts = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Tashkent",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("day")}.${get("month")}.${get("year")} ${get("hour")}:${get("minute")}`;
}

export function formatUtm(utm: Record<string, string> | undefined): string {
  if (!utm) return dash;
  const entries = Object.entries(utm).filter(([, val]) => val);
  if (!entries.length) return dash;
  return entries.map(([k, val]) => `${escapeHtml(k)}=${escapeHtml(val)}`).join(", ");
}

/** Telegram message (Russian, HTML). Every user-supplied value is escaped. */
export function formatLeadMessage(lead: LeadRequest, now: Date = new Date()): string {
  const phone = normalizePhone(lead.phone);
  const topic = lead.topic ? topicLabels[lead.topic].ru : "";
  const lines = [
    "🆕 <b>Новая заявка с сайта</b>",
    "",
    `👤 Имя: ${v(lead.name)}`,
    `📞 Телефон: ${phone ? `+${phone}` : v(lead.phone)}${phone ? ` (${escapeHtml(prettyPhone(lead.phone))})` : ""}`,
    `🏥 Филиал: ${escapeHtml(branchLabels[lead.branch].ru)}`,
    `🩺 Услуга: ${v(topic)}`,
    `🕒 Когда: ${escapeHtml(whenLabels[lead.when].ru)}`,
    `👶 Для ребёнка: ${lead.forChild ? "да" : "нет"}`,
    `💬 Комментарий: ${v(lead.comment)}`,
    `🌐 Страница: ${v(lead.page)} | Язык: ${lead.locale}`,
    `📊 UTM: ${formatUtm(lead.utm)}`,
    `⏱ Время: ${formatTashkentTime(now)}`,
  ];
  return lines.join("\n");
}
