// @ts-check
const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: 'tests',
  use: {
    baseURL: 'http://localhost:4173',
    // Optional: point at an installed Chrome instead of Playwright's download
    ...(process.env.PW_CHROME ? { launchOptions: { executablePath: process.env.PW_CHROME, args: ['--no-sandbox'] } } : {}),
  },
  webServer: { command: 'npx http-server site -p 4173 -c-1 -s', port: 4173, reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
});
