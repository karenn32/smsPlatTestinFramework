import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

const reporters: any[] = [
  ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ['junit', { outputFile: 'test-results/junit.xml' }],
  ['list'],
];

if (process.env.REPORT_TO_QASE === 'true') {
  reporters.push([
    'playwright-qase-reporter',
    {
      mode: 'testops',
      testops: {
        api: { token: process.env.QASE_TESTOPS_API_TOKEN },
        project: 'GATUM',
        run: {
          title: 'UI regression run',
          autocreate: false,
        },
      },
      uploadAttachments: true,
    },
  ]);
}

export default defineConfig({
  testDir: './tests',
  timeout: 300_000,
  expect: { timeout: 30_000 },
  reporter: reporters,
  workers: 1,
  use: {
    headless: true,
    // headless: false,
    actionTimeout: 20_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'gatum',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
