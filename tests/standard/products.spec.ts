import { namesSorted, pricesSorted } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

test.describe('Products', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('lists six products @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.itemNames).toHaveCount(6);
  });

  test('TC_STD_09 sorts by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    await expect(inventoryPage.itemNames).toHaveText(namesSorted('descending'));
    await inventoryPage.sortBy('az');
    await expect(inventoryPage.itemNames).toHaveText(namesSorted('ascending'));
  });

  test('TC_STD_10 sorts by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    await expect(inventoryPage.itemNames).toHaveText(namesSorted('descending'));
  });

  test('TC_STD_11 sorts by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.itemPrices).toHaveText(pricesSorted('ascending'));
  });

  test('TC_STD_12 sorts by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.itemPrices).toHaveText(pricesSorted('descending'));
  });
});
