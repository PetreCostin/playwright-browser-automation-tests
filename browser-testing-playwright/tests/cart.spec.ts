import { test, expect } from '../fixtures';
import products from '../test-data/products.json';
import users from '../test-data/users.json';

test.describe('Cart', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users[0].email, users[0].password);
    await page.waitForURL(/dashboard/);
  });

  test('item is added to cart', async ({ homePage, cartPage }) => {
    await homePage.goto();
    await homePage.addToCart(products[0].name);

    await cartPage.goto();
    await cartPage.verifyItemPresent(products[0].name);
  });

  test('item can be removed from cart', async ({ homePage, cartPage }) => {
    await homePage.goto();
    await homePage.addToCart(products[0].name);

    await cartPage.goto();
    await cartPage.verifyItemPresent(products[0].name);
    await cartPage.removeItem(products[0].name);
    await cartPage.verifyItemAbsent(products[0].name);
  });

  test('cart shows correct item count after adding multiple products', async ({
    homePage,
    cartPage,
  }) => {
    await homePage.goto();
    await homePage.addToCart(products[0].name);
    await homePage.addToCart(products[1].name);

    await cartPage.goto();
    const count = await cartPage.getItemCount();
    expect(count).toBe(2);
  });

  test('cart total is visible', async ({ homePage, cartPage }) => {
    await homePage.goto();
    await homePage.addToCart(products[0].name);

    await cartPage.goto();
    const total = await cartPage.getTotal();
    expect(total.trim().length).toBeGreaterThan(0);
  });
});
