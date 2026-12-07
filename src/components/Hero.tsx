import React from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Percent,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { BRAND_INFO, formatGBP, PRODUCTS } from '../data/catalog';
import { InfoModalTopic, Product } from '../types';

interface HeroProps {
  onExploreCatalog: () => void;
  onBrowseRooms: () => void;
  onInspectProduct: (product: Product) => void;
  onOpenInfo: (topic: InfoModalTopic) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCatalog,
  onBrowseRooms,
  onInspectProduct,
  onOpenInfo,
}) => {
  const heroTable = PRODUCTS[0]; // Deluxe Solid Oak Cross Leg Extending Dining Table

  return (
    <section id="top" className="relative">
      {/* Full-bleed hero canvas */}
      <div className="relative min-h-[560px] w-full overflow-hidden bg-[#241E18] sm:min-h-[620px] lg:h-[78vh] lg:max-h-[760px] lg:min-h-[640px]">
        <img
          src="/images/hero-dining.jpg"
          alt="Handcrafted Deluxe Solid Oak Cross Leg Extending Dining Table in a sunlit British dining room"
          className="absolute inset-0 h-full w-full object-cover object-[66%_center]"
        />

        {/* Calm left-weighted architectural scrim preserving sunlit oak on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(24,20,16,0.82) 0%, rgba(24,20,16,0.58) 38%, rgba(24,20,16,0.16) 68%, rgba(24,20,16,0.06) 100%)',
          }}
        />
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,20,16,0.35) 0%, rgba(24,20,16,0.72) 100%)',
          }}
        />

        <div className="relative mx-auto flex h-full min-h-[560px] max-w-7xl flex-col justify-end px-4 pb-12 pt-20 sm:min-h-[620px] sm:px-6 lg:min-h-[640px] lg:justify-center lg:px-8 lg:pb-14 lg:pt-12">
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1B1713]/45 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#EFE3CE] uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A47B]" />
              100% Solid Timber · Direct Across the UK
            </div>

            <h1 className="font-serif text-[3rem] font-medium leading-[1.03] tracking-[-0.015em] text-[#FAF8F4] sm:text-[3.9rem] lg:text-[4.65rem]">
              Solid oak furniture,{' '}
              <span className="italic font-normal text-[#EBD7B7]">
                made for generations.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#EDE6DA]/95 sm:text-base">
              Handcrafted oak with interlocking dovetail joinery and satin protective lacquer — delivered straight to your home without showroom mark-ups.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FAF8F4] px-7 py-3.5 text-sm font-semibold text-[#1E1A16] shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition hover:bg-[#EFE7DA] cursor-pointer"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onBrowseRooms}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-medium text-[#FAF8F4] backdrop-blur-sm transition hover:bg-white/20 cursor-pointer"
              >
                Shop by Room
              </button>
            </div>
          </div>

          {/* Subtle clickable featured piece caption pinned cleanly bottom-right */}
          <button
            type="button"
            onClick={() => onInspectProduct(heroTable)}
            className="group mt-8 inline-flex w-fit items-center gap-3 rounded-xl border border-white/20 bg-[#1B1713]/60 px-4 py-3 text-left text-white backdrop-blur-md transition hover:bg-[#1B1713]/80 lg:absolute lg:bottom-8 lg:right-8 lg:mt-0 cursor-pointer"
          >
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#DFC49C]">
                Featured in Room
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#FAF8F4]">
                Deluxe Cross Leg Extending Table
              </p>
              <p className="mt-0.5 text-[11px] text-white/75 tabular-nums">
                <strong className="font-semibold text-white">
                  {formatGBP(heroTable.price)}
                </strong>{' '}
                <span className="line-through opacity-70">
                  {formatGBP(heroTable.rrp)}
                </span>{' '}
                · Seats 6–10
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 transition group-hover:bg-[#FAF8F4] group-hover:text-[#1E1A16]">
              <ArrowDownRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Crisp minimal trust bar directly underneath hero */}
      <div className="border-b border-[#E4DDD2] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#EFEAE0] px-4 sm:px-6 md:grid-cols-5 md:divide-x md:divide-y-0 lg:px-8">
          <a
            href="#reviews"
            className="flex items-center gap-3 py-4 pr-3 transition hover:opacity-80 md:justify-center md:px-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9F3EC] text-[#1D7A46]">
              <Star className="h-4 w-4 fill-current" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-[#1E1A16] tabular-nums">
                {BRAND_INFO.trustScore} / 5 Trustpilot
              </p>
              <p className="mt-0.5 text-[11px] text-[#6B6155] tabular-nums">
                {BRAND_INFO.reviewTotal.toLocaleString('en-GB')} verified reviews
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => onOpenInfo({ type: 'delivery' })}
            className="flex items-center gap-3 py-4 pl-3 text-left transition hover:opacity-80 md:justify-center md:px-4 cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] text-[#263B2D]">
              <Truck className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-[#1E1A16]">
                Free UK Delivery
              </p>
              <p className="mt-0.5 text-[11px] text-[#6B6155]">
                5–10 working days*
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenInfo({ type: 'returns' })}
            className="flex items-center gap-3 py-4 pr-3 text-left transition hover:opacity-80 md:justify-center md:px-4 cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] text-[#263B2D]">
              <RotateCcw className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-[#1E1A16]">
                100-Day Guarantee
              </p>
              <p className="mt-0.5 text-[11px] text-[#6B6155]">
                Free returns policy
              </p>
            </div>
          </button>

          <a
            href="#finance-delivery"
            className="flex items-center gap-3 py-4 pl-3 transition hover:opacity-80 md:justify-center md:px-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] text-[#263B2D]">
              <Percent className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-[#1E1A16]">
                0% APR Finance
              </p>
              <p className="mt-0.5 text-[11px] text-[#6B6155]">
                V12 on orders £500+
              </p>
            </div>
          </a>

          <a
            href="#craftsmanship"
            className="col-span-2 flex items-center justify-center gap-3 py-4 transition hover:opacity-80 md:col-span-1 md:px-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] text-[#9A6B3F]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-[#1E1A16]">
                100% Solid Timber
              </p>
              <p className="mt-0.5 text-[11px] text-[#6B6155]">
                20+ years expertise
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
