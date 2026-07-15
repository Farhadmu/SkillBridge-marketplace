"use client";

import Link from 'next/link';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';

const publicLinks = [
  { href: '/', label: 'Home' },
  { href: '/explore', label: 'Explore' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const authLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/items/add', label: 'Add Service' },
    { href: '/items/manage', label: 'Manage Services' },
    ...(user?.role === 'admin' ? [{ href: '/admin', label: 'Admin' }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="text-2xl font-black tracking-tight text-slate-900">SkillBridge</Link>
        <nav className="hidden items-center gap-8 md:flex">
          {publicLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-700 transition hover:text-slate-900">
              {link.label}
            </Link>
          ))}
          {user ? (
            authLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-700 transition hover:text-slate-900">
                {link.label}
              </Link>
            ))
          ) : null}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm text-slate-700">{user.name}</span>
              <button onClick={logout} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">Logout</button>
            </>
          ) : (
            <Link href="/login" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900">Login</Link>
          )}
        </div>
        <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900 md:hidden" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {publicLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                {authLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100" onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                ))}
                <button onClick={logout} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-100">Logout</button>
              </>
            ) : (
              <Link href="/login" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100" onClick={() => setOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
