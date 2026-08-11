/**
 * AuthContext — global auth state for the entire app.
 *
 * Provides:
 *   user        → { id, name, username, email, role }  or  null
 *   token       → raw JWT string or null
 *   login(u,p)  → POST /api/v1/auth/login, persist to localStorage
 *   register()  → POST /api/v1/auth/register
 *   logout()    → clear state + localStorage
 *   loading     → true while restoring session from localStorage
 *
 * Role helpers:
 *   isStudent        → role === 'student'
 *   isSocietyLeader  → role === 'society_leader'
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const getApiBaseUrl = () => {
  let url = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1').trim();
  url = url.replace(/\/+$/, '');
  if (!url.endsWith('/api/v1')) {
    url = `${url}/api/v1`;
  }
  return url;
};

const API = getApiBaseUrl();

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]     = useState(null);
  const [token, setToken]   = useState(null);
  const [loading, setLoading] = useState(true); // true while restoring session

  // ── Restore session from localStorage on mount ─────────────────────────
  useEffect(() => {
    const storedToken = localStorage.getItem('uninet_token');
    const storedUser  = localStorage.getItem('uninet_user');
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('uninet_token');
        localStorage.removeItem('uninet_user');
      }
    }
    setLoading(false);
  }, []);

  // ── Persist to localStorage whenever token/user changes ───────────────
  const persist = (tkn, usr) => {
    setToken(tkn);
    setUser(usr);
    localStorage.setItem('uninet_token', tkn);
    localStorage.setItem('uninet_user', JSON.stringify(usr));
  };

  // ── Login ──────────────────────────────────────────────────────────────
  const login = useCallback(async (username, password) => {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    persist(data.token, data.user);
    return data.user;
  }, []);

  // ── Register ───────────────────────────────────────────────────────────
  const register = useCallback(async (name, username, email, password) => {
    const res = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, username, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    persist(data.token, data.user);
    return data.user;
  }, []);

  // ── Logout ─────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('uninet_token');
    localStorage.removeItem('uninet_user');
  }, []);

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isStudent:       user?.role === 'student',
    isSocietyLeader: user?.role === 'society_leader',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
