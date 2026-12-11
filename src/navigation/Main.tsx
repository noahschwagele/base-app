import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { observer } from "mobx-react-lite";
import { useStore } from "../stores";
import BottomTabs from "./BottomTabs";
import LoginScreen from "../screens/LoginScreen";
import type { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

// Screens are declared per auth state, so deep links only resolve to screens the user may see.
const Main = observer(() => {
    const { auth } = useStore();

    return (
        <Stack.Navigator screenOptions={{ animation: "fade", headerShown: false }}>
            {!auth.isLoggedIn ? (
                <Stack.Screen name="Login" component={LoginScreen} />
            ) : (
                <Stack.Screen name="Tabs" component={BottomTabs} />
            )}
        </Stack.Navigator>
    );
});

export default Main;
