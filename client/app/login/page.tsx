"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import GoogleAuthButton from '@/components/google-auth-button';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: 'user' | 'admin') => {
    const demoEmail = role === 'admin' ? 'demo.admin@skillbridge.com' : 'demo.user@skillbridge.com';
    const demoPassword = 'Demo@123';
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
    setLoading(true);
    try {
      await login(demoEmail, demoPassword);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Demo login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-20">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in to manage services and track your work.</p>
        {error ? <p className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold text-slate-700">Email</label>
          <input
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-primary focus:outline-none"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <label className="block text-sm font-semibold text-slate-700">Password</label>
          <input
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-primary focus:outline-none"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="w-full rounded-full bg-primary px-4 py-3 font-semibold text-white transition hover:bg-sky-600" type="submit" disabled={loading}>
            {loading ? 'Logging in…' : 'Login'}
          </button>
        </form>
        <div className="mt-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Or try a demo</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleDemoLogin('user')}
            disabled={loading}
            className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
          >
            Demo User
          </button>
          <button
            type="button"
            onClick={() => handleDemoLogin('admin')}
            disabled={loading}
            className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
          >
            Demo Admin
          </button>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Or continue with</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="mt-4">
          <GoogleAuthButton onError={setError} />
        </div>
        <div className="mt-6 text-center text-sm text-slate-600">
          No account? <Link className="font-semibold text-primary" href="/register">Register</Link>
        </div>
      </div>
    </main>
  );
}
