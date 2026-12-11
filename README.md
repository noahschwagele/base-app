# Base App

A starter template for Expo (SDK 58) with **push notifications**, **OTA updates** and
**MobX-State-Tree** state, all working in **Expo Go** with no development build.

## Quick start

```bash
npm install
npm start          # uses PORT if set, otherwise 8081
```

Scan the QR code with the latest Expo Go app. No configuration is required.

> The scripts use `${PORT:-8081}`, which needs a POSIX shell. On Windows run them from Git Bash,
> or run `npx expo start` directly.

## Configuration (all optional)

Nothing account-specific is committed. Copy `.env.example` to `.env` (git-ignored):

| Variable         | Purpose                                                    |
| ---------------- | ---------------------------------------------------------- |
| `APP_NAME`       | Display name                                               |
| `APP_SLUG`       | Expo slug                                                  |
| `APP_ID`         | iOS bundle id / Android package (default `com.example.baseapp`) |
| `EAS_PROJECT_ID` | From `eas init`; enables remote push tokens and OTA updates |
| `EAS_OWNER`      | Your Expo account/org (only if needed)                     |

`app.config.ts` builds the Expo config from these values.

## Project layout

```
App.tsx                     Providers + navigation container
app.config.ts               Env-driven, typed Expo config
src/stores/                 MobX-State-Tree stores (Root, Settings, Auth, Notification, Update)
src/services/               notifications.ts, updates.ts (Expo API wrappers, no UI/state)
src/hooks/useAppBootstrap   Registers notifications + checks for updates on launch/foreground
src/navigation/             Typed navigators (types.ts has the param lists) and deep-link linking
src/screens/                Home dashboard, notification inbox, profile/settings, login
src/components, contexts, theme   Shared UI, providers, design tokens
```

Add state by creating a model in `src/stores`, adding it to `RootStore`, and reading it in
components with `useStore()` wrapped in `observer`. The app is strict TypeScript; the store type is
`RootStoreInstance`. `settings`, `auth` and the notification `inbox` (capped at 50) are persisted to
AsyncStorage automatically (see `RootStore.ts`).

## Push notifications

- Local notifications work everywhere, including Expo Go (`sendLocalNotification`).
- Permission is requested on launch and can be toggled on the Profile tab.
- **Remote push in Expo Go:** works on iOS with a physical device and `EAS_PROJECT_ID` set.
  Android remote push was removed from Expo Go in SDK 53, so on Android the app shows the
  reason instead of a token and local notifications keep working. Remote Android push needs a
  development build plus FCM credentials (see the
  [Expo FCM guide](https://docs.expo.dev/push-notifications/fcm-credentials/)).
- Tapping a notification whose `data` contains `url` deep-links through React Navigation.

Send a test push to the token shown on the Profile tab at https://expo.dev/notifications.

## OTA updates

`expo-updates` is configured with `runtimeVersion: appVersion` and per-profile channels in `eas.json`.
Update checks run on launch and whenever the app returns to the foreground; the Profile tab has a
manual check/restart control.

OTA is inactive in Expo Go and dev mode (the UI says so). To use it you need an EAS build:

```bash
npm i -g eas-cli && eas login
eas init                      # put the printed project id in .env as EAS_PROJECT_ID
eas build --profile preview   # build once per native/runtime change
eas update --channel preview --message "Fix"   # publish an OTA update
```

Bump `version` in `app.config.ts` whenever native code changes so older binaries
are not sent incompatible updates.

## License

MIT
