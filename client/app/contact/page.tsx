"use client";

import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import api from '@/lib/api';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const response = await api.post('/contact', { name, email, subject, message });
      setStatus({ type: 'success', text: response.data.message });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      setStatus({ type: 'error', text: err?.response?.data?.message || 'Unable to send your message right now.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-20 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Contact us</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900">We&rsquo;d love to hear from you</h1>
        <p className="mt-4 text-slate-600">
          Questions about a listing, need help with your account, or want to report an issue? Send us a message and our support team will get back to you within one business day.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          {status && (
            <div className={`rounded-2xl p-4 text-sm ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
              {status.text}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Full name</label>
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-primary focus:outline-none"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Email</label>
              <input
                type="email"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-primary focus:outline-none"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Subject</label>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-primary focus:outline-none"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Message</label>
            <textarea
              rows={6}
              className="mt-2 w-full rounded-3xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-600"
          >
            {loading ? 'Sending…' : 'Send message'}
          </button>
        </form>

        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <FaEnvelope className="text-2xl text-primary" />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">Email</h3>
            <p className="mt-2 text-sm text-slate-600">hello@skillbridge.com</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <FaPhone className="text-2xl text-primary" />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">Phone</h3>
            <p className="mt-2 text-sm text-slate-600">+1 (555) 012-3456</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <FaMapMarkerAlt className="text-2xl text-primary" />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">Office</h3>
            <p className="mt-2 text-sm text-slate-600">148 Market Street, Suite 400, San Francisco, CA</p>
          </div>
        </div>
      </div>
    </main>
  );
}
