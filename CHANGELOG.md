# Changelog

## 2.1.2

- iOS: the native modal now allows landscape, so it no longer rotates a landscape app to portrait.
- Android: the back button now closes the overlay instead of leaving the screen.
- Checked on Android (foldable emulator) and iOS simulator with Expo 58.

## 2.1.1

- Uncontrolled multi-column selections retain previous choices. Empty columns no longer crash; option changes reposition the wheel, and interrupted overlay closes no longer unmount reopened content.
- Validate against React 19.3.1 and React Native 0.88.0 with current development tooling.
- Ship working ESM/CommonJS entry points, generated declarations, Spanish documentation, screenshots and MIT license.
- Run type checks, regression tests and builds before packing or publishing.

This entry describes the prepared release; it does not assert that it has been published to npm.
