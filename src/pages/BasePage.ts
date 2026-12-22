import type { Locator, Page } from '@playwright/test';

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
}
