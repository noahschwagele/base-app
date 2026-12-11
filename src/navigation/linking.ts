import * as ExpoLinking from "expo-linking";
import Constants from "expo-constants";
import type { LinkingOptions } from "@react-navigation/native";
import type { RootStackParamList } from "./types";

const scheme = (Constants.expoConfig?.scheme as string | undefined) ?? "baseapp";

/**
 * Deep link map. These paths work as `<scheme>://home`, `<scheme>://explore`, `<scheme>://about`, etc.
 * (in Expo Go the scheme is replaced by the exp:// URL, handled by `prefixes` below).
 */
export const linkingConfig: NonNullable<LinkingOptions<RootStackParamList>["config"]> = {
    screens: {
        Login: "login",
        Tabs: {
            path: "",
            screens: {
                Home: { screens: { HomeMain: "home" } },
                Explore: { screens: { ExploreMain: "explore" } },
                Profile: { screens: { ProfileMain: "profile", About: "about" } },
            },
        },
    },
};

const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [ExpoLinking.createURL("/"), `${scheme}://`],
    config: linkingConfig,
};

export default linking;
