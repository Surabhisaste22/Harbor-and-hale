import { useSearchParams } from 'react-router-dom';
import { Clock, ShieldCheck, Wrench } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { QuoteForm } from '../components/QuoteForm';
import { CTABand } from '../components/CTABand';

export function SchedulePage() {
  const [params] = useSearchParams();
  const coupon = params.get('coupon');
  const plan = params.get('plan');
  const city = params.get('city') || 'Springfield';

  const preselectedService = plan || (coupon ? `Coupon Visit (${coupon})` : undefined);

  return (
    <>
      <PageHead
        title="Schedule Heating, Cooling or Plumbing Service"
        description="Book a two-hour arrival window online with Harbor & Hale Heating, Cooling & Plumbing in Springfield, Nixa, Ozark, Republic, or nearby Ozarks towns."
      />

      <Breadcrumb items={[{ label: 'Schedule Service' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Two-Hour Arrival Windows</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Schedule Your Service Visit
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Pick your service, preferred date, and arrival window below. Our Springfield dispatch desk will confirm promptly.
          </p>
          {(coupon || plan) && (
            <div className="mt-4 inline-block bg-[#E6ECF2] border border-[#12263F]/20 rounded-sm px-4 py-2 text-sm font-bold text-[#12263F]">
              {coupon && `Applying Coupon Code: ${coupon}`}
              {plan && `Enrolling Interest: ${plan}`}
            </div>
          )}
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          <QuoteForm
            mode="schedule"
            defaultCity={city}
            defaultService={preselectedService}
            submitLabel="Confirm Appointment Request"
          />
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#12263F]">What to Expect</h2>
            <div className="flex items-start gap-3 text-sm">
              <Clock className="w-5 h-5 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
              <p>Courtesy text alert 20–30 minutes before your technician arrives inside your two-hour window.</p>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Wrench className="w-5 h-5 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
              <p>Stocked trucks carrying common igniters, capacitors, valves, and drain augers for one-visit repairs.</p>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <ShieldCheck className="w-5 h-5 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
              <p>Upfront flat-rate written quote approved by you before any repair work begins.</p>
            </div>
          </div>
        </aside>
      </section>

      <CTABand />
    </>
  );
}
