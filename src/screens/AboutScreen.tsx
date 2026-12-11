import React from "react";
import { StyleSheet } from "react-native";
import Constants from "expo-constants";
import { Card, ListRow, Screen, SectionHeader } from "../components";

// Basic build details.
const AboutScreen = () => {
    const config = Constants.expoConfig;
    return (
        <Screen>
            <SectionHeader title="App" />
            <Card mode="outlined" style={styles.group}>
                <ListRow icon="information-outline" title="Name" subtitle={config?.name ?? "Base App"} />
                <ListRow icon="tag-outline" title="Version" subtitle={config?.version ?? "1.0.0"} />
                <ListRow
                    icon="link-variant"
                    title="Deep link scheme"
                    subtitle={`${config?.scheme ?? "baseapp"}://`}
                />
            </Card>
        </Screen>
    );
};

const styles = StyleSheet.create({
    group: { padding: 4, overflow: "hidden" },
});

export default AboutScreen;
