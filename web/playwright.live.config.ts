import { defineConfig, devices } from "@playwright/test";

/* The live flow (server sign-in, Supervisor approval, online saving) against a Neon TEST branch.
     TEST_DATABASE_URL=<website login on the test branch> npx playwright test -c playwright.live.config.ts
   Builds into .next-live with NEXT_PUBLIC_MODE=live; the bot is not called (BOT_URL unset). */
export default defineConfig({
  testDir: "e2e-live",
  timeout: 60_000,
  workers: 1,
  use: { baseURL: "http://localhost:3124", ...devices["Desktop Chrome"], viewport: { width: 375, height: 812 }, hasTouch: true },
  webServer: {
    command: "npx next build && npx next start -p 3124",
    url: "http://localhost:3124",
    reuseExistingServer: false,
    timeout: 300_000,
    env: { NEXT_PUBLIC_MODE: "live", NEXT_PUBLIC_BOT_USERNAME: "qadam_test_bot", NEXT_DIST_DIR: ".next-live", DATABASE_URL: process.env.TEST_DATABASE_URL ?? "", NODE_ENV: "production" },
  },
});
