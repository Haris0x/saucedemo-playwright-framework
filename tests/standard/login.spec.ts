import { env } from '../../src/config/env';
import { loginErrors } from '../../src/data/messages';
import { expect, test } from '../../src/fixtures/test';

// These tests check signing in, so they start signed out.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test('TC_STD_01 valid login @smoke', async ({ page, user, loginPage, productsPage, header }) => {
    await loginPage.open();
    await loginPage.login(user, env.password);
    await expect(page).toHaveURL(productsPage.path);
    await expect(header.title).toHaveText('Products');
  });

  test('TC_STD_02 wrong password is rejected', async ({ user, loginPage }) => {
    await loginPage.open();
    await loginPage.login(user, 'wrong_pass');
    await expect(loginPage.error.message).toHaveText(loginErrors.mismatch);
  });

  test('TC_STD_03 username is required', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.submit();
    await expect(loginPage.error.message).toHaveText(loginErrors.usernameRequired);
  });

  test('TC_STD_04 password is required', async ({ user, loginPage }) => {
    await loginPage.open();
    await loginPage.login(user, '');
    await expect(loginPage.error.message).toHaveText(loginErrors.passwordRequired);
  });

  test('TC_STD_05 products are blocked when signed out', async ({ loginPage, productsPage }) => {
    await productsPage.open();
    await expect(loginPage.error.message).toHaveText(loginErrors.notLoggedIn(productsPage.path));
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC_STD_36 wrong username is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('unknown_user', env.password);
    await expect(loginPage.error.message).toHaveText(loginErrors.mismatch);
  });

  test('TC_STD_37 wrong username and password are rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('unknown_user', 'wrong_pass');
    await expect(loginPage.error.message).toHaveText(loginErrors.mismatch);
  });

  test('TC_STD_38 password without a username is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('', env.password);
    await expect(loginPage.error.message).toHaveText(loginErrors.usernameRequired);
  });

  test('TC_STD_39 username in the wrong case is rejected', async ({ user, loginPage }) => {
    await loginPage.open();
    await loginPage.login(user.toUpperCase(), env.password);
    await expect(loginPage.error.message).toHaveText(loginErrors.mismatch);
  });

  for (const { position, before, after } of [
    { position: 'before', before: ' ', after: '' },
    { position: 'after', before: '', after: ' ' },
  ]) {
    test(`TC_STD_40 username with a space ${position} it is rejected`, async ({ user, loginPage }) => {
      await loginPage.open();
      await loginPage.login(`${before}${user}${after}`, env.password);
      await expect(loginPage.error.message).toHaveText(loginErrors.mismatch);
    });
  }

  test('TC_STD_07 logout ends the session', async ({ user, loginPage, productsPage, sideMenu }) => {
    await loginPage.open();
    await loginPage.login(user, env.password);
    await sideMenu.logout();
    await expect(loginPage.loginButton).toBeVisible();

    await productsPage.open();
    await expect(loginPage.error.message).toHaveText(loginErrors.notLoggedIn(productsPage.path));
  });
});
