import { expect, test, type Page } from "@playwright/test";

/** Widths from the brief, plus a phone in landscape. */
const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 414, height: 896 },
  { width: 768, height: 1024 },
  { width: 834, height: 1112 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 844, height: 390 }, // landscape phone
];

const PAGES = [
  { name: "home", path: "/" },
  { name: "service", path: "/uslugi/udalenie-sernoy-probki" },
  { name: "branch", path: "/kliniki/yunusabad" },
  { name: "kids-uz", path: "/uz/bolalar-lor" },
];

async function overflow(page: Page) {
  return page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    inner: window.innerWidth,
    culprits: [...document.querySelectorAll<HTMLElement>("body *")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.right > window.innerWidth + 1 && getComputedStyle(el).position !== "fixed";
      })
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`),
  }));
}

/**
 * Interactive controls must be at least 44×44 CSS px (WCAG 2.5.5 / brief).
 * Inline links inside running text are exempt (WCAG 2.5.8 inline exception).
 */
async function smallTargets(page: Page) {
  return page.evaluate(() => {
    const inline = (el: Element) => !!el.closest("p, label, .prose-lp li, small, [data-inline-link]");
    // "Stretched" card links: the ::after overlay makes the whole card the target
    const stretched = (el: Element) => getComputedStyle(el, "::after").position === "absolute";
    return [...document.querySelectorAll<HTMLElement>("a[href], button, select, input, textarea, summary")]
      .filter((el) => {
        if (el.closest('[aria-hidden="true"], dialog:not([open])')) return false;
        if (el instanceof HTMLInputElement && ["hidden", "checkbox", "radio"].includes(el.type)) return false;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        if (el.classList.contains("sr-only")) return false; // skip link: only shown on focus
        if (el.tagName === "A" && (inline(el) || stretched(el))) return false;
        return r.height < 43.5 || r.width < 43.5;
      })
      .slice(0, 40)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)}" ${Math.round(r.width)}×${Math.round(r.height)}`;
      });
  });
}

async function smallInputs(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("input, select, textarea")]
      .filter((el) => el.getBoundingClientRect().width > 0 && parseFloat(getComputedStyle(el).fontSize) < 16)
      .map((el) => el.id || el.getAttribute("name") || el.tagName),
  );
}

for (const vp of VIEWPORTS) {
  test.describe(`${vp.width}×${vp.height}`, () => {
    test.use({ viewport: vp, hasTouch: vp.width < 1024 });

    for (const p of PAGES) {
      test(`${p.name}: no horizontal scroll, 44px targets, 16px inputs`, async ({ page }) => {
        await page.goto(p.path, { waitUntil: "load" });
        const o = await overflow(page);
        expect(o.scroll, `overflow by: ${o.culprits.join(", ")}`).toBeLessThanOrEqual(o.inner);
        expect(await smallTargets(page)).toEqual([]);
        expect(await smallInputs(page)).toEqual([]);
      });
    }

    test("open form fits the screen", async ({ page }) => {
      await page.goto("/", { waitUntil: "load" });
      const opener = vp.width < 768 ? page.getByTestId("sticky-book") : page.getByTestId("header-book");
      await opener.click();
      const dialog = page.getByTestId("lead-dialog");
      await expect(dialog).toBeVisible();
      const box = (await dialog.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(vp.width + 1);
      // the submit button can be reached (scrolling inside the sheet is fine)
      const submit = dialog.getByRole("button", { name: /Записаться/ });
      await submit.scrollIntoViewIfNeeded();
      await expect(submit).toBeInViewport();
      expect(await smallTargets(page)).toEqual([]);
      const o = await overflow(page);
      expect(o.scroll).toBeLessThanOrEqual(o.inner);
    });
  });
}
