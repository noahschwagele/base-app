import React from "react";
import { Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { observer } from "mobx-react-lite";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../contexts/ThemeContext";
import { HomeStackNavigator, ExploreStackNavigator, ProfileStackNavigator } from "./stacks";
import type { TabParamList } from "./types";

const Tab = createBottomTabNavigator<TabParamList>();

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

const icons: Record<keyof TabParamList, { active: IconName; inactive: IconName }> = {
    Home: { active: "view-dashboard", inactive: "view-dashboard-outline" },
    Explore: { active: "compass", inactive: "compass-outline" },
    Profile: { active: "account-circle", inactive: "account-circle-outline" },
};

const BottomTabs = observer(() => {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();

    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={({ route }) => ({
                headerShown: false,
                sceneStyle: { backgroundColor: colors.background },
                tabBarActiveTintColor: colors.tabIconActive,
                tabBarInactiveTintColor: colors.tabIconInactive,
                tabBarHideOnKeyboard: true,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    borderTopWidth: 1,
                    height: 58 + (Platform.OS === "web" ? 0 : insets.bottom),
                    paddingTop: 6,
                },
                tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
                tabBarIcon: ({ color, focused }) => (
                    <MaterialCommunityIcons
                        name={focused ? icons[route.name].active : icons[route.name].inactive}
                        color={color}
                        size={24}
                    />
                ),
            })}
        >
            <Tab.Screen name="Home" component={HomeStackNavigator} options={{ title: "Home" }} />
            <Tab.Screen name="Explore" component={ExploreStackNavigator} options={{ title: "Explore" }} />
            <Tab.Screen name="Profile" component={ProfileStackNavigator} options={{ title: "Profile" }} />
        </Tab.Navigator>
    );
});

export default BottomTabs;
