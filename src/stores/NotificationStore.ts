import { flow, types } from "mobx-state-tree";
import * as notifications from "../services/notifications";

export const INBOX_LIMIT = 50;

export const InboxItem = types.model("InboxItem", {
    id: types.identifier,
    title: types.string,
    body: types.string,
    // Arbitrary payload of the notification, kept as JSON.
    data: types.frozen<Record<string, unknown>>({}),
    receivedAt: types.number,
    read: types.optional(types.boolean, false),
});

export interface InboxInput {
    id: string;
    title?: string | null;
    body?: string | null;
    data?: Record<string, unknown>;
    receivedAt?: number;
    read?: boolean;
}

// Permission/token are re-derived from the OS on every launch; `enabled` and `inbox` are persisted.
export const NotificationStore = types
    .model("NotificationStore", {
        enabled: types.optional(types.boolean, true),
        hasPermission: types.optional(types.boolean, false),
        pushToken: types.maybeNull(types.string),
        pushError: types.maybeNull(types.string),
        inbox: types.optional(types.array(InboxItem), []),
    })
    .views((self) => ({
        get isActive(): boolean {
            return self.enabled && self.hasPermission;
        },
        get unreadCount(): number {
            return self.inbox.reduce((n, item) => n + (item.read ? 0 : 1), 0);
        },
    }))
    .actions((self) => ({
        addToInbox(input: InboxInput) {
            if (self.inbox.some((i) => i.id === input.id)) return;
            self.inbox.unshift({
                id: input.id,
                title: input.title ?? "Notification",
                body: input.body ?? "",
                data: input.data ?? {},
                receivedAt: input.receivedAt ?? Date.now(),
                read: input.read ?? false,
            });
            if (self.inbox.length > INBOX_LIMIT) {
                self.inbox.splice(INBOX_LIMIT, self.inbox.length - INBOX_LIMIT);
            }
        },
        markRead(id: string) {
            const item = self.inbox.find((i) => i.id === id);
            if (item) item.read = true;
        },
        markAllRead() {
            self.inbox.forEach((i) => {
                i.read = true;
            });
        },
        clear() {
            self.inbox.clear();
        },
    }))
    .actions((self) => ({
        sync: flow(function* () {
            if (!self.enabled) {
                self.hasPermission = yield notifications.getPermissionGranted();
                self.pushToken = null;
                return self.isActive;
            }
            self.hasPermission = yield notifications.requestPermission();
            if (self.hasPermission) {
                const { token, error }: notifications.PushTokenResult =
                    yield notifications.getPushToken();
                self.pushToken = token;
                self.pushError = error;
            } else {
                self.pushToken = null;
                self.pushError = "Permission denied.";
            }
            return self.isActive;
        }),
    }))
    .actions((self) => ({
        setEnabled: flow(function* (value: boolean) {
            self.enabled = value;
            yield self.sync();
        }),
    }));
