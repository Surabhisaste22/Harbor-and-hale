import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  CalendarCheck,
  Check,
  Clock,
  DollarSign,
  Droplets,
  Flame,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  UserCheck,
} from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FadeIn } from '../components/FadeIn';
import { CountUpStat } from '../components/CountUpStat';
import { CouponCard } from '../components/CouponCard';
import { ProjectCard } from '../components/ProjectCard';
import { ReviewCard } from '../components/ReviewCard';
import { QuoteForm } from '../components/QuoteForm';
import { CTABand } from '../components/CTABand';
import { TRADE_PHOTOS } from '../data/photos';
import { getServicesByTrade } from '../data/services';
import { PROJECTS } from '../data/projects';
import { REVIEWS } from '../data/reviews';
import { SERVICE_AREAS } from '../data/areas';
import { BUSINESS_INFO, COUPONS, HARBOR_CLUB_TIERS, LEARN_ARTICLES } from '../data/content';

const WHY_CHOOSE_US = [
  {
    icon: Clock,
    title: 'On-Time Arrival Window',
    description:
      'Tight two-hour appointment windows plus a courtesy text when your technician is 20 minutes away.',
  },
  {
    icon: UserCheck,
    title: 'Background-Checked Technicians',
    description:
      'Every technician passes background screening, drug testing, and ongoing technical training before wearing our crest.',
  },
  {
    icon: DollarSign,
    title: 'Upfront Flat-Rate Pricing',
    description:
      'You approve the exact written price before a single wrench turns—never open-ended hourly surprises.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured',
    description:
      'Active Missouri Master Mechanical and Plumbing oversight with full liability and workers’ compensation coverage.',
  },
  {
    icon: Award,
    title: '100% Satisfaction Guarantee',
    description:
      'If our workmanship ever falls short, we come back and make it right without excuses.',
  },
  {
    icon: HeartHandshake,
    title: 'Locally Owned & Operated',
    description:
      'Same Springfield family since 1981—answered locally on East Sunshine Street, never an out-of-state call center.',
  },
];

