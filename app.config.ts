// Dynamic Expo config. Account-specific values (EAS project, owner, bundle ids)
// are read from environment variables so nothing personal is committed.
// Copy .env.example to .env and fill in what you need; everything is optional
// for running in Expo Go.
import type { ExpoConfig } from "expo/config";

const projectId = process.env.EAS_PROJECT_ID;
const owner = process.env.EAS_OWNER;
const appId = process.env.APP_ID || "com.example.baseapp";

const config: ExpoConfig = {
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
    plugins: ["expo-notifications", "expo-updates"],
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
    // OTA updates: only enabled in builds when an EAS project id is provided.
    runtimeVersion: { policy: "appVersion" },
    ...(projectId && {
        updates: { url: `https://u.expo.dev/${projectId}` },
    }),
    ...(owner && { owner }),
    extra: {
        ...(projectId && { eas: { projectId } }),
    },
};

export default config;
