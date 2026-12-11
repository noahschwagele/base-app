import AsyncStorage from "@react-native-async-storage/async-storage";
import { onSnapshot, types, type Instance, type SnapshotIn } from "mobx-state-tree";
import { AuthStore } from "./AuthStore";
import { INBOX_LIMIT, NotificationStore } from "./NotificationStore";
import { SettingsStore } from "./SettingsStore";
import { UpdateStore } from "./UpdateStore";

const STORAGE_KEY = "rootStore.v1";

// Only these slices are saved; notification permission/token and update status are runtime state.
interface SavedState {
    settings?: SnapshotIn<typeof SettingsStore>;
    auth?: SnapshotIn<typeof AuthStore>;
    notificationsEnabled?: boolean;
    inbox?: SnapshotIn<typeof NotificationStore>["inbox"];
}

const RootStoreModel = types
    .model("RootStore", {
        settings: types.optional(SettingsStore, {}),
        auth: types.optional(AuthStore, {}),
        notifications: types.optional(NotificationStore, {}),
        updates: types.optional(UpdateStore, {}),
    })
    .actions((self) => ({
        hydrate(saved: SavedState | null | undefined) {
            if (saved?.settings) Object.assign(self.settings, saved.settings);
            if (saved?.auth) Object.assign(self.auth, saved.auth);
            if (typeof saved?.notificationsEnabled === "boolean") {
                self.notifications.enabled = saved.notificationsEnabled;
            }
            if (Array.isArray(saved?.inbox)) {
                // Stored newest-first, so push preserves order.
                saved.inbox.slice(0, INBOX_LIMIT).forEach((item) => {
                    self.notifications.inbox.push(item);
                });
            }
        },
    }));

export interface RootStoreInstance extends Instance<typeof RootStoreModel> {}

export const createRootStore = async (): Promise<RootStoreInstance> => {
    const store = RootStoreModel.create({});
    try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) store.hydrate(JSON.parse(raw) as SavedState);
    } catch (e) {
        console.warn("Failed to restore saved state:", e);
    }

    // Debounced so rapid changes (e.g. toggling the theme) don't serialize + write on every tick.
    let saveTimer: ReturnType<typeof setTimeout> | undefined;
    onSnapshot(store, (snapshot) => {
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            const toSave: SavedState = {
                settings: snapshot.settings,
                auth: snapshot.auth,
                notificationsEnabled: snapshot.notifications.enabled,
                inbox: snapshot.notifications.inbox.slice(0, INBOX_LIMIT),
            };
            AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave)).catch(() => {});
        }, 300);
    });
    return store;
};
