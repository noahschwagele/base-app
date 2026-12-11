import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Badge, Button, Card, SectionHeader, Screen, Switch, Text, TextInput } from "../components";
import { useTheme } from "../contexts/ThemeContext";

// A tour of the component library; copy snippets from here into your own screens.
const ExploreScreen = () => {
    const { colors } = useTheme();
    const [text, setText] = useState("");
    const [a, setA] = useState(true);
    const [b, setB] = useState(false);

    return (
        <Screen>
            <SectionHeader title="Typography" />
            <Card mode="outlined" style={styles.card}>
                <Text variant="headlineMedium">Headline</Text>
                <Text variant="titleLarge">Title large</Text>
                <Text variant="body1">Body text for paragraphs and descriptions.</Text>
                <Text variant="caption" color={colors.textMuted}>
                    Caption / muted text
                </Text>
            </Card>

            <SectionHeader title="Buttons" />
            <Card mode="outlined" style={styles.card}>
                <Button title="Primary" />
                <Button title="Secondary" variant="secondary" />
                <Button title="Outline" variant="outline" />
                <Button title="Text" variant="text" />
                <Button title="Loading" loading />
                <View style={styles.row}>
                    <Button title="Small" size="small" />
                    <Button title="Disabled" size="small" disabled />
                </View>
            </Card>

            <SectionHeader title="Inputs" />
            <Card mode="outlined" style={styles.card}>
                <TextInput
                    label="Your name"
                    placeholder="Type something"
                    value={text}
                    onChangeText={setText}
                    helperText="Outlined input"
                />
                <TextInput mode="filled" label="Filled" placeholder="Filled variant" />
                <TextInput label="With error" error errorText="This field is required" />
            </Card>

            <SectionHeader title="Switches" />
            <Card mode="outlined" style={styles.card}>
                <Switch label="Enabled option" value={a} onValueChange={setA} />
                <Switch label="Another option" value={b} onValueChange={setB} />
            </Card>

            <SectionHeader title="Badges" />
            <Card mode="outlined" style={styles.card}>
                <View style={styles.row}>
                    <Badge label="Default" />
                    <Badge label="Primary" tone="primary" />
                    <Badge label="Success" tone="success" />
                    <Badge label="Warning" tone="warning" />
                    <Badge label="Danger" tone="danger" />
                </View>
            </Card>

            <SectionHeader title="Cards" />
            <Card style={styles.card}>
                <Text variant="titleMedium">Elevated card</Text>
                <Text variant="body2" color={colors.textMuted}>
                    Use mode="outlined" for a flat bordered variant.
                </Text>
            </Card>
        </Screen>
    );
};

const styles = StyleSheet.create({
    card: { padding: 16, gap: 8, marginBottom: 8 },
    row: { flexDirection: "row", flexWrap: "wrap", gap: 8, alignItems: "center" },
});

export default ExploreScreen;
