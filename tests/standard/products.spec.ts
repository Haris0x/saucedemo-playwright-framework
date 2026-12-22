import { namesSorted, pricesSorted, products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack } = products;

test.describe('Products', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.open();
  });

  test('TC_STD_08 six products, each with its own image @smoke', async ({ productsPage }) => {
    await expect(productsPage.itemNames).toHaveCount(6);
    await expect
      .poll(async () => new Set(await productsPage.loadedImages()).size, { message: 'different images' })
      .toBe(6);
  });

  test('TC_STD_09 sorts by name A to Z', async ({ productsPage }) => {
    await productsPage.sortBy('za');
    await expect(productsPage.itemNames).toHaveText(namesSorted('descending'));
    await productsPage.sortBy('az');
    await expect(productsPage.itemNames).toHaveText(namesSorted('ascending'));
  });

  test('TC_STD_10 sorts by name Z to A', async ({ productsPage }) => {
    await productsPage.sortBy('za');
    await expect(productsPage.itemNames).toHaveText(namesSorted('descending'));
  });

  test('TC_STD_11 sorts by price low to high', async ({ productsPage }) => {
    await productsPage.sortBy('lohi');
    await expect(productsPage.itemPrices).toHaveText(pricesSorted('ascending'));
  });

  test('TC_STD_12 sorts by price high to low', async ({ productsPage }) => {
    await productsPage.sortBy('hilo');
    await expect(productsPage.itemPrices).toHaveText(pricesSorted('descending'));
  });

  test('TC_STD_13 details match the list', async ({ page, productsPage, detailsPage }) => {
    await productsPage.item(backpack).openDetails();
    await detailsPage.waitUntilLoaded();
    await expect(detailsPage.item.name).toHaveText(backpack.name);
    await expect(detailsPage.item.price).toHaveText(`$${backpack.price}`);
    await expect(detailsPage.item.description).toBeVisible();

    await detailsPage.backToProducts();
    await expect(page).toHaveURL(productsPage.path);
  });
});
