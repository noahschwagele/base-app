import React from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as ExpoLinking from "expo-linking";
import { observer } from "mobx-react-lite";
import { Button, Card, EmptyState, Screen, SectionHeader, Text } from "../components";
import { useTheme } from "../contexts/ThemeContext";
import { useStore } from "../stores";
import type { InboxStackParamList } from "../navigation/types";

const NotificationDetailScreen = observer(() => {
    const { params } = useRoute<RouteProp<InboxStackParamList, "NotificationDetail">>();
    const navigation = useNavigation<NativeStackNavigationProp<InboxStackParamList, "NotificationDetail">>();
    const { notifications } = useStore();
    const { colors } = useTheme();
    const item = notifications.inbox.find((i) => i.id === params.id);

    React.useEffect(() => {
        if (item && !item.read) notifications.markRead(item.id);
    }, [item, notifications]);

    if (!item) {
        return (
            <Screen scroll={false}>
                <EmptyState
                    icon="bell-off-outline"
                    title="Notification not found"
                    message="It may have been cleared from your inbox."
                    style={styles.empty}
                />
            </Screen>
        );
    }

    const link = typeof item.data?.url === "string" ? (item.data.url as string) : undefined;
    const extra = Object.entries(item.data ?? {}).filter(([key]) => key !== "url");

    return (
        <Screen>
            <View style={styles.header}>
                <Text variant="headlineSmall">{item.title || "Notification"}</Text>
                <Text variant="caption" color={colors.textMuted}>
                    {new Date(item.receivedAt).toLocaleString()}
                </Text>
            </View>
            {item.body ? <Text variant="body1">{item.body}</Text> : null}

            {link ? (
                <Button
                    title="Open link"
                    onPress={() => ExpoLinking.openURL(link.includes("://") ? link : ExpoLinking.createURL(link))}
                    style={styles.action}
                />
            ) : null}

            {extra.length > 0 ? (
                <>
                    <SectionHeader title="Data" />
                    <Card mode="outlined" style={styles.data}>
                        {extra.map(([key, value]) => (
                            <View key={key} style={styles.dataRow}>
                                <Text variant="label" color={colors.textMuted}>
                                    {key}
                                </Text>
                                <Text variant="body2">{typeof value === "string" ? value : JSON.stringify(value)}</Text>
                            </View>
                        ))}
                    </Card>
                </>
            ) : null}

            <Button
                title="Back to inbox"
                variant="outline"
                onPress={() => navigation.popTo("Inbox")}
                style={styles.action}
            />
        </Screen>
    );
});

const styles = StyleSheet.create({
    empty: { flex: 1 },
    header: { gap: 4, marginBottom: 12 },
    action: { marginTop: 16 },
    data: { padding: 14, gap: 10 },
    dataRow: { gap: 2 },
});

export default NotificationDetailScreen;
