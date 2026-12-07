import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { formatGBP, PRODUCTS, ROOMS } from '../data/catalog';
import { RoomSlug } from '../types';

interface RoomBentoProps {
  onSelectRoom: (room: RoomSlug) => void;
}

export const RoomBento: React.FC<RoomBentoProps> = ({ onSelectRoom }) => {
  const getRoomCount = (slug: Exclude<RoomSlug, 'all'>) =>
    PRODUCTS.filter((p) => p.room === slug).length;

  const dining = ROOMS.find((r) => r.slug === 'dining-room')!;
  const living = ROOMS.find((r) => r.slug === 'living-room')!;
  const bedroom = ROOMS.find((r) => r.slug === 'bedroom')!;
  const hallway = ROOMS.find((r) => r.slug === 'hallway')!;
  const office = ROOMS.find((r) => r.slug === 'home-office')!;

  const renderCard = (
    room: typeof dining,
    className: string,
    titleSize = 'text-2xl sm:text-3xl'
  ) => {
    const count = getRoomCount(room.slug);
    return (
      <button
        key={room.slug}
        type="button"
        onClick={() => onSelectRoom(room.slug)}
        className={`group relative overflow-hidden rounded-2xl bg-[#E9E2D6] text-left focus:outline-none focus:ring-2 focus:ring-[#263B2D] focus:ring-offset-2 focus:ring-offset-[#FAF8F4] cursor-pointer ${className}`}
      >
        <img
          src={room.image}
          alt={`${room.name} solid oak furniture`}
          loading="lazy"
          className={`h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105 ${
            room.imagePosition ?? 'object-center'
          }`}
        />
        <div
          className="absolute inset-0 transition duration-500 group-hover:opacity-95"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,20,16,0.03) 32%, rgba(24,20,16,0.72) 100%)',
          }}
        />
        <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#1E1A16] opacity-90 backdrop-blur-sm transition duration-300 group-hover:scale-105 group-hover:bg-[#FAF8F4]">
          <ArrowUpRight className="h-4 w-4" />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FAF8F4]">
          <div className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#E9D5B5]">
            <span>{count} Pieces</span>
            <span className="opacity-50">·</span>
            <span className="tabular-nums">From {formatGBP(room.startingFrom)}</span>
          </div>
          <h3 className={`mt-1 font-serif font-medium leading-tight ${titleSize}`}>
            {room.name}
          </h3>
          <p className="mt-1 line-clamp-2 max-w-sm text-xs text-white/85">
            {room.tagline}
          </p>
        </div>
      </button>
    );
  };

  return (
    <section id="rooms" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6B3F]">
            Shop by Room
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-[-0.01em] text-[#1E1A16] sm:text-4xl lg:text-[2.75rem]">
            Timeless timber for every space
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#5C5349]">
          Select a room to explore matching solid oak pieces — thoughtfully proportioned for both Victorian terraces and open-plan British homes.
        </p>
      </div>

      {/* Editorial asymmetric bento grid giving portrait hallway image a tall frame */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
        {renderCard(dining, 'h-64 sm:h-72 lg:col-span-5 lg:h-[290px]')}
        {renderCard(living, 'h-64 sm:h-72 lg:col-span-4 lg:h-[290px]')}
        {renderCard(
          hallway,
          'h-80 sm:col-span-2 sm:h-80 lg:col-span-3 lg:row-span-2 lg:h-full',
          'text-2xl sm:text-3xl'
        )}
        {renderCard(bedroom, 'h-64 sm:h-72 lg:col-span-4 lg:h-[290px]')}
        {renderCard(office, 'h-64 sm:h-72 lg:col-span-5 lg:h-[290px]')}
      </div>
    </section>
  );
};
