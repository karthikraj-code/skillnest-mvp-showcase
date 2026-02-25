import React, { createContext, useContext, useState, ReactNode } from "react";

type UserRole = "student" | "business" | null;

interface AuthContextType {
  isLoggedIn: boolean;
  role: UserRole;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState<UserRole>(null);

  const login = (email: string, password: string): boolean => {
    if (email === "student@skillnest.com" && password === "123456") {
      setIsLoggedIn(true);
      setRole("student");
      return true;
    }
    if (email === "business@skillnest.com" && password === "123456") {
      setIsLoggedIn(true);
      setRole("business");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
