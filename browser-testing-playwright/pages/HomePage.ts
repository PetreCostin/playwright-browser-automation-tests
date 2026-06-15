import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://example.com');
  }

  async search(query: string) {
    await this.page.fill('#search', query);
    await this.page.press('#search', 'Enter');
  }

  async addToCart(productName: string) {
    await this.page.click(`text=${productName}`);
    await this.page.click('button[data-action="add-to-cart"]');
  }
}
