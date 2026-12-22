import {
  customer,
  invalidNames,
  invalidPostalCodes,
  validNames,
  validPostalCodes,
} from '../../src/data/checkout';
import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack } = products;

// Known defects: test.fail() comes right before the final check, so that a problem in an
// earlier step is still reported as a real failure.

test.describe('Checkout with an empty cart', () => {
  test('TC_STD_26 checkout cannot start', async ({ checkoutFlow, cartPage, informationPage }) => {
    await checkoutFlow.toCart();
    await cartPage.checkout();
    const opened = await informationPage.opens();

    test.fail(true, 'Known defect: checkout starts with an empty cart');
    expect(opened).toBe(false);
  });

  test('TC_STD_27 an order cannot be completed', async ({ checkoutFlow, overviewPage, completePage }) => {
    await checkoutFlow.toOverview(customer);
    await overviewPage.finish();
    const confirmed = await completePage.opens();

    test.fail(true, 'Known defect: an empty order is confirmed');
    expect(confirmed).toBe(false);
  });
});

test.describe('Checkout field formats', () => {
  test.beforeEach(async ({ checkoutFlow }) => {
    await checkoutFlow.toInformation(backpack);
  });

  for (const name of validNames) {
    test(`TC_STD_28 ${name.firstName} ${name.lastName} is accepted`, async ({ informationPage }) => {
      await informationPage.fill({ ...customer, ...name });
      await informationPage.submit();
      expect(await informationPage.outcome()).toBe('accepted');
    });
  }

  for (const postalCode of validPostalCodes) {
    test(`TC_STD_31 postal code ${postalCode} is accepted`, async ({ informationPage }) => {
      await informationPage.fill({ ...customer, postalCode });
      await informationPage.submit();
      expect(await informationPage.outcome()).toBe('accepted');
    });
  }

  const invalidCases = [
    ...invalidNames.map((name) => ({ id: 'TC_STD_29', field: 'firstName', ...name })),
    ...invalidNames.map((name) => ({ id: 'TC_STD_30', field: 'lastName', ...name })),
    ...invalidPostalCodes.map((code) => ({ id: 'TC_STD_32', field: 'postalCode', ...code })),
  ];
  for (const { id, field, label, value } of invalidCases) {
    test(`${id} ${field} with ${label} is rejected`, async ({ informationPage }) => {
      await informationPage.fill({ ...customer, [field]: value });
      await informationPage.submit();
      const outcome = await informationPage.outcome();

      test.fail(true, `Known defect: the site does not check the format of ${field}`);
      expect(outcome).toBe('rejected');
    });
  }
});
