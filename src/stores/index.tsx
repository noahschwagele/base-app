import React, { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { createRootStore, type RootStoreInstance } from "./RootStore";

export type { RootStoreInstance } from "./RootStore";

const StoreContext = createContext<RootStoreInstance | null>(null);

interface StoreProviderProps {
    children: ReactNode;
    fallback?: ReactNode;
}

// Creates + hydrates the root store, then renders children (or `fallback` while loading).
export const StoreProvider = ({ children, fallback = null }: StoreProviderProps) => {
    const [store, setStore] = useState<RootStoreInstance | null>(null);
    useEffect(() => {
        createRootStore().then(setStore);
    }, []);
    if (!store) return <>{fallback}</>;
    return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
};

export const useStore = (): RootStoreInstance => {
    const store = useContext(StoreContext);
    if (!store) throw new Error("useStore must be used inside <StoreProvider>");
    return store;
};
