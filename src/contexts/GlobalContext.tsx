// A single place to compose all of the app's context providers.
import React, { type ReactNode } from "react";
import { OverlayProvider } from "./OverlayContext";
import { ToastProvider } from "./ToastContext";
import { RequestHandlerProvider } from "../utilities/requestHandler";

const GlobalContext = ({ children }: { children: ReactNode }) => (
    <RequestHandlerProvider>
        <ToastProvider>
            <OverlayProvider>{children}</OverlayProvider>
        </ToastProvider>
    </RequestHandlerProvider>
);

export default GlobalContext;
