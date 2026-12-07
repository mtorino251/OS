import React, { useState } from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { TIMBER_SWATCHES } from '../data/catalog';
import { InfoModalTopic, RangeSlug } from '../types';

interface CraftsmanshipSectionProps {
  onSelectRange: (range: RangeSlug) => void;
  onOpenInfo: (topic: InfoModalTopic) => void;
}

const PILLARS = [
  {
    num: '01',
    title: 'Zero Veneers on Solid Ranges',
    text: 'Signature Opus, French, Z, Deluxe, and Trend pieces are milled entirely from kiln-dried solid oak planks — including backs and drawer bases.',
  },
  {
    num: '02',
    title: 'Interlocking Dovetail Joinery',
    text: 'Traditional wedged dovetail joints lock drawer fronts and sides together mechanically so heavily loaded drawers never rack or loosen.',
  },
  {
    num: '03',
    title: 'Hand-Worked Satin Lacquer',
    text: 'Seals the open oak pores against tea rings and everyday spills while preserving tactile grain and natural medullary warmth.',
  },
  {
    num: '04',
    title: 'Mostly Delivered Assembled',
    text: 'Over three-quarters of our sideboards, chests, bookcases, and consoles arrive glued and clamped at the workshop — ready to place.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Core construction',
    ours: 'Kiln-dried 100% solid oak planks',
    typical: 'Hollow chipboard or MDF with thin paper/veneer',
  },
  {
    feature: 'Drawer joinery',
    ours: 'Interlocking dovetails + wooden runners',
    typical: 'Cam-lock bolts & stapled hardboard bases',
  },
  {
    feature: 'Assembly on arrival',
    ours: 'Rigidly pre-built (only tables/beds bolt)',
    typical: 'Hours of flat-pack assembly',
  },
  {
    feature: 'Refinishing lifespan',
    ours: 'Can be lightly sanded & refreshed for decades',
    typical: 'Chips permanently; cannot be refinished',
  },
];

