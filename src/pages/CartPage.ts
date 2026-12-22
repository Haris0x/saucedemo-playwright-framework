import { ProductItem } from '../components/ProductItem';
import type { Product } from '../data/products';
import { boxOf, type Box } from '../support/geometry';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly path = '/cart.html';
  private readonly contents = this.page.getByTestId('cart-contents-container');
  private readonly items = this.contents.getByTestId('inventory-item');
  readonly itemNames = this.items.getByTestId('inventory-item-name');
  private readonly footer = this.contents.locator('.cart_footer');
  private readonly checkoutButton = this.page.getByTestId('checkout');
  private readonly continueShoppingButton = this.page.getByTestId('continue-shopping');
  protected readonly landmark = this.checkoutButton;

  item({ name }: Product): ProductItem {
    return new ProductItem(this.items.filter({ has: this.page.getByText(name, { exact: true }) }));
  }

  async checkoutButtonPosition(): Promise<{ button: Box; footer: Box; pageWidth: number }> {
    return {
      button: await boxOf(this.checkoutButton),
      footer: await boxOf(this.footer),
      pageWidth: await this.page.evaluate(() => document.documentElement.clientWidth),
    };
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
