import { ProductItem } from '../components/ProductItem';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  readonly path = '/inventory-item.html';
  private readonly backButton = this.page.getByTestId('back-to-products');
  protected readonly landmark = this.backButton;
  readonly item = new ProductItem(this.page.getByTestId('inventory-item'));

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}
