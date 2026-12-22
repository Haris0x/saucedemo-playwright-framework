import type { Header } from '../components/Header';
import type { Customer } from '../data/checkout';
import type { Product } from '../data/products';
import type { CartPage } from '../pages/CartPage';
import type { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import type { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import type { ProductsPage } from '../pages/ProductsPage';

/** The steps shared by many tests: from the Products page to a point in the checkout. */
export class CheckoutFlow {
  constructor(
    private readonly productsPage: ProductsPage,
    private readonly header: Header,
    private readonly cartPage: CartPage,
    private readonly informationPage: CheckoutInformationPage,
    private readonly overviewPage: CheckoutOverviewPage,
  ) {}

  async toCart(...products: Product[]): Promise<void> {
    await this.productsPage.open();
    for (const product of products) {
      await this.productsPage.item(product).addToCart();
    }
    await this.header.openCart();
    await this.cartPage.waitUntilLoaded();
  }

  async toInformation(...products: Product[]): Promise<void> {
    await this.toCart(...products);
    await this.cartPage.checkout();
    await this.informationPage.waitUntilLoaded();
  }

  async toOverview(details: Partial<Customer>, ...products: Product[]): Promise<void> {
    await this.toInformation(...products);
    await this.informationPage.fill(details);
    await this.informationPage.submit();
    await this.overviewPage.waitUntilLoaded();
  }
}
