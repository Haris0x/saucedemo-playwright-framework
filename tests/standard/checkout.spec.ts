import { customer, invalidNames, missingFieldCases } from '../../src/data/checkout';
import { orderConfirmation } from '../../src/data/messages';
import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack, bikeLight } = products;

test.describe('Checkout', () => {
  for (const { id, field, error } of missingFieldCases) {
    test(`${id} ${field} is required`, async ({ checkoutFlow, informationPage }) => {
      await checkoutFlow.toInformation(backpack);
      await informationPage.fill({ ...customer, [field]: '' });
      await informationPage.submit();
      await expect(informationPage.error.message).toHaveText(error);
    });
  }

  test('TC_STD_22 overview items and totals', async ({ checkoutFlow, overviewPage }) => {
    await checkoutFlow.toOverview(customer, backpack, bikeLight);
    await expect(overviewPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
    expect(await overviewPage.totals()).toEqual({ subtotal: 39.98, tax: 3.2, total: 43.18 });
  });

  test('TC_STD_23 complete an order @smoke', async ({ checkoutFlow, overviewPage, completePage, header }) => {
    await checkoutFlow.toOverview(customer, backpack);
    await overviewPage.finish();
    await expect(completePage.confirmation).toHaveText(orderConfirmation);
    await expect(header.cartBadge).toBeHidden();
  });

  test('TC_STD_24 cancel on the information page', async ({ page, checkoutFlow, informationPage, cartPage }) => {
    await checkoutFlow.toInformation(backpack);
    await informationPage.cancel();
    await expect(page).toHaveURL(cartPage.path);
    await expect(cartPage.itemNames).toHaveText([backpack.name]);
  });

  test('TC_STD_25 cancel on the overview', async ({ page, checkoutFlow, overviewPage, productsPage, header }) => {
    await checkoutFlow.toOverview(customer, backpack);
    await overviewPage.cancel();
    await expect(page).toHaveURL(productsPage.path);
    await expect(header.cartBadge).toHaveText('1');
  });

  for (const { label, value } of invalidNames) {
    test(`TC_STD_29 first name with ${label} is rejected`, async ({ checkoutFlow, informationPage }) => {
      await checkoutFlow.toInformation(backpack);
      await informationPage.fill({ ...customer, firstName: value });
      await informationPage.submit();
      const outcome = await informationPage.outcome();

      test.fail(true, 'Known defect: the site accepts any first name');
      expect(outcome).toBe('rejected');
    });
  }
});
