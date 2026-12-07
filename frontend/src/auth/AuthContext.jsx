import { useEffect, useMemo, useState } from "react";
import { fetchMe, getToken, login as apiLogin, register as apiRegister, setToken, setUnauthorizedHandler } from "../api.js";
import { AuthContext } from "./auth-context.js";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); const [checking, setChecking] = useState(Boolean(getToken()));
    useEffect(() => {
        setUnauthorizedHandler(() => { setUser(null); setChecking(false); });
        if (getToken()) fetchMe().then(setUser).catch(() => { setToken(null); setUser(null); }).finally(() => setChecking(false));
        return () => setUnauthorizedHandler(null);
    }, []);
    const value = useMemo(() => ({ user, checking, async login(email, parola) { const result = await apiLogin(email, parola); setUser(result.user); return result; }, async register(nume, email, parola) { const result = await apiRegister(nume, email, parola); setUser(result.user); return result; }, logout() { setToken(null); setUser(null); } }), [user, checking]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
