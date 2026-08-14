/**
 * Central catalogue of testIDs.
 * Keep these in sync with the React Native app (accessibilityLabel / testID props).
 */
export const TestIDs = {
  login: {
    screen: 'login-screen',
    emailInput: 'login-email-input',
    passwordInput: 'login-password-input',
    submitButton: 'login-submit-button',
    errorBanner: 'login-error-banner',
  },
  home: {
    screen: 'home-screen',
    welcomeTitle: 'home-welcome-title',
    profileButton: 'home-profile-button',
  },
} as const;

export function buildTestIdPath(parts: string[]): string {
  return parts.filter(Boolean).join('-');
}
