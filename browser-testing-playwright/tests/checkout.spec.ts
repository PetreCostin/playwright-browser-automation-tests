import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import users from '../test-data/users.json';

test('user can complete checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  await loginPage.goto();
  await loginPage.login(users[0].email, users[0].password);

  await homePage.addToCart('Sample Product');

  await page.goto('https://example.com/cart');
  await page.click('button[data-action="checkout"]');

  await expect(page).toHaveURL(/checkout/);
});
