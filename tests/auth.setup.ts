import { sessionPath } from '../src/config/env';
import { test as setup } from '../src/fixtures/test';
import { signInAndSave } from '../src/support/session';

// Runs once per user. The user comes from the setup project in playwright.config.ts.
setup('sign in and save the session', async ({ browser, user }) => {
  await signInAndSave(browser, user, sessionPath(user));
});
