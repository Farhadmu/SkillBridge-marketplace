'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import api from '@/lib/api';
import ServiceCard from '@/components/service-card';
import { SkeletonGrid } from '@/components/skeleton-card';
import type { ServiceItem } from '@/types';

const categories = ['All', 'Design', 'Development', 'Marketing', 'Writing', 'Video'];

const fetchServices = async (query: Record<string, string>) => {
  const response = await api.get('/services', { params: query });
  return response.data;
};

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('createdAt');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const queryKey = useMemo(
    () => ['services', { search, category, minPrice, maxPrice, sort, page }],
    [search, category, minPrice, maxPrice, sort, page]
  );

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () =>
      fetchServices({
        search,
        category,
        sort,
        page: page.toString(),
        limit: '12',
        ...(minPrice ? { minPrice } : {}),
        ...(maxPrice ? { maxPrice } : {}),
      }),
    placeholderData: keepPreviousData,
  });

  const services: ServiceItem[] = data?.services || [];
  const total = data?.total || 0;
  const pages = data?.pages || 1;

  const resetToFirstPage = (updater: () => void) => {
    updater();
    setPage(1);
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Explore Services</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Discover freelance talent for every project</h1>
          <p className="mt-3 text-sm text-slate-600">Search services by keyword, filter by category and price, and sort to find the right fit fast.</p>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">{total} services available</div>
      </div>

      <div className="mb-8 grid gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-6">
        <input
          className="rounded-2xl border border-slate-200 px-4 py-3 lg:col-span-2"
          placeholder="Search by title or skill"
          value={search}
          onChange={(event) => resetToFirstPage(() => setSearch(event.target.value))}
        />
        <select
          className="rounded-2xl border border-slate-200 px-4 py-3"
          value={category}
          onChange={(event) => resetToFirstPage(() => setCategory(event.target.value))}
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <input
          type="number"
          min="0"
          className="rounded-2xl border border-slate-200 px-4 py-3"
          placeholder="Min price"
          value={minPrice}
          onChange={(event) => resetToFirstPage(() => setMinPrice(event.target.value))}
        />
        <input
          type="number"
          min="0"
          className="rounded-2xl border border-slate-200 px-4 py-3"
          placeholder="Max price"
          value={maxPrice}
          onChange={(event) => resetToFirstPage(() => setMaxPrice(event.target.value))}
        />
        <select
          className="rounded-2xl border border-slate-200 px-4 py-3"
          value={sort}
          onChange={(event) => resetToFirstPage(() => setSort(event.target.value))}
        >
          <option value="createdAt">Newest</option>
          <option value="price_asc">Price: Low to high</option>
          <option value="price_desc">Price: High to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>

      {isLoading ? (
        <SkeletonGrid count={8} />
      ) : services.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">
          No services match your search criteria.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      )}

      {pages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          {Array.from({ length: pages }, (_, idx) => idx + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
                pageNumber === page ? 'bg-primary text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {pageNumber}
            </button>
          ))}
          <button
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40"
            onClick={() => setPage((current) => Math.min(pages, current + 1))}
            disabled={page === pages}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8"><SkeletonGrid count={8} /></div>}>
      <ExploreContent />
    </Suspense>
  );
}
