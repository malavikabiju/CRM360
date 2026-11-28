import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("crm360_user")) || null; } catch { return null; }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("crm360_token");
    if (!token) return setLoading(false);
    api.get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch(() => logout())
      .finally(() => setLoading(false));
  }, []);

  function saveAuth(data) {
    localStorage.setItem("crm360_token", data.token);
    localStorage.setItem("crm360_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    saveAuth(data);
  }

  async function register(payload) {
    const { data } = await api.post("/auth/register", payload);
    saveAuth(data);
  }

  function logout() {
    localStorage.removeItem("crm360_token");
    localStorage.removeItem("crm360_user");
    setUser(null);
  }

  async function updateProfile(payload) {
    const { data } = await api.put("/auth/profile", payload);
    setUser(data.user);
    localStorage.setItem("crm360_user", JSON.stringify(data.user));
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
