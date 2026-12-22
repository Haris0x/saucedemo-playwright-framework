import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
  readonly path = '/checkout-complete.html';
  readonly confirmation = this.page.getByTestId('complete-header');
  protected readonly landmark = this.confirmation;
}
