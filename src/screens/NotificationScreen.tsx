import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { InboxStackParamList } from "../navigation/types";
import { observer } from "mobx-react-lite";
import { Button, Card, EmptyState, Screen, Text } from "../components";
import { useTheme } from "../contexts/ThemeContext";
import { useStore } from "../stores";
import { timeAgo } from "../utilities/time";

const NotificationScreen = observer(() => {
    const { notifications } = useStore();
    const { colors } = useTheme();
    const navigation = useNavigation<NativeStackNavigationProp<InboxStackParamList, "Inbox">>();
    const openItem = (id: string) => navigation.navigate("NotificationDetail", { id });
    const { inbox, unreadCount } = notifications;

    // Header actions live in the navigator header so they stay visible while scrolling.
    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () =>
                inbox.length > 0 ? (
                    <View style={styles.headerActions}>
                        <Button
                            title="Mark read"
                            variant="text"
                            size="small"
                            disabled={unreadCount === 0}
                            onPress={notifications.markAllRead}
                        />
                        <Button title="Clear" variant="text" size="small" onPress={notifications.clear} />
                    </View>
                ) : null,
        });
    }, [navigation, inbox.length, unreadCount, notifications]);

    if (inbox.length === 0) {
        return (
            <Screen scroll={false}>
                <EmptyState
                    icon="bell-sleep-outline"
                    title="You're all caught up"
                    message="Notifications you receive will show up here. Try sending one from the Home tab."
                    style={styles.empty}
                />
            </Screen>
        );
    }

    return (
        <Screen>
            <View style={styles.list}>
                {inbox.map((item) => (
                    <Pressable key={item.id} onPress={() => openItem(item.id)} accessibilityRole="button">
                    <Card
                        mode="outlined"
                        style={[styles.item, !item.read && { borderColor: colors.primary }]}
                    >
                        <View style={styles.row}>
                            <View
                                style={[
                                    styles.dot,
                                    { backgroundColor: item.read ? "transparent" : colors.primary },
                                ]}
                            />
                            <View style={styles.body}>
                                <View style={styles.titleRow}>
                                    <Text variant="titleMedium" style={styles.title} numberOfLines={1}>
                                        {item.title}
                                    </Text>
                                    <Text variant="caption" color={colors.textMuted}>
                                        {timeAgo(item.receivedAt)}
                                    </Text>
                                </View>
                                {item.body ? (
                                    <Text variant="body2" color={colors.textMuted} numberOfLines={3}>
                                        {item.body}
                                    </Text>
                                ) : null}
                            </View>
                        </View>
                    </Card>
                </Pressable>
                ))}
            </View>
        </Screen>
    );
});

const styles = StyleSheet.create({
    headerActions: { flexDirection: "row", alignItems: "center" },
    empty: { flex: 1 },
    list: { gap: 10 },
    item: { padding: 14 },
    row: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
    dot: { width: 8, height: 8, borderRadius: 4, marginTop: 7 },
    body: { flex: 1, gap: 4 },
    titleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
    title: { flex: 1 },
});

export default NotificationScreen;
