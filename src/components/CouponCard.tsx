import { Link } from 'react-router-dom';
import { Scissors } from 'lucide-react';
import { Coupon } from '../data/content';

interface CouponCardProps {
  coupon: Coupon;
}

export function CouponCard({ coupon }: CouponCardProps) {
  return (
    <article className="relative bg-[#F7F3EA] border-2 border-dashed border-[#B8382E] rounded-sm p-6 flex flex-col justify-between hover:bg-white transition-colors">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-serif text-2xl sm:text-3xl font-black text-[#B8382E]">
            {coupon.discount}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#12263F] bg-[#E6ECF2] px-2.5 py-1 rounded-sm">
            <Scissors className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
            Code: {coupon.code}
          </span>
        </div>
        <h3 className="font-serif text-lg font-bold text-[#12263F]">{coupon.title}</h3>
        <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{coupon.description}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-dashed border-[#12263F]/20">
        <p className="text-xs text-[#1F2937]/80 leading-snug mb-3">{coupon.terms}</p>
        <Link
          to={`/schedule?coupon=${encodeURIComponent(coupon.code)}`}
          className="inline-flex items-center justify-center w-full rounded-sm bg-[#12263F] px-4 py-2 text-sm font-bold text-[#F7F3EA] hover:bg-[#B8382E] transition-colors"
        >
          Claim Offer &amp; Schedule
        </Link>
      </div>
    </article>
  );
}
