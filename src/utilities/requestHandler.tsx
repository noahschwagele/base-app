// A simple request handler context around fetch: tracks loading/error/data for the last call.
import React, { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export interface RequestHandlerValue {
    loading: boolean;
    error: Error | null;
    data: unknown;
    fetchData: (url: string, options?: RequestInit) => Promise<void>;
}

export const RequestHandlerContext = createContext<RequestHandlerValue | undefined>(undefined);

export const RequestHandlerProvider = ({ children }: { children: ReactNode }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [data, setData] = useState<unknown>(null);

    const fetchData = useCallback(async (url: string, options: RequestInit = {}) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(url, options);
            setData(await response.json());
        } catch (err) {
            setError(err instanceof Error ? err : new Error(String(err)));
        } finally {
            setLoading(false);
        }
    }, []);

    const value = useMemo(
        () => ({ loading, error, data, fetchData }),
        [loading, error, data, fetchData]
    );

    return <RequestHandlerContext.Provider value={value}>{children}</RequestHandlerContext.Provider>;
};

export const useRequestHandler = (): RequestHandlerValue => {
    const ctx = useContext(RequestHandlerContext);
    if (!ctx) throw new Error("useRequestHandler must be used within a RequestHandlerProvider");
    return ctx;
};
