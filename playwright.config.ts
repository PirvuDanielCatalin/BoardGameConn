import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const PORT = process.env.BGC_E2E_PORT || '3123';
const baseURL = `http://127.0.0.1:${PORT}`;

const chromiumCandidates = [
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  '/root/.cache/ms-playwright/chromium-1140/chrome-linux/chrome',
  '/root/.cache/ms-playwright/chromium-1260/chrome-linux-arm64/chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
].filter((value): value is string => Boolean(value));

const executablePath = chromiumCandidates.find((candidate) => existsSync(candidate));

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: executablePath ? { executablePath } : {},
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium', viewport: { width: 1280, height: 900 } },
    },
  ],
  webServer: {
    command: 'node scripts/start-test-server.mjs',
    url: `${baseURL}/api/health`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: { BGC_E2E_PORT: PORT },
  },
});
