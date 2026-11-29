import { Link } from 'react-router-dom';
import { Award, HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FadeIn } from '../components/FadeIn';
import { CTABand } from '../components/CTABand';
import { TEAM_MEMBERS } from '../data/content';
import { TRADE_PHOTOS } from '../data/photos';

const VALUES = [
  {
    title: 'Fix What Can Be Fixed',
    description:
      'We never turn a simple repair call into a high-pressure sales pitch. If a furnace igniter or water heater valve solves the issue safely, we say so.',
  },
  {
    title: 'Respect the Home',
    description:
      'Shoe covers, drop cloths, tidy copper runs, and hauling away every scrap of cardboard and old equipment come standard on every job.',
  },
  {
    title: 'Clear Upfront Pricing',
    description:
      'Every homeowner sees a straightforward flat-rate quote before work starts, backed by written workmanship warranties.',
  },
  {
    title: 'Invest in Local Apprentices',
    description:
      'Through Ozarks technical school sponsorships and paid field mentoring, we train Springfield’s next generation of master plumbers and HVAC techs.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageHead
        title="About Harbor & Hale | Family-Owned Since 1981"
        description="Meet the family and 60+ local craftsmen behind Harbor & Hale Heating, Cooling & Plumbing in Springfield, Missouri since 1981."
      />

      <Breadcrumb items={[{ label: 'About Us' }]} />

      {/* Story Hero */}
      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="ribbon-badge mb-4">Established 1981 • Springfield, MO</span>
            <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F] leading-tight">
              Three Generations of Honest Ozarks Craftsmanship
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#1F2937] leading-relaxed">
              In the spring of 1981, master plumber Arthur Harbor and sheet-metal specialist Walt Hale shook hands over coffee on East Sunshine Street. Their goal was simple: build a Springfield trade company that answered its own phone, charged a fair day’s rate, and stood behind every solder joint and furnace install long after the truck pulled out of the driveway.
            </p>
            <p className="mt-4 text-base text-[#1F2937] leading-relaxed">
              More than four decades and 100,000 service calls later, Harbor &amp; Hale has grown to 60+ employees—yet we still operate from that same Springfield family foundation, serving Greene, Christian, and Webster Counties without private-equity scripts or surprise billing.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white p-2 rounded-sm border border-[#12263F]/20 shadow-md">
              <img
                src={TRADE_PHOTOS.neighborhoodHome.url}
                alt={TRADE_PHOTOS.neighborhoodHome.alt}
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <FadeIn>
        <section className="bg-white border-b border-[#12263F]/15 py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#E6ECF2] border border-[#12263F]/20 rounded-sm p-7 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">
              Founders’ Promise
            </span>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#12263F]">
              From One Ford Econoline Van to 60+ Local Craftsmen
            </h2>
            <blockquote className="mt-4 font-serif italic text-lg text-[#12263F] leading-relaxed border-l-4 border-[#B8382E] pl-5">
              “Your neighbors see your trucks at the grocery store and church on Sunday. If you take care of people’s homes like you want someone taking care of your mother’s furnace, you never have to worry about next year’s business.”
            </blockquote>
            <p className="mt-4 text-sm font-bold text-[#12263F]">
              — Arthur “Art” Harbor &amp; Walt Hale (1981) • Led today by President Diane Hale-Miller
            </p>
          </div>
        </section>
      </FadeIn>

      {/* Values */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-8">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <div key={val.title} className="bg-white border border-[#12263F]/15 rounded-sm p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-[#12263F]">{val.title}</h3>
                <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Team Grid (6 people with role) */}
      <FadeIn>
        <section className="bg-white border-y border-[#12263F]/15 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">Leadership &amp; Field Leads</span>
                <h2 className="mt-1 font-serif text-3xl font-bold text-[#12263F]">
                  Meet the Crew Behind the Crest
                </h2>
              </div>
              <Link to="/team" className="text-sm font-bold text-[#B8382E] hover:text-[#12263F]">
                Full Team Profiles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="bg-[#F7F3EA] border border-[#12263F]/15 rounded-sm p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-full bg-[#12263F] text-[#F7F3EA] font-serif font-bold text-lg flex items-center justify-center border-2 border-[#B8382E] shrink-0">
                        {member.initials}
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#12263F]">{member.name}</h3>
                        <p className="text-sm font-semibold text-[#B8382E]">{member.role}</p>
                        <p className="text-xs text-[#1F2937]/75">{member.tenure}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#1F2937] leading-relaxed">{member.bio}</p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#12263F]/10 text-xs font-semibold text-[#12263F]">
                    Specialty: {member.specialty}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Credentials Strip */}
      <section className="bg-[#12263F] text-[#F7F3EA] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center text-sm font-semibold">
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#B8382E]" aria-hidden="true" />
            <span>MO Master Plumbing &amp; Mechanical Licensed</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Award className="w-6 h-6 text-[#B8382E]" aria-hidden="true" />
            <span>NATE &amp; EPA Section 608 Certified Crew</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Users className="w-6 h-6 text-[#B8382E]" aria-hidden="true" />
            <span>Background-Checked &amp; Drug-Screened</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <HeartHandshake className="w-6 h-6 text-[#B8382E]" aria-hidden="true" />
            <span>A+ Rated Springfield Community Business</span>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#12263F]/20 rounded-sm p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8382E]">
                Giving Back in the Ozarks
              </span>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#12263F]">
                Rooted in Springfield Neighborhoods
              </h2>
              <p className="mt-3 text-base text-[#1F2937] leading-relaxed">
                Every October before the first freeze, our crew volunteers a Saturday checking furnaces and installing fresh carbon monoxide detectors for Greene County seniors through our Warm Neighbors Outreach. We also sponsor youth Little League teams in Springfield, Nixa, and Ozark and provide tool scholarships to local HVAC and plumbing apprentices.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                to="/reviews"
                className="inline-flex items-center justify-center rounded-sm bg-[#12263F] px-5 py-3 text-sm font-bold text-[#F7F3EA] hover:bg-[#B8382E] transition-colors"
              >
                Read 2,300+ Local Reviews
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center rounded-sm border border-[#12263F]/25 px-5 py-3 text-sm font-bold text-[#12263F] hover:bg-[#E6ECF2] transition-colors"
              >
                View Recent Local Work
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      <CTABand />
    </>
  );
}
