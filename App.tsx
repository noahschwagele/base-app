import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "./src/contexts/ThemeContext";
import GlobalContext from "./src/contexts/GlobalContext";
import MainNav from "./src/navigation/Main";
import linking from "./src/navigation/linking";
import { StoreProvider } from "./src/stores";
import useAppBootstrap from "./src/hooks/useAppBootstrap";
import SplashScreen from "./src/screens/SplashScreen";

const AppContent = () => {
    const { isDark, navTheme } = useTheme();
    useAppBootstrap();

    return (
        <NavigationContainer theme={navTheme} linking={linking}>
            <StatusBar style={isDark ? "light" : "dark"} />
            <MainNav />
        </NavigationContainer>
    );
};

export default function App() {
    return (
        <SafeAreaProvider>
            <StoreProvider fallback={<SplashScreen />}>
                <ThemeProvider>
                    <GlobalContext>
                        <AppContent />
                    </GlobalContext>
                </ThemeProvider>
            </StoreProvider>
        </SafeAreaProvider>
    );
}
