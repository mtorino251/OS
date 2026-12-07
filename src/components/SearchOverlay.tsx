import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatDimensionsLine, formatGBP, PRODUCTS } from '../data/catalog';
import { Product, UnitSystem } from '../types';

interface SearchOverlayProps {
  open: boolean;
  unit: UnitSystem;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

const POPULAR_QUERIES = [
  'Extending Dining Table',
  'Sleigh Bed',
  'ZNEST',
  'Bookcase',
  'Console Table',
  'Shoe Cupboard',
  'Sideboard',
  'Reclaimed Desk',
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  unit,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.filter((p) => p.bestSeller).slice(0, 5);
    return PRODUCTS.filter((p) => {
      const hay = [
        p.name,
        p.sku,
        p.rangeName,
        p.category,
        p.room.replace('-', ' '),
        p.shortDesc,
        p.materialLabel,
        ...(p.variants?.map((v) => `${v.sku} ${v.label}`) ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center bg-[#171411]/60 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Made With Oak catalogue"
    >
      <div
        className="animate-slide-up w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DDD4C6] bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input bar */}
        <div className="flex items-center gap-3 border-b border-[#E4DDD2] bg-white px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#8C6D46]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by piece, range, room, or SKU (e.g. ZNEST, FRB60, Opus)…"
            className="flex-1 bg-transparent text-sm text-[#1E1A16] placeholder:text-[#91867A] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full bg-[#EFEAE0] px-2.5 py-0.5 text-[11px] font-medium text-[#5C5349] hover:text-[#1E1A16] cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-1.5 text-[#5C5349] hover:bg-[#EFEAE0] cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Quick suggestions */}
        {!query && (
          <div className="border-b border-[#EAE3D7] px-5 py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D46]">
              Popular Searches &amp; Product Codes
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {POPULAR_QUERIES.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="rounded-full border border-[#E4DDD2] bg-white px-3 py-1 text-xs text-[#4A423A] transition hover:border-[#263B2D] hover:text-[#263B2D] cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results list */}
        <div className="max-h-[58vh] overflow-y-auto px-3 py-3">
          <p className="px-2 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7A6F62]">
            {query
              ? `${results.length} matching ${
                  results.length === 1 ? 'piece' : 'pieces'
                }`
              : 'Popular Solid Oak Best Sellers'}
          </p>

          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#5C5349]">
              No furniture matched “<strong>{query}</strong>”. Try searching by room (e.g. <em>hallway</em>, <em>bedroom</em>) or range (e.g. <em>French</em>, <em>Opus</em>).
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="group flex w-full items-center gap-3.5 rounded-xl p-2.5 text-left transition hover:bg-white cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`h-14 w-18 shrink-0 rounded-lg object-cover bg-[#EFEAE0] ${
                      product.imagePosition ?? 'object-center'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8C6D46]">
                      {product.rangeName} · {product.sku}
                    </p>
                    <p className="truncate font-serif text-lg font-medium text-[#1E1A16] group-hover:text-[#263B2D]">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-[#6B6155] tabular-nums">
                      {formatDimensionsLine(product.dimensionsCm, unit)} ·{' '}
                      {product.inStock ? 'In stock' : 'Pre-order'}
                    </p>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <p className="text-sm font-bold text-[#1E1A16]">
                      {formatGBP(product.price)}
                    </p>
                    <p className="text-[11px] text-[#91867A] line-through">
                      {formatGBP(product.rrp)}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#B6A58F] transition group-hover:translate-x-0.5 group-hover:text-[#263B2D]" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
