import { test as base } from '@playwright/test';
import { Header } from '../components/Header';
import { SideMenu } from '../components/SideMenu';
import { users, type Username } from '../data/users';
import { CheckoutFlow } from '../flows/CheckoutFlow';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ProductsPage } from '../pages/ProductsPage';
import { savedSession } from '../support/session';

export interface TestOptions {
  /** The user the tests run as. A spec file sets it with test.use({ user }). */
  user: Username;
}

interface Pages {
  header: Header;
  sideMenu: SideMenu;
  loginPage: LoginPage;
  productsPage: ProductsPage;
  detailsPage: ProductDetailsPage;
  cartPage: CartPage;
  informationPage: CheckoutInformationPage;
  overviewPage: CheckoutOverviewPage;
  completePage: CheckoutCompletePage;
  checkoutFlow: CheckoutFlow;
  /** Uncaught page errors, such as "TypeError: ...", collected during the test. */
  pageErrors: string[];
}

export const test = base.extend<TestOptions & Pages>({
  user: [users.standard, { option: true }],

  // Tests start signed in as their user, unless a spec replaces this with an empty state.
  storageState: async ({ user, browser }, use, { config, parallelIndex }) => {
    const worker = config.workers > 1 ? parallelIndex : undefined;
    await use(await savedSession(browser, user, worker));
  },

  pageErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', ({ name, message }) => errors.push(`${name}: ${message}`));
    await use(errors);
  },

  header: async ({ page }, use) => use(new Header(page)),
  sideMenu: async ({ page }, use) => use(new SideMenu(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  detailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  informationPage: async ({ page }, use) => use(new CheckoutInformationPage(page)),
  overviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  completePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),
  checkoutFlow: async ({ productsPage, header, cartPage, informationPage, overviewPage }, use) =>
    use(new CheckoutFlow(productsPage, header, cartPage, informationPage, overviewPage)),
});

export { expect } from '@playwright/test';
