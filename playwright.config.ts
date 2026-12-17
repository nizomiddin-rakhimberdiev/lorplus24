import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }, testIgnore: /screenshots|responsive|-mobile/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /lead-mobile|nav-mobile/ },
    { name: "responsive", use: { ...devices["Desktop Chrome"] }, testMatch: /responsive|screenshots/ },
  ],
  webServer: [
    {
      command: "node tests/e2e/mock-telegram.mjs",
      url: "http://127.0.0.1:4010/",
      reuseExistingServer: !process.env.CI,
    },
    {
      // Requires `npm run build` first (scripts: test:e2e)
      command: `npx next start -p ${PORT}`,
      url: `http://localhost:${PORT}/`,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: {
        TELEGRAM_BOT_TOKEN: "TEST_TOKEN_123",
        TELEGRAM_CHAT_ID: "-100common",
        TELEGRAM_CHAT_ID_MIRABAD: "-100mirabad",
        TELEGRAM_API_BASE: "http://127.0.0.1:4010",
        LEAD_RATE_LIMIT: "1000",
      },
    },
  ],
});
