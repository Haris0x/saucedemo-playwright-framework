import { ProductItem } from '../components/ProductItem';
import type { Product } from '../data/products';
import { boxOf, isInside } from '../support/geometry';
import { BasePage } from './BasePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class ProductsPage extends BasePage {
  readonly path = '/inventory.html';
  private readonly items = this.page.getByTestId('inventory-list').getByTestId('inventory-item');
  protected readonly landmark = this.items.first();
  readonly itemNames = this.items.getByTestId('inventory-item-name');
  readonly itemPrices = this.items.getByTestId('inventory-item-price');
  readonly activeSort = this.page.getByTestId('active-option');
  private readonly images = this.items.locator('img');
  private readonly sortSelect = this.page.getByTestId('product-sort-container');

  item({ name }: Product): ProductItem {
    return new ProductItem(this.items.filter({ has: this.page.getByText(name, { exact: true }) }));
  }

  /** For each product, in page order, whether its name is aligned to the right. */
  async namesAlignedRight(): Promise<boolean[]> {
    return this.itemNames.evaluateAll((names) =>
      names.map((name) => getComputedStyle(name).textAlign === 'right'),
    );
  }

  /** For each product, in page order, whether its button is inside the product's card. */
  async buttonsInsideCards(): Promise<boolean[]> {
    const cards = await this.items.all();
    return Promise.all(
      cards.map(async (card) => {
        const button = new ProductItem(card).addButton;
        return isInside(await boxOf(button), await boxOf(card));
      }),
    );
  }

  /** The prices as they are now, for users whose prices are random. */
  async shownPrices(): Promise<string[]> {
    return this.itemPrices.allTextContents();
  }

  /** Addresses of the product images that have finished loading, in page order. */
  async loadedImages(): Promise<string[]> {
    return this.images.evaluateAll((images: HTMLImageElement[]) =>
      images.filter((image) => image.complete && image.naturalWidth > 0).map((image) => image.src),
    );
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
  }

  /** Sorts, accepts the alert this opens, and returns the alert's text. */
  async sortAndAcceptAlert(option: SortOption): Promise<string> {
    const alertText = this.page.waitForEvent('dialog').then(async (dialog) => {
      const text = dialog.message();
      await dialog.accept();
      return text;
    });
    await this.sortBy(option);
    return alertText;
  }
}
