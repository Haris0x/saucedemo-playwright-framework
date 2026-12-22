import { test as base } from '@playwright/test';
import { Header } from '../components/Header';
import { users, type Username } from '../data/users';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { expiresWithin, signInAndSave } from '../support/session';

const RENEW_WHEN_SECONDS_LEFT = 2 * 60;

export interface TestOptions {
  /** The user the current project runs as. Set in playwright.config.ts. */
  user: Username;
}

interface Pages {
  header: Header;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
}

export const test = base.extend<TestOptions & Pages>({
  user: [users.standard, { option: true }],

  // The site ends a session after 10 minutes, so renew a saved one that is about to expire.
  storageState: async ({ storageState, user, browser }, use) => {
    if (typeof storageState === 'string' && expiresWithin(storageState, RENEW_WHEN_SECONDS_LEFT)) {
      await signInAndSave(browser, user, storageState);
    }
    await use(storageState);
  },

  header: async ({ page }, use) => use(new Header(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
});

export { expect } from '@playwright/test';
