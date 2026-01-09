import { test as base, expect as baseExpect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 45000 });
    await use(page);
  },
});

export const expect = baseExpect;

// Optional global hook for after all tests
test.afterAll(async () => {
  console.log('Test execution completed.');
});

export default test;