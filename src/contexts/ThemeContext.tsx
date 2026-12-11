import React, { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Theme as NavTheme } from "@react-navigation/native";
import { observer } from "mobx-react-lite";
import {
    createNavigationTheme,
    getThemeByMode,
    type AppTheme,
    type ThemeMode,
} from "../../theme";
import { useStore } from "../stores";

export interface ThemeContextValue {
    theme: ThemeMode;
    isDark: boolean;
    setTheme: (theme: ThemeMode) => void;
    toggleTheme: () => void;
    appTheme: AppTheme;
    /** Alias of appTheme kept for components written against a Paper-style API. */
    paperTheme: AppTheme;
    navTheme: NavTheme;
    colors: AppTheme["colors"];
    components: AppTheme["components"];
    tokens: AppTheme["tokens"];
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// Theme state lives in the MST settings store (persisted); this context only derives the theme objects.
export const ThemeProvider = observer(({ children }: { children: ReactNode }) => {
    const { settings } = useStore();
    const theme = settings.theme;

    const { setTheme, toggleTheme } = settings;

    // Memoized so a theme change is the only thing that re-renders consumers.
    const value = useMemo<ThemeContextValue>(() => {
        const appTheme = getThemeByMode(theme);
        return {
            theme,
            isDark: appTheme.dark,
            setTheme,
            toggleTheme,
            appTheme,
            paperTheme: appTheme,
            navTheme: createNavigationTheme(appTheme),
            colors: appTheme.colors,
            components: appTheme.components,
            tokens: appTheme.tokens,
        };
    }, [theme, setTheme, toggleTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
});

/** Throws if used outside <ThemeProvider>. Use useContext(ThemeContext) directly for the optional case. */
export const useTheme = (): ThemeContextValue => {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
    return ctx;
};
