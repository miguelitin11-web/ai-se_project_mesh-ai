import { useContext } from "react";
import { useState, useEffect } from "react";
import { createContext } from "react";

[
  {
    resource:
      "/Users/mlsl/Desktop/Computer Code/projects of Tripleten/ai-se_recipe-browser-auth/client/src/contexts/AuthContext.tsx",
    owner: "typescript",
    code: "2724",
    severity: 8,
    message:
      "'\"../types\"' has no exported member named 'CurrentUser'. Did you mean 'currentUser'?",
    source: "ts",
    startLineNumber: 4,
    startColumn: 10,
    endLineNumber: 4,
    endColumn: 21,
    modelVersionId: 69,
    origin: "extHost1",
  },
];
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
