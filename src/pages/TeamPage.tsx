import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { CTABand } from '../components/CTABand';
import { TEAM_MEMBERS } from '../data/content';

export function TeamPage() {
  return (
    <>
      <PageHead
        title="Meet Our Springfield Plumbing & HVAC Team"
        description="Get to know the licensed technicians, master plumbers, and dispatch coordinators at Harbor & Hale Heating, Cooling & Plumbing in Springfield, MO."
      />

      <Breadcrumb items={[{ label: 'About', to: '/about' }, { label: 'Meet the Team' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">60+ Local Employees</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Meet the Harbor &amp; Hale Team
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Every technician arrives in a marked truck wearing photo ID after passing background checks, drug screening, and hands-on field testing.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-[#12263F] text-[#F7F3EA] font-serif font-bold text-xl flex items-center justify-center border-2 border-[#B8382E] shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#12263F]">{member.name}</h2>
                    <p className="text-sm font-bold text-[#B8382E]">{member.role}</p>
                    <p className="text-xs text-[#1F2937]/75">{member.tenure}</p>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">{member.bio}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#12263F]/10 text-xs font-semibold text-[#12263F]">
                Focus Area: {member.specialty}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 bg-[#E6ECF2] border border-[#12263F]/20 rounded-sm p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#12263F]">
              Interested in a Trade Career in Springfield?
            </h2>
            <p className="mt-1 text-sm text-[#1F2937]">
              We hire licensed journeymen and motivated apprentices year-round—zero high-pressure sales quotas, full benefits, and steady Ozarks work.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-[#12263F] px-5 py-3 text-sm font-bold text-[#F7F3EA] hover:bg-[#B8382E] transition-colors shrink-0"
          >
            Contact Our Office
          </Link>
        </div>
      </section>

      <CTABand />
    </>
  );
}
