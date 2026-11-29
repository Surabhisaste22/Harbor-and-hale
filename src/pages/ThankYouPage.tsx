import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Phone } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { CTABand } from '../components/CTABand';
import { BUSINESS_INFO } from '../data/content';

interface ThankYouState {
  name?: string;
  service?: string;
  city?: string;
  preferredDate?: string;
  arrivalWindow?: string;
}

export function ThankYouPage() {
  const location = useLocation();
  const state = (location.state as ThankYouState | null) || {};

  return (
    <>
      <PageHead
        title="Thank You for Contacting Harbor & Hale"
        description="Your Harbor & Hale estimate or service request has been confirmed on screen. No personal data is transmitted on this concept design sample."
      />

      <Breadcrumb items={[{ label: 'Thank You' }]} />

      <section className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border-2 border-[#12263F] rounded-sm p-8 sm:p-10 shadow-md text-center">
          <div className="w-16 h-16 rounded-full bg-[#B8382E] text-[#F7F3EA] flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
          </div>

          <span className="ribbon-badge mb-3">Request Received</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-[#12263F]">
            Thank You{state.name ? `, ${state.name}` : ''}!
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-xl mx-auto leading-relaxed">
            Your service inquiry has been validated on our front-end concept form. In a live Springfield dispatch workflow, Claire or our office desk would call or text shortly to lock in your arrival window.
          </p>

          {(state.service || state.city) && (
            <div className="mt-7 bg-[#F7F3EA] border border-[#12263F]/20 rounded-sm p-5 text-left max-w-lg mx-auto text-sm space-y-2">
              <p className="font-serif font-bold text-base text-[#12263F] pb-2 border-b border-[#12263F]/10">
                Summary of Your Request
              </p>
              {state.service && (
                <p>
                  <strong className="text-[#12263F]">Service:</strong> {state.service}
                </p>
              )}
              {state.city && (
                <p>
                  <strong className="text-[#12263F]">Location:</strong> {state.city}, MO
                </p>
              )}
              {state.preferredDate && (
                <p>
                  <strong className="text-[#12263F]">Preferred Date:</strong> {state.preferredDate}
                </p>
              )}
              {state.arrivalWindow && (
                <p>
                  <strong className="text-[#12263F]">Arrival / Callback:</strong> {state.arrivalWindow}
                </p>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#12263F] px-6 py-3 text-sm sm:text-base font-bold text-[#F7F3EA] hover:bg-[#B8382E] transition-colors"
            >
              Return to Home
            </Link>
            <Link
              to="/coupons"
              className="inline-flex items-center gap-2 rounded-sm border border-[#12263F]/25 bg-[#E6ECF2] px-6 py-3 text-sm sm:text-base font-bold text-[#12263F] hover:bg-white transition-colors"
            >
              <CalendarCheck className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
              <span>Browse Coupons</span>
            </Link>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm border border-[#12263F]/25 px-6 py-3 text-sm sm:text-base font-bold text-[#12263F] hover:bg-[#E6ECF2] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
