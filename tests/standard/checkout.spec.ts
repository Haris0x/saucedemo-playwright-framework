import { customer, invalidNames, missingFieldCases } from '../../src/data/checkout';
import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack, bikeLight } = products;

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
    await header.openCart();
    await cartPage.checkout();
  });

  test('order can be completed @smoke', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails(customer);
    await checkoutPage.finish();
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
  });

  test('totals add up', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails(customer);
    const subtotal = await checkoutPage.amount(checkoutPage.subtotal);
    const tax = await checkoutPage.amount(checkoutPage.tax);
    const total = await checkoutPage.amount(checkoutPage.total);
    expect(subtotal).toBeCloseTo(backpack.price + bikeLight.price, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  for (const { label, value } of invalidNames) {
    test(`TC_STD_29 first name with ${label} is rejected`, async ({ checkoutPage }) => {
      await checkoutPage.fillDetails({ ...customer, firstName: value });
      const outcome = await checkoutPage.outcome();

      test.fail(true, 'Known defect: the site accepts any first name');
      expect(outcome).toBe('rejected');
    });
  }

  for (const { field, error } of missingFieldCases) {
    test(`requires ${field}`, async ({ checkoutPage }) => {
      await checkoutPage.fillDetails({ ...customer, [field]: '' });
      await expect(checkoutPage.error).toContainText(error);
    });
  }
});
