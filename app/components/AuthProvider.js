"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  apiRequest,
  clearToken,
  getStoredToken,
  saveToken
} from "../../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getStoredToken();

    if (!token) {
      setLoading(false);
      return;
    }

    apiRequest("/api/auth/me", { token })
      .then((data) => {
        setUser(data.user);
      })
      .catch(() => {
        clearToken();
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function register(form, role = "patient") {
    if (!["patient", "doctor"].includes(role)) {
      throw new Error("Invalid registration role.");
    }

    const data = await apiRequest("/api/auth/register", {
      method: "POST",
      body: {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        role: role,
      },
    });

    saveToken(data.token);
    setUser(data.user);

    return data;
  }

  async function login(form) {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: {
        email: form.email.trim(),
        password: form.password,
      },
    });

    saveToken(data.token);
    setUser(data.user);

    return data;
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}