import { FaBullseye, FaHandshake, FaLightbulb, FaGlobe } from 'react-icons/fa';

const values = [
  { icon: FaHandshake, title: 'Trust first', description: 'Every freelancer listing is tied to a real account, and every review is left by someone who actually viewed the service.' },
  { icon: FaLightbulb, title: 'Clarity over hype', description: 'Pricing, delivery time, and experience level are shown up front so clients know what they are booking.' },
  { icon: FaGlobe, title: 'Open to every specialty', description: 'From design to development, marketing, writing, and video, SkillBridge covers the categories teams actually hire for.' },
];

const milestones = [
  { year: '2024', title: 'SkillBridge started', description: 'Built as a focused marketplace for a handful of specialties instead of trying to cover everything at once.' },
  { year: '2025', title: 'Review system launched', description: 'Clients gained the ability to rate and comment on services directly from the details page.' },
  { year: '2026', title: 'Freelancer dashboard', description: 'Freelancers can now track their listings, ratings, and category performance in one place.' },
];

export default function AboutPage() {
  return (
    <main className="bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <span className="inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">About SkillBridge</span>
          <h1 className="mt-8 text-4xl font-black tracking-tight sm:text-5xl">A focused marketplace for hiring vetted freelance talent.</h1>
          <p className="mt-6 text-lg text-slate-200">
            SkillBridge connects clients with freelancers across five specialties: design, development, marketing, writing, and video.
            We keep listings honest, pricing visible, and reviews genuine so both sides can move fast with confidence.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <value.icon className="text-3xl text-primary" />
              <h2 className="mt-5 text-xl font-semibold text-slate-900">{value.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-3">
            <FaBullseye className="text-2xl text-primary" />
            <h2 className="text-3xl font-bold text-slate-900">Our story so far</h2>
          </div>
          <div className="space-y-6">
            {milestones.map((milestone) => (
              <div key={milestone.year} className="flex gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Want to work with us or on the platform?</h2>
        <p className="mt-4 text-slate-600">
          Whether you are hiring or looking to publish your own services, you can get started from the explore page or reach out through our contact page.
        </p>
      </section>
    </main>
  );
}
