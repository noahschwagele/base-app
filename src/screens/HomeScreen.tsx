import React from "react";
import { StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { observer } from "mobx-react-lite";
import { Badge, Button, Card, Form, ListRow, Screen, SectionHeader, Text } from "../components";
import { useTheme } from "../contexts/ThemeContext";
import { useOverlay } from "../contexts/OverlayContext";
import { useToast } from "../contexts/ToastContext";
import { useStore } from "../stores";

const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
};

const HomeScreen = observer(() => {
    const { auth } = useStore();
    const { colors, theme } = useTheme();
    const { showModal, hideModal } = useOverlay();
    const { showToast } = useToast();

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
                <Text variant="headlineMedium">Welcome to Base App</Text>
            </View>

            <Card mode="outlined" style={styles.status}>
                <MaterialCommunityIcons
                    name={theme === "dark" ? "weather-night" : "white-balance-sunny"}
                    size={22}
                    color={colors.primary}
                />
                <Text variant="body2" style={styles.statusText}>
                    Theme
                </Text>
                <Badge label={theme === "dark" ? "Dark" : "Light"} tone="primary" />
                <Badge label={auth.role ?? "Member"} tone="success" />
            </Card>

            <SectionHeader title="Quick actions" subtitle="Try out the building blocks" />
            <Card mode="outlined" style={styles.actions}>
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

            <SectionHeader title="Buttons" />
            <Card mode="outlined" style={styles.buttons}>
                <Button title="Primary" onPress={() => showToast("Primary pressed")} />
                <Button title="Secondary" variant="secondary" onPress={() => showToast("Secondary pressed")} />
                <Button title="Outline" variant="outline" onPress={() => showToast("Outline pressed")} />
            </Card>

            <Form
                title="Form demo"
                schema={[
                    {
                        name: "name",
                        type: "text",
                        label: "Name",
                        placeholder: "Enter your name",
                        required: true,
                    },
                    {
                        name: "message",
                        type: "textarea",
                        label: "Message",
                        placeholder: "Enter a message",
                        required: false,
                    },
                ]}
                initialValues={{ name: "Ada" }}
                submitLabel="Submit"
                onSubmit={async (values) => {
                    showToast(`name: ${String(values.name ?? "")}, message: ${String(values.message ?? "")}`, {
                        type: "info",
                    });
                }}
                onError={(error) =>
                    showToast(error instanceof Error ? error.message : "Something went wrong", { type: "error" })
                }
            />
        </Screen>
    );
});

const styles = StyleSheet.create({
    greeting: { gap: 2, marginBottom: 4 },
    status: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12, marginTop: 8 },
    statusText: { flex: 1 },
    actions: { padding: 4, overflow: "hidden", marginBottom: 8 },
    buttons: { padding: 12, gap: 8, marginBottom: 20 },
    modalBody: { gap: 12 },
    modalButton: { marginTop: 8 },
});

export default HomeScreen;
