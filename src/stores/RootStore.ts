import AsyncStorage from "@react-native-async-storage/async-storage";
import { onSnapshot, types, type Instance, type SnapshotIn } from "mobx-state-tree";
import { AuthStore } from "./AuthStore";
import { SettingsStore } from "./SettingsStore";
import { UpdateStore } from "./UpdateStore";

const STORAGE_KEY = "rootStore.v1";

// Only these slices are saved; update status is runtime state.
interface SavedState {
    settings?: SnapshotIn<typeof SettingsStore>;
    auth?: SnapshotIn<typeof AuthStore>;
}

const RootStoreModel = types
    .model("RootStore", {
        settings: types.optional(SettingsStore, {}),
        auth: types.optional(AuthStore, {}),
        updates: types.optional(UpdateStore, {}),
    })
    .actions((self) => ({
        hydrate(saved: SavedState | null | undefined) {
            if (saved?.settings) Object.assign(self.settings, saved.settings);
            if (saved?.auth) Object.assign(self.auth, saved.auth);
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
            };
            AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave)).catch(() => {});
        }, 300);
    });
    return store;
};
