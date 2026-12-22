import { ErrorBanner } from '../components/ErrorBanner';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly path = '/';
  readonly error = new ErrorBanner(this.page);
  readonly loginButton = this.page.getByTestId('login-button');
  protected readonly landmark = this.loginButton;
  private readonly username = this.page.getByTestId('username');
  private readonly password = this.page.getByTestId('password');

  async enterCredentials(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterCredentials(username, password);
    await this.submit();
  }
}
