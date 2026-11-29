import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Flame, Snowflake } from 'lucide-react';
import { ServiceItem } from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  cityLabel?: string;
}

const TRADE_ICON = {
  Plumbing: Droplets,
  Heating: Flame,
  Cooling: Snowflake,
};

export function ServiceCard({ service, cityLabel }: ServiceCardProps) {
  const Icon = TRADE_ICON[service.trade];

  return (
    <article className="group bg-white border border-[#12263F]/15 rounded-sm shadow-sm hover:shadow-md hover:border-[#12263F]/40 transition-all flex flex-col justify-between p-6">
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#E6ECF2] text-[#12263F]">
            <Icon className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
            {service.trade}
          </span>
          {cityLabel && (
            <span className="text-xs font-medium text-[#1F2937]/75">{cityLabel}</span>
          )}
        </div>
        <h3 className="font-serif text-xl font-bold text-[#12263F] group-hover:text-[#B8382E] transition-colors">
          <Link to={`/services/${service.slug}`} className="focus:outline-none">
            {service.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm sm:text-base text-[#1F2937] leading-relaxed">
          {service.shortDesc}
        </p>
      </div>
      <div className="mt-5 pt-4 border-t border-[#12263F]/10 flex items-center justify-between">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B8382E] hover:text-[#12263F] transition-colors"
        >
          <span>Explore {service.name}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