export function HomePage() {
  const [reviewStart, setReviewStart] = useState(0);
  const visibleReviews = [
    REVIEWS[reviewStart % REVIEWS.length],
    REVIEWS[(reviewStart + 1) % REVIEWS.length],
    REVIEWS[(reviewStart + 2) % REVIEWS.length],
  ];

  const plumbingLinks = getServicesByTrade('Plumbing').slice(0, 5);
  const heatingLinks = getServicesByTrade('Heating').concat(getServicesByTrade('Cooling').slice(3, 4)).slice(0, 5);
  const coolingLinks = getServicesByTrade('Cooling').concat(getServicesByTrade('Heating').slice(2, 3)).slice(0, 5);

  const tradeCards = [
    {
      trade: 'Plumbing',
      icon: Droplets,
      tagline: 'Water heaters, drains, slab leaks, sewer lines, and kitchen & bath fixtures.',
      links: plumbingLinks,
      ctaTo: '/services/water-heaters',
    },
    {
      trade: 'Heating',
      icon: Flame,
      tagline: 'Same-day furnace repair, 96% AFUE installs, dual-fuel heat pumps, and boilers.',
      links: heatingLinks,
      ctaTo: '/services/furnace-repair',
    },
    {
      trade: 'Cooling',
      icon: Snowflake,
      tagline: 'Fast AC repairs, Manual J installations, ductless mini-splits, and spring tune-ups.',
      links: coolingLinks,
      ctaTo: '/services/ac-repair',
    },
  ];

  return (
    <>
      <PageHead
        title="Springfield Heating, Cooling & Plumbing Since 1981"
        description="For over 40 years, Springfield families have trusted Harbor & Hale for honest heating, cooling, and plumbing repair, installation, and 24/7 emergency service."
      />

      <Breadcrumb items={[{ label: 'Springfield, MO Home' }]} />

      {/* Hero Section */}
      <section className="relative bg-[#F7F3EA] border-b border-[#12263F]/15 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="ribbon-badge">Since 1981</span>
                <Link
                  to="/emergency-service"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B8382E]/10 border border-[#B8382E]/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B8382E] hover:bg-[#B8382E] hover:text-[#F7F3EA] transition-colors"
                >
                  <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>24/7 Emergency Service</span>
                </Link>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-[#12263F] leading-[1.12] tracking-tight">
                We’re Not Going Anywhere.
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-[#1F2937] leading-relaxed max-w-2xl">
                For over 40 years, Springfield families have trusted Harbor &amp; Hale for honest heating, cooling, and plumbing. Same family. Same promise. Fair prices every day.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/schedule"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#B8382E] px-6 py-3.5 text-base font-bold text-[#F7F3EA] shadow-sm hover:brightness-90 transition-colors"
                >
                  <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                  <span>Schedule Service</span>
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm border-2 border-[#12263F] bg-white px-6 py-3.5 text-base font-bold text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#B8382E]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-7 pt-6 border-t border-[#12263F]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#12263F]">
                <span>✓ Upfront Flat-Rate Quotes</span>
                <span>✓ Same-Day Dispatch Available</span>
                <span>✓ Free Second Opinions</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-sm overflow-hidden border-2 border-[#12263F]/20 shadow-lg bg-white p-2">
                <img
                  src={TRADE_PHOTOS.ozarksHome.url}
                  alt={TRADE_PHOTOS.ozarksHome.alt}
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
                <div className="mt-2 bg-[#12263F] text-[#F7F3EA] px-4 py-3 rounded-sm flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <div>
                    <span className="font-serif font-bold block">1420 E Sunshine St, Springfield</span>
                    <span className="text-[#E6ECF2]">Serving Greene, Christian &amp; Webster Counties</span>
                  </div>
                  <span className="font-bold text-[#F7F3EA] bg-[#B8382E] px-2.5 py-1 rounded-sm shrink-0">
                    4.9 ★ Rating
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Count-Up Band */}
      <section className="bg-[#12263F] border-b-4 border-[#B8382E] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E6ECF2]/15">
          <CountUpStat prefix="Since " target={1981} formatComma={false} label="Family-Owned" sublabel="Founded on E Sunshine St" />
          <CountUpStat target={60} suffix="+" label="Employees" sublabel="Background-checked local crew" />
          <CountUpStat target={2300} suffix="+" label="Five-Star Reviews" sublabel="Verified Ozarks homeowners" />
          <CountUpStat target={100000} suffix="+" label="Customers Served" sublabel="Across 40+ Missouri seasons" />
        </div>
      </section>

      {/* 3 Trade Cards with 5 Sub-Service Links Each */}
      <FadeIn>
        <section className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Three Trades Under One Roof</span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#12263F]">
              Complete Home Comfort &amp; Plumbing Care
            </h2>
            <p className="mt-2.5 text-base text-[#1F2937]">
              One trusted phone number for every pipe, furnace, heat pump, and air conditioner in your home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {tradeCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.trade}
                  className="bg-white border border-[#12263F]/20 rounded-sm shadow-sm p-6 flex flex-col justify-between hover:border-[#12263F]/45 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-3 pb-4 border-b border-[#12263F]/10">
                      <div className="w-11 h-11 rounded-sm bg-[#E6ECF2] text-[#12263F] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#B8382E]" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#12263F]">{card.trade}</h3>
                    </div>
                    <p className="mt-3 text-sm text-[#1F2937] leading-relaxed">{card.tagline}</p>

                    <ul className="mt-4 space-y-2">
                      {card.links.map((item) => (
                        <li key={item.slug}>
                          <Link
                            to={`/services/${item.slug}`}
                            className="flex items-center justify-between text-sm font-semibold text-[#12263F] hover:text-[#B8382E] py-1 border-b border-[#12263F]/10 transition-colors"
                          >
                            <span>{item.name}</span>
                            <ArrowRight className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      to={card.ctaTo}
                      className="inline-flex items-center justify-center w-full rounded-sm bg-[#12263F] px-4 py-2.5 text-sm font-bold text-[#F7F3EA] hover:bg-[#B8382E] transition-colors"
                    >
                      Explore {card.trade} Services
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </FadeIn>

      {/* Why Choose Us (6) */}
      <FadeIn>
        <section className="bg-[#E6ECF2] border-y border-[#12263F]/15 py-14 sm:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">The Harbor &amp; Hale Standard</span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#12263F]">
                Why Springfield Families Stick With Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-[#12263F]/15 rounded-sm p-6 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-sm bg-[#12263F] text-[#F7F3EA] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#12263F]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Coupons (4 Dashed Cards) */}
      <FadeIn>
        <section className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Seasonal Savings</span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#12263F]">
                Current Springfield Service Coupons
              </h2>
            </div>
            <Link to="/coupons" className="text-sm font-bold text-[#B8382E] hover:text-[#12263F]">
              View All Coupons &amp; Terms →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COUPONS.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} />
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Harbor Club Membership (3 Tiers) */}
      <FadeIn>
        <section className="bg-white border-y border-[#12263F]/15 py-14 sm:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="ribbon-badge mb-3">Preventive Maintenance</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#12263F]">
                Join the Harbor Club
              </h2>
              <p className="mt-2.5 text-base text-[#1F2937]">
                Two precision tune-ups every year, priority dispatch when extremes hit, and generous member savings on repairs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HARBOR_CLUB_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className={`rounded-sm p-6 flex flex-col justify-between border ${
                    tier.featured
                      ? 'bg-[#12263F] text-[#F7F3EA] border-[#B8382E] border-2 shadow-lg'
                      : 'bg-[#F7F3EA] text-[#1F2937] border-[#12263F]/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-serif text-2xl font-bold ${
                          tier.featured ? 'text-[#F7F3EA]' : 'text-[#12263F]'
                        }`}
                      >
                        {tier.name}
                      </h3>
                      {tier.featured && (
                        <span className="bg-[#B8382E] text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-sm">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 text-sm ${
                        tier.featured ? 'text-[#E6ECF2]' : 'text-[#1F2937]/85'
                      }`}
                    >
                      {tier.subtitle}
                    </p>
                    <div className="my-5 pb-4 border-b border-current/15">
                      <span
                        className={`font-serif text-3xl font-black ${
                          tier.featured ? 'text-[#F7F3EA]' : 'text-[#12263F]'
                        }`}
                      >
                        {tier.priceMonthly}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          tier.featured ? 'text-[#E6ECF2]/80' : 'text-[#1F2937]/70'
                        }`}
                      >
                        {tier.priceAnnual}
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-sm">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              tier.featured ? 'text-[#F7F3EA]' : 'text-[#B8382E]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4">
                    <Link
                      to={`/schedule?plan=${encodeURIComponent(`Harbor Club ${tier.name}`)}`}
                      className={`inline-flex items-center justify-center w-full rounded-sm px-4 py-2.5 text-sm font-bold transition-colors ${
                        tier.featured
                          ? 'bg-[#B8382E] text-[#F7F3EA] hover:brightness-90'
                          : 'bg-[#12263F] text-[#F7F3EA] hover:bg-[#B8382E]'
                      }`}
                    >
                      Join {tier.name}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/harbor-club"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#12263F] hover:text-[#B8382E]"
              >
                <span>Compare Full Harbor Club Benefits Table</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Learn Section (2 Explainers) */}
      <FadeIn>
        <section className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Homeowner Guides</span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#12263F]">
                Learn Before You Buy
              </h2>
            </div>
            <Link to="/blog" className="text-sm font-bold text-[#B8382E] hover:text-[#12263F]">
              Read All 6 Blog Guides →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEARN_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-[#12263F]/20 rounded-sm overflow-hidden shadow-sm grid grid-cols-1 sm:grid-cols-5"
              >
                <div className="sm:col-span-2 bg-[#E6ECF2]">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="w-full h-full min-h-[180px] object-cover"
                  />
                </div>
                <div className="sm:col-span-3 p-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#B8382E] mb-2">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      {article.readTime}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#12263F]">{article.title}</h3>
                    <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{article.subtitle}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#12263F]/10">
                    <Link
                      to={`/learn/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#12263F] hover:text-[#B8382E]"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Reviews Slider */}
      <FadeIn>
        <section className="bg-[#E6ECF2] border-y border-[#12263F]/15 py-14 sm:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">
                  2,300+ Five-Star Reviews
                </span>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#12263F]">
                  What Neighbors Say About Our Crew
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous reviews"
                  onClick={() => setReviewStart((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)}
                  className="w-10 h-10 rounded-sm bg-white border border-[#12263F]/20 flex items-center justify-center text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next reviews"
                  onClick={() => setReviewStart((prev) => (prev + 1) % REVIEWS.length)}
                  className="w-10 h-10 rounded-sm bg-white border border-[#12263F]/20 flex items-center justify-center text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/reviews"
                  className="ml-2 text-sm font-bold text-[#B8382E] hover:text-[#12263F]"
                >
                  All 12 Reviews →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 4 Recent Projects */}
      <FadeIn>
        <section className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Real Local Craft</span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#12263F]">
                Recent Springfield &amp; Ozarks Projects
              </h2>
            </div>
            <Link to="/projects" className="text-sm font-bold text-[#B8382E] hover:text-[#12263F]">
              View All 6 Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECTS.slice(0, 4).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Service Area Tags + Schedule Online Form */}
      <FadeIn>
        <section className="bg-white border-t border-[#12263F]/15 py-14 sm:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">
                Greater Springfield Dispatch
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#12263F]">
                Proudly Serving 8 Ozarks Communities
              </h2>
              <p className="mt-3 text-base text-[#1F2937] leading-relaxed">
                From historic Rountree bungalows to growing neighborhoods in Nixa, Ozark, and Republic, we dispatch stocked service vans daily with zero extra mileage fees.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {SERVICE_AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    to={`/areas/${area.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#F7F3EA] border border-[#12263F]/20 px-3.5 py-2 text-sm font-bold text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
                    <span>
                      {area.town}, {area.state}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 bg-[#E6ECF2] border border-[#12263F]/15 rounded-sm p-5">
                <div className="flex items-center gap-2 font-serif font-bold text-[#12263F]">
                  <BadgeCheck className="w-5 h-5 text-[#B8382E]" aria-hidden="true" />
                  <span>Need a Free Second Opinion?</span>
                </div>
                <p className="mt-1.5 text-sm text-[#1F2937]">
                  Another contractor push an expensive replacement? Book a no-charge verification visit before you decide.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12263F] mb-4">
                Schedule Service Online
              </h2>
              <QuoteForm mode="schedule" submitLabel="Schedule My Window" />
            </div>
          </div>
        </section>
      </FadeIn>

      <CTABand />
    </>
  );
}
