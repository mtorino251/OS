import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, formatGBP, PRODUCTS } from '../data/catalog';
import { RangeSlug } from '../types';

interface CollectionsShowcaseProps {
  onSelectRange: (range: RangeSlug) => void;
}

export const CollectionsShowcase: React.FC<CollectionsShowcaseProps> = ({
  onSelectRange,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = COLLECTIONS[activeIndex];

  const matchingProducts = PRODUCTS.filter((p) => p.range === active.slug);
  const minPrice =
    matchingProducts.length > 0
      ? Math.min(...matchingProducts.map((p) => p.price))
      : 199;

  return (
    <section
      id="collections"
      className="border-y border-[#E4DDD2] bg-[#F2EDE4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6B3F]">
              Signature Ranges
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-[-0.01em] text-[#1E1A16] sm:text-4xl lg:text-[2.75rem]">
              Furnish a whole room in harmony
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5349]">
            Each Made With Oak collection shares consistent timber tone, edge profile, and metalwork so pieces ordered years apart still pair naturally.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left editorial selector list */}
          <div className="flex flex-col justify-between divide-y divide-[#DFD7CA] border-y border-[#DFD7CA] lg:col-span-5">
            {COLLECTIONS.map((col, idx) => {
              const isActive = idx === activeIndex;
              const count = PRODUCTS.filter((p) => p.range === col.slug).length;
              return (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-center justify-between gap-4 px-3 py-4 text-left transition cursor-pointer sm:px-4 ${
                    isActive
                      ? 'bg-[#FAF8F4]'
                      : 'hover:bg-[#FAF8F4]/55'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`h-5 w-5 shrink-0 rounded-full border transition ${
                        isActive
                          ? 'scale-110 border-[#1E1A16] ring-2 ring-[#1E1A16]/15'
                          : 'border-black/15'
                      }`}
                      style={{
                        background: col.swatchSecondaryHex
                          ? `linear-gradient(135deg, ${col.swatchHex} 50%, ${col.swatchSecondaryHex} 50%)`
                          : col.swatchHex,
                      }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-serif text-[1.4rem] leading-none transition ${
                            isActive
                              ? 'font-semibold text-[#1E1A16]'
                              : 'font-medium text-[#4A423A] group-hover:text-[#1E1A16]'
                          }`}
                        >
                          {col.name}
                        </span>
                        <span className="hidden rounded-full bg-[#E9E2D6] px-2 py-0.5 text-[10px] font-medium text-[#5C5349] sm:inline-block">
                          {col.styleTag}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#6B6155]">
                        {col.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs text-[#7A6F62]">
                    <span className="tabular-nums">{count}</span>
                    <ArrowRight
                      className={`h-4 w-4 transition ${
                        isActive
                          ? 'translate-x-0.5 text-[#263B2D]'
                          : 'opacity-40 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right featured collection card */}
          <div className="overflow-hidden rounded-2xl border border-[#DFD7CA] bg-[#FAF8F4] lg:col-span-7 flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5DDD0]">
              <img
                key={active.slug}
                src={active.image}
                alt={`${active.name} collection`}
                className={`animate-fade-in h-full w-full object-cover ${
                  active.imagePosition ?? 'object-center'
                }`}
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#1E1A16]/80 px-3 py-1 text-[11px] font-medium text-[#FAF8F4] backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8A47B]" />
                {active.solidBadge}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-3xl font-medium text-[#1E1A16]">
                    {active.name}
                  </h3>
                  <span className="text-xs font-medium text-[#8C6D46] tabular-nums">
                    From {formatGBP(minPrice)} · {matchingProducts.length}{' '}
                    {matchingProducts.length === 1 ? 'piece' : 'pieces'}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5349]">
                  {active.description}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E8E1D6] pt-5 sm:grid-cols-3">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6D46]">
                      Timber
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-[#1E1A16]">
                      {active.timber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6D46]">
                      Finish
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-[#1E1A16]">
                      {active.finish}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6D46]">
                      Hardware
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-[#1E1A16]">
                      {active.handles}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectRange(active.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition hover:bg-[#1C2D22] cursor-pointer"
                >
                  Shop {active.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <span className="text-[11.5px] text-[#7A6F62]">
                  Free UK mainland delivery · 100-day returns
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
