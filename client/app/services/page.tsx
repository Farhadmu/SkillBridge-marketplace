'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import ServiceCard from '@/components/service-card';
import { SkeletonGrid } from '@/components/skeleton-card';
import type { ServiceItem } from '@/types';

const tabs = ['All', 'Design', 'Development', 'Marketing', 'Writing', 'Video'];

const fetchServices = async (category: string) => {
  const response = await api.get('/services', {
    params: { limit: '24', ...(category !== 'All' ? { category } : {}) },
  });
  return response.data.services as ServiceItem[];
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('All');
  const { data: services = [], isLoading } = useQuery({
    queryKey: ['services-list', activeTab],
    queryFn: () => fetchServices(activeTab),
  });

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">All services</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900">Browse the SkillBridge marketplace</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          Skim every category at a glance, or head to Explore for keyword search, price filters, and sorting.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeTab === tab ? 'bg-primary text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {isLoading ? (
        <SkeletonGrid count={8} />
      ) : !services.length ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">No services in this category yet.</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      )}
    </main>
  );
}
