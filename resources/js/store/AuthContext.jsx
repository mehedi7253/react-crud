import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        getUser();
    }, []);

    const getUser = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            setUser(null);
            setLoaded(true);
            return;
        }
        try {
            const res = await api.get("/profile", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(res.data);
        } catch {
            localStorage.removeItem("token");
            setUser(null);
        } finally {
            setLoaded(true);
        }
    };

    const login = async (data) => {
        const res = await api.post("/login", data);
        localStorage.setItem("token", res.data.access_token);
        await getUser();
    };
    const logout = async () => {
        const token = localStorage.getItem("token");
        await api.post("/logout", null, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        localStorage.removeItem("token");
        setUser(null);
    };
    return (
        <AuthContext.Provider value={{ user, login, logout, loaded }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
