import { env } from '../../src/config/env';
import { GLITCH_DELAY_MS } from '../../src/config/performance';
import { expect, test } from '../../src/fixtures/test';
import { measure } from '../../src/support/measure';

// Signing in is what this test measures, so it starts signed out.
test.use({ storageState: { cookies: [], origins: [] } });

test('TC_PRF_01 login is slow but succeeds', async ({ user, loginPage, inventoryPage }) => {
  await loginPage.goto();
  const elapsed = await measure(async () => {
    await loginPage.login(user, env.password);
    await inventoryPage.waitUntilLoaded();
  });
  expect(elapsed).toBeGreaterThanOrEqual(GLITCH_DELAY_MS);
});
