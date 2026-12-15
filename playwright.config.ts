import { defineConfig, devices } from '@playwright/test';

// Not 4200: a dev server left open there talks to the cloud project, not to local Supabase.
const PORT = 4300;
const isCI = !!process.env['CI'];

// End-to-end tests against the local Supabase stack: run `npm run db:start` first.
export default defineConfig({
  testDir: './e2e',
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: devices['Desktop Chrome'] }],
  webServer: {
    command: `npx ng serve --configuration e2e --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Always a fresh server, so the tests never run against another configuration.
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
