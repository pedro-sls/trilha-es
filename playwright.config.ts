import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

/** Runs against the static export; `npm run build` must come first. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // The Python runtime and the accessibility scans are heavy; more workers time out.
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://localhost:${PORT}`, trace: "on-first-retry" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `tsx tests/e2e/static-server.mts ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
