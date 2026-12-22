import { env, STORAGE_STATE } from '../src/config/env';
import { users } from '../src/data/users';
import { expect, test as setup } from '../src/fixtures/test';

// Signs in once and saves the session for the tests that start logged in.
setup('authenticate as standard user', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard, env.password);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: STORAGE_STATE });
});
