# Detox mobile POM (TypeScript)

A clone-and-study Detox template for React Native mobile e2e: TypeScript, page objects, and thin `Matchers` / `Gestures` / `Assertions` helpers.

This repository shows **structure and patterns**. It does not ship a mobile app binary, so full Detox runs are not expected out of the box (building a RN app locally is slow and outside the scope of a CV demo).

## Layout

```text
e2e/
  helpers/     Matchers, Gestures, Assertions, testID catalogue
  pages/       Page objects (specs never call Detox matchers directly)
  specs/       Feature-focused Detox specs
.detoxrc.js    iOS simulator + Android emulator configs
```

Industry habits mirrored here:

- Stable `testID` catalogue instead of brittle text selectors
- Page objects own the user journeys
- Shared helpers for tap / type / wait / assert
- Specs stay short and readable

## What CI runs

```bash
npm ci
npm run typecheck
npm run test:unit
```

Unit tests cover the testID helpers only. Device e2e needs your own RN app wired into `.detoxrc.js`.

## Wire a real app (optional)

1. Point `apps.*.binaryPath` / `build` in `.detoxrc.js` at your React Native project.
2. Add matching `testID`s in the app UI.
3. Run `npx detox build -c ios.sim.debug` then `npm run test:e2e`.

## Related open-source work

For production-scale mobile e2e (API mocking, parallel CI, page objects at wallet scale), see the MetaMask Mobile contributions listed in the [e2e automation portfolio](https://github.com/GitYourCodeOn/e2e-automation-portfolio).
