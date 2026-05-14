import { createContext, useContext, useState, ReactNode } from "react";
import { User, DEMO_USER } from "@/data/mockData";

interface AuthContextType {
  currentUser: User | null;
  login: (username: string) => void;
  logout: () => void;
  signup: (name: string, username: string) => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = (username: string) => {
    // Simulate login — use demo user or create one from username
    setCurrentUser({ ...DEMO_USER, username: username || DEMO_USER.username });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const signup = (name: string, username: string) => {
    setCurrentUser({
      ...DEMO_USER,
      name: name || DEMO_USER.name,
      username: username || DEMO_USER.username,
    });
  };

  const updateUser = (updates: Partial<User>) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, ...updates });
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, signup, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
