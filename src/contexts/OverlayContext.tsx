import React, {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import OverlayRenderer from "../components/OverlayRenderer";

export interface ModalOptions {
    title?: string;
    size?: "small" | "medium" | "large" | "full";
    animationType?: "fade" | "slide" | "scale";
    [key: string]: unknown;
}

export interface ModalEntry {
    id: string;
    content: ReactNode;
    options: ModalOptions;
}

export interface OverlayContextValue {
    modals: ModalEntry[];
    showModal: (id: string, content: ReactNode, options?: ModalOptions) => void;
    hideModal: (id: string) => void;
    hideAllModals: () => void;
}

export const OverlayContext = createContext<OverlayContextValue | undefined>(undefined);

export const useOverlay = (): OverlayContextValue => {
    const context = useContext(OverlayContext);
    if (!context) {
        throw new Error("useOverlay must be used within an OverlayProvider");
    }
    return context;
};

/** Manages the stack of programmatic modals and renders them. */
export const OverlayProvider = ({ children }: { children: ReactNode }) => {
    const [modals, setModals] = useState<ModalEntry[]>([]);

    const showModal = useCallback<OverlayContextValue["showModal"]>((id, content, options = {}) => {
        setModals((prev) => [...prev.filter((m) => m.id !== id), { id, content, options }]);
    }, []);

    const hideModal = useCallback((id: string) => {
        setModals((prev) => prev.filter((modal) => modal.id !== id));
    }, []);

    const hideAllModals = useCallback(() => setModals([]), []);

    const value = useMemo(
        () => ({ modals, showModal, hideModal, hideAllModals }),
        [modals, showModal, hideModal, hideAllModals]
    );

    return (
        <OverlayContext.Provider value={value}>
            {children}
            <OverlayRenderer />
        </OverlayContext.Provider>
    );
};
