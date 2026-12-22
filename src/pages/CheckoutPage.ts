import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../data/checkout';
import { parsePrice } from '../support/price';

export class CheckoutPage {
  readonly error: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly confirmation: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    this.error = page.getByTestId('error');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.confirmation = page.getByTestId('complete-header');
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
  }

  async fillDetails(details: Customer): Promise<void> {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.postalCode.fill(details.postalCode);
    await this.continueButton.click();
  }

  /** Waits until the submitted details are either rejected with an error or accepted. */
  async outcome(): Promise<'accepted' | 'rejected'> {
    await this.error.or(this.finishButton).first().waitFor();
    return (await this.error.isVisible()) ? 'rejected' : 'accepted';
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async amount(label: Locator): Promise<number> {
    return parsePrice(await label.innerText());
  }
}
