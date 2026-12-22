import { expect, test } from '../../src/fixtures/test';

test.describe('Products', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('lists six products @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.itemNames).toHaveCount(6);
  });

  for (const { option, label, descending } of [
    { option: 'az', label: 'A to Z', descending: false },
    { option: 'za', label: 'Z to A', descending: true },
  ] as const) {
    test(`sorts by name ${label}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      const names = await inventoryPage.names();
      const expected = [...names].sort((a, b) => a.localeCompare(b));
      expect(names).toEqual(descending ? expected.reverse() : expected);
    });
  }

  for (const { option, label, descending } of [
    { option: 'lohi', label: 'low to high', descending: false },
    { option: 'hilo', label: 'high to low', descending: true },
  ] as const) {
    test(`sorts by price ${label}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      const prices = await inventoryPage.prices();
      expect(prices).toEqual([...prices].sort((a, b) => (descending ? b - a : a - b)));
    });
  }
});
