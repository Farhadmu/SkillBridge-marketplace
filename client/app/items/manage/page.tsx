"use client";

import Link from 'next/link';
import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import type { ServiceItem } from '@/types';

const fetchMyServices = async () => {
  const response = await api.get('/services/mine');
  return response.data as ServiceItem[];
};

export default function ManageServicesPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const { data: services = [], isLoading } = useQuery({ queryKey: ['my-services'], queryFn: fetchMyServices, enabled: Boolean(user) });

  const deleteMutation = useMutation({
    mutationFn: async (serviceId: string) => {
      await api.delete(`/services/${serviceId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-services'] });
    },
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [authLoading, user, router]);

  if (authLoading || !user) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-20">
        <p className="text-slate-500">Checking your session…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Manage services</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">Your published services</h1>
        </div>
        <Link href="/items/add" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">Add new service</Link>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((key) => (
            <div key={key} className="h-24 animate-pulse rounded-3xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : !services.length ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">
          You have no published services yet. <Link href="/items/add" className="font-semibold text-primary">Add your first one.</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {services.map((service) => (
            <div key={service._id} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={service.image} alt={service.title} className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{service.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{service.category} • ${service.price} • {service.deliveryTime}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => router.push(`/services/${service._id}`)}
                    className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    View
                  </button>
                  <button
                    onClick={() => deleteMutation.mutate(service._id)}
                    disabled={deleteMutation.isPending}
                    className="rounded-full bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
