const sections = [
  {
    title: '1. Accounts',
    body: 'You must provide accurate information when registering and are responsible for keeping your password confidential. You are responsible for all activity that happens under your account.',
  },
  {
    title: '2. Publishing services',
    body: 'Freelancers may publish service listings that accurately describe the work offered, including a fair price, realistic delivery time, and truthful experience level. Listings that are misleading, illegal, or unrelated to freelance services may be removed.',
  },
  {
    title: '3. Reviews',
    body: 'Reviews must reflect genuine experience with a listed service. Fake, defamatory, or abusive reviews are not permitted and may be removed without notice.',
  },
  {
    title: '4. Payments between users',
    body: 'SkillBridge is a discovery and listing platform. Pricing shown on a listing is the freelancer\u2019s starting rate; the final scope, price, and payment method are agreed directly between the client and freelancer outside the platform.',
  },
  {
    title: '5. Prohibited conduct',
    body: 'You may not use SkillBridge to publish unlawful content, impersonate another person or business, attempt to access another account, or interfere with the normal operation of the platform.',
  },
  {
    title: '6. Termination',
    body: 'We may suspend or remove an account that violates these terms. You may close your account at any time by contacting support; your published listings will be removed along with your account.',
  },
  {
    title: '7. Limitation of liability',
    body: 'SkillBridge is provided on an "as is" basis. We do not guarantee the quality, timeliness, or outcome of work arranged between clients and freelancers using the platform.',
  },
];

export default function TermsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-20 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Legal</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">Terms &amp; Conditions</h1>
      <p className="mt-4 text-slate-600">Last updated July 2026. By using SkillBridge you agree to the terms below.</p>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <div key={section.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">{section.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{section.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
