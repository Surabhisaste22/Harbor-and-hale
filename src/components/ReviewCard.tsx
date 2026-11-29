import { Star, Wrench } from 'lucide-react';
import { Review } from '../data/reviews';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="bg-white border border-[#12263F]/15 rounded-sm p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="w-4 h-4 fill-[#B8382E] text-[#B8382E]"
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#12263F] bg-[#E6ECF2] px-2.5 py-0.5 rounded-sm">
            {review.platform}
          </span>
        </div>

        <blockquote className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
          “{review.quote}”
        </blockquote>
      </div>

      <div className="mt-5 pt-4 border-t border-[#12263F]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <p className="font-serif font-bold text-sm text-[#12263F]">{review.customerName}</p>
          <p className="text-[#1F2937]/75">
            {review.city}, MO • {review.serviceName} • {review.date}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-[#12263F] bg-[#F7F3EA] border border-[#12263F]/15 px-2.5 py-1 rounded-sm">
          <Wrench className="w-3 h-3 text-[#B8382E]" aria-hidden="true" />
          Tech: {review.technicianName}
        </span>
      </div>
    </article>
  );
}
