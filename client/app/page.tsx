'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  FaShieldAlt,
  FaRocket,
  FaUsers,
  FaHeadset,
  FaPaintBrush,
  FaCode,
  FaBullhorn,
  FaPen,
  FaVideo,
  FaChevronDown,
} from 'react-icons/fa';
import api from '@/lib/api';
import ServiceCard from '@/components/service-card';
import { SkeletonGrid } from '@/components/skeleton-card';
import type { ServiceItem } from '@/types';

const categories = [
  { name: 'Design', icon: FaPaintBrush, description: 'Brand identity, UI/UX, and visual design' },
  { name: 'Development', icon: FaCode, description: 'Web, mobile, and full-stack engineering' },
  { name: 'Marketing', icon: FaBullhorn, description: 'SEO, growth, and social strategy' },
  { name: 'Writing', icon: FaPen, description: 'Copywriting, content, and documentation' },
  { name: 'Video', icon: FaVideo, description: 'Editing, motion graphics, and production' },
];

const steps = [
  { number: '01', title: 'Browse services', description: 'Explore vetted freelancers across five specialties and compare portfolios in minutes.' },
  { number: '02', title: 'Message & book', description: 'Discuss scope directly with a freelancer, then confirm the service that fits your project.' },
  { number: '03', title: 'Collaborate', description: 'Track progress, share files, and review drafts through a single, organized workspace.' },
  { number: '04', title: 'Review & rate', description: 'Leave a rating once work is delivered so the marketplace stays trustworthy for everyone.' },
];

const highlights = [
  { value: '4.8/5', label: 'Average freelancer rating' },
  { value: '5', label: 'Specialist categories' },
  { value: '24-72h', label: 'Typical first response time' },
  { value: '100%', label: 'Reviewed before joining' },
];

const testimonials = [
  {
    name: 'Priya Nair',
    role: 'Founder, Loomstack',
    quote: 'We hired a full-stack developer through SkillBridge and shipped our MVP two weeks ahead of schedule. Communication was clear from day one.',
  },
  {
    name: 'Marcus Webb',
    role: 'Marketing Lead, Fernwood Co.',
    quote: 'The SEO audit we commissioned paid for itself within a month. Detailed, honest, and easy to act on.',
  },
  {
    name: 'Elena Torres',
    role: 'Product Designer',
    quote: 'As a freelancer, the dashboard makes it simple to manage listings and see which services clients respond to.',
  },
];

const faqs = [
  {
    question: 'How does payment work between clients and freelancers?',
    answer: 'Clients and freelancers agree on scope and price directly on the service page, then coordinate delivery through the platform. Pricing shown on each listing is the freelancer\u2019s starting rate.',
  },
  {
    question: 'Can I become a freelancer on SkillBridge?',
    answer: 'Yes. Create an account, then use "Add Service" from your dashboard to publish a listing with your pricing, delivery time, and portfolio link.',
  },
  {
    question: 'How are freelancers reviewed?',
    answer: 'Clients who have viewed a service can leave a star rating and comment on the service details page. Ratings are visible to every visitor before they book.',
  },
  {
    question: 'What if I need to remove a listing?',
    answer: 'Go to "Manage Services" from your dashboard, find the listing, and select delete. The listing is removed immediately for all visitors.',
  },
];

const fetchFeatured = async () => {
  const response = await api.get('/services', { params: { sort: 'rating', limit: '4' } });
  return response.data.services as ServiceItem[];
};

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const { data: featured = [], isLoading } = useQuery({ queryKey: ['featured-services'], queryFn: fetchFeatured });

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterLoading(true);
    setNewsletterStatus(null);
    try {
      const response = await api.post('/newsletter', { email: newsletterEmail });
      setNewsletterStatus(response.data.message);
      setNewsletterEmail('');
    } catch (err: any) {
      setNewsletterStatus(err?.response?.data?.message || 'Unable to subscribe right now.');
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <main className="bg-slate-50 text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 text-white sm:py-24">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at top right, rgba(56, 189, 248, 0.18), transparent 35%), radial-gradient(circle at bottom left, rgba(139, 92, 246, 0.2), transparent 25%)',
          }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">
              A marketplace built on trust
            </span>
            <h1 className="mt-8 text-4xl font-black tracking-tight sm:text-6xl">
              Connect with vetted freelancers for design, development, and growth.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-200">
              SkillBridge makes it easy to find qualified talent, manage projects, and scale your service marketplace with transparency at every step.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/explore"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
              >
                Explore Services
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-sm font-semibold text-white transition hover:border-sky-300 hover:text-sky-200"
              >
                How it works
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/explore?category=${category.name}`}
                  className="rounded-full bg-slate-800/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.slice(0, 3).map((item) => (
              <div
                key={item.label}
                className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur-xl"
              >
                <p className="text-3xl font-bold text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Browse by category</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Find the right specialty for your project.</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/explore?category=${category.name}`}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <category.icon className="text-3xl text-primary" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{category.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured services */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Top rated</span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Handpicked services for every team.</h2>
          </div>
          <Link href="/explore" className="text-sm font-semibold text-primary">
            View all services &rarr;
          </Link>
        </div>
        {isLoading ? (
          <SkeletonGrid count={4} />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">How it works</span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">From browsing to a finished project in four steps.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <span className="text-sm font-semibold text-primary">{step.number}</span>
                <h3 className="mt-3 text-xl font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Why SkillBridge</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Built for trust, speed, and clear communication.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-4">
          {[
            { icon: FaShieldAlt, title: 'Trusted professionals', description: 'Every freelancer profile is reviewed before their first listing goes live.' },
            { icon: FaRocket, title: 'Fast onboarding', description: 'Publish a service listing in minutes and start receiving inquiries the same day.' },
            { icon: FaUsers, title: 'Collaborative workspace', description: 'Keep project details, reviews, and history in one place for every service.' },
            { icon: FaHeadset, title: 'Responsive support', description: 'Reach our support team through the contact page for account or listing help.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <item.icon className="text-3xl text-primary" />
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights / stats */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Platform snapshot</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A growing marketplace, kept small enough to stay personal.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">What clients say</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Real feedback from recent projects.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="flex-1 text-slate-600">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="mt-6">
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Common questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="rounded-3xl border border-slate-200 bg-slate-50">
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold text-slate-900">{faq.question}</span>
                  <FaChevronDown
                    className={`shrink-0 text-slate-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === index && <p className="px-6 pb-5 text-sm leading-7 text-slate-600">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="rounded-[2rem] bg-primary/5 p-10 text-slate-950 shadow-sm lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Stay ahead</p>
            <h2 className="mt-3 text-3xl font-bold">Get marketplace updates and new freelancer launches.</h2>
            <p className="mt-4 max-w-2xl text-slate-600">
              Subscribe for occasional updates about new categories, platform features, and top-rated freelancers.
            </p>
          </div>
          <form className="mt-8 flex flex-col gap-3 sm:mt-0 sm:flex-row" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
              className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm text-slate-900 shadow-sm"
              placeholder="Enter your email"
            />
            <button
              type="submit"
              disabled={newsletterLoading}
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              {newsletterLoading ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        </div>
        {newsletterStatus && <p className="mt-4 text-center text-sm text-slate-600 lg:text-right">{newsletterStatus}</p>}
      </section>
    </main>
  );
}
