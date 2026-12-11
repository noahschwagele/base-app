import React, { useContext } from "react";
import { View, Image, StyleSheet } from "react-native";
import { ThemeContext } from "../contexts/ThemeContext";

const SplashScreen = () => {
    // Also rendered before ThemeProvider mounts (while the store hydrates), so the theme may be absent.
    const colors = useContext(ThemeContext)?.colors;

    return (
        <View style={[styles.container, { backgroundColor: colors?.background ?? "#ffffff" }]}>
            <Image source={require("../../assets/icon.png")} style={styles.logo} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    logo: {
        width: 200,
        height: 200,
        resizeMode: "contain",
    },
});

export default SplashScreen;
