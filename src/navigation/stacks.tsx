import React from "react";
import {
    createNativeStackNavigator,
    type NativeStackNavigationOptions,
} from "@react-navigation/native-stack";
import { useTheme } from "../contexts/ThemeContext";
import HomeScreen from "../screens/HomeScreen";
import ExploreScreen from "../screens/ExploreScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AboutScreen from "../screens/AboutScreen";
import type { ExploreStackParamList, HomeStackParamList, ProfileStackParamList } from "./types";

// Shared header styling for every tab stack.
const useStackOptions = (): NativeStackNavigationOptions => {
    const { colors } = useTheme();
    return {
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleAlign: "left",
        headerTitleStyle: { fontSize: 22, fontWeight: "800", color: colors.text },
        contentStyle: { backgroundColor: colors.background },
        animation: "slide_from_right",
    };
};

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
export const HomeStackNavigator = () => (
    <HomeStack.Navigator screenOptions={useStackOptions()}>
        <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ title: "Home" }} />
    </HomeStack.Navigator>
);

const ExploreStack = createNativeStackNavigator<ExploreStackParamList>();
export const ExploreStackNavigator = () => (
    <ExploreStack.Navigator screenOptions={useStackOptions()}>
        <ExploreStack.Screen name="ExploreMain" component={ExploreScreen} options={{ title: "Explore" }} />
    </ExploreStack.Navigator>
);

const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();
export const ProfileStackNavigator = () => (
    <ProfileStack.Navigator screenOptions={useStackOptions()}>
        <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} options={{ title: "Profile" }} />
        <ProfileStack.Screen name="About" component={AboutScreen} options={{ title: "About" }} />
    </ProfileStack.Navigator>
);
