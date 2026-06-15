import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('user can search for a product', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.search('laptop');

  await expect(page).toHaveURL(/search/);
  await expect(page.locator('.search-results')).toBeVisible();
});
