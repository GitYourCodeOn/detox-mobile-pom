import { Matchers } from './Matchers';

export const Assertions = {
  async expectVisibleById(testID: string, timeout = 10000) {
    await waitFor(Matchers.byId(testID)).toBeVisible().withTimeout(timeout);
  },

  async expectTextVisible(text: string, timeout = 10000) {
    await waitFor(Matchers.byText(text)).toBeVisible().withTimeout(timeout);
  },

  async expectNotVisibleById(testID: string, timeout = 10000) {
    await waitFor(Matchers.byId(testID)).not.toBeVisible().withTimeout(timeout);
  },
};
