import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTABand } from '../components/CTABand';
import { GENERAL_FAQS } from '../data/content';

export function FAQPage() {
  return (
    <>
      <PageHead
        title="Frequently Asked Questions"
        description="Answers to 10 common questions about Harbor & Hale diagnostic fees, flat-rate pricing, warranties, scheduling windows, financing, and Harbor Club memberships."
      />

      <Breadcrumb items={[{ label: 'FAQs' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Plain-Language Answers</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Straight answers on our diagnostic fees, two-hour arrival windows, warranties, financing, and Harbor Club plans.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FAQAccordion items={GENERAL_FAQS} />
      </section>

      <CTABand />
    </>
  );
}
