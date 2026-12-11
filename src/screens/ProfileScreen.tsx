import React from "react";
import { StyleSheet, View } from "react-native";
import Constants from "expo-constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { observer } from "mobx-react-lite";
import {
    Badge,
    Card,
    ListRow,
    Screen,
    SectionHeader,
    Switch,
    Text,
} from "../components";
import NotificationSelector from "../components/NotificationSelector";
import UpdateSelector from "../components/UpdateSelector";
import ThemeSelector from "../components/ThemeSelector";
import type { ProfileStackParamList } from "../navigation/types";
import { useTheme } from "../contexts/ThemeContext";
import { useStore } from "../stores";

const ProfileScreen = observer(() => {
    const { auth, notifications } = useStore();
    const { colors, tokens } = useTheme();
    const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList, "ProfileMain">>();

    const appName = Constants.expoConfig?.name ?? "Base App";
    const version = Constants.expoConfig?.version ?? "1.0.0";
    const role = auth.role ?? "Member";

    return (
        <Screen>
            <View style={styles.hero}>
                <View
                    style={[
                        styles.avatar,
                        { backgroundColor: colors.primaryContainer, borderRadius: tokens.radius.pill },
                    ]}
                >
                    <MaterialCommunityIcons name="account" size={36} color={colors.onPrimaryContainer} />
                </View>
                <View style={styles.heroText}>
                    <Text variant="titleLarge">Demo user</Text>
                    <Badge label={role} tone="primary" />
                </View>
            </View>

            <SectionHeader title="Appearance" />
            <Card mode="outlined" style={styles.group}>
                <ThemeSelector />
            </Card>

            <SectionHeader title="Notifications" />
            <Card mode="outlined" style={styles.group}>
                <NotificationSelector />
                <ListRow
                    icon="key-variant"
                    title="Push token"
                    subtitle={
                        notifications.pushToken ?? notifications.pushError ?? "Not registered yet"
                    }
                />
            </Card>

            <SectionHeader title="App updates" />
            <Card mode="outlined" style={styles.group}>
                <UpdateSelector />
            </Card>

            <SectionHeader title="About" />
            <Card mode="outlined" style={styles.group}>
                <ListRow icon="information-outline" title="App" subtitle={appName} />
                <ListRow icon="tag-outline" title="Version" subtitle={version} />
            </Card>

            <Card mode="outlined" style={[styles.group, styles.logout]}>
                <ListRow icon="logout" title="Log out" tone="danger" onPress={auth.logout} />
            </Card>
        </Screen>
    );
});

const styles = StyleSheet.create({
    hero: { flexDirection: "row", alignItems: "center", gap: 16, marginBottom: 8 },
    avatar: { width: 72, height: 72, alignItems: "center", justifyContent: "center" },
    heroText: { gap: 6, alignItems: "flex-start" },
    group: { padding: 4, overflow: "hidden" },
    logout: { marginTop: 28, marginBottom: 12 },
});

export default ProfileScreen;
