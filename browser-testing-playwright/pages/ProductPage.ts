import { Page, expect } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  async goto(productSlug: string) {
    await this.page.goto(`/products/${productSlug}`);
  }

  async getTitle(): Promise<string> {
    return (await this.page.locator('h1.product-title').textContent()) ?? '';
  }

  async getPrice(): Promise<string> {
    return (await this.page.locator('.product-price').textContent()) ?? '';
  }

  async getDescription(): Promise<string> {
    return (
      (await this.page.locator('.product-description').textContent()) ?? ''
    );
  }

  async addToCart() {
    await this.page.click('button[data-action="add-to-cart"]');
  }

  async verifyAddedToCart() {
    await expect(this.page.locator('.cart-notification')).toBeVisible();
  }

  async selectQuantity(quantity: number) {
    await this.page.fill('#quantity', String(quantity));
  }
}
