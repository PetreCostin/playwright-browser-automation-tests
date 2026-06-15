import { test, expect } from '../fixtures';

test.describe('Login', () => {
  test('user can login successfully', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('student@test.com', 'Password123');
    await expect(page).toHaveURL(/dashboard/);
  });

  test('shows error for wrong password', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('student@test.com', 'WrongPassword!');
    await expect(page.locator('.error-message')).toBeVisible();
    await expect(page.locator('.error-message')).toContainText(/invalid|incorrect/i);
  });

  test('shows error for empty email', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', 'Password123');
    await expect(page.locator('.error-message, [aria-invalid="true"]')).toBeVisible();
  });

  test('shows error for empty password', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('student@test.com', '');
    await expect(page.locator('.error-message, [aria-invalid="true"]')).toBeVisible();
  });

  test('shows error for invalid email format', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('not-an-email', 'Password123');
    await expect(page.locator('.error-message, [aria-invalid="true"]')).toBeVisible();
  });

  test('locked user cannot login', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('locked@test.com', 'Password123');
    await expect(page.locator('.error-message')).toBeVisible();
    await expect(page.locator('.error-message')).toContainText(/locked|disabled/i);
  });
});
