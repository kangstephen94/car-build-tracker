import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { isAuthenticated, clearToken } from '@/api/client';

interface AuthContextType {
  isLoggedIn: boolean;
  currentUserId: number | null;
  currentUsername: string | null;
  setLoggedIn: (value: boolean) => void;
  setCurrentUser: (userId: number, username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setLoggedIn] = useState(isAuthenticated());
  const [currentUserId, setCurrentUserId] = useState<number | null>(() => {
    const stored = localStorage.getItem('userId');
    return stored ? Number(stored) : null;
  });
  const [currentUsername, setCurrentUsername] = useState<string | null>(() => {
    return localStorage.getItem('username');
  });

  useEffect(() => {
    setLoggedIn(isAuthenticated());
  }, []);

  const setCurrentUser = (userId: number, username: string) => {
    setCurrentUserId(userId);
    setCurrentUsername(username);
    localStorage.setItem('userId', String(userId));
    localStorage.setItem('username', username);
  };

  const logout = () => {
    clearToken();
    setLoggedIn(false);
    setCurrentUserId(null);
    setCurrentUsername(null);
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUserId, currentUsername, setLoggedIn, setCurrentUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
