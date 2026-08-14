import { Matchers } from './Matchers';

type DetoxElement = Detox.IndexableNativeElement | Detox.NativeElement;

async function waitAndTap(el: DetoxElement, timeout = 10000) {
  await waitFor(el).toBeVisible().withTimeout(timeout);
  await el.tap();
}

export const Gestures = {
  async tapById(testID: string) {
    await waitAndTap(Matchers.byId(testID));
  },

  async typeTextById(testID: string, text: string) {
    const el = Matchers.byId(testID);
    await waitFor(el).toBeVisible().withTimeout(10000);
    await el.replaceText(text);
  },

  async scrollToId(testID: string, scrollViewId: string) {
    await waitFor(Matchers.byId(testID))
      .toBeVisible()
      .whileElement(by.id(scrollViewId))
      .scroll(200, 'down');
  },
};
