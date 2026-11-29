import { Link } from 'react-router-dom';
import { Check, ShieldCheck } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { CTABand } from '../components/CTABand';
import { HARBOR_CLUB_COMPARISON, HARBOR_CLUB_TIERS } from '../data/content';

export function HarborClubPage() {
  return (
    <>
      <PageHead
        title="Harbor Club Maintenance Membership"
        description="Compare Harbor Club Basic, Plus, and Complete HVAC and plumbing maintenance plans in Springfield, MO—including seasonal tune-ups, repair discounts, and waived emergency fees."
      />

      <Breadcrumb items={[{ label: 'Harbor Club Membership' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Annual Comfort Protection</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Harbor Club Membership Plans
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Prevent unexpected breakdowns before Ozarks heat waves and winter freezes hit—with scheduled tune-ups, member repair savings, and priority dispatch.
          </p>
        </div>
      </section>

      {/* 3 Tiers */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {HARBOR_CLUB_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-sm p-6 sm:p-7 flex flex-col justify-between border ${
                tier.featured
                  ? 'bg-[#12263F] text-[#F7F3EA] border-[#B8382E] border-2 shadow-lg'
                  : 'bg-white text-[#1F2937] border-[#12263F]/20 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2
                    className={`font-serif text-2xl font-bold ${
                      tier.featured ? 'text-[#F7F3EA]' : 'text-[#12263F]'
                    }`}
                  >
                    {tier.name}
                  </h2>
                  {tier.featured && (
                    <span className="bg-[#B8382E] text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-sm">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-sm ${tier.featured ? 'text-[#E6ECF2]' : 'text-[#1F2937]/85'}`}>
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
                  <span className={`block text-xs mt-0.5 ${tier.featured ? 'text-[#E6ECF2]/80' : 'text-[#1F2937]/75'}`}>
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

              <div className="mt-7">
                <Link
                  to={`/schedule?plan=${encodeURIComponent(`Harbor Club ${tier.name}`)}`}
                  className={`inline-flex items-center justify-center w-full rounded-sm px-5 py-3 text-sm font-bold transition-colors ${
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
      </section>

      {/* Full Benefits Comparison Table */}
      <section className="bg-white border-y border-[#12263F]/15 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8382E] mb-1">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Side-by-Side Benefits</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-6">
            Full Harbor Club Comparison Table
          </h2>

          <div className="overflow-x-auto border border-[#12263F]/20 rounded-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#12263F] text-[#F7F3EA]">
                <tr>
                  <th className="px-5 py-3.5 font-serif font-bold">Included Benefit</th>
                  <th className="px-5 py-3.5 font-serif font-bold text-center">Basic</th>
                  <th className="px-5 py-3.5 font-serif font-bold text-center bg-[#B8382E]">Plus</th>
                  <th className="px-5 py-3.5 font-serif font-bold text-center">Complete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#12263F]/10 bg-[#F7F3EA]/40">
                {HARBOR_CLUB_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#E6ECF2]/50">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-[#12263F]">
                      {row.feature}
                    </th>
                    <td className="px-5 py-3.5 text-center text-[#1F2937]">{row.basic}</td>
                    <td className="px-5 py-3.5 text-center font-bold text-[#12263F] bg-white">
                      {row.plus}
                    </td>
                    <td className="px-5 py-3.5 text-center text-[#1F2937]">{row.complete}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTABand
        withForm
        defaultService="Harbor Club Membership"
        title="Ready to Enroll in Harbor Club?"
        description="Sign up online and we will schedule your first seasonal precision tune-up right away."
      />
    </>
  );
}
