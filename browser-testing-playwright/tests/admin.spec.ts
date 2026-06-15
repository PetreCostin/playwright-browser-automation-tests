import { test, expect } from '../fixtures';
import users from '../test-data/users.json';

const admin = users.find((u) => u.role === 'admin')!;

test.describe('Admin', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(admin.email, admin.password);
    await page.waitForURL(/dashboard/);
  });

  test('admin can access admin panel', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/admin/);
    await expect(page.locator('h1')).toContainText(/admin/i);
  });

  test('admin panel shows user management section', async ({ page }) => {
    await page.goto('/admin/users');
    await expect(page.locator('.user-list')).toBeVisible();
  });

  test('admin can see all orders', async ({ page }) => {
    await page.goto('/admin/orders');
    await expect(page.locator('.orders-table')).toBeVisible();
  });
});
