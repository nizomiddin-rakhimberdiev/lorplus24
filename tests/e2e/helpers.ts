import { expect, type Page } from "@playwright/test";

export const MOCK = "http://127.0.0.1:4010";

export async function tgMessages(): Promise<Array<{ token: string; chat_id: string; text: string; parse_mode: string }>> {
  const res = await fetch(`${MOCK}/__messages`);
  return res.json();
}

export async function waitForMessage(marker: string) {
  await expect
    .poll(async () => (await tgMessages()).find((m) => m.text.includes(marker)), { timeout: 10_000 })
    .toBeTruthy();
  return (await tgMessages()).find((m) => m.text.includes(marker))!;
}

/** Fill the lead form inside `scope` (a form test id). */
export async function fillLead(
  page: Page,
  formTestId: string,
  v: { name: string; phone: string; branch: string; topic?: string; when?: string; child?: boolean; comment?: string },
) {
  const form = page.getByTestId(formTestId);
  await form.getByLabel(/^(Имя|Ism)/).fill(v.name);
  await form.getByLabel(/^(Телефон|Telefon)/).pressSequentially(v.phone);
  await form.getByLabel(/^(Клиника|Klinika)/).selectOption(v.branch);
  if (v.topic) await form.getByLabel(/^(Услуга|Xizmat)/).selectOption(v.topic);
  if (v.when) await form.getByText(v.when, { exact: true }).click();
  if (v.child) await form.getByRole("switch").check({ force: true });
  if (v.comment) await form.getByLabel(/^(Комментарий|Izoh)/).fill(v.comment);
  await form.getByRole("checkbox", { name: /персональных|shaxsiy/ }).check();
  return form;
}
