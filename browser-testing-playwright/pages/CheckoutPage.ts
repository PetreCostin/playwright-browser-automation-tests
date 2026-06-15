import { Page, expect } from '@playwright/test';

export interface ShippingDetails {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zip: string;
  country: string;
}

export interface PaymentDetails {
  cardNumber: string;
  expiry: string;
  cvv: string;
}

export class CheckoutPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/checkout');
  }

  async fillShipping(details: ShippingDetails) {
    await this.page.fill('#first-name', details.firstName);
    await this.page.fill('#last-name', details.lastName);
    await this.page.fill('#address', details.address);
    await this.page.fill('#city', details.city);
    await this.page.fill('#zip', details.zip);
    await this.page.selectOption('#country', details.country);
  }

  async fillPayment(details: PaymentDetails) {
    await this.page.fill('#card-number', details.cardNumber);
    await this.page.fill('#card-expiry', details.expiry);
    await this.page.fill('#card-cvv', details.cvv);
  }

  async confirmOrder() {
    await this.page.click('button[data-action="confirm-order"]');
  }

  async verifyOrderConfirmed() {
    await expect(this.page.locator('.order-confirmation')).toBeVisible();
    await expect(this.page).toHaveURL(/order-confirmation/);
  }

  async getOrderNumber(): Promise<string> {
    return (await this.page.locator('.order-number').textContent()) ?? '';
  }
}
