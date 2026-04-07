import { createContext, useEffect, useState} from "react";
import type { ReactNode } from "react";

type Admin = {
  id?: string;
  name?: string;
  email?: string;
};

type AuthContextType = {
  auth: boolean;
  setAuth: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  admin: Admin | null;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

type AuthProviderProps = {
  children: ReactNode;
};


export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [auth, setAuth] = useState(false);
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async (): Promise<void> => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/login/check_auth`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data: { authenticated: boolean; admin: Admin } = await res.json();

      setAuth(data.authenticated);
      setAdmin(data.admin);
    } catch {
      setAuth(false);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading, admin }}>
      {children}
    </AuthContext.Provider>
  );
};