import { Clock, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { QuoteForm } from '../components/QuoteForm';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { CTABand } from '../components/CTABand';
import { BUSINESS_INFO } from '../data/content';

export function ContactPage() {
  return (
    <>
      <PageHead
        title="Contact Us | Springfield Dispatch Desk"
        description="Contact Harbor & Hale Heating, Cooling & Plumbing at 1420 E Sunshine St, Springfield, MO or call (417) 555-0178 for same-day and 24/7 emergency service."
      />

      <Breadcrumb items={[{ label: 'Contact' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Local Springfield Office</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Contact Harbor &amp; Hale
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Have a question about a repair, second opinion, or Harbor Club plan? Reach our Springfield office directly or send a message below.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-bold text-[#12263F] mb-4">
            Send Us a Message
          </h2>
          <QuoteForm mode="contact" submitLabel="Send Message to Dispatch" />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#12263F] pb-2 border-b border-[#12263F]/10">
              Shop &amp; Dispatch Details
            </h2>
            <ul className="space-y-3 text-sm text-[#1F2937]">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold text-[#12263F] block">Phone (24/7 Dispatch)</span>
                  <a href={BUSINESS_INFO.phoneHref} className="font-bold text-[#B8382E] hover:underline">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold text-[#12263F] block">Springfield Shop Address</span>
                  <span>{BUSINESS_INFO.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold text-[#12263F] block">Email</span>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:underline">
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold text-[#12263F] block">Hours</span>
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-[#B8382E] text-[#F7F3EA] rounded-sm p-6 shadow-sm">
            <div className="flex items-center gap-2 font-serif text-lg font-bold">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              <span>Emergency Note</span>
            </div>
            <p className="mt-2 text-sm text-[#F7F3EA]/95 leading-relaxed">
              For active water leaks, burst pipes, gas odors, sewer backups, or no heat below freezing, please call{' '}
              <a href={BUSINESS_INFO.phoneHref} className="font-bold underline">
                {BUSINESS_INFO.phoneDisplay}
              </a>{' '}
              rather than waiting on a web form.
            </p>
            <Link
              to="/emergency-service"
              className="mt-3 inline-block text-xs font-bold uppercase tracking-wider underline"
            >
              Read While-You-Wait Shutoff Tips →
            </Link>
          </div>

          <MapPlaceholder
            title="Harbor & Hale Shop — E Sunshine St"
            subtitle="Minutes from US-65 and Battlefield Rd in central Springfield."
            neighborhoods={['Rountree', 'Phelps Grove', 'Brentwood', 'Galloway']}
          />
        </div>
      </section>

      <CTABand />
    </>
  );
}
