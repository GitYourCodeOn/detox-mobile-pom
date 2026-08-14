/**
 * Thin wrappers around Detox matchers.
 * Prefer testIDs in the app — avoid brittle text-only selectors where possible.
 */
export const Matchers = {
  byId(testID: string) {
    return element(by.id(testID));
  },

  byText(text: string) {
    return element(by.text(text));
  },

  byLabel(label: string) {
    return element(by.label(label));
  },
};
