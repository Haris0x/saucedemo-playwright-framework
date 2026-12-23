import { env } from '../../src/config/env';
import { customer } from '../../src/data/checkout';
import { orderConfirmation } from '../../src/data/messages';
import { namesSorted, products } from '../../src/data/products';
import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

// These tests pass when visual_user's intended layout defects are present.

const { backpack, bikeLight } = products;
const ROTATED_3_DEGREES = /^matrix\(0\.9986\d*, 0\.0523\d*,/;

test.use({ user: users.visual });

test.describe('Visual user: login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC_VIS_01 login works @smoke', async ({ page, user, loginPage, productsPage }) => {
    await loginPage.open();
    await loginPage.login(user, env.password);
    await productsPage.waitUntilLoaded();
    await expect(page).toHaveURL(productsPage.path);
  });
});

test.describe('Visual user: products', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.waitUntilLoaded();
  });

  test('TC_VIS_02 first product has the wrong image', async ({ productsPage }) => {
    await expect.poll(async () => (await productsPage.loadedImages()).length).toBe(6);
    const [first, ...others] = await productsPage.loadedImages();
    expect(first).toContain('sl-404');
    expect(new Set(others).size).toBe(5);
    expect(others.join()).not.toContain('sl-404');
  });

  test('TC_VIS_03 two product names are misaligned', async ({ productsPage }) => {
    expect(await productsPage.namesAlignedRight()).toEqual([false, false, true, true, false, false]);
  });

  test('TC_VIS_04 last button is outside its card', async ({ productsPage }) => {
    expect(await productsPage.buttonsInsideCards()).toEqual([true, true, true, true, true, false]);
  });

  test('TC_VIS_05 menu icon is tilted', async ({ sideMenu }) => {
    await expect(sideMenu.icon).toHaveCSS('transform', ROTATED_3_DEGREES);
  });

  test('TC_VIS_06 cart icon is misplaced', async ({ header }) => {
    // For standard_user the icon is inside the header, 20px from its right edge.
    const { cart, header: bar } = await header.cartPosition();
    expect(cart.bottom).toBeGreaterThan(bar.bottom);
    expect(bar.right - cart.right).toBeGreaterThan(100);
    await expect(header.cartContainer).toHaveCSS('transform', ROTATED_3_DEGREES);
  });

  test('TC_VIS_08 list prices are random', async ({ productsPage, detailsPage }) => {
    const before = await productsPage.shownPrices();
    await productsPage.refresh();
    await productsPage.waitUntilLoaded();
    expect(await productsPage.shownPrices()).not.toEqual(before);

    await productsPage.item(backpack).openDetails();
    await detailsPage.waitUntilLoaded();
    await expect(detailsPage.item.price).toHaveText(`$${backpack.price}`);
  });

  test('TC_VIS_09 sort by name works', async ({ productsPage }) => {
    await productsPage.sortBy('za');
    await expect(productsPage.itemNames).toHaveText(namesSorted('descending'));
  });

  test('TC_VIS_10 cart functions work', async ({ page, productsPage, header, cartPage }) => {
    await productsPage.item(backpack).addToCart();
    await expect(header.cartBadge).toHaveText('1');
    await productsPage.item(bikeLight).addToCart();
    await expect(header.cartBadge).toHaveText('2');

    await header.openCart();
    await cartPage.item(backpack).remove();
    await expect(cartPage.itemNames).toHaveText([bikeLight.name]);
    await expect(header.cartBadge).toHaveText('1');

    await cartPage.continueShopping();
    await expect(page).toHaveURL(productsPage.path);
  });
});

test.describe('Visual user: checkout', () => {
  test('TC_VIS_07 checkout button is misplaced', async ({ checkoutFlow, cartPage }) => {
    await checkoutFlow.toCart(backpack);
    const { button, footer, pageWidth } = await cartPage.checkoutButtonPosition();
    expect(button.bottom).toBeLessThan(footer.top);
    expect(button.top).toBeCloseTo(0, 0);
    expect(button.right).toBeCloseTo(pageWidth, 0);
  });

  test('TC_VIS_11 order completes with correct totals', async ({ checkoutFlow, overviewPage, completePage }) => {
    await checkoutFlow.toOverview(customer, backpack);
    expect(await overviewPage.totals()).toEqual({ subtotal: 29.99, tax: 2.4, total: 32.39 });
    await overviewPage.finish();
    await expect(completePage.confirmation).toHaveText(orderConfirmation);
  });
});
