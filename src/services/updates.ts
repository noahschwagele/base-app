// OTA updates via expo-updates. Inert in Expo Go / dev (Updates.isEnabled is false there).
import * as Updates from "expo-updates";

export interface UpdateCheckResult {
    status: "unavailable" | "up-to-date" | "ready";
}

export const updatesEnabled = (): boolean => Updates.isEnabled;

export const checkAndFetchUpdate = async (): Promise<UpdateCheckResult> => {
    if (!Updates.isEnabled) return { status: "unavailable" };
    const check = await Updates.checkForUpdateAsync();
    if (!check.isAvailable) return { status: "up-to-date" };
    await Updates.fetchUpdateAsync();
    return { status: "ready" };
};

export const applyUpdate = (): Promise<void> => Updates.reloadAsync();
