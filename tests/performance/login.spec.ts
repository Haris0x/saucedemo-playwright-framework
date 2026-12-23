import { env } from '../../src/config/env';
import { GLITCH_DELAY_MS, SLOW_TEST_TIMEOUT_MS } from '../../src/config/performance';
import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';
import { measure } from '../../src/support/measure';

// Signing in is what this test measures, so it starts signed out.
test.use({ user: users.performance, storageState: { cookies: [], origins: [] } });
// 'default' keeps this file on one worker, because parallel load would distort the timings.
test.describe.configure({ mode: 'default', timeout: SLOW_TEST_TIMEOUT_MS });

test('TC_PRF_01 login is slow but succeeds', async ({ user, loginPage, productsPage }) => {
  await loginPage.open();
  await loginPage.enterCredentials(user, env.password);
  const elapsed = await measure(async () => {
    await loginPage.submit();
    await productsPage.waitUntilLoaded();
  });
  expect(elapsed).toBeGreaterThanOrEqual(GLITCH_DELAY_MS);
});
