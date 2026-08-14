import { Assertions } from '../helpers/Assertions';
import { Gestures } from '../helpers/Gestures';
import { TestIDs } from '../helpers/testIds';

export class HomePage {
  async expectLoaded() {
    await Assertions.expectVisibleById(TestIDs.home.screen);
    await Assertions.expectVisibleById(TestIDs.home.welcomeTitle);
  }

  async openProfile() {
    await Gestures.tapById(TestIDs.home.profileButton);
  }
}
