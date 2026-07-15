'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import type { User } from '@/types';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: (idToken: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getInitialToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('skillbridge_token');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  const saveToken = (token: string | null) => {
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('skillbridge_token', token);
      } else {
        localStorage.removeItem('skillbridge_token');
      }
    }
  };

  const refreshProfile = async () => {
    try {
      const response = await api.get('/auth/profile');
      setUser(response.data);
    } catch {
      setUser(null);
      saveToken(null);
    }
  };

  useEffect(() => {
    const token = getInitialToken();
    if (!token) {
      setLoading(false);
      setInitialized(true);
      return;
    }

    refreshProfile().finally(() => {
      setLoading(false);
      setInitialized(true);
    });
  }, []);

  const login = async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    saveToken(response.data.token);
    setUser(response.data.user);
    router.push('/dashboard');
  };

  const loginWithGoogle = async (idToken: string) => {
    const response = await api.post('/auth/google', { idToken });
    saveToken(response.data.token);
    setUser(response.data.user);
    router.push('/dashboard');
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { name, email, password });
    saveToken(response.data.token);
    setUser(response.data.user);
    router.push('/dashboard');
  };

  const logout = () => {
    saveToken(null);
    setUser(null);
    router.push('/login');
  };

  const value = useMemo(
    () => ({ user, loading, login, loginWithGoogle, register, logout, refreshProfile }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
