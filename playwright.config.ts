// Every test runs at three widths, the small one first: the views are made
// for a phone, and wider ones only add to it.
import { defineConfig, devices } from "@playwright/test";

// Not 4173 or 4174, which the tests of the client use.
const PORT = 4273;

export default defineConfig({
  testDir: "test/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI
    ? [["list"], ["html", { open: "never", outputFolder: "results/e2e-html" }]]
    : "list",
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    {
      name: "small",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 360, height: 640 },
        hasTouch: true,
      },
    },
    {
      name: "medium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 768, height: 1024 },
        hasTouch: true,
      },
    },
    {
      name: "large",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  webServer: {
    // The development server, where React runs code twice to find mistakes.
    command: `npm start -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    // Never another worktree's server on the same port.
    reuseExistingServer: false,
  },
});
