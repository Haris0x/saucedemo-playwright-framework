import { ProductItem } from '../components/ProductItem';
import type { Product } from '../data/products';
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

  /** Addresses of the product images that have finished loading, in page order. */
  async loadedImages(): Promise<string[]> {
    return this.images.evaluateAll((images: HTMLImageElement[]) =>
      images.filter((image) => image.complete && image.naturalWidth > 0).map((image) => image.src),
    );
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
  }
}
