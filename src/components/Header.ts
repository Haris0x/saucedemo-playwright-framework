import type { Locator, Page } from '@playwright/test';
import { boxOf, type Box } from '../support/geometry';

export class Header {
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartContainer: Locator;
  private readonly bar: Locator;
  private readonly cartLink: Locator;

  constructor(page: Page) {
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartContainer = page.locator('#shopping_cart_container');
    this.bar = page.getByTestId('primary-header');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async cartPosition(): Promise<{ cart: Box; header: Box }> {
    return { cart: await boxOf(this.cartContainer), header: await boxOf(this.bar) };
  }
}
