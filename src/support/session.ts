import fs from 'node:fs';
import { selectors, type Browser, type BrowserContext } from '@playwright/test';
import { env, sessionPath, TEST_ID_ATTRIBUTE } from '../config/env';
import type { Username } from '../data/users';
import { LoginPage } from '../pages/LoginPage';

const SESSION_COOKIE = 'session-username';
const RENEW_WHEN_SECONDS_LEFT = 2 * 60;

type StorageState = Awaited<ReturnType<BrowserContext['storageState']>>;

/** Ends the session as the site does after 10 minutes: the cookie is gone. */
export async function expireSession(context: BrowserContext): Promise<void> {
  await context.clearCookies({ name: SESSION_COOKIE });
}

export async function sessionSecondsLeft(context: BrowserContext): Promise<number> {
  const cookie = (await context.cookies()).find(({ name }) => name === SESSION_COOKIE);
  if (!cookie) throw new Error('There is no session cookie');
  return cookie.expires - Date.now() / 1000;
}

/**
 * The user's saved session. Signs in only when there is none yet, or when it is about to expire,
 * because the site ends a session after 10 minutes.
 */
export async function savedSession(
  browser: Browser,
  user: Username,
  worker?: number,
): Promise<StorageState> {
  const file = sessionPath(user, worker);
  if (fs.existsSync(file)) {
    const saved = JSON.parse(fs.readFileSync(file, 'utf8')) as StorageState;
    const cookie = saved.cookies.find(({ name }) => name === SESSION_COOKIE);
    if (cookie && cookie.expires - Date.now() / 1000 > RENEW_WHEN_SECONDS_LEFT) return saved;
  }
  return signInAndSave(browser, user, file);
}

/** Signs in through the login page and saves cookies and localStorage to a file. */
async function signInAndSave(browser: Browser, user: Username, file: string): Promise<StorageState> {
  // This runs before Playwright applies testIdAttribute from the config.
  selectors.setTestIdAttribute(TEST_ID_ATTRIBUTE);
  const context = await browser.newContext({
    baseURL: env.baseUrl,
    storageState: { cookies: [], origins: [] },
  });
  try {
    const page = await context.newPage();
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(user, env.password);
    await page.waitForURL('**/inventory.html');
    // Written under another name first, so that a second run never reads half a file.
    const unfinished = `${file}.${process.pid}`;
    const state = await context.storageState({ path: unfinished });
    fs.renameSync(unfinished, file);
    return state;
  } finally {
    await context.close();
  }
}
