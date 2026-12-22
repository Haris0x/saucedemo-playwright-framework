import type { Locator } from '@playwright/test';

/** One product, wherever it is shown: the list, its details, the cart or the overview. */
export class ProductItem {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  readonly addButton: Locator;
  readonly removeButton: Locator;

  constructor(root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.description = root.getByTestId('inventory-item-desc');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }

  async openDetails(): Promise<void> {
    await this.name.click();
  }
}
