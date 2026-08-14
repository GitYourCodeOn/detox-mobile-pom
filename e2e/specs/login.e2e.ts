import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

describe('Login', () => {
  const login = new LoginPage();
  const home = new HomePage();

  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  it('rejects invalid credentials', async () => {
    await login.login('bad@example.com', 'wrong-password');
    await login.expectErrorVisible();
  });

  it('signs in with valid credentials', async () => {
    await device.reloadReactNative();
    await login.login('demo@example.com', 'CorrectHorseBatteryStaple');
    await home.expectLoaded();
  });
});
