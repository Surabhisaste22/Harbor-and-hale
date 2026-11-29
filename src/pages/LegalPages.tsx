import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { CTABand } from '../components/CTABand';
import { BUSINESS_INFO } from '../data/content';

export function PrivacyPage() {
  return (
    <>
      <PageHead
        title="Privacy Policy"
        description="Privacy Policy for the Harbor & Hale Heating, Cooling & Plumbing concept sample website."
      />

      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Concept Design Notice</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-[#12263F]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base text-[#1F2937]">
            How this concept sample website handles form input and visitor privacy.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base text-[#1F2937] leading-relaxed">
        <div className="bg-white border border-[#12263F]/15 rounded-sm p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#12263F]">
            1. Front-End Concept Demonstration Only
          </h2>
          <p>
            This website is a concept design sample created for the fictional business <strong>{BUSINESS_INFO.name}</strong> in Springfield, Missouri. All service forms, quote request forms, and scheduling fields validate exclusively in your browser and do <strong>not</strong> transmit, store, or sell personal information to any external server or third party.
          </p>

          <h2 className="font-serif text-xl font-bold text-[#12263F]">
            2. Information Shown on Confirmation Screens
          </h2>
          <p>
            When you submit a sample estimate or schedule form, the fields you enter are passed temporarily inside React Router navigation state to display the confirmation summary on the Thank You page, and disappear when you leave or refresh.
          </p>

          <h2 className="font-serif text-xl font-bold text-[#12263F]">
            3. Contact Information
          </h2>
          <p>
            All phone numbers ({BUSINESS_INFO.phoneDisplay}), emails ({BUSINESS_INFO.email}), and license numbers ({BUSINESS_INFO.licensePlaceholder}) displayed on this site are fictional placeholders for concept demonstration.
          </p>
        </div>
      </section>

      <CTABand />
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageHead
        title="Terms of Service"
        description="Terms of Service for the Harbor & Hale Heating, Cooling & Plumbing concept sample website."
      />

      <Breadcrumb items={[{ label: 'Terms of Service' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Concept Design Notice</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-[#12263F]">
            Terms of Service
          </h1>
          <p className="mt-3 text-base text-[#1F2937]">
            Terms governing use of the Harbor &amp; Hale concept showcase website.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base text-[#1F2937] leading-relaxed">
        <div className="bg-white border border-[#12263F]/15 rounded-sm p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#12263F]">
            1. Sample Business &amp; Informational Purpose
          </h2>
          <p>
            Harbor &amp; Hale Heating, Cooling &amp; Plumbing is a fictional company created to showcase residential trade web design. Service descriptions, Harbor Club tiers, coupons, project case studies, and reviews represent realistic sample copy rather than binding commercial offers.
          </p>

          <h2 className="font-serif text-xl font-bold text-[#12263F]">
            2. Estimates, Diagnostics &amp; Safety Guidance
          </h2>
          <p>
            Technical tips published in our blog, service guides, and emergency shutoff checklists are provided for general educational illustration. Always follow local building codes and contact qualified, locally licensed tradespeople or municipal utilities during real gas or electrical emergencies.
          </p>

          <h2 className="font-serif text-xl font-bold text-[#12263F]">
            3. Intellectual Property &amp; Photography
          </h2>
          <p>
            Photography is sourced via Unsplash under Unsplash license URLs for illustrative trade representation.
          </p>
        </div>
      </section>

      <CTABand />
    </>
  );
}
