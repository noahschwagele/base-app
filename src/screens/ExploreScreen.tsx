import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import {
    Badge,
    Button,
    Card,
    ListRow,
    Screen,
    SectionHeader,
    Switch,
    Text,
    TextInput,
} from "../components";
import { useTheme } from "../contexts/ThemeContext";
import { useOverlay } from "../contexts/OverlayContext";
import { useToast } from "../contexts/ToastContext";

// Showcase of the component library: a quick reference for what the template ships with.
const ExploreScreen = () => {
    const { colors } = useTheme();
    const { showModal, hideModal } = useOverlay();
    const { showToast } = useToast();
    const [name, setName] = useState("");
    const [flag, setFlag] = useState(true);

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
            <SectionHeader title="Typography" />
            <Card mode="outlined" style={styles.group}>
                <Text variant="headlineMedium">Headline</Text>
                <Text variant="titleMedium">Title</Text>
                <Text variant="body1">Body text for paragraphs.</Text>
                <Text variant="caption" color={colors.textMuted}>
                    Caption text
                </Text>
            </Card>

            <SectionHeader title="Buttons" />
            <Card mode="outlined" style={styles.group}>
                <Button title="Primary" onPress={() => showToast("Primary pressed")} />
                <Button title="Secondary" variant="secondary" onPress={() => showToast("Secondary pressed")} />
                <Button title="Outline" variant="outline" onPress={() => showToast("Outline pressed")} />
                <Button title="Text" variant="text" onPress={() => showToast("Text pressed")} />
            </Card>

            <SectionHeader title="Inputs" />
            <Card mode="outlined" style={styles.group}>
                <TextInput
                    label="Name"
                    placeholder="Type something"
                    value={name}
                    onChangeText={setName}
                    helperText="Themed text input"
                />
                <Switch label="Switch" value={flag} onValueChange={setFlag} />
            </Card>

            <SectionHeader title="Badges" />
            <Card mode="outlined" style={[styles.group, styles.row]}>
                <Badge label="Default" />
                <Badge label="Primary" tone="primary" />
                <Badge label="Success" tone="success" />
                <Badge label="Warning" tone="warning" />
                <Badge label="Danger" tone="danger" />
            </Card>

            <SectionHeader title="Cards" />
            <Card style={styles.group}>
                <Text variant="titleSmall">Elevated card</Text>
                <Text variant="body2" color={colors.textMuted}>
                    Cards group related content. Use mode="outlined" for a flatter look.
                </Text>
            </Card>

            <SectionHeader title="Toast and overlay" />
            <Card mode="outlined" style={styles.list}>
                <ListRow
                    icon="message-text-outline"
                    title="Show a toast"
                    subtitle="Brief message at the top"
                    onPress={() => showToast("Hello from a toast!", { type: "success" })}
                />
                <ListRow
                    icon="alert-circle-outline"
                    title="Show an error toast"
                    onPress={() => showToast("Something went wrong", { type: "error" })}
                />
                <ListRow
                    icon="window-restore"
                    title="Open an overlay"
                    subtitle="Programmatic modal via useOverlay"
                    onPress={handleShowOverlay}
                />
            </Card>
        </Screen>
    );
};

const styles = StyleSheet.create({
    group: { padding: 14, gap: 10 },
    row: { flexDirection: "row", flexWrap: "wrap" },
    list: { padding: 4, overflow: "hidden", marginBottom: 20 },
    modalBody: { gap: 12 },
    modalButton: { marginTop: 8 },
});

export default ExploreScreen;
