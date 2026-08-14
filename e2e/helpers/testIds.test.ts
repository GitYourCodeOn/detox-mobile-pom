import { TestIDs, buildTestIdPath } from './testIds';

describe('TestIDs catalogue', () => {
  it('keeps login and home ids stable', () => {
    expect(TestIDs.login.emailInput).toBe('login-email-input');
    expect(TestIDs.home.screen).toBe('home-screen');
  });

  it('builds nested test id paths', () => {
    expect(buildTestIdPath(['wallet', 'send', 'confirm'])).toBe('wallet-send-confirm');
  });
});
