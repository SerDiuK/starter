import { defineConfig, devices } from "@playwright/test";

const port = 3100;

export default defineConfig({
    testDir: "e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    use: {
        baseURL: `http://localhost:${port}`,
        trace: "retain-on-failure",
    },
    projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
    webServer: {
        command: `pnpm db:migrate && pnpm build && pnpm start --port ${port}`,
        env: { DATABASE_URL: "file:.data/e2e.db" },
        url: `http://localhost:${port}`,
        reuseExistingServer: !process.env.CI,
    },
});
