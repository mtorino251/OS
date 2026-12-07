import React from 'react';
import { ArrowUpRight, BadgeCheck, Star } from 'lucide-react';
import {
  BRAND_INFO,
  PRODUCTS,
  TRUSTPILOT_BREAKDOWN,
  VERIFIED_TESTIMONIALS,
} from '../data/catalog';
import { Product } from '../types';

interface ReviewsSectionProps {
  onInspectProduct: (product: Product) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  onInspectProduct,
}) => {
  return (
    <section id="reviews" className="scroll-mt-20 bg-[#FAF8F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Trustpilot summary card */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6B3F]">
              Customer Reviews
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium leading-tight text-[#1E1A16] sm:text-4xl">
              Trusted in nearly 3,000 British homes
            </h2>

            <div className="mt-6 rounded-2xl border border-[#E4DDD2] bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold tracking-tight text-[#1E1A16]">
                  Excellent
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00825A]">
                  <Star className="h-3.5 w-3.5 fill-[#00B67A] text-[#00B67A]" />
                  Trustpilot
                </span>
              </div>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-serif text-5xl font-semibold text-[#1E1A16] tabular-nums">
                  {BRAND_INFO.trustScore}
                </span>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span
                        key={i}
                        className="flex h-5 w-5 items-center justify-center rounded-[2px] bg-[#00B67A] text-white"
                      >
                        <Star className="h-3 w-3 fill-current" />
                      </span>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-[#6B6155] tabular-nums">
                    Based on{' '}
                    <strong className="font-semibold text-[#1E1A16]">
                      {BRAND_INFO.reviewTotal.toLocaleString('en-GB')}
                    </strong>{' '}
                    verified reviews
                  </p>
                </div>
              </div>

              {/* Exact rating distribution bars */}
              <div className="mt-5 space-y-2 border-t border-[#EFEAE0] pt-4">
                {TRUSTPILOT_BREAKDOWN.map((row) => (
                  <div
                    key={row.stars}
                    className="flex items-center gap-2.5 text-[11px] tabular-nums"
                  >
                    <span className="w-10 text-[#5C5349]">{row.stars}-star</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EFEAE0]">
                      <div
                        className="h-full rounded-full bg-[#00B67A]"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-medium text-[#4A423A]">
                      {row.percent < 1 ? '<1%' : `${row.percent}%`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right review cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {VERIFIED_TESTIMONIALS.map((review) => {
              const linkedProduct = PRODUCTS.find(
                (p) => p.id === review.productId
              );
              return (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E4DDD2] bg-white p-6 transition hover:border-[#C5B9A7]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <span
                            key={i}
                            className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#00B67A] text-white"
                          >
                            <Star className="h-2.5 w-2.5 fill-current" />
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#5C5349]">
                        <BadgeCheck className="h-3.5 w-3.5 text-[#00825A]" />
                        Verified
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-serif text-xl font-semibold leading-snug text-[#1E1A16]">
                      “{review.title}”
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#5C5349]">
                      {review.body}
                    </p>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-2 border-t border-[#EFEAE0] pt-4">
                    <div>
                      <p className="text-xs font-semibold text-[#1E1A16]">
                        {review.author}
                      </p>
                      <p className="text-[11px] text-[#7A6F62]">
                        {review.location} · {review.date}
                      </p>
                    </div>
                    {linkedProduct && (
                      <button
                        type="button"
                        onClick={() => onInspectProduct(linkedProduct)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F5F1E9] px-2.5 py-1 text-[10.5px] font-medium text-[#263B2D] transition hover:bg-[#EAE3D5] cursor-pointer"
                      >
                        View piece
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
