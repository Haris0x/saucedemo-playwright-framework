import {
  GLITCH_DELAY_MS,
  SLOW_EXPECT_TIMEOUT_MS,
  SLOW_TEST_TIMEOUT_MS,
} from '../../src/config/performance';
import { customer } from '../../src/data/checkout';
import { orderConfirmation } from '../../src/data/messages';
import { namesSorted, pricesSorted, products } from '../../src/data/products';
import { users } from '../../src/data/users';
import { expect as baseExpect, test } from '../../src/fixtures/test';
import { measure } from '../../src/support/measure';

// Only the Products page is slow for this user. Everything else should beat the delay.

const { backpack, bikeLight } = products;
const expect = baseExpect.configure({ timeout: SLOW_EXPECT_TIMEOUT_MS });

test.use({ user: users.performance });
// 'default' keeps this file on one worker, because parallel load would distort the timings.
test.describe.configure({ mode: 'default', timeout: SLOW_TEST_TIMEOUT_MS });

test.describe('Performance user: products', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.waitUntilLoaded();
  });

  test('TC_PRF_02 refresh is slow and keeps the session', async ({ page, productsPage }) => {
    const elapsed = await measure(async () => {
      await productsPage.refresh();
      await productsPage.waitUntilLoaded();
    });
    expect(elapsed).toBeGreaterThanOrEqual(GLITCH_DELAY_MS);
    await expect(page).toHaveURL(productsPage.path);
  });

  test('TC_PRF_03 sorting by name Z to A is slow but correct', async ({ productsPage }) => {
    const elapsed = await measure(async () => {
      await productsPage.sortBy('za');
      await expect(productsPage.itemNames).toHaveText(namesSorted('descending'));
    });
    expect(elapsed).toBeGreaterThanOrEqual(GLITCH_DELAY_MS);
  });

  for (const { option, direction } of [
    { option: 'lohi', direction: 'ascending' },
    { option: 'hilo', direction: 'descending' },
  ] as const) {
    test(`TC_PRF_03 sorting by ${direction} price is slow but correct`, async ({ productsPage }) => {
      const elapsed = await measure(async () => {
        await productsPage.sortBy(option);
        await expect(productsPage.itemPrices).toHaveText(pricesSorted(direction));
      });
      expect(elapsed).toBeGreaterThanOrEqual(GLITCH_DELAY_MS);
    });
  }

  test('TC_PRF_04 details open normally, going back is slow', async ({ productsPage, detailsPage }) => {
    const opening = await measure(async () => {
      await productsPage.item(backpack).openDetails();
      await detailsPage.waitUntilLoaded();
    });
    expect(opening).toBeLessThan(GLITCH_DELAY_MS);
    await expect(detailsPage.item.name).toHaveText(backpack.name);
    await expect(detailsPage.item.price).toHaveText(`$${backpack.price}`);

    const goingBack = await measure(async () => {
      await detailsPage.backToProducts();
      await productsPage.waitUntilLoaded();
    });
    expect(goingBack).toBeGreaterThanOrEqual(GLITCH_DELAY_MS);
  });

  test('TC_PRF_05 images are correct', async ({ productsPage }) => {
    await expect.poll(async () => new Set(await productsPage.loadedImages()).size).toBe(6);
  });

  test('TC_PRF_06 add and remove are not delayed', async ({ productsPage, header }) => {
    const steps = [
      { action: () => productsPage.item(backpack).addToCart(), badge: '1' },
      { action: () => productsPage.item(bikeLight).addToCart(), badge: '2' },
      { action: () => productsPage.item(backpack).remove(), badge: '1' },
    ];
    for (const { action, badge } of steps) {
      const elapsed = await measure(async () => {
        await action();
        await expect(header.cartBadge).toHaveText(badge);
      });
      expect(elapsed).toBeLessThan(GLITCH_DELAY_MS);
    }
  });
});

test.describe('Performance user: cart and checkout', () => {
  test('TC_PRF_07 continue shopping is slow', async ({ checkoutFlow, cartPage, productsPage, header }) => {
    await checkoutFlow.toCart(backpack);
    const elapsed = await measure(async () => {
      await cartPage.continueShopping();
      await productsPage.waitUntilLoaded();
    });
    expect(elapsed).toBeGreaterThanOrEqual(GLITCH_DELAY_MS);
    await expect(header.cartBadge).toHaveText('1');
  });

  test('TC_PRF_08 order completes at normal speed', async ({
    checkoutFlow,
    cartPage,
    informationPage,
    overviewPage,
    completePage,
  }) => {
    await checkoutFlow.toCart(backpack);

    const toInformation = await measure(async () => {
      await cartPage.checkout();
      await informationPage.waitUntilLoaded();
    });
    expect(toInformation).toBeLessThan(GLITCH_DELAY_MS);

    await informationPage.fill(customer);
    const toOverview = await measure(async () => {
      await informationPage.submit();
      await overviewPage.waitUntilLoaded();
    });
    expect(toOverview).toBeLessThan(GLITCH_DELAY_MS);
    expect(await overviewPage.totals()).toEqual({ subtotal: 29.99, tax: 2.4, total: 32.39 });

    const toComplete = await measure(async () => {
      await overviewPage.finish();
      await expect(completePage.confirmation).toHaveText(orderConfirmation);
    });
    expect(toComplete).toBeLessThan(GLITCH_DELAY_MS);
  });
});
