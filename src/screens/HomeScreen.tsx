import React from "react";
import { StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { observer } from "mobx-react-lite";
import { Badge, Button, Card, Form, ListRow, Screen, SectionHeader, Text } from "../components";
import { useTheme } from "../contexts/ThemeContext";
import { useOverlay } from "../contexts/OverlayContext";
import { useToast } from "../contexts/ToastContext";
import { sendLocalNotification } from "../services/notifications";
import { useStore } from "../stores";
import type { UpdateStatus } from "../stores/UpdateStore";

type MciName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];
type Tone = "default" | "primary" | "success" | "warning" | "danger";

const updateLabel: Record<UpdateStatus, { label: string; tone: Tone }> = {
    idle: { label: "Idle", tone: "default" },
    checking: { label: "Checking", tone: "primary" },
    "up-to-date": { label: "Up to date", tone: "success" },
    ready: { label: "Ready", tone: "warning" },
    unavailable: { label: "Dev build", tone: "default" },
    error: { label: "Error", tone: "danger" },
};

const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
};

interface StatusTileProps {
    icon: MciName;
    title: string;
    label: string;
    tone: Tone;
}

const StatusTile = ({ icon, title, label, tone }: StatusTileProps) => {
    const { colors } = useTheme();
    return (
        <Card mode="outlined" style={styles.tile}>
            <MaterialCommunityIcons name={icon} size={22} color={colors.primary} />
            <Text variant="caption" color={colors.textMuted} style={styles.tileTitle}>
                {title}
            </Text>
            <Badge label={label} tone={tone} />
        </Card>
    );
};

const HomeScreen = observer(() => {
    const { notifications, updates } = useStore();
    const { colors, theme } = useTheme();
    const { showModal, hideModal } = useOverlay();
    const { showToast } = useToast();

    const push = notifications.isActive
        ? { label: "Active", tone: "success" as Tone }
        : !notifications.enabled
          ? { label: "Off", tone: "default" as Tone }
          : { label: "Blocked", tone: "warning" as Tone };
    const update = updateLabel[updates.status];

    const handleLocalTest = async () => {
        try {
            await sendLocalNotification("Hello from Base App", "This is a local test notification.");
            showToast("Notification scheduled", { type: "success" });
        } catch (e) {
            showToast(e instanceof Error ? e.message : "Could not send notification", { type: "error" });
        }
    };

    const handleShowOverlay = () => {
        const id = "demo-overlay";
        showModal(
            id,
            <View style={styles.modalBody}>
                <Text variant="body1">This modal was opened with useOverlay().</Text>
                <Text variant="body2" color={colors.textMuted}>
                    Show and hide modals from anywhere in the app, without local state.
                </Text>
                <Button title="Close" onPress={() => hideModal(id)} style={styles.modalButton} />
            </View>,
            { title: "Overlay", size: "medium", animationType: "scale" }
        );
    };

    return (
        <Screen>
            <View style={styles.greeting}>
                <Text variant="body2" color={colors.textMuted}>
                    {getGreeting()}
                </Text>
                <Text variant="headlineMedium">Here's your overview</Text>
            </View>

            <View style={styles.tiles}>
                <StatusTile icon="bell-ring-outline" title="Push" label={push.label} tone={push.tone} />
                <StatusTile
                    icon="cloud-download-outline"
                    title="Updates"
                    label={update.label}
                    tone={update.tone}
                />
                <StatusTile
                    icon={theme === "dark" ? "weather-night" : "white-balance-sunny"}
                    title="Theme"
                    label={theme === "dark" ? "Dark" : "Light"}
                    tone="primary"
                />
            </View>

            <SectionHeader title="Quick actions" subtitle="Try out the building blocks" />
            <Card mode="outlined" style={styles.actions}>
                <ListRow
                    icon="bell-plus-outline"
                    title="Send test notification"
                    subtitle="Schedules a local notification now"
                    onPress={handleLocalTest}
                />
                <ListRow
                    icon="message-text-outline"
                    title="Show a toast"
                    subtitle="Brief message at the top"
                    onPress={() => showToast("Hello from a toast!", { type: "success" })}
                />
                <ListRow
                    icon="window-restore"
                    title="Open an overlay"
                    subtitle="Programmatic modal via useOverlay"
                    onPress={handleShowOverlay}
                />
            </Card>

            <Form
                title="Send a notification"
                schema={[
                    {
                        name: "title",
                        type: "text",
                        label: "Title",
                        placeholder: "Enter title",
                        required: true,
                    },
                    {
                        name: "body",
                        type: "textarea",
                        label: "Body",
                        placeholder: "Enter message",
                        required: false,
                    },
                    {
                        name: "url",
                        type: "text",
                        label: "Deep link URL",
                        placeholder: "e.g. /inbox, /profile, baseapp://home",
                        required: false,
                    },
                ]}
                initialValues={{ title: "Test Notification" }}
                submitLabel="Send"
                onSubmit={async (values) => {
                    await sendLocalNotification(String(values.title ?? ""), String(values.body ?? ""), {
                        ...values,
                        timestamp: new Date().toISOString(),
                    });
                }}
                onSuccess={() => showToast("Notification sent!", { type: "success" })}
                onError={(error) =>
                    showToast(error instanceof Error ? error.message : "Something went wrong", { type: "error" })
                }
            />
        </Screen>
    );
});

const styles = StyleSheet.create({
    greeting: { gap: 2, marginBottom: 4 },
    tiles: { flexDirection: "row", gap: 10, marginTop: 8 },
    tile: { flex: 1, padding: 12, gap: 8, alignItems: "flex-start" },
    tileTitle: { marginTop: -2 },
    actions: { padding: 4, overflow: "hidden", marginBottom: 20 },
    modalBody: { gap: 12 },
    modalButton: { marginTop: 8 },
});

export default HomeScreen;
