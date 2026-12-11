// Dynamic Expo config. Account-specific values (name, slug, bundle ids, scheme)
// are read from environment variables so nothing personal is committed.
// Copy .env.example to .env and fill in what you need; everything is optional
// for running in Expo Go.
import type { ExpoConfig } from "expo/config";

const appId = process.env.APP_ID || "com.example.baseapp";

// Top-level `splash` is still honoured by Expo Go/prebuild but is absent from the ExpoConfig type.
const config: ExpoConfig & { splash?: { image: string; resizeMode: "contain" | "cover"; backgroundColor: string } } = {
    name: process.env.APP_NAME || "Base App",
    slug: process.env.APP_SLUG || "base-app",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    scheme: process.env.APP_SCHEME || "baseapp",
    userInterfaceStyle: "automatic",
    splash: {
        image: "./assets/splash.png",
        resizeMode: "contain",
        backgroundColor: "#ffffff",
    },
    assetBundlePatterns: ["**/*"],
    ios: { supportsTablet: true, bundleIdentifier: appId },
    android: {
        package: appId,
        adaptiveIcon: {
            foregroundImage: "./assets/adaptive-icon.png",
            backgroundColor: "#ffffff",
        },
    },
    web: { favicon: "./assets/favicon.png" },
};

export default config;
