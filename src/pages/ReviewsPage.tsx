import { useState } from 'react';
import { Star } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ReviewCard } from '../components/ReviewCard';
import { CTABand } from '../components/CTABand';
import { REVIEWS } from '../data/reviews';

export function ReviewsPage() {
  const [filterTrade, setFilterTrade] = useState<'All' | 'Plumbing' | 'Heating' | 'Cooling'>('All');
  const [filterService, setFilterService] = useState<string>('All');

  const uniqueServices = ['All', ...Array.from(new Set(REVIEWS.map((r) => r.serviceName)))];

  const filtered = REVIEWS.filter((r) => {
    const matchTrade = filterTrade === 'All' || r.trade === filterTrade;
    const matchService = filterService === 'All' || r.serviceName === filterService;
    return matchTrade && matchService;
  });

  return (
    <>
      <PageHead
        title="Customer Reviews | 2,300+ Five-Star Ratings"
        description="Read verified homeowner reviews of Harbor & Hale Heating, Cooling & Plumbing technicians across Springfield, Nixa, Ozark, Republic, and Battlefield."
      />

      <Breadcrumb items={[{ label: 'Reviews' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="ribbon-badge mb-3">2,300+ Five-Star Reviews</span>
            <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
              Trusted by Springfield Neighbors Since 1981
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#1F2937]">
              Homeowners mention our technicians by name because accountability matters. Browse reviews by trade or service below.
            </p>
          </div>

          {/* Overall Rating & Platform Badges */}
          <div className="lg:col-span-5 bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm">
            <div className="flex items-center gap-4 pb-4 border-b border-[#12263F]/10">
              <div className="font-serif text-4xl font-black text-[#12263F]">4.9</div>
              <div>
                <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#B8382E] text-[#B8382E]" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm font-semibold text-[#1F2937] mt-0.5">
                  Based on 2,300+ Five-Star Ozarks Reviews
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-bold text-[#12263F]">
              <div className="bg-[#E6ECF2] rounded-sm py-2 px-2">Google 4.9 ★</div>
              <div className="bg-[#E6ECF2] rounded-sm py-2 px-2">BBB A+</div>
              <div className="bg-[#E6ECF2] rounded-sm py-2 px-2">Nextdoor Fav</div>
              <div className="bg-[#E6ECF2] rounded-sm py-2 px-2">Facebook 4.9 ★</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="bg-white border border-[#12263F]/15 rounded-sm p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#12263F] mr-1">Trade:</span>
            {(['All', 'Plumbing', 'Heating', 'Cooling'] as const).map((trade) => (
              <button
                key={trade}
                type="button"
                onClick={() => {
                  setFilterTrade(trade);
                  setFilterService('All');
                }}
                className={`px-3.5 py-1.5 rounded-sm text-sm font-bold transition-colors ${
                  filterTrade === trade
                    ? 'bg-[#B8382E] text-[#F7F3EA]'
                    : 'bg-[#E6ECF2] text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA]'
                }`}
              >
                {trade}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="review-service-filter" className="text-xs font-bold uppercase tracking-wider text-[#12263F]">
              Service:
            </label>
            <select
              id="review-service-filter"
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              className="rounded-sm border border-[#12263F]/25 bg-[#F7F3EA] px-3 py-1.5 text-sm font-semibold text-[#12263F]"
            >
              {uniqueServices.map((srv) => (
                <option key={srv} value={srv}>
                  {srv}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
