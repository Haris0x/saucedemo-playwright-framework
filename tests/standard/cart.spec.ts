import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

const { backpack, bikeLight } = products;

test.describe('Cart', () => {
  test('TC_STD_14 add from the details page', async ({ productsPage, detailsPage, header, cartPage }) => {
    await productsPage.open();
    await productsPage.item(backpack).openDetails();
    await detailsPage.waitUntilLoaded();
    await detailsPage.item.addToCart();
    await expect(header.cartBadge).toHaveText('1');

    await header.openCart();
    await expect(cartPage.itemNames).toHaveText([backpack.name]);
  });

  test('TC_STD_15 badge follows add and remove @smoke', async ({ productsPage, header }) => {
    await productsPage.open();
    await productsPage.item(backpack).addToCart();
    await expect(header.cartBadge).toHaveText('1');
    await productsPage.item(bikeLight).addToCart();
    await expect(header.cartBadge).toHaveText('2');
    await productsPage.item(backpack).remove();
    await expect(header.cartBadge).toHaveText('1');
  });

  test('TC_STD_16 remove on the cart page', async ({ checkoutFlow, cartPage, header }) => {
    await checkoutFlow.toCart(backpack);
    await cartPage.item(backpack).remove();
    await expect(cartPage.itemNames).toHaveCount(0);
    await expect(header.cartBadge).toBeHidden();
  });

  test('TC_STD_17 continue shopping keeps the cart', async ({ page, checkoutFlow, cartPage, productsPage, header }) => {
    await checkoutFlow.toCart(backpack);
    await cartPage.continueShopping();
    await expect(page).toHaveURL(productsPage.path);
    await expect(header.cartBadge).toHaveText('1');
  });

  test('TC_STD_18 cart survives a refresh', async ({ checkoutFlow, cartPage, header }) => {
    await checkoutFlow.toCart(backpack);
    await cartPage.refresh();
    await expect(cartPage.itemNames).toHaveText([backpack.name]);
    await expect(header.cartBadge).toHaveText('1');
  });
});
