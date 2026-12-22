import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack, bikeLight } = products;

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('badge follows items added and removed @smoke', async ({ inventoryPage, header }) => {
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
    await expect(header.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart(backpack.name);
    await expect(header.cartBadge).toHaveText('1');
  });

  test('cart shows the selected products', async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
    await header.openCart();
    await expect(cartPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
  });

  test('product can be removed from the cart', async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.addToCart(backpack.name);
    await header.openCart();
    await cartPage.remove(backpack.name);
    await expect(cartPage.itemNames).toHaveCount(0);
    await expect(header.cartBadge).toBeHidden();
  });
});
