import { env } from '../../src/config/env';
import { customer } from '../../src/data/checkout';
import { loginErrors } from '../../src/data/messages';
import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';
import { expireSession, sessionSecondsLeft } from '../../src/support/session';

test.describe('Session', () => {
  test('TC_STD_06 session survives a refresh', async ({ page, productsPage }) => {
    await productsPage.open();
    await productsPage.waitUntilLoaded();
    await productsPage.refresh();
    await productsPage.waitUntilLoaded();
    await expect(page).toHaveURL(productsPage.path);
  });

  test('TC_STD_34 expired session returns to login', async ({ context, productsPage, loginPage }) => {
    await productsPage.open();
    await productsPage.waitUntilLoaded();
    await expireSession(context);
    await productsPage.refresh();
    await expect(loginPage.error.message).toHaveText(loginErrors.notLoggedIn(productsPage.path));
  });

  test('TC_STD_35 session expires during checkout', async ({
    context,
    checkoutFlow,
    informationPage,
    overviewPage,
    loginPage,
  }) => {
    await checkoutFlow.toInformation(products.backpack);
    await informationPage.fill(customer);
    await expireSession(context);
    await informationPage.submit();
    await expect(loginPage.error.message).toHaveText(loginErrors.notLoggedIn(overviewPage.path));
  });
});

test.describe('New session', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC_STD_33 session is set to last 10 minutes', async ({ context, user, loginPage, productsPage }) => {
    await loginPage.open();
    await loginPage.login(user, env.password);
    await productsPage.waitUntilLoaded();
    const secondsLeft = await sessionSecondsLeft(context);
    expect(secondsLeft).toBeGreaterThan(9.5 * 60);
    expect(secondsLeft).toBeLessThanOrEqual(10 * 60);
  });
});
