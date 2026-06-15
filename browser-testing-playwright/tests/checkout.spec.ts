import { test, expect } from '../fixtures';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import users from '../test-data/users.json';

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
