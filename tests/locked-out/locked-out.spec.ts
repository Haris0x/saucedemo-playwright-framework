import { env } from '../../src/config/env';
import { loginErrors } from '../../src/data/messages';
import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

// This user can never sign in, so the tests start signed out.
test.use({ user: users.lockedOut, storageState: { cookies: [], origins: [] } });

test.describe('Locked out user', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('TC_LCK_01 login is blocked @smoke', async ({ page, user, loginPage }) => {
    await loginPage.login(user, env.password);
    await expect(loginPage.error.message).toHaveText(loginErrors.lockedOut);
    await expect(page).toHaveURL(loginPage.path);
  });

  test('TC_LCK_02 wrong password does not reveal the lock', async ({ user, loginPage }) => {
    await loginPage.login(user, 'wrong_pass');
    await expect(loginPage.error.message).toHaveText(loginErrors.mismatch);
  });

  test('TC_LCK_03 error can be dismissed', async ({ user, loginPage }) => {
    await loginPage.login(user, env.password);
    await expect(loginPage.error.message).toBeVisible();
    await loginPage.error.dismiss();
    await expect(loginPage.error.message).toBeHidden();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test.describe('pages stay blocked after a login attempt', () => {
    test.beforeEach(async ({ user, loginPage }) => {
      await loginPage.login(user, env.password);
      await expect(loginPage.error.message).toHaveText(loginErrors.lockedOut);
    });

    test('TC_LCK_04 products', async ({ loginPage, productsPage }) => {
      await productsPage.open();
      await expect(loginPage.error.message).toHaveText(loginErrors.notLoggedIn(productsPage.path));
    });

    test('TC_LCK_05 cart', async ({ loginPage, cartPage }) => {
      await cartPage.open();
      await expect(loginPage.error.message).toHaveText(loginErrors.notLoggedIn(cartPage.path));
    });

    test('TC_LCK_06 checkout', async ({ loginPage, informationPage }) => {
      await informationPage.open();
      await expect(loginPage.error.message).toHaveText(loginErrors.notLoggedIn(informationPage.path));
    });
  });
});
