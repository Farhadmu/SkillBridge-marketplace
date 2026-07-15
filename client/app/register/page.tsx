"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import GoogleAuthButton from '@/components/google-auth-button';

export default function RegisterPage() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(name, email, password);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-20">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-slate-900">Create your account</h1>
        <p className="mt-2 text-sm text-slate-600">Join SkillBridge and start publishing services.</p>
        {error ? <p className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold text-slate-700">Full name</label>
          <input
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-primary focus:outline-none"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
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
            minLength={6}
            required
          />
          <button className="w-full rounded-full bg-primary px-4 py-3 font-semibold text-white transition hover:bg-sky-600" type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Register'}
          </button>
        </form>
        <div className="mt-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Or continue with</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="mt-4">
          <GoogleAuthButton onError={setError} />
        </div>
        <div className="mt-6 text-center text-sm text-slate-600">
          Already have an account? <Link className="font-semibold text-primary" href="/login">Login</Link>
        </div>
      </div>
    </main>
  );
}
