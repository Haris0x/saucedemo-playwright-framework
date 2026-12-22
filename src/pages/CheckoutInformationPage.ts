import { ErrorBanner } from '../components/ErrorBanner';
import type { Customer } from '../data/checkout';
import { BasePage } from './BasePage';

export class CheckoutInformationPage extends BasePage {
  readonly path = '/checkout-step-one.html';
  readonly error = new ErrorBanner(this.page);
  readonly firstName = this.page.getByTestId('firstName');
  readonly lastName = this.page.getByTestId('lastName');
  readonly postalCode = this.page.getByTestId('postalCode');
  protected readonly landmark = this.firstName;
  private readonly continueButton = this.page.getByTestId('continue');
  private readonly cancelButton = this.page.getByTestId('cancel');
  private readonly overview = this.page.getByTestId('checkout-summary-container');

  /** Fills in only the fields that are given. */
  async fill(details: Partial<Customer>): Promise<void> {
    if (details.firstName !== undefined) await this.firstName.fill(details.firstName);
    if (details.lastName !== undefined) await this.lastName.fill(details.lastName);
    if (details.postalCode !== undefined) await this.postalCode.fill(details.postalCode);
  }

  async submit(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /** Waits until the submitted details are either rejected with an error or accepted. */
  async outcome(): Promise<'accepted' | 'rejected'> {
    await this.error.message.or(this.overview).waitFor();
    return (await this.error.message.isVisible()) ? 'rejected' : 'accepted';
  }
}
