import { types } from "mobx-state-tree";
import type { ThemeMode } from "../../theme";

export const SettingsStore = types
    .model("SettingsStore", {
        theme: types.optional(types.enumeration<ThemeMode>("ThemeMode", ["light", "dark"]), "light"),
    })
    .actions((self) => ({
        setTheme(theme: ThemeMode) {
            self.theme = theme;
        },
        toggleTheme() {
            self.theme = self.theme === "light" ? "dark" : "light";
        },
    }));
