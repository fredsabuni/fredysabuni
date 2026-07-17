import { defineConfig, devices } from "@playwright/test";

/**
 * E2E config for the FredySabuni site.
 *
 * `npm run e2e`        → headless run (CI-style, fast).
 * `npm run e2e:chrome` → opens your real Google Chrome and walks it slowly
 *                        so you can watch the path-builder run.
 *
 * Assumes the dev server is already up on :3000. Set E2E_START=1 to have
 * Playwright boot `next dev` itself.
 */
export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chrome",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
  ],
  ...(process.env.E2E_START
    ? {
        webServer: {
          command: "npm run dev",
          url: "http://localhost:3000",
          reuseExistingServer: true,
          timeout: 60_000,
        },
      }
    : {}),
});
