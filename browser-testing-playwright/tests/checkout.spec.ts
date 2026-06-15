import { test, expect } from '../fixtures';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import users from '../test-data/users.json';

test.describe('Checkout', () => {
  test('user can complete checkout', async ({ page, loginPage, homePage }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users[0].email, users[0].password);

    await homePage.addToCart('Sample Product');

    await cartPage.goto();
    await cartPage.verifyItemPresent('Sample Product');
    await cartPage.proceedToCheckout();

    await checkoutPage.fillShipping({
      firstName: 'John',
      lastName: 'Doe',
      address: '123 Main St',
      city: 'Springfield',
      zip: '12345',
      country: 'US',
    });

    await checkoutPage.fillPayment({
      cardNumber: '4111111111111111',
      expiry: '12/26',
      cvv: '123',
    });

    await checkoutPage.confirmOrder();
    await checkoutPage.verifyOrderConfirmed();
  });

  test('checkout requires login', async ({ page, loginPage }) => {
    await page.goto('/checkout');
    await expect(page).toHaveURL(/login/);
  });

  test('order number is displayed after successful checkout', async ({
    page,
    loginPage,
    homePage,
  }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users[0].email, users[0].password);
    await homePage.addToCart('Sample Product');

    await cartPage.goto();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillShipping({
      firstName: 'Jane',
      lastName: 'Smith',
      address: '456 Oak Ave',
      city: 'Portland',
      zip: '97201',
      country: 'US',
    });

    await checkoutPage.fillPayment({
      cardNumber: '4111111111111111',
      expiry: '12/26',
      cvv: '456',
    });

    await checkoutPage.confirmOrder();
    await checkoutPage.verifyOrderConfirmed();

    const orderNumber = await checkoutPage.getOrderNumber();
    expect(orderNumber.trim().length).toBeGreaterThan(0);
  });
});
