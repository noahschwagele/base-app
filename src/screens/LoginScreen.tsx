import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Button, Screen, Text, TextInput } from "../components";
import { useTheme } from "../contexts/ThemeContext";
import { useStore } from "../stores";

const LoginScreen = () => {
    const { auth } = useStore();
    const { colors, tokens } = useTheme();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Demo behaviour: any credentials sign you in. Replace with a real request.
    const handleLogin = () => auth.login("demo-token");

    return (
        <Screen scroll={false}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <View style={styles.content}>
                    <View style={styles.brand}>
                        <View
                            style={[
                                styles.chip,
                                { backgroundColor: colors.primaryContainer, borderRadius: tokens.radius.xl },
                            ]}
                        >
                            <MaterialCommunityIcons
                                name="rocket-launch"
                                size={34}
                                color={colors.onPrimaryContainer}
                            />
                        </View>
                        <Text variant="headlineLarge" style={styles.center}>
                            Base App
                        </Text>
                        <Text variant="body1" color={colors.textMuted} style={styles.center}>
                            Sign in to pick up where you left off.
                        </Text>
                    </View>

                    <View style={styles.form}>
                        <TextInput
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            placeholder="you@example.com"
                            autoCapitalize="none"
                            autoComplete="email"
                            keyboardType="email-address"
                        />
                        <TextInput
                            label="Password"
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Your password"
                            secureTextEntry
                            autoCapitalize="none"
                        />
                        <Button title="Sign in" size="large" onPress={handleLogin} style={styles.submit} />
                    </View>

                    <Text variant="body2" color={colors.textMuted} style={styles.center}>
                        Don't have an account?{" "}
                        <Text variant="body2" color={colors.link} style={styles.link}>
                            Sign up
                        </Text>
                    </Text>
                </View>
            </KeyboardAvoidingView>
        </Screen>
    );
};

const styles = StyleSheet.create({
    flex: { flex: 1 },
    content: { flex: 1, justifyContent: "center", gap: 32 },
    brand: { alignItems: "center", gap: 10 },
    chip: { width: 72, height: 72, alignItems: "center", justifyContent: "center", marginBottom: 6 },
    center: { textAlign: "center" },
    form: { gap: 14 },
    submit: { marginTop: 8, borderRadius: 999 },
    link: { fontWeight: "600" },
});

export default LoginScreen;
