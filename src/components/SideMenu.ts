import type { Locator, Page } from '@playwright/test';

export class SideMenu {
  readonly icon: Locator;
  private readonly openButton: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    this.icon = page.getByTestId('open-menu');
    this.openButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  async logout(): Promise<void> {
    await this.openButton.click();
    await this.logoutLink.click();
  }
}
