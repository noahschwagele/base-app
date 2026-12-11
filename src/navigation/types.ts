import type { NavigatorScreenParams } from "@react-navigation/native";

// Each tab hosts its own native stack so screens can push on top while keeping the tab bar.
export type HomeStackParamList = {
    HomeMain: undefined;
};

export type ExploreStackParamList = {
    ExploreMain: undefined;
};

export type ProfileStackParamList = {
    ProfileMain: undefined;
    About: undefined;
};

export type TabParamList = {
    Home: NavigatorScreenParams<HomeStackParamList> | undefined;
    Explore: NavigatorScreenParams<ExploreStackParamList> | undefined;
    Profile: NavigatorScreenParams<ProfileStackParamList> | undefined;
};

export type RootStackParamList = {
    Login: undefined;
    Tabs: NavigatorScreenParams<TabParamList> | undefined;
};

// Makes useNavigation()/navigate() typed app-wide without passing generics.
declare global {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}
