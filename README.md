# Base App

A starter template for Expo (SDK 58) with **OTA updates**, **MobX-State-Tree** state, theming, a component library,
auth and tab + stack navigation with deep linking, all working in **Expo Go** with no development build.

This is the `ota` branch: the base template plus OTA updates. Sibling branches:

| Branch          | Contents                                                        |
| --------------- | --------------------------------------------------------------- |
| `base`          | Base template only (no OTA, no push)                            |
| `ota`           | Base + OTA updates (this branch)                                |
| `notifications` | Base + push notifications                                       |
| `full` (`master`) | Everything: OTA + push notifications + notification inbox   |

Tabs: **Home** (status dashboard + form demo), **Explore** (component showcase), **Profile**
(theme, app updates, About, log out).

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
| `EAS_PROJECT_ID` | From `eas init`; enables OTA updates |
| `EAS_OWNER`      | Your Expo account/org (only if needed)                     |

`app.config.ts` builds the Expo config from these values.

## Project layout

```
App.tsx                     Providers + navigation container
app.config.ts               Env-driven, typed Expo config
src/stores/                 MobX-State-Tree stores (Root, Settings, Auth, Update)
src/services/               updates.ts (Expo API wrapper, no UI/state)
src/hooks/useAppBootstrap   Checks for updates on launch/foreground
src/navigation/             Typed navigators (types.ts has the param lists) and deep-link linking
src/screens/                Home dashboard, Explore showcase, profile/settings, about, login
src/components, contexts, theme   Shared UI, providers, design tokens
```

Add state by creating a model in `src/stores`, adding it to `RootStore`, and reading it in
components with `useStore()` wrapped in `observer`. The app is strict TypeScript; the store type is
`RootStoreInstance`. `settings` and `auth` are persisted to
AsyncStorage automatically (see `RootStore.ts`).

## Deep links

Paths work as `<scheme>://home`, `explore`, `profile`, `about` and `login` (scheme from `APP_SCHEME`,
default `baseapp`; Expo Go uses its `exp://` URL). The map lives in `src/navigation/linking.ts`.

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
