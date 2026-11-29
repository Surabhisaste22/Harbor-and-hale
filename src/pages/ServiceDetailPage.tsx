import { Link, useParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Phone, ShieldCheck } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FadeIn } from '../components/FadeIn';
import { StepsTimeline } from '../components/StepsTimeline';
import { ProjectCard } from '../components/ProjectCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { ServiceCard } from '../components/ServiceCard';
import { CTABand } from '../components/CTABand';
import { BUSINESS_INFO } from '../data/content';
import { SERVICES, getServiceBySlug } from '../data/services';
import { PROJECTS } from '../data/projects';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <NotFoundPage />;
  }

  // 3 Related projects prioritized by exact service, then matching trade, then remaining
  const exactProjects = PROJECTS.filter((p) => p.serviceSlug === service.slug);
  const tradeProjects = PROJECTS.filter(
    (p) => p.serviceSlug !== service.slug && p.trade === service.trade,
  );
  const otherProjects = PROJECTS.filter(
    (p) => p.serviceSlug !== service.slug && p.trade !== service.trade,
  );
  const relatedProjects = [...exactProjects, ...tradeProjects, ...otherProjects].slice(0, 3);

  // 3 Related services
  const relatedServices = service.relatedServiceSlugs
    .map((relSlug) => SERVICES.find((s) => s.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  return (
    <>
      <PageHead
        title={`${service.name} in Springfield, MO`}
        description={`${service.name} in Springfield, MO by Harbor & Hale Heating, Cooling & Plumbing. ${service.shortDesc}`}
      />

      <Breadcrumb
        items={[
          { label: 'Services', to: '/services' },
          { label: service.trade, to: `/services#${service.trade.toLowerCase()}` },
          { label: service.name },
        ]}
      />

      {/* 1. Hero */}
      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="ribbon-badge mb-4">
              {service.trade} • Since 1981
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#12263F] leading-tight">
              {service.name} in Springfield, MO
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#1F2937] leading-relaxed max-w-2xl">
              {service.heroIntro}
            </p>

            {service.calloutNote && (
              <div className="mt-5 inline-flex items-center gap-2 bg-[#E6ECF2] border border-[#12263F]/20 rounded-sm px-4 py-2 text-sm font-semibold text-[#12263F]">
                <Info className="w-4 h-4 text-[#B8382E] shrink-0" aria-hidden="true" />
                <span>{service.calloutNote}</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#service-estimate"
                className="inline-flex items-center justify-center rounded-sm bg-[#B8382E] px-6 py-3.5 text-base font-bold text-[#F7F3EA] shadow-sm hover:brightness-90 transition-colors"
              >
                Get a Free Estimate
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border-2 border-[#12263F] bg-white px-6 py-3.5 text-base font-bold text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white p-2 rounded-sm border border-[#12263F]/20 shadow-md">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What's Included & 3. Signs You Need Service */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#12263F]/15 rounded-sm p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#12263F] pb-3 border-b border-[#12263F]/10">
              What’s Included With {service.name}
            </h2>
            <ul className="mt-5 space-y-3">
              {service.whatsIncluded.map((task) => (
                <li key={task} className="flex items-start gap-3 text-sm sm:text-base text-[#1F2937]">
                  <CheckCircle2 className="w-5 h-5 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#E6ECF2] border border-[#12263F]/15 rounded-sm p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#12263F] pb-3 border-b border-[#12263F]/15">
              Signs You Need {service.name}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.signs.map((sign) => (
                <li key={sign} className="flex items-start gap-3 text-sm sm:text-base text-[#1F2937]">
                  <AlertCircle className="w-5 h-5 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-[#12263F]/15">
              <Link
                to="/emergency-service"
                className="text-sm font-bold text-[#B8382E] hover:text-[#12263F]"
              >
                Experiencing an urgent issue? View 24/7 Emergency Guide →
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 4. Our Process (4 steps) */}
      <FadeIn>
        <section className="bg-white border-y border-[#12263F]/15 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">How We Work</span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#12263F]">
                Our 4-Step {service.name} Process
              </h2>
            </div>
            <StepsTimeline steps={service.process} columns={4} />
          </div>
        </section>
      </FadeIn>

      {/* 5. Options and Materials */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Tailored Equipment</span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#12263F]">
              Options &amp; Materials We Offer
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.options.map((opt) => (
              <article
                key={opt.name}
                className="bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#E6ECF2] text-[#12263F] px-2.5 py-1 rounded-sm mb-3">
                    {opt.badge}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#12263F]">{opt.name}</h3>
                  <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{opt.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[#1F2937]">
                    {opt.pros.map((pro) => (
                      <li key={pro} className="flex items-start gap-2">
                        <span className="text-[#B8382E] font-bold">•</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-[#12263F]/10 text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#12263F]">Ideal Use: </span>
                  <span className="text-[#1F2937]">{opt.idealUse}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* 6. What Affects the Cost (5 factors, no fake prices, offer free estimate) */}
      <FadeIn>
        <section className="bg-[#E6ECF2] border-y border-[#12263F]/15 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Transparent Estimating</span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#12263F]">
                What Affects the Cost of {service.name}
              </h2>
              <p className="mt-2 text-base text-[#1F2937]">
                Every Springfield home has different access, piping, and venting needs—so we never throw out misleading guesswork numbers online. Instead, you always get a clear, written free estimate upfront.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.costFactors.map((item, idx) => (
                <div
                  key={item.factor}
                  className="bg-white border border-[#12263F]/15 rounded-sm p-5 shadow-sm"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B8382E] mb-1">
                    Factor {idx + 1}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#12263F]">{item.factor}</h3>
                  <p className="mt-1.5 text-sm text-[#1F2937] leading-relaxed">{item.explanation}</p>
                </div>
              ))}
              <div className="bg-[#12263F] text-[#F7F3EA] rounded-sm p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6ECF2] mb-1">
                    <ShieldCheck className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                    <span>Zero Obligation</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#F7F3EA]">
                    Want Exact Numbers for Your Home?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#E6ECF2]">
                    Request a free written estimate—or bring us a competitor quote for a free second opinion.
                  </p>
                </div>
                <a
                  href="#service-estimate"
                  className="mt-4 inline-flex items-center justify-center rounded-sm bg-[#B8382E] px-4 py-2 text-sm font-bold text-[#F7F3EA] hover:brightness-90 transition-colors"
                >
                  Get a Free Estimate
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 7. Related Projects (3) */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Local Case Studies</span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#12263F]">
                Related {service.trade} Projects
              </h2>
            </div>
            <Link to="/projects" className="text-sm font-bold text-[#B8382E] hover:text-[#12263F]">
              Browse All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </FadeIn>

      {/* 8. FAQ (5 specific questions) */}
      <FadeIn>
        <section className="bg-white border-y border-[#12263F]/15 py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Common Questions</span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#12263F]">
                {service.name} FAQs
              </h2>
            </div>
            <FAQAccordion items={service.faqs} />
          </div>
        </section>
      </FadeIn>

      {/* 9. Related Services (3 cards), then CTABand with QuoteForm */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-8">
            Related Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </section>
      </FadeIn>

      <div id="service-estimate">
        <CTABand
          withForm
          defaultService={service.name}
          title={`Request a Free ${service.name} Estimate`}
          description={`Have our licensed ${service.trade.toLowerCase()} specialists inspect your home and provide honest, flat-rate options upfront.`}
        />
      </div>
    </>
  );
}
