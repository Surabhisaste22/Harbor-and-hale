import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, Clock, Home, MapPin, Phone } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FadeIn } from '../components/FadeIn';
import { ServiceCard } from '../components/ServiceCard';
import { ProjectCard } from '../components/ProjectCard';
import { ReviewCard } from '../components/ReviewCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { CTABand } from '../components/CTABand';
import { SERVICE_AREAS } from '../data/areas';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { REVIEWS } from '../data/reviews';
import { BUSINESS_INFO } from '../data/content';
import { NotFoundPage } from './NotFoundPage';

export function AreaDetailPage() {
  const { town } = useParams<{ town: string }>();
  const area = SERVICE_AREAS.find((a) => a.slug === town);

  if (!area) {
    return <NotFoundPage />;
  }

  const areaServices = area.featuredServiceSlugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  // 2 nearby projects (exact town match first, then nearby Greene/Christian County projects)
  const localProjects = PROJECTS.filter((p) => p.city.toLowerCase() === area.town.toLowerCase());
  const nearbyProjects = [
    ...localProjects,
    ...PROJECTS.filter((p) => p.city.toLowerCase() !== area.town.toLowerCase()),
  ].slice(0, 2);

  // 1 local review
  const localReview =
    REVIEWS.find((r) => r.city.toLowerCase() === area.town.toLowerCase()) || REVIEWS[0];

  return (
    <>
      <PageHead
        title={`Heating, Cooling & Plumbing in ${area.town}, ${area.state}`}
        description={`Trusted heating, cooling, and plumbing repair and installation in ${area.town}, MO (${area.zipCodes}) by Harbor & Hale, serving the Ozarks since 1981.`}
      />

      <Breadcrumb
        items={[
          { label: 'Service Areas', to: '/areas' },
          { label: `${area.town}, ${area.state}` },
        ]}
      />

      {/* Local Hero */}
      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="ribbon-badge">Since 1981</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-[#E6ECF2] text-[#12263F] px-3 py-1 rounded-sm">
                <Clock className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
                {area.driveTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#12263F] leading-tight">
              Heating, Cooling &amp; Plumbing in {area.town}, {area.state}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#1F2937] leading-relaxed">
              {area.localIntro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to={`/schedule?city=${encodeURIComponent(area.town)}`}
                className="inline-flex items-center justify-center rounded-sm bg-[#B8382E] px-6 py-3.5 text-base font-bold text-[#F7F3EA] hover:brightness-90 transition-colors"
              >
                Schedule {area.town} Service
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border-2 border-[#12263F] bg-white px-6 py-3.5 text-base font-bold text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#12263F] pb-2 border-b border-[#12263F]/10">
              {area.town} Home &amp; Climate Profile
            </h2>
            <div className="text-sm space-y-3">
              <div>
                <span className="font-bold text-[#12263F] block">County &amp; ZIP Codes</span>
                <span>{area.county} • {area.zipCodes}</span>
              </div>
              <div>
                <span className="font-bold text-[#12263F] flex items-center gap-1.5">
                  <Home className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                  Typical Housing Stock
                </span>
                <span>{area.housingProfile}</span>
              </div>
              <div>
                <span className="font-bold text-[#12263F] block">Local Weather Factor</span>
                <span>{area.climateNote}</span>
              </div>
              <div>
                <span className="font-bold text-[#12263F] flex items-center gap-1.5 mb-1">
                  <MapPin className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                  Neighborhoods Served
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {area.neighborhoods.map((n) => (
                    <span
                      key={n}
                      className="bg-[#E6ECF2] text-[#12263F] text-xs font-semibold px-2.5 py-0.5 rounded-sm"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Local Issues */}
      <FadeIn>
        <section className="py-10 bg-white border-b border-[#12263F]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-[#12263F] mb-4">
              What We Fix Most Often in {area.town}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {area.commonIssues.map((issue) => (
                <div
                  key={issue}
                  className="flex items-start gap-3 bg-[#F7F3EA] border border-[#12263F]/15 rounded-sm p-4"
                >
                  <AlertTriangle className="w-5 h-5 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm sm:text-base text-[#1F2937]">{issue}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Services We Offer There */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-8">
            Popular Services in {area.town}, MO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areaServices.map((service) => (
              <ServiceCard key={service.slug} service={service} cityLabel={area.town} />
            ))}
          </div>
        </section>
      </FadeIn>

      {/* 2 Nearby Projects + 1 Local Review */}
      <FadeIn>
        <section className="bg-[#E6ECF2] border-y border-[#12263F]/15 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12263F] mb-6">
                Nearby Projects Around {area.town}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {nearbyProjects.map((proj) => (
                  <ProjectCard key={proj.slug} project={proj} />
                ))}
              </div>
            </div>
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12263F] mb-6">
                Local Customer Review
              </h2>
              <ReviewCard review={localReview} />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 3 Local FAQs + Map Placeholder */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-6">
              {area.town} Service FAQs
            </h2>
            <FAQAccordion items={area.localFaqs} />
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-bold text-[#12263F] mb-6">
              {area.town} Dispatch Coverage
            </h2>
            <MapPlaceholder
              title={`Harbor & Hale ${area.town} Service Zone`}
              subtitle={`Daily stocked HVAC and plumbing dispatch covering ${area.county} (${area.zipCodes}).`}
              coordinatesLabel={area.coordinatesLabel}
              neighborhoods={area.neighborhoods}
            />
          </div>
        </section>
      </FadeIn>

      <CTABand
        defaultCity={area.town}
        title={`Need Heating, Cooling, or Plumbing Help in ${area.town}?`}
        description={`Book a two-hour arrival window in ${area.town}, MO or call our Springfield dispatch desk at ${BUSINESS_INFO.phoneDisplay}.`}
      />
    </>
  );
}
