import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { AuthContext } from './AuthContextDef';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'admin@fabenposh.com';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'default-password';
const SESSION_DURATION_MS = 3600000; // 1 hour

export function AuthProvider({ children }: { children: ReactNode }) {
  // ✅ FIX: Removed <boolean> generic. TS infers type from localStorage check.
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const auth = localStorage.getItem('faben_auth');
    const expiry = localStorage.getItem('faben_auth_expiry');
    
    if (auth === 'true' && expiry) {
      const expiryTime = Number(expiry);
      // Validate expiry is a real number and hasn't passed
      if (!isNaN(expiryTime) && Date.now() < expiryTime) {
        return true;
      }
    }
    // Clear invalid/expired session
    localStorage.removeItem('faben_auth');
    localStorage.removeItem('faben_auth_expiry');
    return false;
  });

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('faben_auth', 'true');
      localStorage.setItem('faben_auth_expiry', String(Date.now() + SESSION_DURATION_MS));
    } else {
      localStorage.removeItem('faben_auth');
      localStorage.removeItem('faben_auth_expiry');
    }
  }, [isAuthenticated]);

  const login = (email: string, password: string): boolean => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}