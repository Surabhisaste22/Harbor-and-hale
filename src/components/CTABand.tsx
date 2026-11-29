import { Link } from 'react-router-dom';
import { CalendarCheck, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { QuoteForm } from './QuoteForm';

interface CTABandProps {
  title?: string;
  description?: string;
  withForm?: boolean;
  defaultService?: string;
  defaultCity?: string;
}

export function CTABand({
  title = 'Ready for Honest, Fair-Priced Help at Your Door?',
  description = 'Speak directly with our Springfield dispatch desk on East Sunshine Street, or book a two-hour arrival window online.',
  withForm = false,
  defaultService,
  defaultCity,
}: CTABandProps) {
  return (
    <section className="bg-[#12263F] text-[#F7F3EA] border-t-4 border-[#B8382E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {withForm ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="ribbon-badge mb-4">Since 1981 • Springfield, MO</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F7F3EA] leading-tight">
                {title}
              </h2>
              <p className="mt-3 text-base text-[#E6ECF2] leading-relaxed">{description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#F7F3EA] text-[#12263F] px-5 py-3 text-sm sm:text-base font-bold hover:bg-[#E6ECF2] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <Link
                  to="/coupons"
                  className="inline-flex items-center rounded-sm border border-[#E6ECF2]/40 px-5 py-3 text-sm sm:text-base font-semibold text-[#F7F3EA] hover:bg-white/10 transition-colors"
                >
                  View Current Coupons
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <QuoteForm
                mode="estimate"
                compact
                defaultService={defaultService}
                defaultCity={defaultCity}
                submitLabel="Get My Free Estimate"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="ribbon-badge mb-3">Since 1981 • 24/7 Emergency Dispatch</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F7F3EA] leading-tight">
                {title}
              </h2>
              <p className="mt-2.5 text-base text-[#E6ECF2] leading-relaxed">{description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/schedule"
                className="inline-flex items-center gap-2 rounded-sm bg-[#B8382E] px-6 py-3.5 text-sm sm:text-base font-bold text-[#F7F3EA] hover:brightness-90 transition-colors shadow-sm"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Schedule Service</span>
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm bg-[#F7F3EA] px-6 py-3.5 text-sm sm:text-base font-bold text-[#12263F] hover:bg-[#E6ECF2] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
