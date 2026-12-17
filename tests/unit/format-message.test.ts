import { describe, expect, it } from "vitest";
import { escapeHtml, formatLeadMessage, formatTashkentTime, formatUtm } from "@/lib/lead/format-message";
import type { LeadRequest } from "@/lib/lead/schema";

const base: LeadRequest = {
  name: "Анна",
  phone: "+998 (90) 123-45-67",
  branch: "yunusabad",
  topic: "ear-pain",
  when: "now",
  forChild: true,
  comment: "Болит с ночи",
  consent: true,
  elapsedMs: 12000,
  page: "/uslugi/konsultaciya-lor",
  locale: "ru",
  utm: { utm_source: "instagram", utm_campaign: "winter" },
};

// 2026-12-17 18:05 UTC = 23:05 in Tashkent (UTC+5)
const NOW = new Date(Date.UTC(2026, 11, 17, 18, 5));

describe("escapeHtml", () => {
  it("escapes Telegram HTML special chars", () => {
    expect(escapeHtml(`<b>"Tom" & Jerry</b>`)).toBe("&lt;b&gt;&quot;Tom&quot; &amp; Jerry&lt;/b&gt;");
  });
});

describe("formatTashkentTime", () => {
  it("formats in Asia/Tashkent as DD.MM.YYYY HH:mm", () => {
    expect(formatTashkentTime(NOW)).toBe("17.12.2026 23:05");
  });
  it("rolls the date over after midnight in Tashkent", () => {
    expect(formatTashkentTime(new Date(Date.UTC(2026, 11, 31, 19, 30)))).toBe("01.01.2027 00:30");
  });
});

describe("formatLeadMessage", () => {
  it("renders all fields in the agreed format", () => {
    const msg = formatLeadMessage(base, NOW);
    expect(msg).toBe(
      [
        "🆕 <b>Новая заявка с сайта</b>",
        "",
        "👤 Имя: Анна",
        "📞 Телефон: +998901234567 (+998 90 123-45-67)",
        "🏥 Филиал: Юнусабад",
        "🩺 Услуга: Болит ухо",
        "🕒 Когда: Сейчас",
        "👶 Для ребёнка: да",
        "💬 Комментарий: Болит с ночи",
        "🌐 Страница: /uslugi/konsultaciya-lor | Язык: ru",
        "📊 UTM: utm_source=instagram, utm_campaign=winter",
        "⏱ Время: 17.12.2026 23:05",
      ].join("\n"),
    );
  });

  it("escapes every user-supplied value", () => {
    const msg = formatLeadMessage(
      {
        ...base,
        name: "<script>x</script>",
        comment: 'a & b <i>"c"</i>',
        page: "/?q=<b>",
        utm: { utm_source: "<x>" },
      },
      NOW,
    );
    expect(msg).not.toContain("<script>");
    expect(msg).not.toContain("<i>");
    expect(msg).toContain("&lt;script&gt;x&lt;/script&gt;");
    expect(msg).toContain("a &amp; b &lt;i&gt;&quot;c&quot;&lt;/i&gt;");
    expect(msg).toContain("/?q=&lt;b&gt;");
    expect(msg).toContain("utm_source=&lt;x&gt;");
    // only our own <b> tag survives
    expect(msg.match(/<[a-z]/g)).toEqual(["<b"]);
  });

  it("shows a dash for empty optional fields", () => {
    const msg = formatLeadMessage(
      { ...base, topic: "", comment: "   ", utm: undefined, forChild: false, branch: "unknown" },
      NOW,
    );
    expect(msg).toContain("🩺 Услуга: —");
    expect(msg).toContain("💬 Комментарий: —");
    expect(msg).toContain("📊 UTM: —");
    expect(msg).toContain("👶 Для ребёнка: нет");
    expect(msg).toContain("🏥 Филиал: Не знаю, подскажите");
  });

  it("formats UTM with empty values skipped", () => {
    expect(formatUtm({ utm_source: "", utm_medium: "cpc" })).toBe("utm_medium=cpc");
    expect(formatUtm({})).toBe("—");
  });
});
