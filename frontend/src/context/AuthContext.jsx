import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { adminApi, TOKEN_STORAGE_KEY } from '../services/api';

const AuthContext = createContext(null);

function safeGetToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function safeSetToken(token) {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    // Ignore storage error
  }
}

function safeRemoveToken() {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage error
  }
}

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const verifySession = useCallback(async () => {
    const token = safeGetToken();
    if (!token) {
      setAdmin(null);
      setLoading(false);
      return;
    }

    try {
      const me = await adminApi.getMe();
      setAdmin(me);
    } catch {
      safeRemoveToken();
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const login = async (email, password) => {
    const result = await adminApi.login({ email, password });
    safeSetToken(result.token);
    setAdmin(result.admin);
    return result.admin;
  };

  const logout = () => {
    safeRemoveToken();
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated: Boolean(admin),
        loading,
        login,
        logout,
        verifySession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
