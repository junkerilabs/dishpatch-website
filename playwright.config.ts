import { defineConfig, devices } from "@playwright/test";

// This Mac runs three Dishpatch projects side by side. The website keeps to
// ports 4321 (next dev) and 4322 (the built site).
// A second copy of the website on this Mac can already hold 4321: DEV_PORT
// moves this run's `next dev` to another port.
const BUILT = 4322;
const DEV = Number(process.env.DEV_PORT ?? 4321);

// Tests named *.dev.spec.ts run against `next dev`: bookings are open only in
// local development, so the flow from the form onward can only be tested there.
const DEV_ONLY = /\.dev\.spec\.ts$/;

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: true,
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://localhost:${BUILT}`, trace: "retain-on-failure" },
  projects: [
    {
      name: "desktop",
      testIgnore: DEV_ONLY,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      name: "phone",
      testIgnore: DEV_ONLY,
      use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } },
    },
    // The same tests in the other two browser engines: Firefox, and WebKit,
    // which is the engine of Safari on a Mac and of every browser on an iPhone.
    {
      name: "firefox",
      testIgnore: DEV_ONLY,
      use: {
        ...devices["Desktop Firefox"],
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      name: "safari",
      testIgnore: DEV_ONLY,
      use: {
        ...devices["Desktop Safari"],
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      name: "safari-phone",
      testIgnore: DEV_ONLY,
      use: { ...devices["iPhone 14"], viewport: { width: 390, height: 664 } },
    },
    {
      name: "local-development",
      testMatch: DEV_ONLY,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        baseURL: `http://localhost:${DEV}`,
      },
    },
  ],
  webServer: [
    {
      command: "node scripts/serve.ts",
      url: `http://localhost:${BUILT}`,
      env: { PORT: String(BUILT) },
      reuseExistingServer: false,
    },
    {
      command: `npx next dev --port ${DEV}`,
      url: `http://localhost:${DEV}/demo`,
      timeout: 120_000,
      reuseExistingServer: false,
    },
  ],
});
