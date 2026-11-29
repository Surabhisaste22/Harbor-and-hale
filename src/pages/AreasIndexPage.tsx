import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { CTABand } from '../components/CTABand';
import { SERVICE_AREAS } from '../data/areas';

export function AreasIndexPage() {
  return (
    <>
      <PageHead
        title="Service Areas in Greater Springfield & the Ozarks"
        description="Harbor & Hale dispatches licensed plumbers and HVAC technicians daily across Springfield, Nixa, Ozark, Republic, Battlefield, Willard, Strafford, and Rogersville."
      />

      <Breadcrumb items={[{ label: 'Service Areas' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Greene, Christian &amp; Webster Counties</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Ozarks Communities We Serve
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Dispatched from 1420 E Sunshine St in Springfield, our stocked vans serve 8 surrounding towns with no extra travel surcharges.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <MapPlaceholder
          title="Greater Springfield & Ozarks Dispatch Coverage"
          subtitle="Same-day service routes along I-44, US-60, US-65, and Highway 160."
          neighborhoods={SERVICE_AREAS.map((a) => `${a.town}, MO`)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_AREAS.map((area) => (
            <article
              key={area.slug}
              className="bg-white border border-[#12263F]/15 rounded-sm p-5 shadow-sm flex flex-col justify-between hover:border-[#12263F]/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#B8382E]">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {area.county}
                  </span>
                </div>
                <h2 className="font-serif text-xl font-bold text-[#12263F]">
                  <Link to={`/areas/${area.slug}`} className="hover:text-[#B8382E]">
                    {area.town}, {area.state}
                  </Link>
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#12263F]/75">{area.driveTime}</p>
                <p className="mt-2.5 text-sm text-[#1F2937] line-clamp-3">{area.localIntro}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#12263F]/10">
                <Link
                  to={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#B8382E] hover:text-[#12263F]"
                >
                  <span>Explore {area.town} Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
