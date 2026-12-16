import { useContext } from "react";
import { useState, useEffect } from "react";
import { createContext } from "react";

import type { CurrentUser } from "../types";
import { getCurrentUser } from "../utils/api";

type AuthContextValue = {
  currentUser: CurrentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: CurrentUser, token: string) => void;
  logout: () => void;
};
export const AuthContext = createContext<AuthContextValue>({
  currentUser: null,
  isLoading: false,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  function login(user: CurrentUser, token: string) {
    setIsAuthenticated(true);
    setCurrentUser(user);
    localStorage.setItem("auth-token", token);
  }

  useEffect(() => {
    const token = localStorage.getItem("auth-token");

    if (token) {
      getCurrentUser()
        .then((res) => {
          setCurrentUser(res.data);
          setIsAuthenticated(true);
        })
        .catch(() => {})
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);
  function logout() {
    setIsAuthenticated(false);
    setCurrentUser(null);
    // remove token from localStorage, reset state
    localStorage.removeItem("auth-token");
  }
  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  return useContext(AuthContext);
}
