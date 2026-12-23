import { env } from '../../src/config/env';
import { customer } from '../../src/data/checkout';
import { namesSorted, products } from '../../src/data/products';
import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

// These tests pass when error_user's intended errors are present.

const { backpack, bikeLight, boltShirt, fleeceJacket, onesie, redShirt } = products;
const withoutLastName = { firstName: customer.firstName, postalCode: customer.postalCode };

test.use({ user: users.error });

test.describe('Error user: login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC_ERR_01 login works and images are correct @smoke', async ({ user, loginPage, productsPage }) => {
    await loginPage.open();
    await loginPage.login(user, env.password);
    await productsPage.waitUntilLoaded();
    await expect.poll(async () => new Set(await productsPage.loadedImages()).size).toBe(6);
  });
});

test.describe('Error user: products', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.waitUntilLoaded();
  });

  for (const option of ['za', 'lohi', 'hilo'] as const) {
    test(`TC_ERR_02 sorting by ${option} shows an error`, async ({ productsPage }) => {
      expect(await productsPage.sortAndAcceptAlert(option)).toBe(
        'Sorting is broken! This error has been reported to Backtrace.',
      );
      await expect(productsPage.itemNames).toHaveText(namesSorted('ascending'));
    });
  }

  test('TC_ERR_03 description is missing', async ({ productsPage, detailsPage }) => {
    await productsPage.item(backpack).openDetails();
    await detailsPage.waitUntilLoaded();
    await expect(detailsPage.item.name).toHaveText(backpack.name);
    await expect(detailsPage.item.price).toHaveText(`$${backpack.price}`);
    await expect(detailsPage.item.description).toHaveCount(0);
  });

  for (const product of [boltShirt, redShirt, fleeceJacket]) {
    test(`TC_ERR_04 ${product.name} fails to add`, async ({ pageErrors, productsPage, header }) => {
      await productsPage.item(product).addToCart();
      await expect.poll(() => pageErrors).toContain('Error: Failed to add item to the cart.');
      await expect(header.cartBadge).toBeHidden();
    });
  }

  for (const product of [backpack, bikeLight, onesie]) {
    test(`TC_ERR_05 ${product.name} fails to remove`, async ({ pageErrors, productsPage, header }) => {
      await productsPage.item(product).addToCart();
      await expect(header.cartBadge).toHaveText('1');
      await productsPage.item(product).remove();
      await expect.poll(() => pageErrors).toContain('Error: Failed to remove item from cart.');
      await expect(header.cartBadge).toHaveText('1');
    });
  }
});

test.describe('Error user: cart and checkout', () => {
  test('TC_ERR_06 cart page works', async ({ page, checkoutFlow, cartPage, productsPage, header }) => {
    await checkoutFlow.toCart(backpack);
    await cartPage.continueShopping();
    await expect(page).toHaveURL(productsPage.path);
    await expect(header.cartBadge).toHaveText('1');

    await header.openCart();
    await cartPage.item(backpack).remove();
    await expect(cartPage.itemNames).toHaveCount(0);
    await expect(header.cartBadge).toBeHidden();
  });

  test('TC_ERR_07 last name cannot be filled in', async ({ pageErrors, checkoutFlow, informationPage }) => {
    await checkoutFlow.toInformation(backpack);
    await informationPage.fill({ lastName: customer.lastName });
    await expect.poll(() => pageErrors).toContainEqual(expect.stringContaining('TypeError'));
    await expect(informationPage.lastName).toHaveValue('');
  });

  test('TC_ERR_08 missing last name is accepted', async ({ checkoutFlow, overviewPage }) => {
    await checkoutFlow.toOverview(withoutLastName, backpack);
    expect(await overviewPage.totals()).toEqual({ subtotal: 29.99, tax: 2.4, total: 32.39 });
  });

  test('TC_ERR_09 finish does nothing', async ({ page, pageErrors, checkoutFlow, overviewPage, header }) => {
    await checkoutFlow.toOverview(withoutLastName, backpack);
    await overviewPage.finish();
    await expect.poll(() => pageErrors).toContainEqual(expect.stringContaining('TypeError'));
    await expect(page).toHaveURL(overviewPage.path);
    await expect(header.cartBadge).toHaveText('1');
  });
});
