'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import type { ServiceItem } from '@/types';

interface Review {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  userId: { name: string };
}

const fetchService = async (id: string) => {
  const response = await api.get(`/services/${id}`);
  return response.data;
};

const fetchReviews = async (serviceId: string) => {
  const response = await api.get(`/reviews/${serviceId}`);
  return response.data;
};

const fetchRelated = async (category: string) => {
  const response = await api.get('/services', { params: { category, limit: '3' } });
  return response.data.services;
};

export default function ServiceDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const serviceId = params?.id as string;
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [error, setError] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  const {
    data: service,
    isLoading: serviceLoading,
    isError: serviceError,
  } = useQuery({ queryKey: ['service', serviceId], queryFn: () => fetchService(serviceId), enabled: Boolean(serviceId) });

  const {
    data: reviews,
    isLoading: reviewsLoading,
  } = useQuery({ queryKey: ['reviews', serviceId], queryFn: () => fetchReviews(serviceId), enabled: Boolean(serviceId) });

  const relatedServices = useQuery({
    queryKey: ['related', service?.category],
    queryFn: () => fetchRelated(service.category),
    enabled: Boolean(service?.category),
  });

  const handleSubmitReview = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      router.push('/login');
      return;
    }

    try {
      await api.post('/reviews', { serviceId, rating, comment });
      setComment('');
      setRating(5);
      setError('');
      queryClient.invalidateQueries({ queryKey: ['reviews', serviceId] });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to submit review.');
    }
  };

  if (serviceLoading) {
    return <div className="mx-auto min-h-screen max-w-7xl px-6 py-20 text-center text-slate-600">Loading service details…</div>;
  }

  if (serviceError || !service) {
    return <div className="mx-auto min-h-screen max-w-7xl px-6 py-20 text-center text-slate-600">Service not found.</div>;
  }

  const related = relatedServices.data?.filter((item: ServiceItem) => item._id !== service._id) || [];

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            {(() => {
              const gallery: string[] = service.images?.length ? service.images : [service.image];
              return (
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gallery[activeImage] || gallery[0]}
                    alt={service.title}
                    className="h-80 w-full rounded-2xl object-cover"
                  />
                  {gallery.length > 1 && (
                    <div className="mt-4 flex gap-3">
                      {gallery.map((src, index) => (
                        <button
                          key={src + index}
                          onClick={() => setActiveImage(index)}
                          className={`overflow-hidden rounded-xl border-2 ${
                            activeImage === index ? 'border-primary' : 'border-transparent'
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={src} alt={`${service.title} preview ${index + 1}`} className="h-16 w-24 object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
            <h1 className="mt-6 text-3xl font-bold text-slate-900">{service.title}</h1>
            <p className="mt-4 text-slate-600">{service.fullDescription}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {service.skills?.map((skill: string) => (
                <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">{skill}</span>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">Service details</h2>
              <ul className="mt-6 space-y-4 text-sm text-slate-600">
                <li><span className="font-semibold text-slate-900">Category:</span> {service.category}</li>
                <li><span className="font-semibold text-slate-900">Delivery time:</span> {service.deliveryTime}</li>
                <li><span className="font-semibold text-slate-900">Experience level:</span> {service.experienceLevel}</li>
                <li><span className="font-semibold text-slate-900">Starting price:</span> ${service.price}</li>
                <li><span className="font-semibold text-slate-900">Rating:</span> {service.rating?.toFixed(1)} / 5</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">Freelancer details</h2>
              <p className="mt-4 text-slate-600">{service.freelancerId?.name || 'Freelancer available'}</p>
              <p className="mt-3 text-sm text-slate-500">Portfolio: {service.portfolio || 'Not provided'}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => router.push(user ? '#review' : '/login')} className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">Book now</button>
                <Link href="/explore" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">Back to explore</Link>
              </div>
            </div>
          </div>

          <div id="review" className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Reviews</h2>
            {reviewsLoading ? (
              <p className="mt-4 text-slate-600">Loading reviews…</p>
            ) : reviews?.length ? (
              <div className="mt-6 space-y-4">
                {reviews.map((review: Review) => (
                  <div key={review._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
                      <span>{review.userId?.name || 'Anonymous'}</span>
                      <span>★ {review.rating}</span>
                    </div>
                    <p className="mt-3 text-slate-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-slate-600">No reviews yet. Be the first to share feedback.</p>
            )}

            <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-900">Add a review</h3>
              {error && <p className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
              <form className="mt-6 space-y-4" onSubmit={handleSubmitReview}>
                <label className="block text-sm font-semibold text-slate-700">Rating</label>
                <select value={rating} onChange={(event) => setRating(Number(event.target.value))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none">
                  {[5, 4, 3, 2, 1].map((value) => (
                    <option key={value} value={value}>{value} star{value > 1 ? 's' : ''}</option>
                  ))}
                </select>
                <label className="block text-sm font-semibold text-slate-700">Comment</label>
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  rows={4}
                  className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  placeholder="Share your experience with this freelancer"
                  required
                />
                <button type="submit" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">Submit review</button>
              </form>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Pricing</p>
            <div className="mt-4 text-4xl font-bold text-slate-900">${service.price}</div>
            <p className="mt-2 text-sm text-slate-600">Delivery in {service.deliveryTime}</p>
            <p className="mt-2 text-sm text-slate-600">Expertise: {service.experienceLevel}</p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Related services</h3>
            <div className="mt-6 space-y-4">
              {related.length ? related.map((item: ServiceItem) => (
                <Link key={item._id} href={`/services/${item._id}`} className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-3 transition hover:border-primary/50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">${item.price} · {item.deliveryTime}</p>
                  </div>
                </Link>
              )) : (
                <p className="text-sm text-slate-600">More services in this category will appear soon.</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
