import fs from 'node:fs';
import { selectors, type Browser, type BrowserContext } from '@playwright/test';
import { env, TEST_ID_ATTRIBUTE } from '../config/env';
import type { Username } from '../data/users';
import { LoginPage } from '../pages/LoginPage';

export const SESSION_COOKIE = 'session-username';

type StorageState = Awaited<ReturnType<BrowserContext['storageState']>>;

/** Signs in through the login page and saves cookies and localStorage to a file. */
export async function signInAndSave(browser: Browser, user: Username, file: string): Promise<void> {
  // A renewal runs before Playwright applies testIdAttribute from the config.
  selectors.setTestIdAttribute(TEST_ID_ATTRIBUTE);
  const context = await browser.newContext({
    baseURL: env.baseUrl,
    storageState: { cookies: [], origins: [] },
  });
  try {
    const page = await context.newPage();
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user, env.password);
    await page.waitForURL('**/inventory.html');
    await context.storageState({ path: file });
  } finally {
    await context.close();
  }
}

/** True when the saved session is missing or has less than the given time left. */
export function expiresWithin(file: string, seconds: number): boolean {
  if (!fs.existsSync(file)) return true;
  const state = JSON.parse(fs.readFileSync(file, 'utf8')) as StorageState;
  const cookie = state.cookies.find(({ name }) => name === SESSION_COOKIE);
  return !cookie || cookie.expires - Date.now() / 1000 < seconds;
}
