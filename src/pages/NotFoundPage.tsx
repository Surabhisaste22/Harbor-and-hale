import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { CTABand } from '../components/CTABand';
import { BUSINESS_INFO } from '../data/content';

export function NotFoundPage() {
  return (
    <>
      <PageHead
        title="Page Not Found (404)"
        description="The page you requested on Harbor & Hale Heating, Cooling & Plumbing could not be found. Browse our Springfield HVAC and plumbing services instead."
      />

      <Breadcrumb items={[{ label: 'Page Not Found' }]} />

      <section className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="ribbon-badge mb-4">Error 404</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-black text-[#12263F]">
          Looks Like That Pipe Led Nowhere.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#1F2937] max-w-xl mx-auto">
          We could not find the page you were looking for, but our heating, cooling, and plumbing pages are right below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#B8382E] px-6 py-3 text-sm sm:text-base font-bold text-[#F7F3EA] hover:brightness-90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center rounded-sm bg-[#12263F] px-6 py-3 text-sm sm:text-base font-bold text-[#F7F3EA] hover:bg-[#12263F]/90 transition-colors"
          >
            Browse All Services
          </Link>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm border border-[#12263F]/25 bg-white px-6 py-3 text-sm sm:text-base font-bold text-[#12263F] hover:bg-[#E6ECF2] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      <CTABand />
    </>
  );
}
