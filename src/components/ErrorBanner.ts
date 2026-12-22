import type { Locator, Page } from '@playwright/test';

export class ErrorBanner {
  readonly message: Locator;
  private readonly dismissButton: Locator;

  constructor(page: Page) {
    this.message = page.getByTestId('error');
    this.dismissButton = page.getByTestId('error-button');
  }

  async dismiss(): Promise<void> {
    await this.dismissButton.click();
  }
}
