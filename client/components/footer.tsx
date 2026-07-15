import Link from 'next/link';

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/explore', label: 'Explore Services' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-2xl font-bold text-white">SkillBridge</h3>
          <p className="mt-4 max-w-sm text-sm text-slate-400">A modern marketplace designed for teams seeking trusted freelance talent and fast project delivery.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Platform</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}><Link href={link.href} className="text-slate-300 transition hover:text-white">{link.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Contact</h4>
          <p className="mt-4 text-sm text-slate-400">hello@skillbridge.com</p>
          <p className="mt-2 text-sm text-slate-400">+1 (555) 012-3456</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Social</h4>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <a href="https://instagram.com" className="text-slate-300 transition hover:text-white">Instagram</a>
            <a href="https://linkedin.com" className="text-slate-300 transition hover:text-white">LinkedIn</a>
            <a href="https://twitter.com" className="text-slate-300 transition hover:text-white">Twitter</a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-900 bg-slate-950 px-6 py-6 text-center text-sm text-slate-500 lg:px-8">© 2026 SkillBridge. Designed for modern freelance collaboration.</div>
    </footer>
  );
}
