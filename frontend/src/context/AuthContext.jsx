import { createContext, useContext, useEffect, useState } from "react";
import api, { setAuthHeader } from "../api/client";
import { authApi } from "../api/services";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restaura sesión desde memoria de la pestaña (no persiste en disco).
  useEffect(() => {
    const token = window.sessionStorage.getItem("hb_token");
    if (token) {
      setAuthHeader(token);
      authApi
        .me()
        .then((u) => setUser(u))
        .catch(() => {
          window.sessionStorage.removeItem("hb_token");
          setAuthHeader(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  async function login(username, password) {
    const token = btoa(`${username}:${password}`);
    setAuthHeader(token);
    try {
      const u = await authApi.me();
      window.sessionStorage.setItem("hb_token", token);
      setUser(u);
      return u;
    } catch (err) {
      setAuthHeader(null);
      throw err;
    }
  }

  function logout() {
    window.sessionStorage.removeItem("hb_token");
    setAuthHeader(null);
    setUser(null);
  }

  const isAdmin = user?.roles?.includes("ROLE_ADMIN");

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
