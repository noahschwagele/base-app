import { useEffect } from "react";
import { AppState } from "react-native";
import { useStore } from "../stores";

// Runs once the store is ready: checks for OTA updates on launch and every time the app
// returns to the foreground.
export default function useAppBootstrap(): void {
    const { updates } = useStore();

    useEffect(() => {
        updates.check();

        const appStateSub = AppState.addEventListener("change", (state) => {
            if (state === "active" && updates.status !== "ready" && updates.status !== "checking") {
                updates.check();
            }
        });

        return () => appStateSub.remove();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
