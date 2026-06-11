"use client";

import * as React from "react";
import { apiFetch, tokenStore } from "@/lib/api";
import type { AuthTokens, User } from "@/lib/types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (input: {
    full_name: string;
    email: string;
    password: string;
  }) => Promise<User>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);

  const refresh = React.useCallback(async () => {
    const token = tokenStore.get();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const me = await apiFetch<User>("/v1/users/me");
      setUser(me);
    } catch {
      tokenStore.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    refresh();
  }, [refresh]);

  const login = React.useCallback(async (email: string, password: string) => {
    const res = await apiFetch<AuthTokens>("/v1/auth/login", {
      method: "POST",
      anonymous: true,
      body: JSON.stringify({ email, password }),
    });
    tokenStore.set(res.access_token);
    setUser(res.user);
    return res.user;
  }, []);

  const register = React.useCallback(
    async (input: { full_name: string; email: string; password: string }) => {
      const res = await apiFetch<AuthTokens>("/v1/auth/register", {
        method: "POST",
        anonymous: true,
        body: JSON.stringify(input),
      });
      tokenStore.set(res.access_token);
      setUser(res.user);
      return res.user;
    },
    [],
  );

  const logout = React.useCallback(() => {
    tokenStore.clear();
    setUser(null);
  }, []);

  const value = React.useMemo(
    () => ({ user, loading, login, register, logout, refresh }),
    [user, loading, login, register, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
