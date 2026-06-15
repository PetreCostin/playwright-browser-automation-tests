import { test, expect } from '../fixtures';
import users from '../test-data/users.json';

test.describe('Logout', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users[0].email, users[0].password);
    await page.waitForURL(/dashboard/);
  });

  test('user is redirected to login after logout', async ({ page }) => {
    await page.click('[data-action="logout"]');
    await expect(page).toHaveURL(/login/);
  });

  test('user cannot access dashboard after logout', async ({ page }) => {
    await page.click('[data-action="logout"]');
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/login/);
  });

  test('session cookie is cleared after logout', async ({ page, context }) => {
    await page.click('[data-action="logout"]');
    const cookies = await context.cookies();
    const sessionCookie = cookies.find((c) => c.name === 'session');
    expect(sessionCookie).toBeUndefined();
  });
});
