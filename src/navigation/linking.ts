import * as Notifications from "expo-notifications";
import * as ExpoLinking from "expo-linking";
import Constants from "expo-constants";
import type { LinkingOptions } from "@react-navigation/native";
import type { RootStackParamList } from "./types";

const scheme = (Constants.expoConfig?.scheme as string | undefined) ?? "baseapp";

/**
 * Deep link map. These paths work as `<scheme>://home`, `<scheme>://notification/123`, etc.
 * (in Expo Go the scheme is replaced by the exp:// URL, handled by `prefixes` below).
 * Notification payloads can use either a full URL or a bare path: `{ "url": "/inbox" }`.
 */
export const linkingConfig: NonNullable<LinkingOptions<RootStackParamList>["config"]> = {
    screens: {
        Login: "login",
        Tabs: {
            path: "",
            screens: {
                Home: { screens: { HomeMain: "home" } },
                Notifications: {
                    screens: { Inbox: "inbox", NotificationDetail: "notification/:id" },
                },
                Profile: { screens: { ProfileMain: "profile", About: "about" } },
            },
        },
    },
};

// Turns a notification tap into a URL: explicit `data.url` wins, otherwise open the notification itself.
export const urlFromResponse = (
    response: Notifications.NotificationResponse | null | undefined
): string | undefined => {
    if (!response) return undefined;
    const { identifier, content } = response.notification.request;
    const url = content.data?.url;
    if (typeof url === "string" && url.length > 0) {
        // Bare paths ("/inbox") become full URLs for the current environment (Expo Go or build).
        return url.includes("://") ? url : ExpoLinking.createURL(url);
    }
    return ExpoLinking.createURL(`/notification/${encodeURIComponent(identifier)}`);
};

const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [ExpoLinking.createURL("/"), `${scheme}://`],
    config: linkingConfig,
    async getInitialURL() {
        const url = await ExpoLinking.getInitialURL();
        if (url != null) return url;
        // App was launched (cold start) by tapping a notification.
        return urlFromResponse(Notifications.getLastNotificationResponse());
    },
    subscribe(listener) {
        const linkSub = ExpoLinking.addEventListener("url", ({ url }) => listener(url));
        const notificationSub = Notifications.addNotificationResponseReceivedListener((response) => {
            const url = urlFromResponse(response);
            if (url) listener(url);
        });
        return () => {
            linkSub.remove();
            notificationSub.remove();
        };
    },
};

export default linking;
