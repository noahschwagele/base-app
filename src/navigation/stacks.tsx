import React from "react";
import {
    createNativeStackNavigator,
    type NativeStackNavigationOptions,
} from "@react-navigation/native-stack";
import { useTheme } from "../contexts/ThemeContext";
import HomeScreen from "../screens/HomeScreen";
import NotificationScreen from "../screens/NotificationScreen";
import NotificationDetailScreen from "../screens/NotificationDetailScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AboutScreen from "../screens/AboutScreen";
import type { HomeStackParamList, InboxStackParamList, ProfileStackParamList } from "./types";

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

const InboxStack = createNativeStackNavigator<InboxStackParamList>();
export const InboxStackNavigator = () => (
    <InboxStack.Navigator screenOptions={useStackOptions()}>
        <InboxStack.Screen name="Inbox" component={NotificationScreen} options={{ title: "Inbox" }} />
        <InboxStack.Screen
            name="NotificationDetail"
            component={NotificationDetailScreen}
            options={{ title: "Notification" }}
        />
    </InboxStack.Navigator>
);

const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();
export const ProfileStackNavigator = () => (
    <ProfileStack.Navigator screenOptions={useStackOptions()}>
        <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} options={{ title: "Profile" }} />
        <ProfileStack.Screen name="About" component={AboutScreen} options={{ title: "About" }} />
    </ProfileStack.Navigator>
);
