import { describe, expect, it } from "vitest";
import { createRateLimiter } from "@/lib/lead/rate-limit";
import { resolveChatId } from "@/lib/lead/telegram";
import { translatePath } from "@/i18n/routes";

describe("rate limiter", () => {
  it("allows 5 per 10 minutes per key", () => {
    const rl = createRateLimiter({ limit: 5, windowMs: 600_000 });
    for (let i = 0; i < 5; i++) expect(rl.check("ip", 1000 + i).allowed).toBe(true);
    expect(rl.check("ip", 2000).allowed).toBe(false);
    expect(rl.check("other", 2000).allowed).toBe(true);
    expect(rl.check("ip", 1000 + 600_001).allowed).toBe(true);
  });
});

describe("resolveChatId", () => {
  const env = { TELEGRAM_CHAT_ID: "common", TELEGRAM_CHAT_ID_MIRABAD: "mir" } as unknown as NodeJS.ProcessEnv;
  it("uses branch chat when set, common otherwise", () => {
    expect(resolveChatId("mirabad", env)).toBe("mir");
    expect(resolveChatId("yunusabad", env)).toBe("common");
    expect(resolveChatId("unknown", env)).toBe("common");
    expect(resolveChatId("chirchik", {} as NodeJS.ProcessEnv)).toBeUndefined();
  });
});

describe("translatePath", () => {
  it("maps pages between languages", () => {
    expect(translatePath("/", "uz")).toBe("/uz");
    expect(translatePath("/uz", "ru")).toBe("/");
    expect(translatePath("/uslugi", "uz")).toBe("/uz/xizmatlar");
    expect(translatePath("/uslugi/konsultaciya-lor", "uz")).toBe("/uz/xizmatlar/lor-konsultatsiya");
    expect(translatePath("/uz/klinikalar/chirchiq", "ru")).toBe("/kliniki/chirchik");
    expect(translatePath("/uz/maxfiylik/", "ru")).toBe("/privacy");
    expect(translatePath("/nonexistent", "uz")).toBe("/uz");
  });
});
