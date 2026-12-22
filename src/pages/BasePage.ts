import { errors, type Locator, type Page } from '@playwright/test';

const OPEN_TIMEOUT_MS = 3_000;

export abstract class BasePage {
  /** The page's address, relative to the base URL. */
  abstract readonly path: string;

  /** An element that is visible only when this page has loaded. */
  protected abstract readonly landmark: Locator;

  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  async refresh(): Promise<void> {
    await this.page.reload();
  }

  async waitUntilLoaded(): Promise<void> {
    await this.landmark.waitFor();
  }

  /** Whether this page opens after an action that the site should block. */
  async opens(): Promise<boolean> {
    try {
      await this.landmark.waitFor({ timeout: OPEN_TIMEOUT_MS });
      return true;
    } catch (error) {
      if (error instanceof errors.TimeoutError) return false;
      throw error;
    }
  }
}
