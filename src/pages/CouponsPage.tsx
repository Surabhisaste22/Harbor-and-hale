import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { CouponCard } from '../components/CouponCard';
import { CTABand } from '../components/CTABand';
import { COUPONS } from '../data/content';

export function CouponsPage() {
  return (
    <>
      <PageHead
        title="Springfield HVAC & Plumbing Coupons"
        description="Save on heating, cooling, and plumbing service in Springfield, MO with Harbor & Hale coupons: $25 off first visit, $50 off AC repair, $100 off new furnace, and free second opinions."
      />

      <Breadcrumb items={[{ label: 'Coupons' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Fair Prices Every Day</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Special Coupons &amp; Seasonal Offers
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Show any coupon on your phone or mention the promo code when scheduling with our Springfield dispatch desk.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {COUPONS.map((coupon) => (
            <CouponCard key={coupon.id} coupon={coupon} />
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
