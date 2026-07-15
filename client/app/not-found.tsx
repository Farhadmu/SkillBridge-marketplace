import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">404</p>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you’re looking for doesn’t exist or has moved.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-white">Go home</Link>
      </div>
    </main>
  );
}
