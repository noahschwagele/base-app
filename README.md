# Base App

A clean starter template for Expo (SDK 58) with strict TypeScript, **MobX-State-Tree** state,
a themed component library (light/dark), tab + stack navigation and deep linking. It runs in
**Expo Go** with no development build.

This is the `base` branch: no push notifications and no OTA updates. Sibling branches add them:

| Branch          | Contents                                           |
| --------------- | -------------------------------------------------- |
| `base`          | This template (no notifications, no OTA)           |
| `ota`           | Base + OTA updates (`expo-updates`)                |
| `notifications` | Base + push notifications (`expo-notifications`)   |
| `full` (master) | Everything: notifications + OTA                    |

## Quick start

```bash
npm install
npm start          # uses PORT if set, otherwise 8081
```

Scan the QR code with the latest Expo Go app. No configuration is required.

> The scripts use `${PORT:-8081}`, which needs a POSIX shell. On Windows run them from Git Bash,
> or run `npx expo start` directly. Type-check with `npm run typecheck`.

## Configuration (all optional)

Nothing account-specific is committed. Copy `.env.example` to `.env` (git-ignored):

| Variable     | Purpose                                                         |
| ------------ | --------------------------------------------------------------- |
| `APP_NAME`   | Display name                                                    |
| `APP_SLUG`   | Expo slug                                                       |
| `APP_ID`     | iOS bundle id / Android package (default `com.example.baseapp`) |
| `APP_SCHEME` | Deep link scheme (default `baseapp`)                            |

`app.config.ts` builds the Expo config from these values.

## Project layout

```
App.tsx                     Providers + navigation container
app.config.ts               Env-driven, typed Expo config
src/stores/                 MobX-State-Tree stores (Root, Settings, Auth)
src/navigation/             Typed navigators (types.ts has the param lists) and deep-link config
src/screens/                Home, Explore (component tour), Profile, About, Login, Splash
src/components/             Themed component library (Button, Card, Form, Modal, Toast, ...)
src/contexts/               Theme, Toast, Overlay and Global providers
theme/                      Design tokens and light/dark palettes
```

Tabs: **Home** (welcome, quick actions, buttons, form demo), **Explore** (typography, buttons,
inputs, switches, badges, cards) and **Profile** (theme toggle, About, log out).

## Theming

`ThemeProvider` (`src/contexts/ThemeContext.tsx`) exposes `useTheme()` with `colors`, `tokens`,
`theme`/`isDark` and a toggle. The choice is stored in `SettingsStore` and persisted. Define
palettes and tokens in `theme/index.ts`; components read colors from the theme rather than
hard-coding them.

## State with MST

Add state by creating a model in `src/stores`, adding it to `RootStore.ts`, and reading it in
components with `useStore()` wrapped in `observer`. The store type is `RootStoreInstance`.
`settings` and `auth` are persisted to AsyncStorage automatically (debounced; see `RootStore.ts`).

## Navigation and deep links

Auth gates a root stack (`Login` / `Tabs`); each tab hosts its own native stack so screens can
push while keeping the tab bar. Param lists live in `src/navigation/types.ts`, which also types
`useNavigation()` app-wide. Deep links are configured in `src/navigation/linking.ts` using
`expo-linking` and the `APP_SCHEME` scheme:

- `baseapp://home`, `baseapp://explore`, `baseapp://profile`, `baseapp://about`, `baseapp://login`

Test with `npx uri-scheme open "baseapp://explore" --android` (or `--ios`).

## Overlays and toasts

`useToast()` and `useOverlay()` let you show toasts and modals from anywhere. See
`OVERLAY_USAGE.md`.

## License

MIT
