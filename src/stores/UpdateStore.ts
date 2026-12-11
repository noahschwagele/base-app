import { flow, types } from "mobx-state-tree";
import * as updates from "../services/updates";

export type UpdateStatus = "idle" | "checking" | "up-to-date" | "ready" | "unavailable" | "error";

export const UpdateStore = types
    .model("UpdateStore", {
        status: types.optional(
            types.enumeration<UpdateStatus>("UpdateStatus", [
                "idle",
                "checking",
                "up-to-date",
                "ready",
                "unavailable",
                "error",
            ]),
            "idle"
        ),
        error: types.maybeNull(types.string),
    })
    .actions((self) => ({
        check: flow(function* () {
            self.status = "checking";
            self.error = null;
            try {
                const result: updates.UpdateCheckResult = yield updates.checkAndFetchUpdate();
                self.status = result.status;
            } catch (e) {
                self.status = "error";
                self.error = e instanceof Error ? e.message : String(e);
            }
        }),
        apply() {
            return updates.applyUpdate();
        },
    }));
