"use client";

import Link from 'next/link';
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import type { ServiceItem } from '@/types';

const fetchMyServices = async () => {
  const response = await api.get('/services/mine');
  return response.data as ServiceItem[];
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: services = [], isLoading } = useQuery({ queryKey: ['my-services'], queryFn: fetchMyServices });

  const stats = useMemo(() => {
    if (!services.length) {
      return { totalServices: 0, averageRating: 0, averagePrice: 0, categories: 0 };
    }
    const averageRating = services.reduce((sum, item) => sum + (item.rating || 0), 0) / services.length;
    const averagePrice = services.reduce((sum, item) => sum + (item.price || 0), 0) / services.length;
    const categories = new Set(services.map((item) => item.category)).size;
    return {
      totalServices: services.length,
      averageRating: Number(averageRating.toFixed(1)),
      averagePrice: Math.round(averagePrice),
      categories,
    };
  }, [services]);

  const chartData = useMemo(() => {
    const byCategory: Record<string, number> = {};
    services.forEach((service) => {
      byCategory[service.category] = (byCategory[service.category] || 0) + 1;
    });
    return Object.entries(byCategory).map(([name, count]) => ({ name, services: count }));
  }, [services]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Dashboard</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">Welcome back{user ? `, ${user.name}` : ''}</h1>
          <p className="mt-3 text-sm text-slate-600">Track your published listings and see how your marketplace presence is shaping up.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/items/add" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">Add Service</Link>
          <Link href="/items/manage" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">Manage Services</Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total services</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{isLoading ? '—' : stats.totalServices}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Average rating</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{isLoading || !stats.totalServices ? '—' : stats.averageRating}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Average listing price</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{isLoading || !stats.totalServices ? '—' : `$${stats.averagePrice}`}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Categories covered</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{isLoading ? '—' : stats.categories}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">My published services</h2>
          {isLoading ? (
            <p className="mt-4 text-slate-600">Loading your services…</p>
          ) : !services.length ? (
            <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-600">
              You haven&rsquo;t added any services yet. <Link href="/items/add" className="font-semibold text-primary">Publish your first listing.</Link>
            </div>
          ) : (
            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{service.title}</p>
                      <p className="text-sm text-slate-500">{service.category} • ${service.price}</p>
                    </div>
                    <span className="rounded-full bg-slate-200 px-3 py-1 text-sm text-slate-700">★ {service.rating?.toFixed(1)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <p>Add new services to capture more client requests and grow your presence.</p>
            <p>Manage your listings and remove outdated offerings anytime.</p>
            <p>Browse <Link href="/explore" className="font-semibold text-primary">Explore</Link> to see how other freelancers price and describe similar work.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Your listings by category</h2>
        {isLoading ? (
          <div className="mt-6 h-72 animate-pulse rounded-2xl bg-slate-100" />
        ) : !chartData.length ? (
          <p className="mt-6 text-sm text-slate-600">Publish a service to see your category breakdown here.</p>
        ) : (
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="services" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </main>
  );
}
