import { useEffect } from "react";
import * as Notifications from "expo-notifications";
import { useStore } from "../stores";
import { configureNotifications } from "../services/notifications";

configureNotifications();

const toInboxInput = (notification: Notifications.Notification, read = false) => {
    const { identifier, content } = notification.request;
    const date = notification.date;
    return {
        id: identifier,
        title: content.title,
        body: content.body,
        data: (content.data ?? {}) as Record<string, unknown>,
        // expo-notifications reports seconds on some platforms and ms on others.
        receivedAt: date < 1e12 ? date * 1000 : date,
        read,
    };
};

// Runs once the store is ready: registers for notifications and records received ones in the inbox.
export default function useAppBootstrap(): void {
    const { notifications } = useStore();

    useEffect(() => {
        notifications.sync().catch((e: unknown) => console.warn("Notification setup failed:", e));

        // Cold start from a notification tap: record it (navigation is handled by the linking config).
        const launchResponse = Notifications.getLastNotificationResponse();
        if (launchResponse) {
            const input = toInboxInput(launchResponse.notification, true);
            notifications.addToInbox(input);
            notifications.markRead(input.id);
        }

        const receivedSub = Notifications.addNotificationReceivedListener((notification) => {
            notifications.addToInbox(toInboxInput(notification));
        });
        const responseSub = Notifications.addNotificationResponseReceivedListener((response) => {
            // Tapping a notification means it was seen: add it if missed, then mark read.
            const input = toInboxInput(response.notification, true);
            notifications.addToInbox(input);
            notifications.markRead(input.id);
        });

        return () => {
            receivedSub.remove();
            responseSub.remove();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
