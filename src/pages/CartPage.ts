import { ProductItem } from '../components/ProductItem';
import type { Product } from '../data/products';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly path = '/cart.html';
  private readonly contents = this.page.getByTestId('cart-contents-container');
  private readonly items = this.contents.getByTestId('inventory-item');
  readonly itemNames = this.items.getByTestId('inventory-item-name');
  private readonly checkoutButton = this.page.getByTestId('checkout');
  private readonly continueShoppingButton = this.page.getByTestId('continue-shopping');
  protected readonly landmark = this.checkoutButton;

  item({ name }: Product): ProductItem {
    return new ProductItem(this.items.filter({ has: this.page.getByText(name, { exact: true }) }));
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
