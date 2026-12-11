import React, {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import ToastManager from "../components/ToastManager";

export type ToastType = "info" | "success" | "error" | "warning";
export type ToastPosition = "top" | "bottom" | "center";

export interface ToastOptions {
    type?: ToastType;
    /** Milliseconds; 0 keeps the toast until dismissed. */
    duration?: number;
    position?: ToastPosition;
}

export interface ToastItem {
    id: number;
    message: string;
    type: ToastType;
    duration: number;
    position: ToastPosition;
}

export interface ToastContextValue {
    toasts: ToastItem[];
    showToast: (message: string, options?: ToastOptions) => number;
    dismissToast: (id: number) => void;
    dismissAllToasts: () => void;
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const useToast = (): ToastContextValue => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
};

/** Manages toast notifications: show, auto-dismiss and manual dismiss. */
export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const dismissToast = useCallback((id: number) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    const showToast = useCallback(
        (message: string, options: ToastOptions = {}) => {
            const id = Date.now() + Math.random();
            const toast: ToastItem = {
                id,
                message,
                type: options.type ?? "info",
                duration: options.duration ?? 3000,
                position: options.position ?? "top",
            };

            setToasts((prev) => [...prev, toast]);

            if (toast.duration > 0) {
                setTimeout(() => dismissToast(id), toast.duration);
            }
            return id;
        },
        [dismissToast]
    );

    const dismissAllToasts = useCallback(() => setToasts([]), []);

    const value = useMemo(
        () => ({ toasts, showToast, dismissToast, dismissAllToasts }),
        [toasts, showToast, dismissToast, dismissAllToasts]
    );

    return (
        <ToastContext.Provider value={value}>
            {children}
            <ToastManager />
        </ToastContext.Provider>
    );
};
