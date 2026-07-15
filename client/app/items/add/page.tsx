"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

const categories = ['Design', 'Development', 'Marketing', 'Writing', 'Video'];
const experiences = ['Beginner', 'Intermediate', 'Expert'];

export default function AddServicePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [price, setPrice] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('7 days');
  const [experienceLevel, setExperienceLevel] = useState(experiences[2]);
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [skills, setSkills] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [galleryUrls, setGalleryUrls] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fallbackImage = 'https://picsum.photos/seed/skillbridge-default/600/400';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      router.push('/login');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const additionalImages = galleryUrls
        .split(',')
        .map((url) => url.trim())
        .filter(Boolean);
      const coverImage = imageUrl.trim() || fallbackImage;

      await api.post('/services', {
        title,
        category,
        price: Number(price),
        deliveryTime,
        experienceLevel,
        shortDescription,
        fullDescription,
        skills: skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        image: coverImage,
        images: [coverImage, ...additionalImages],
      });
      router.push('/items/manage');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to add service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [router, user, authLoading]);

  if (authLoading || !user) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-20 lg:px-8">
        <p className="text-slate-500">Checking your session…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-20 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Create a new service</h1>
        <p className="mt-2 text-sm text-slate-600">Publish a high-quality listing and attract clients across the marketplace.</p>
        {error && <div className="mt-6 rounded-3xl bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Service title</label>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Category</label>
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Experience level</label>
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={experienceLevel}
                onChange={(event) => setExperienceLevel(event.target.value)}
              >
                {experiences.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Price</label>
              <input
                type="number"
                min="1"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Delivery estimate</label>
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={deliveryTime}
                onChange={(event) => setDeliveryTime(event.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Short description</label>
            <textarea
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none"
              rows={3}
              value={shortDescription}
              onChange={(event) => setShortDescription(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Full details</label>
            <textarea
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none"
              rows={5}
              value={fullDescription}
              onChange={(event) => setFullDescription(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Skills / tags</label>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
              placeholder="e.g. Figma, React, SEO"
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Cover image URL <span className="font-normal text-slate-400">(optional)</span></label>
            <input
              type="url"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
              placeholder="https://example.com/your-image.jpg"
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
            />
            <p className="mt-2 text-xs text-slate-500">Leave blank to use a default cover image.</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Additional gallery image URLs <span className="font-normal text-slate-400">(optional)</span></label>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
              placeholder="Comma-separated: https://.../1.jpg, https://.../2.jpg"
              value={galleryUrls}
              onChange={(event) => setGalleryUrls(event.target.value)}
            />
          </div>
          <button
            className="w-full rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-600"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Publishing…' : 'Publish service'}
          </button>
        </form>
      </div>
    </main>
  );
}
