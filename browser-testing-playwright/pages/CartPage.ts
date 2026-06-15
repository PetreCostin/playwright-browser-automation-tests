import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/cart');
  }

  async getItemCount(): Promise<number> {
    const items = this.page.locator('.cart-item');
    return items.count();
  }

  async removeItem(productName: string) {
    await this.page
      .locator('.cart-item', { hasText: productName })
      .locator('button[data-action="remove"]')
      .click();
  }

  async getTotal(): Promise<string> {
    return (await this.page.locator('.cart-total').textContent()) ?? '';
  }

  async verifyItemPresent(productName: string) {
    await expect(
      this.page.locator('.cart-item', { hasText: productName })
    ).toBeVisible();
  }

  async verifyItemAbsent(productName: string) {
    await expect(
      this.page.locator('.cart-item', { hasText: productName })
    ).not.toBeVisible();
  }

  async proceedToCheckout() {
    await this.page.click('button[data-action="checkout"]');
  }
}
