import { Assertions } from '../helpers/Assertions';
import { Gestures } from '../helpers/Gestures';
import { TestIDs } from '../helpers/testIds';

/**
 * Page object for the login screen.
 * Specs call methods here — they never touch Detox matchers directly.
 */
export class LoginPage {
  async expectLoaded() {
    await Assertions.expectVisibleById(TestIDs.login.screen);
  }

  async enterEmail(email: string) {
    await Gestures.typeTextById(TestIDs.login.emailInput, email);
  }

  async enterPassword(password: string) {
    await Gestures.typeTextById(TestIDs.login.passwordInput, password);
  }

  async submit() {
    await Gestures.tapById(TestIDs.login.submitButton);
  }

  async login(email: string, password: string) {
    await this.expectLoaded();
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.submit();
  }

  async expectErrorVisible() {
    await Assertions.expectVisibleById(TestIDs.login.errorBanner);
  }
}
