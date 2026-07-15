"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

interface AdminService {
  _id: string;
  title: string;
  category: string;
  price: number;
  rating: number;
  freelancerId: { _id: string; name: string; email: string } | null;
}

interface AdminStats {
  totalUsers: number;
  totalServices: number;
  totalReviews: number;
  totalMessages: number;
  averageRating: number;
  categoryBreakdown: { category: string; count: number }[];
}

export default function AdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const queryClient = useQueryClient();

  const isAdmin = user?.role === 'admin';

  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const response = await api.get('/admin/stats');
      return response.data as AdminStats;
    },
    enabled: isAdmin,
  });

  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => {
      const response = await api.get('/admin/users');
      return response.data as AdminUser[];
    },
    enabled: isAdmin,
  });

  const { data: services = [], isLoading: servicesLoading } = useQuery({
    queryKey: ['admin-services'],
    queryFn: async () => {
      const response = await api.get('/admin/services');
      return response.data as AdminService[];
    },
    enabled: isAdmin,
  });

  const deleteUser = useMutation({
    mutationFn: async (id: string) => api.delete(`/admin/users/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-users'] }),
  });

  const deleteService = useMutation({
    mutationFn: async (id: string) => api.delete(`/admin/services/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-services'] }),
  });

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push(user ? '/dashboard' : '/login');
    }
  }, [authLoading, user, router]);

  if (authLoading || !isAdmin) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-20 text-center">
        <p className="text-slate-500">Checking admin access…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Admin</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">Platform overview</h1>
      <p className="mt-3 text-sm text-slate-600">Monitor the marketplace and moderate users or listings when needed.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total users</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats?.totalUsers ?? '—'}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total services</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats?.totalServices ?? '—'}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total reviews</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats?.totalReviews ?? '—'}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Average rating</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats?.averageRating ?? '—'}</p>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Users</h2>
        {usersLoading ? (
          <p className="mt-4 text-slate-600">Loading users…</p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Email</th>
                  <th className="pb-3 pr-4">Role</th>
                  <th className="pb-3 pr-4">Joined</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-900">{u.name}</td>
                    <td className="py-3 pr-4 text-slate-600">{u.email}</td>
                    <td className="py-3 pr-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${u.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-600'}`}>{u.role}</span>
                    </td>
                    <td className="py-3 pr-4 text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="py-3">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => deleteUser.mutate(u._id)}
                          className="rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
                        >
                          Remove
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">All services</h2>
        {servicesLoading ? (
          <p className="mt-4 text-slate-600">Loading services…</p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 pr-4">Title</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Freelancer</th>
                  <th className="pb-3 pr-4">Price</th>
                  <th className="pb-3 pr-4">Rating</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service._id} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-900">{service.title}</td>
                    <td className="py-3 pr-4 text-slate-600">{service.category}</td>
                    <td className="py-3 pr-4 text-slate-600">{service.freelancerId?.name || 'Unknown'}</td>
                    <td className="py-3 pr-4 text-slate-600">${service.price}</td>
                    <td className="py-3 pr-4 text-slate-600">★ {service.rating?.toFixed(1)}</td>
                    <td className="py-3">
                      <button
                        onClick={() => deleteService.mutate(service._id)}
                        className="rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
