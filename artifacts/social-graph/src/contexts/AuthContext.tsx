import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { User, DEMO_USER, MOCK_USERS } from "@/data/mockData";

interface AuthContextType {
  currentUser: User | null;
  login: (username: string) => void;
  logout: () => void;
  signup: (name: string, username: string) => void;
  updateUser: (updates: Partial<User>) => void;
}

const LS_KEY = "sg-current-user";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      return stored ? (JSON.parse(stored) as User) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(LS_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(LS_KEY);
    }
  }, [currentUser]);

  const login = (username: string) => {
    // Look up mock user by username for realistic data, fall back to demo
    const found = MOCK_USERS.find((u) => u.username === username);
    const base = found ?? { ...DEMO_USER, username: username || DEMO_USER.username };
    setCurrentUser({ ...base });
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
