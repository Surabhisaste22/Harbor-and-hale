import { Link } from 'react-router-dom';
import { Droplets, Flame, ShieldAlert, Snowflake } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { CTABand } from '../components/CTABand';
import { getServicesByTrade } from '../data/services';

export function ServicesIndexPage() {
  const sections = [
    { id: 'plumbing', title: 'Plumbing Services', icon: Droplets, items: getServicesByTrade('Plumbing') },
    { id: 'heating', title: 'Heating Services', icon: Flame, items: getServicesByTrade('Heating') },
    { id: 'cooling', title: 'Cooling Services', icon: Snowflake, items: getServicesByTrade('Cooling') },
  ];

  return (
    <>
      <PageHead
        title="Plumbing, Heating & Cooling Services in Springfield, MO"
        description="Explore all 14 Harbor & Hale residential plumbing, heating, and cooling services across Springfield, Nixa, Ozark, Republic, and surrounding Ozarks towns."
      />

      <Breadcrumb items={[{ label: 'Services' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="ribbon-badge mb-3">Since 1981 • Full-Service Trades</span>
            <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
              Heating, Cooling &amp; Plumbing Services
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1F2937]">
              From emergency pipe leaks and clogged sewer lines to Manual J HVAC installations, every service comes with upfront flat-rate pricing and clean workmanship.
            </p>
          </div>
          <Link
            to="/emergency-service"
            className="inline-flex items-center gap-2 rounded-sm bg-[#B8382E] px-5 py-3 text-sm font-bold text-[#F7F3EA] hover:brightness-90 transition-colors shrink-0"
          >
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>Need 24/7 Emergency Help?</span>
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <section key={sec.id} id={sec.id}>
              <div className="flex items-center gap-3 pb-3 mb-6 border-b border-[#12263F]/15">
                <Icon className="w-6 h-6 text-[#B8382E]" aria-hidden="true" />
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12263F]">
                  {sec.title}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sec.items.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <CTABand />
    </>
  );
}
