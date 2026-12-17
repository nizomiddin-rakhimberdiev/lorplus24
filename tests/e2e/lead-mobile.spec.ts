import { expect, test } from "@playwright/test";
import { fillLead, waitForMessage } from "./helpers";

test("mobile: sticky bar opens the form as a bottom-sheet with scroll lock", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(3200);
  await page.getByTestId("sticky-book").click();
  const dialog = page.getByTestId("lead-dialog");
  await expect(dialog).toBeVisible();

  // panel sticks to the bottom edge of the viewport
  const panel = dialog.locator(".lp-dialog__panel");
  const box = (await panel.boundingBox())!;
  const vh = page.viewportSize()!.height;
  expect(Math.abs(box.y + box.height - vh)).toBeLessThan(2);
  await expect(page.locator("html")).toHaveClass(/scroll-locked/);

  // backdrop tap closes
  await page.mouse.click(10, 10);
  await expect(dialog).toBeHidden();
  await expect(page.locator("html")).not.toHaveClass(/scroll-locked/);

  // submit through the sheet
  const marker = `Моб${Date.now()}`;
  await page.getByTestId("sticky-book").click();
  await page.waitForTimeout(3200);
  const form = await fillLead(page, "lead-form-dlg", { name: marker, phone: "933334455", branch: "unknown" });
  await form.getByRole("button", { name: "Записаться" }).click();
  await expect(dialog.getByTestId("lead-success")).toBeVisible();
  expect((await waitForMessage(marker)).text).toContain("Не знаю, подскажите");
});

test("mobile: call button lists all three branch phones", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("sticky-call").click();
  const sheet = page.getByTestId("call-sheet");
  await expect(sheet.locator('a[href^="tel:"]')).toHaveCount(3);
  await expect(sheet.locator('a[href="tel:+998712353804"]')).toBeVisible();
  await expect(sheet.locator('a[href="tel:+998712550150"]')).toBeVisible();
  await expect(sheet.locator('a[href="tel:+998959091003"]')).toBeVisible();
});
