import { env } from '../../src/config/env';
import { customer } from '../../src/data/checkout';
import { orderConfirmation } from '../../src/data/messages';
import { namesSorted, products } from '../../src/data/products';
import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

// These tests pass when problem_user's intended bugs are present.

const { backpack, bikeLight, boltShirt, fleeceJacket, onesie, redShirt } = products;

test.use({ user: users.problem });

test.describe('Problem user: login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC_PRB_01 login and session work @smoke', async ({ page, user, loginPage, productsPage }) => {
    await loginPage.open();
    await loginPage.login(user, env.password);
    await productsPage.waitUntilLoaded();
    await productsPage.refresh();
    await productsPage.waitUntilLoaded();
    await expect(page).toHaveURL(productsPage.path);
  });
});

test.describe('Problem user: products', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.waitUntilLoaded();
  });

  test('TC_PRB_02 every product has the same image', async ({ productsPage }) => {
    await expect.poll(async () => (await productsPage.loadedImages()).length).toBe(6);
    const [image, ...others] = new Set(await productsPage.loadedImages());
    expect(others).toEqual([]);
    expect(image).toContain('sl-404');
  });

  for (const option of ['za', 'lohi', 'hilo'] as const) {
    test(`TC_PRB_03 sorting by ${option} does nothing`, async ({ productsPage }) => {
      await productsPage.sortBy(option);
      await expect(productsPage.activeSort).toHaveText('Name (A to Z)');
      await expect(productsPage.itemNames).toHaveText(namesSorted('ascending'));
    });
  }

  test('TC_PRB_04 product link opens the wrong product', async ({ productsPage, detailsPage }) => {
    await productsPage.item(backpack).openDetails();
    await detailsPage.waitUntilLoaded();
    await expect(detailsPage.item.name).toHaveText(fleeceJacket.name);
  });

  test('TC_PRB_05 fleece jacket link opens a missing product', async ({ productsPage, detailsPage }) => {
    await productsPage.item(fleeceJacket).openDetails();
    await detailsPage.waitUntilLoaded();
    await expect(detailsPage.item.name).toHaveText('ITEM NOT FOUND');
    await expect(detailsPage.item.price).toHaveText('$√-1');
  });

  for (const product of [boltShirt, redShirt, fleeceJacket]) {
    test(`TC_PRB_06 ${product.name} cannot be added`, async ({ productsPage, header }) => {
      const item = productsPage.item(product);
      await item.addToCart();
      await expect(item.addButton).toBeVisible();
      await expect(header.cartBadge).toBeHidden();
    });
  }

  for (const product of [backpack, bikeLight, onesie]) {
    test(`TC_PRB_07 ${product.name} cannot be removed`, async ({ productsPage, header }) => {
      const item = productsPage.item(product);
      await item.addToCart();
      await expect(header.cartBadge).toHaveText('1');
      await item.remove();
      await expect(item.removeButton).toBeVisible();
      await expect(header.cartBadge).toHaveText('1');
    });
  }
});

test.describe('Problem user: cart', () => {
  test('TC_PRB_08 remove works on the cart page', async ({ checkoutFlow, cartPage, header }) => {
    await checkoutFlow.toCart(backpack);
    await cartPage.item(backpack).remove();
    await expect(cartPage.itemNames).toHaveCount(0);
    await expect(header.cartBadge).toBeHidden();
  });

  test('TC_PRB_09 continue shopping works', async ({ page, checkoutFlow, cartPage, productsPage, header }) => {
    await checkoutFlow.toCart(backpack);
    await cartPage.continueShopping();
    await expect(page).toHaveURL(productsPage.path);
    await expect(header.cartBadge).toHaveText('1');
  });
});

test.describe('Problem user: checkout', () => {
  test('TC_PRB_10 last name overwrites first name', async ({ checkoutFlow, informationPage }) => {
    await checkoutFlow.toInformation(backpack);
    await informationPage.fill({ firstName: customer.firstName });
    await expect(informationPage.firstName).toHaveValue(customer.firstName);
    await informationPage.fill({ lastName: customer.lastName });
    await expect(informationPage.firstName).toHaveValue(customer.lastName);
    await expect(informationPage.lastName).toHaveValue('');
  });

  test('TC_PRB_11 checkout cannot be completed', async ({ page, checkoutFlow, informationPage }) => {
    await checkoutFlow.toInformation(backpack);
    await informationPage.fill(customer);
    await informationPage.submit();
    await expect(informationPage.error.message).toHaveText('Error: Last Name is required');
    await expect(page).toHaveURL(informationPage.path);
  });

  // The form is blocked for this user, so the next two open the overview by its address.
  test('TC_PRB_12 overview total is doubled', async ({ checkoutFlow, overviewPage }) => {
    await checkoutFlow.toCart(backpack);
    await overviewPage.open();
    await expect(overviewPage.itemNames).toHaveText([backpack.name]);
    expect(await overviewPage.totals()).toEqual({ subtotal: 59.98, tax: 4.8, total: 64.78 });
  });

  test('TC_PRB_13 cart is not cleared after an order', async ({
    checkoutFlow,
    overviewPage,
    completePage,
    header,
  }) => {
    await checkoutFlow.toCart(backpack);
    await overviewPage.open();
    await overviewPage.finish();
    await expect(completePage.confirmation).toHaveText(orderConfirmation);
    await expect(header.cartBadge).toHaveText('1');
  });
});
