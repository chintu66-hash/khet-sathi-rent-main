import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'farmer' | 'owner' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  register: (name: string, email: string, password: string, role: UserRole, phone: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, User & { password: string }> = {
  'farmer@test.com': { id: 'u1', name: 'Raju Farmer', email: 'farmer@test.com', role: 'farmer', phone: '9876543210', password: '123456' },
  'owner@test.com': { id: 'u2', name: 'Ramesh Owner', email: 'owner@test.com', role: 'owner', phone: '9876543211', password: '123456' },
  'admin@test.com': { id: 'u3', name: 'Admin User', email: 'admin@test.com', role: 'admin', phone: '9876543212', password: '123456' },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string) => {
    const found = mockUsers[email];
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
    }
  };

  const register = (name: string, email: string, _password: string, role: UserRole, phone: string) => {
    const newUser: User = { id: `u${Date.now()}`, name, email, role, phone };
    setUser(newUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
