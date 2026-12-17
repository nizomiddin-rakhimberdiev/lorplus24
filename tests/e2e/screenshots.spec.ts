import { test, type Page } from "@playwright/test";

/**
 * Not a check: renders docs/screenshots for the presentation.
 * Run: npx playwright test --project=responsive screenshots
 */
const OUT = "docs/screenshots";

const SHOTS = [
  { name: "home", path: "/" },
  { name: "service-earwax", path: "/uslugi/udalenie-sernoy-probki" },
  { name: "kids", path: "/detskiy-lor" },
  { name: "branch-yunusabad", path: "/kliniki/yunusabad" },
  { name: "clinics", path: "/kliniki" },
  { name: "uz-home", path: "/uz" },
];

const SIZES = [
  { tag: "390", viewport: { width: 390, height: 844 }, mobile: true },
  { tag: "1440", viewport: { width: 1440, height: 900 }, mobile: false },
];

/** Scroll through the page so lazy images load before a full-page shot. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

for (const size of SIZES) {
  test.describe(`screens ${size.tag}`, () => {
    test.use({ viewport: size.viewport, hasTouch: size.mobile, deviceScaleFactor: 1 });

    for (const s of SHOTS) {
      test(s.name, async ({ page }) => {
        await page.goto(s.path, { waitUntil: "load" });
        await settle(page);
        // fixed bottom bar would be stamped mid-page in a full-page capture
        await page.addStyleTag({ content: '[data-testid="sticky-bar"]{display:none!important}' });
        await page.screenshot({ path: `${OUT}/${s.name}-${size.tag}.png`, fullPage: true });
      });
    }

    test("form-open", async ({ page }) => {
      await page.goto("/", { waitUntil: "load" });
      await page.getByTestId(size.mobile ? "sticky-book" : "header-book").click();
      await page.getByTestId("lead-dialog").waitFor();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${OUT}/form-open-${size.tag}.png` });
    });
  });
}

test.describe("landscape", () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true });
  test("home first screen", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await page.screenshot({ path: `${OUT}/home-844x390.png` });
  });
});
