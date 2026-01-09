import { test, expect } from '@playwright/test';

test('Seed – launch browser and navigate to VA.gov', async ({ page }) => {
  await page.goto('/');

  // Light sanity check so the test actually "means something"
  await expect(page).toHaveTitle(/Veterans Affairs/i);
});
