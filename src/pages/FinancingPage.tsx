import { CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { StepsTimeline } from '../components/StepsTimeline';
import { CTABand } from '../components/CTABand';

const FINANCING_STEPS = [
  {
    title: 'Free In-Home Estimate',
    description: 'We size your furnace, AC, heat pump, or sewer repair and give you clear good-better-best written totals.',
  },
  {
    title: 'Quick Soft-Check Options',
    description: 'Review monthly payment plans on-site or from home without committing until you pick a comfort option.',
  },
  {
    title: 'Choose Comfortable Terms',
    description: 'Pick low-monthly-payment fixed terms or promotional deferred plans tailored to your household budget.',
  },
  {
    title: 'Install & Enjoy Peace of Mind',
    description: 'Your equipment is installed right away with zero prepayment penalties if you choose to pay off early.',
  },
];

export function FinancingPage() {
  return (
    <>
      <PageHead
        title="Flexible HVAC & Plumbing Financing Options"
        description="Explore straightforward monthly payment plans for new furnaces, AC systems, tankless water heaters, and sewer repairs with Harbor & Hale in Springfield, MO."
      />

      <Breadcrumb items={[{ label: 'Financing' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Budget-Friendly Comfort</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Financing That Fits Your Household Budget
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            An unexpected furnace failure or main sewer replacement rarely happens at a convenient time. We partner with respected home-improvement lenders so you never have to settle for band-aid fixes.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm">
            <CreditCard className="w-7 h-7 text-[#B8382E] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-[#12263F]">Fixed Monthly Plans</h2>
            <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">
              Predictable monthly payments spread over multi-year terms (subject to credit approval), keeping cash reserves intact.
            </p>
          </div>
          <div className="bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm">
            <CheckCircle2 className="w-7 h-7 text-[#B8382E] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-[#12263F]">No Prepayment Penalties</h2>
            <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">
              Pay off your balance early whenever tax refunds, bonuses, or utility rebates arrive—without penalty fees.
            </p>
          </div>
          <div className="bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm">
            <ShieldCheck className="w-7 h-7 text-[#B8382E] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-[#12263F]">Pair With Rebates</h2>
            <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">
              Combine financing with qualifying utility rebates and federal energy-efficiency credits on high-SEER2 systems.
            </p>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-6">
            How Financing Works
          </h2>
          <StepsTimeline steps={FINANCING_STEPS} columns={4} />
        </div>
      </section>

      <CTABand
        withForm
        title="Ask About Financing With Your Free Estimate"
        description="Request an estimate below and mention you would like to see monthly financing options alongside cash pricing."
      />
    </>
  );
}
