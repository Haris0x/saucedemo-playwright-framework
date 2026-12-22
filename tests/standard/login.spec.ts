import { env } from '../../src/config/env';
import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

// These tests start signed out.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in @smoke', async ({ page, loginPage, header }) => {
    await loginPage.login(users.standard, env.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(header.title).toHaveText('Products');
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut, env.password);
    await expect(loginPage.error).toContainText('locked out');
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.standard, 'not-the-password');
    await expect(loginPage.error).toContainText('do not match');
  });

  test('empty form asks for a username @guest', async ({ loginPage }) => {
    await loginPage.submitEmpty();
    await expect(loginPage.error).toContainText('Username is required');
  });

  test('inventory page is blocked without a session @guest', async ({ inventoryPage, loginPage }) => {
    await inventoryPage.goto();
    await expect(loginPage.error).toContainText('when you are logged in');
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('user can log out', async ({ loginPage, header }) => {
    await loginPage.login(users.standard, env.password);
    await header.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
