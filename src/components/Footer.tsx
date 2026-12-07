import React from 'react';
import { ArrowUp, Mail, MapPin, Phone, Star } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_INFO, COLLECTIONS, ROOMS } from '../data/catalog';
import { InfoModalTopic, RangeSlug, RoomSlug } from '../types';

interface FooterProps {
  onSelectRoom: (room: RoomSlug) => void;
  onSelectRange: (range: RangeSlug) => void;
  onOpenInfo: (topic: InfoModalTopic) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectRoom,
  onSelectRange,
  onOpenInfo,
}) => {
  return (
    <footer className="bg-[#171512] text-[#D8D0C3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#A89E91]">
              Over {BRAND_INFO.yearsExperience} years crafting solid oak and reclaimed wooden furniture for British homes. Timeless silhouettes, genuine dovetail joinery, delivered direct without showroom mark-ups.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs">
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
              <span className="text-[#FAF8F4] font-semibold tabular-nums">
                {BRAND_INFO.trustScore}/5
              </span>
              <span className="text-[#A89E91] tabular-nums">
                ({BRAND_INFO.reviewTotal.toLocaleString('en-GB')} reviews)
              </span>
            </div>
          </div>

          {/* Shop by Room */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A47B]">
              Rooms
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {ROOMS.map((room) => (
                <li key={room.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectRoom(room.slug)}
                    className="text-[#BDB4A7] transition hover:text-white cursor-pointer"
                  >
                    {room.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRoom('all')}
                  className="text-[#DFC49C] transition hover:text-white cursor-pointer"
                >
                  All Furniture
                </button>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A47B]">
              Collections
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectRange(col.slug)}
                    className="text-[#BDB4A7] transition hover:text-white cursor-pointer"
                  >
                    {col.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A47B]">
              Customer Care
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo({ type: 'delivery' })}
                  className="text-[#BDB4A7] transition hover:text-white cursor-pointer"
                >
                  Delivery Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo({ type: 'returns' })}
                  className="text-[#BDB4A7] transition hover:text-white cursor-pointer"
                >
                  100-Day Free Returns
                </button>
              </li>
              <li>
                <a
                  href="#finance-delivery"
                  className="text-[#BDB4A7] transition hover:text-white"
                >
                  0% V12 Retail Finance
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo({ type: 'care' })}
                  className="text-[#BDB4A7] transition hover:text-white cursor-pointer"
                >
                  Solid Oak Care Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo({ type: 'why-online' })}
                  className="text-[#BDB4A7] transition hover:text-white cursor-pointer"
                >
                  Why Direct Online?
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo({ type: 'contact' })}
                  className="text-[#BDB4A7] transition hover:text-white cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A47B]">
              Head Office
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-[#BDB4A7]">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A47B]" />
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="font-semibold text-white hover:text-[#DFC49C] tabular-nums"
                >
                  {BRAND_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A47B]" />
                <button
                  type="button"
                  onClick={() => onOpenInfo({ type: 'contact' })}
                  className="break-all text-left hover:text-white cursor-pointer"
                >
                  {BRAND_INFO.salesEmail}
                </button>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A47B]" />
                <span className="leading-relaxed">
                  38 Kennington Road, Preston, PR2 8BT
                  <span className="mt-1 block text-[10.5px] text-[#8A8073]">
                    (Online only — no showroom)
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-[11px] text-[#8E8477] sm:flex-row sm:items-center">
          <div>
            <p>
              © {new Date().getFullYear()} {BRAND_INFO.legalName}. Registered in
              England &amp; Wales · Company No. {BRAND_INFO.companyNumber}.
            </p>
            <p className="mt-0.5 text-[10.5px] text-[#756C61]">
              Accepted payments: Visa · Mastercard · American Express · Maestro · Bank Transfer · V12 Retail Finance (0% APR).
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] font-medium text-[#D8D0C3] transition hover:border-white/35 hover:text-white cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
