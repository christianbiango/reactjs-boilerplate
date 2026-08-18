import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getStoredToken,
  setStoredToken,
  setUnauthorizedHandler,
} from "@/lib/http";

interface AuthContextValue {
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getStoredToken());

  function login(newToken: string) {
    setStoredToken(newToken);
    setToken(newToken);
  }

  function logout() {
    setStoredToken(null);
    setToken(null);
  }

  // Le client axios (hors React) appelle ce handler sur toute réponse 401,
  // pour déconnecter automatiquement en cas de token expiré/invalide.
  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ token, isAuthenticated: token !== null, login, logout }),
    [token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error(
      "useAuth doit être utilisé à l'intérieur de <AuthProvider>."
    );
  }
  return ctx;
}
