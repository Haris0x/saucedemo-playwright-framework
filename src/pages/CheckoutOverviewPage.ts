import { parsePrice } from '../support/price';
import { BasePage } from './BasePage';

export interface Totals {
  subtotal: number;
  tax: number;
  total: number;
}

export class CheckoutOverviewPage extends BasePage {
  readonly path = '/checkout-step-two.html';
  private readonly summary = this.page.getByTestId('checkout-summary-container');
  readonly itemNames = this.summary.getByTestId('inventory-item-name');
  readonly itemPrices = this.summary.getByTestId('inventory-item-price');
  private readonly finishButton = this.page.getByTestId('finish');
  private readonly cancelButton = this.page.getByTestId('cancel');
  protected readonly landmark = this.finishButton;

  async totals(): Promise<Totals> {
    return {
      subtotal: parsePrice(await this.summary.getByTestId('subtotal-label').innerText()),
      tax: parsePrice(await this.summary.getByTestId('tax-label').innerText()),
      total: parsePrice(await this.summary.getByTestId('total-label').innerText()),
    };
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
