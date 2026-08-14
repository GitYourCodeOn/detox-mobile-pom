import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

describe('Home', () => {
  const login = new LoginPage();
  const home = new HomePage();

  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
    await login.login('demo@example.com', 'CorrectHorseBatteryStaple');
    await home.expectLoaded();
  });

  it('opens the profile from the home screen', async () => {
    await home.openProfile();
  });
});
