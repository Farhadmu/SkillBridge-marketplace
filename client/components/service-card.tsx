import Link from 'next/link';
import type { ServiceItem } from '@/types';

export default function ServiceCard({ service }: { service: ServiceItem }) {
  const freelancerName =
    typeof service.freelancerId === 'object' && service.freelancerId?.name
      ? service.freelancerId.name
      : 'Freelancer';

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={service.image}
        alt={service.title}
        className="h-44 w-full object-cover"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">{service.category}</span>
          <span className="font-medium">★ {service.rating?.toFixed(1)}</span>
        </div>
        <h3 className="mt-4 line-clamp-1 text-lg font-semibold text-slate-900">{service.title}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">{service.shortDescription}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1">{service.deliveryTime}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">By {freelancerName}</span>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500">Starting at</p>
            <p className="text-lg font-semibold text-slate-900">${service.price}</p>
          </div>
          <Link
            href={`/services/${service._id}`}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
