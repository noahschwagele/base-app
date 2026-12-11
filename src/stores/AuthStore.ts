import { types } from "mobx-state-tree";

export const AuthStore = types
    .model("AuthStore", {
        token: types.maybeNull(types.string),
        role: types.maybeNull(types.string),
    })
    .views((self) => ({
        get isLoggedIn(): boolean {
            return Boolean(self.token);
        },
    }))
    .actions((self) => ({
        login(token: string, role: string | null = null) {
            self.token = token;
            self.role = role;
        },
        logout() {
            self.token = null;
            self.role = null;
        },
    }));