export const CraftsmanshipSection: React.FC<CraftsmanshipSectionProps> = ({
  onSelectRange,
  onOpenInfo,
}) => {
  const [selectedSwatchId, setSelectedSwatchId] = useState(TIMBER_SWATCHES[0].id);
  const [showCompare, setShowCompare] = useState(false);

  const activeSwatch =
    TIMBER_SWATCHES.find((s) => s.id === selectedSwatchId) ?? TIMBER_SWATCHES[0];

  return (
    <section
      id="craftsmanship"
      className="scroll-mt-20 bg-[#1B1916] py-18 text-[#FAF8F4] sm:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top split: macro dovetail photography + 4 pillars */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#26221D]">
              <img
                src="/images/craft-joinery.jpg"
                alt="Close-up of traditional hand-cut interlocking solid oak dovetail joinery"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-white/10 bg-[#211E1A] px-5 py-3.5 text-xs">
                <span className="text-[#E6D1B1]">
                  Through-dovetail drawer corner · Clear satin lacquer
                </span>
                <span className="font-mono text-[11px] text-white/55">
                  20+ YRS CRAFT
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8A47B]">
              Honest Joinery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.1] text-[#FAF8F4] sm:text-4xl lg:text-[2.9rem]">
              Built from honest timber,{' '}
              <span className="italic font-normal text-[#E6D1B1]">
                never flat-pack shortcuts.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#CFC6B8]">
              Real oak expands, breathes, and deepens in character across decades of family life. We publish exact timber details on every piece — clearly marking where a range is 100% solid oak versus solid oak frames with oak-veneered panels.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PILLARS.map((item) => (
                <div key={item.num} className="border-t border-white/15 pt-4">
                  <span className="font-mono text-[11px] text-[#C8A47B]">
                    {item.num}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-medium text-[#FAF8F4]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#BFB5A7]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowCompare((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] transition hover:bg-white/10 cursor-pointer"
              >
                {showCompare
                  ? 'Hide comparison'
                  : 'Compare: Solid Oak vs Flat-Pack'}
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo({ type: 'care' })}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#DFC49C] hover:underline underline-offset-4 cursor-pointer"
              >
                Read Oak Care Guide
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Expandable comparison table */}
        {showCompare && (
          <div className="animate-slide-up mt-10 overflow-hidden rounded-2xl border border-white/15 bg-[#23201C]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-[10.5px] uppercase tracking-[0.16em] text-[#C8A47B]">
                    <th className="px-6 py-4">Detail</th>
                    <th className="px-6 py-4 text-[#FAF8F4]">
                      Made With Oak (Solid Ranges)
                    </th>
                    <th className="px-6 py-4 text-white/50">
                      Typical Flat-Pack Retail
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-6 py-3.5 font-medium text-[#E5DDD0]">
                        {row.feature}
                      </td>
                      <td className="px-6 py-3.5 text-[#FAF8F4]">
                        <span className="inline-flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#86C79A]" />
                          {row.ours}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-white/55">
                        <span className="inline-flex items-center gap-2">
                          <Minus className="h-3.5 w-3.5 shrink-0 opacity-60" />
                          {row.typical}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Interactive Timber & Finish Swatch Explorer */}
        <div className="mt-16 rounded-2xl border border-white/12 bg-[#23201B] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C8A47B]">
                Timber &amp; Finish Explorer
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#FAF8F4] sm:text-3xl">
                Compare our finishes up close
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#BFB5A7]">
                Select a swatch to preview tone, sheen level, timber origin, and care advice before matching to your flooring or walls.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {TIMBER_SWATCHES.map((swatch) => {
                  const selected = swatch.id === activeSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedSwatchId(swatch.id)}
                      className={`group relative flex h-14 w-14 items-center justify-center rounded-xl transition cursor-pointer ${
                        selected
                          ? 'ring-2 ring-[#FAF8F4] ring-offset-2 ring-offset-[#23201B] scale-105'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{
                        backgroundImage: `repeating-linear-gradient(12deg, transparent 0px, transparent 5px, ${swatch.grainTone} 5px, ${swatch.grainTone} 6px), ${swatch.gradient}`,
                      }}
                      title={swatch.name}
                      aria-label={`Select ${swatch.name} finish`}
                    >
                      {swatch.accentHex && (
                        <span
                          className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border border-white/50"
                          style={{ backgroundColor: swatch.accentHex }}
                        />
                      )}
                      {selected && (
                        <Check className="h-4 w-4 text-white drop-shadow" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 rounded-xl border border-white/10 bg-[#1B1916] p-5 sm:grid-cols-12 sm:p-6">
                {/* Large tactile swatch plate */}
                <div
                  className="relative h-36 overflow-hidden rounded-lg sm:col-span-4 sm:h-auto"
                  style={{
                    backgroundImage: `repeating-linear-gradient(6deg, transparent 0px, transparent 7px, ${activeSwatch.grainTone} 7px, ${activeSwatch.grainTone} 9px), ${activeSwatch.gradient}`,
                  }}
                >
                  {activeSwatch.accentHex && (
                    <div
                      className="absolute inset-x-0 bottom-0 h-7 border-t border-white/20 px-2.5 flex items-center text-[10px] font-medium text-white/90"
                      style={{ backgroundColor: activeSwatch.accentHex }}
                    >
                      Paired trim
                    </div>
                  )}
                </div>

                {/* Metadata */}
                <div className="flex flex-col justify-between sm:col-span-8">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A47B]">
                      {activeSwatch.rangeName}
                    </span>
                    <h4 className="mt-0.5 font-serif text-2xl font-medium text-[#FAF8F4]">
                      {activeSwatch.name}
                    </h4>

                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/45">
                          Tone
                        </p>
                        <p className="mt-0.5 text-[#EFE7DA]">{activeSwatch.tone}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/45">
                          Sheen
                        </p>
                        <p className="mt-0.5 text-[#EFE7DA]">{activeSwatch.sheen}</p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#BFB5A7]">
                      <strong className="font-medium text-[#E6DEC8]">Care:</strong>{' '}
                      {activeSwatch.careNote}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onSelectRange(activeSwatch.rangeSlug)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC49C] transition hover:text-white cursor-pointer"
                    >
                      View matching furniture
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
