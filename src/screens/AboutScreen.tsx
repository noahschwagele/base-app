import React from "react";
import { StyleSheet } from "react-native";
import Constants from "expo-constants";
import * as Updates from "expo-updates";
import { Card, ListRow, Screen, SectionHeader } from "../components";

// Build and OTA details, handy for confirming which update a device is running.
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

            <SectionHeader title="Updates" />
            <Card mode="outlined" style={styles.group}>
                <ListRow
                    icon="cloud-download-outline"
                    title="OTA updates"
                    subtitle={Updates.isEnabled ? "Enabled" : "Inactive (Expo Go / development)"}
                />
                <ListRow icon="source-branch" title="Channel" subtitle={Updates.channel ?? "n/a"} />
                <ListRow icon="chip" title="Runtime version" subtitle={Updates.runtimeVersion ?? "n/a"} />
                <ListRow
                    icon="identifier"
                    title="Update ID"
                    subtitle={Updates.updateId ?? (Updates.isEmbeddedLaunch ? "Embedded bundle" : "n/a")}
                />
            </Card>
        </Screen>
    );
};

const styles = StyleSheet.create({
    group: { padding: 4, overflow: "hidden" },
});

export default AboutScreen;
