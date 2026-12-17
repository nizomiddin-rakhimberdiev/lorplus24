import { expect, test } from "@playwright/test";
import { fillLead, waitForMessage } from "./helpers";

test.describe("lead form → /api/lead → Telegram (mocked)", () => {
  test("hero form submits and the message reaches Telegram in the agreed format", async ({ page }) => {
    const marker = `Тест${Date.now()}`;
    await page.goto("/?utm_source=instagram&utm_campaign=e2e");
    await page.waitForTimeout(3200); // anti-spam: humans need > 3 s
    const form = await fillLead(page, "lead-form-hero", {
      name: `${marker} <b>&`,
      phone: "901234567",
      branch: "yunusabad",
      topic: "ear-pain",
      when: "Сегодня",
      child: true,
      comment: "Болит <i>ухо</i>",
    });
    await expect(form.getByLabel(/^Телефон/)).toHaveValue("+998 (90) 123-45-67");
    await form.getByRole("button", { name: "Записаться" }).click();
    await expect(page.getByTestId("lead-success")).toBeVisible();
    await expect(page.getByTestId("lead-success").getByRole("link", { name: /Позвонить сейчас/ })).toHaveAttribute(
      "href",
      "tel:+998712353804",
    );

    const msg = await waitForMessage(marker);
    expect(msg.token).toBe("TEST_TOKEN_123");
    expect(msg.chat_id).toBe("-100common");
    expect(msg.parse_mode).toBe("HTML");
    expect(msg.text).toContain("🆕 <b>Новая заявка с сайта</b>");
    expect(msg.text).toContain(`👤 Имя: ${marker} &lt;b&gt;&amp;`);
    expect(msg.text).toContain("📞 Телефон: +998901234567");
    expect(msg.text).toContain("🏥 Филиал: Юнусабад");
    expect(msg.text).toContain("🩺 Услуга: Болит ухо");
    expect(msg.text).toContain("🕒 Когда: Сегодня");
    expect(msg.text).toContain("👶 Для ребёнка: да");
    expect(msg.text).toContain("💬 Комментарий: Болит &lt;i&gt;ухо&lt;/i&gt;");
    expect(msg.text).toContain("Язык: ru");
    expect(msg.text).toContain("utm_source=instagram");
    expect(msg.text).toMatch(/⏱ Время: \d{2}\.\d{2}\.\d{4} \d{2}:\d{2}/);
  });

  test("a branch with its own chat id gets the lead there", async ({ page }) => {
    const marker = `Мираб${Date.now()}`;
    await page.goto("/");
    await page.waitForTimeout(3200);
    const form = await fillLead(page, "lead-form-hero", { name: marker, phone: "711234567", branch: "mirabad" });
    await form.getByRole("button", { name: "Записаться" }).click();
    await expect(page.getByTestId("lead-success")).toBeVisible();
    expect((await waitForMessage(marker)).chat_id).toBe("-100mirabad");
  });

  test("Uzbek form works and sends language uz", async ({ page }) => {
    const marker = `Uz${Date.now()}`;
    await page.goto("/uz");
    await page.waitForTimeout(3200);
    const form = await fillLead(page, "lead-form-hero", { name: marker, phone: "951234567", branch: "chirchik" });
    await form.getByRole("button", { name: "Yozilish" }).click();
    await expect(page.getByTestId("lead-success")).toContainText("Rahmat");
    expect((await waitForMessage(marker)).text).toContain("Язык: uz");
  });

  test("validation errors are shown under fields and linked via aria-describedby", async ({ page }) => {
    await page.goto("/");
    const form = page.getByTestId("lead-form-hero");
    await form.getByRole("button", { name: "Записаться" }).click();
    const name = form.getByLabel(/^Имя/);
    await expect(name).toHaveAttribute("aria-invalid", "true");
    const errId = await name.getAttribute("aria-describedby");
    await expect(page.locator(`#${errId}`)).toHaveText("Введите имя — минимум 2 символа");
    await expect(form.getByText("Введите номер полностью: +998 (XX) XXX-XX-XX")).toBeVisible();
    await expect(page.locator("#hero-branch-err")).toHaveText("Выберите клинику");
    await expect(form.getByText("Нужно согласие на обработку данных")).toBeVisible();
    await expect(name).toBeFocused();
  });

  test("too-fast submit is rejected as spam", async ({ page }) => {
    await page.goto("/");
    const form = await fillLead(page, "lead-form-hero", { name: "Быстрый бот", phone: "901112233", branch: "yunusabad" });
    await form.getByRole("button", { name: "Записаться" }).click();
    await expect(page.getByTestId("lead-error")).toContainText("слишком быстро");
  });

  test("Telegram outage: error + call/Telegram fallback, entered data is kept", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(3200);
    const form = await fillLead(page, "lead-form-hero", { name: "FAILME Пациент", phone: "901234567", branch: "chirchik" });
    await form.getByRole("button", { name: "Записаться" }).click();
    const err = page.getByTestId("lead-error");
    await expect(err).toBeVisible();
    await expect(err.getByRole("link", { name: /Позвонить сейчас/ })).toHaveAttribute("href", "tel:+998959091003");
    await expect(err.getByRole("link", { name: /Telegram/ })).toHaveAttribute("href", /t\.me\/LOR_PLUS_24_bot\?start=site_/);
    await expect(form.getByLabel(/^Имя/)).toHaveValue("FAILME Пациент");
    await expect(form.getByLabel(/^Телефон/)).toHaveValue("+998 (90) 123-45-67");
  });

  test("header button opens the form in a modal; Esc closes it", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("header-book").click();
    const dialog = page.getByTestId("lead-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "Запись к ЛОР-врачу" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test.describe("/api/lead hardening", () => {
  const valid = {
    name: "Иван",
    phone: "+998 (90) 123-45-67",
    branch: "yunusabad",
    topic: "",
    when: "now",
    forChild: false,
    comment: "",
    consent: true,
    elapsedMs: 5000,
    page: "/",
    locale: "ru",
  };
  test("honeypot is rejected", async ({ request }) => {
    const r = await request.post("/api/lead", { data: { ...valid, website: "http://spam" } });
    expect(r.status()).toBe(400);
    expect(await r.json()).toEqual({ ok: false, error: "spam" });
  });
  test("invalid payload is rejected by the shared zod schema", async ({ request }) => {
    const r = await request.post("/api/lead", { data: { ...valid, phone: "+7 900 000 00 00" } });
    expect(r.status()).toBe(422);
    expect(await r.json()).toEqual({ ok: false, error: "validation" });
  });
  test("broken JSON is a bad request", async ({ request }) => {
    const r = await request.post("/api/lead", { data: Buffer.from("{oops"), headers: { "content-type": "application/json" } });
    expect(r.status()).toBe(400);
  });
});
