// Thin wrapper around expo-notifications. Works in Expo Go: local notifications
// everywhere, remote Expo push tokens where Expo Go supports them (iOS).
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";
import { Platform } from "react-native";

export interface PushTokenResult {
    token: string | null;
    error: string | null;
}

export const getProjectId = (): string | null =>
    (Constants.expoConfig?.extra?.eas?.projectId as string | undefined) ??
    Constants.easConfig?.projectId ??
    null;

export const configureNotifications = (): void => {
    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowBanner: true,
            shouldShowList: true,
            shouldPlaySound: true,
            shouldSetBadge: false,
        }),
    });
};

const ensureAndroidChannel = async (): Promise<void> => {
    if (Platform.OS !== "android") return;
    await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
    });
};

export const getPermissionGranted = async (): Promise<boolean> =>
    (await Notifications.getPermissionsAsync()).granted;

export const requestPermission = async (): Promise<boolean> => {
    await ensureAndroidChannel();
    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    return (await Notifications.requestPermissionsAsync()).granted;
};

// A missing token is not fatal: local notifications still work.
export const getPushToken = async (): Promise<PushTokenResult> => {
    if (!Device.isDevice) return { token: null, error: "Push tokens need a physical device." };
    const projectId = getProjectId();
    if (!projectId) {
        return { token: null, error: "No EAS_PROJECT_ID configured (see .env.example)." };
    }
    try {
        const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
        return { token: data, error: null };
    } catch (e) {
        return { token: null, error: e instanceof Error ? e.message : String(e) };
    }
};

export async function sendLocalNotification(
    title: string,
    body: string,
    data: Record<string, unknown> = {}
): Promise<void> {
    await Notifications.scheduleNotificationAsync({
        content: { title, body, data },
        trigger: null,
    });
}
