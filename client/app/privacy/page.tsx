const sections = [
  {
    title: '1. Information we collect',
    body: 'When you create an account we collect your name, email address, and a securely hashed password. When you publish a service listing we store the listing details you provide, including pricing, description, and any image URLs you choose to add. When you contact us or subscribe to our newsletter, we store the email address and message you submit.',
  },
  {
    title: '2. How we use your information',
    body: 'We use account information to authenticate you, display your name on listings and reviews, and let you manage the services you publish. Contact form submissions are used only to respond to your inquiry. We do not sell personal data to third parties.',
  },
  {
    title: '3. Reviews and public content',
    body: 'Service listings, ratings, and review comments you submit are visible to all visitors of the platform. Please avoid including sensitive personal information in public reviews or listing descriptions.',
  },
  {
    title: '4. Data security',
    body: 'Passwords are hashed before storage and are never stored or transmitted in plain text. Authenticated requests use signed JSON Web Tokens with an expiry, and protected routes verify that token before returning or modifying data.',
  },
  {
    title: '5. Data retention',
    body: 'Account and listing data is retained for as long as your account remains active. You may request deletion of your account and associated listings at any time by contacting us through the contact page.',
  },
  {
    title: '6. Your choices',
    body: 'You can update or delete any service listing you own from the Manage Services page at any time. You can unsubscribe from newsletter emails at any point by contacting support.',
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-20 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Legal</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 text-slate-600">Last updated July 2026. This policy explains what data SkillBridge collects and how it is used.</p>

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
