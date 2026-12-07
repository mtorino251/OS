import React, { useMemo, useState } from 'react';
import {
  Check,
  Eye,
  Heart,
  LayoutGrid,
  List,
  PackageCheck,
  RotateCcw,
  Ruler,
  ShoppingBag,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import {
  calculateV12Monthly,
  formatDimensionsLine,
  formatDimValue,
  formatGBP,
  getSavingPercent,
  PRODUCTS,
  ROOMS,
} from '../data/catalog';
import { Product, RangeSlug, RoomSlug, UnitSystem } from '../types';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'saving';

interface ShopCatalogProps {
  selectedRoom: RoomSlug;
  selectedCategory: string | null;
  selectedRange: RangeSlug;
  onlyBestSellers: boolean;
  unit: UnitSystem;
  onChangeUnit: (unit: UnitSystem) => void;
  onSelectRoom: (room: RoomSlug) => void;
  onSelectCategory: (category: string | null) => void;
  onSelectRange: (range: RangeSlug) => void;
  onToggleBestSellers: (val: boolean) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onInspectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const RANGE_OPTIONS: { slug: RangeSlug; label: string }[] = [
  { slug: 'all', label: 'All Collections' },
  { slug: 'deluxe-oak', label: 'Deluxe Oak' },
  { slug: 'french-oak', label: 'French Oak' },
  { slug: 'opus-oak', label: 'Opus Oak' },
  { slug: 'z-oak', label: 'Z Oak' },
  { slug: 'trend-oak', label: 'Trend Oak' },
  { slug: 'harbour-reclaimed', label: 'Harbour Reclaimed' },
  { slug: 'aria-painted', label: 'Aria Painted' },
  { slug: 'sutton-oak', label: 'Sutton Oak' },
];

export const ShopCatalog: React.FC<ShopCatalogProps> = ({
  selectedRoom,
  selectedCategory,
  selectedRange,
  onlyBestSellers,
  unit,
  onChangeUnit,
  onSelectRoom,
  onSelectCategory,
  onSelectRange,
  onToggleBestSellers,
  wishlistIds,
  onToggleWishlist,
  onInspectProduct,
  onQuickAdd,
}) => {
  const [inStockOnly, setInStockOnly] = useState(false);
  const [solidOnly, setSolidOnly] = useState(false);
  const [assembledOnly, setAssembledOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(1600);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const hasActiveFilter =
    selectedRoom !== 'all' ||
    selectedCategory !== null ||
    selectedRange !== 'all' ||
    onlyBestSellers ||
    inStockOnly ||
    solidOnly ||
    assembledOnly ||
    maxPrice < 1600;

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (selectedRoom !== 'all' && p.room !== selectedRoom) return false;
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedRange !== 'all' && p.range !== selectedRange) return false;
      if (onlyBestSellers && !p.bestSeller) return false;
      if (inStockOnly && !p.inStock) return false;
      if (solidOnly && !p.isSolidTimber) return false;
      if (assembledOnly && p.assembly !== 'fully-assembled') return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'saving':
        sorted.sort(
          (a, b) =>
            getSavingPercent(b.price, b.rrp) - getSavingPercent(a.price, a.rrp)
        );
        break;
      default:
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            b.reviewCount - a.reviewCount
        );
    }
    return sorted;
  }, [
    selectedRoom,
    selectedCategory,
    selectedRange,
    onlyBestSellers,
    inStockOnly,
    solidOnly,
    assembledOnly,
    maxPrice,
    sortBy,
  ]);

  const activeRoomObj = useMemo(
    () => (selectedRoom === 'all' ? null : ROOMS.find((r) => r.slug === selectedRoom) ?? null),
    [selectedRoom]
  );

  const visibleProducts =
    showAll || hasActiveFilter
      ? filteredProducts
      : filteredProducts.slice(0, 9);

  const resetAll = () => {
    onSelectRoom('all');
    onSelectCategory(null);
    onSelectRange('all');
    onToggleBestSellers(false);
    setInStockOnly(false);
    setSolidOnly(false);
    setAssembledOnly(false);
    setMaxPrice(1600);
    setSortBy('featured');
  };

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const sectionHeading = useMemo(() => {
    if (selectedCategory) return selectedCategory;
    if (onlyBestSellers) return 'Customer Best Sellers';
    if (selectedRange !== 'all') {
      const r = RANGE_OPTIONS.find((x) => x.slug === selectedRange);
      return `${r?.label ?? 'Selected'} Collection`;
    }
    if (selectedRoom !== 'all') {
      const rm = ROOMS.find((x) => x.slug === selectedRoom);
      return `${rm?.name ?? 'Room'} Furniture`;
    }
    return 'The Solid Oak Catalogue';
  }, [selectedCategory, onlyBestSellers, selectedRange, selectedRoom]);

  return (
    <section
      id="shop"
      className="scroll-mt-24 border-t border-[#E4DDD2] bg-[#FAF8F4] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + View/Unit/Sort controls */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6B3F]">
              Handcrafted &amp; Ready to Order
            </p>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
              <h2 className="font-serif text-3xl font-medium tracking-[-0.01em] text-[#1E1A16] sm:text-4xl lg:text-[2.75rem]">
                {sectionHeading}
              </h2>
              <span className="text-sm text-[#7A6F62] tabular-nums">
                ({filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'piece' : 'pieces'})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* CM / INCH Unit Toggle — huge usability upgrade for UK shoppers */}
            <div
              className="inline-flex items-center rounded-full border border-[#DDD4C6] bg-white p-0.5 text-xs"
              role="group"
              aria-label="Dimension units"
            >
              <span className="hidden items-center gap-1 pl-2.5 pr-1.5 text-[11px] text-[#7A6F62] sm:inline-flex">
                <Ruler className="h-3 w-3" />
              </span>
              <button
                type="button"
                onClick={() => onChangeUnit('cm')}
                className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition cursor-pointer ${
                  unit === 'cm'
                    ? 'bg-[#263B2D] text-white'
                    : 'text-[#5C5349] hover:text-[#1E1A16]'
                }`}
              >
                cm
              </button>
              <button
                type="button"
                onClick={() => onChangeUnit('in')}
                className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition cursor-pointer ${
                  unit === 'in'
                    ? 'bg-[#263B2D] text-white'
                    : 'text-[#5C5349] hover:text-[#1E1A16]'
                }`}
              >
                in
              </button>
            </div>

            {/* Grid vs Dimension Spec Table view toggle */}
            <div className="hidden items-center rounded-full border border-[#DDD4C6] bg-white p-0.5 sm:inline-flex">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                title="Gallery grid view"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#EFEAE0] text-[#1E1A16]'
                    : 'text-[#6B6155] hover:text-[#1E1A16]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                title="Compare dimensions & specs"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#EFEAE0] text-[#1E1A16]'
                    : 'text-[#6B6155] hover:text-[#1E1A16]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                Specs
              </button>
            </div>

            {/* Sort dropdown */}
            <label className="inline-flex items-center gap-2 rounded-full border border-[#DDD4C6] bg-white px-3.5 py-1.5 text-xs text-[#5C5349]">
              <span className="hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent font-medium text-[#1E1A16] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="saving">Biggest Saving (%)</option>
              </select>
            </label>

            {/* Mobile filter toggle */}
            <button
              type="button"
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD4C6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1E1A16] lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Refine
            </button>
          </div>
        </div>

        {/* Room filter tabs */}
        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              onSelectRoom('all');
              onSelectCategory(null);
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition cursor-pointer ${
              selectedRoom === 'all'
                ? 'bg-[#1E1A16] text-[#FAF8F4]'
                : 'border border-[#E4DDD2] bg-white text-[#4A423A] hover:border-[#C5B9A7] hover:text-[#1E1A16]'
            }`}
          >
            All Rooms{' '}
            <span className="ml-1 opacity-70 tabular-nums">{PRODUCTS.length}</span>
          </button>
          {ROOMS.map((room) => {
            const count = PRODUCTS.filter((p) => p.room === room.slug).length;
            const active = selectedRoom === room.slug;
            return (
              <button
                key={room.slug}
                type="button"
                onClick={() => {
                  onSelectRoom(room.slug);
                  onSelectCategory(null);
                }}
                className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#1E1A16] text-[#FAF8F4]'
                    : 'border border-[#E4DDD2] bg-white text-[#4A423A] hover:border-[#C5B9A7] hover:text-[#1E1A16]'
                }`}
              >
                {room.name}{' '}
                <span className="ml-1 opacity-70 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Contextual subcategory quick-pills when a specific room is active */}
        {activeRoomObj && (
          <div className="no-scrollbar mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs">
            <span className="mr-1 shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8C6D46]">
              Type:
            </span>
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className={`shrink-0 rounded-full px-3 py-1 font-medium transition cursor-pointer ${
                selectedCategory === null
                  ? 'bg-[#EFEAE0] text-[#1E1A16]'
                  : 'text-[#6B6155] hover:bg-[#EFEAE0]/60 hover:text-[#1E1A16]'
              }`}
            >
              All {activeRoomObj.name}
            </button>
            {activeRoomObj.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() =>
                  onSelectCategory(selectedCategory === sub ? null : sub)
                }
                className={`shrink-0 rounded-full px-3 py-1 font-medium transition cursor-pointer ${
                  selectedCategory === sub
                    ? 'bg-[#263B2D] text-white'
                    : 'text-[#6B6155] hover:bg-[#EFEAE0]/60 hover:text-[#1E1A16]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Secondary smart filter ribbon */}
        <div
          className={`mt-4 rounded-2xl border border-[#E4DDD2] bg-white/85 px-4 py-3.5 sm:px-5 ${
            showFiltersMobile ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {/* Collection select */}
              <select
                value={selectedRange}
                onChange={(e) => onSelectRange(e.target.value as RangeSlug)}
                aria-label="Filter by collection range"
                className="rounded-full border border-[#DDD4C6] bg-[#FAF8F4] px-3.5 py-1.5 text-xs font-medium text-[#1E1A16] focus:border-[#263B2D] focus:outline-none cursor-pointer"
              >
                {RANGE_OPTIONS.map((opt) => (
                  <option key={opt.slug} value={opt.slug}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <span className="hidden h-4 w-px bg-[#E4DDD2] sm:inline-block" />

              {/* Smart toggles */}
              {[
                {
                  label: 'In Stock (5–10 Days)',
                  active: inStockOnly,
                  toggle: () => setInStockOnly((v) => !v),
                },
                {
                  label: '100% Solid Timber',
                  active: solidOnly,
                  toggle: () => setSolidOnly((v) => !v),
                },
                {
                  label: 'Fully Assembled',
                  active: assembledOnly,
                  toggle: () => setAssembledOnly((v) => !v),
                },
                {
                  label: 'Best Sellers',
                  active: onlyBestSellers,
                  toggle: () => onToggleBestSellers(!onlyBestSellers),
                },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.toggle}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    chip.active
                      ? 'border-[#263B2D] bg-[#263B2D] text-[#FAF8F4]'
                      : 'border-[#E4DDD2] bg-white text-[#4A423A] hover:border-[#BEB19D]'
                  }`}
                >
                  {chip.active && <Check className="h-3 w-3" />}
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Max price slider */}
              <div className="flex items-center gap-3">
                <span className="whitespace-nowrap text-xs text-[#5C5349]">
                  Max price:{' '}
                  <strong className="font-semibold text-[#1E1A16] tabular-nums">
                    {maxPrice >= 1600 ? 'Any' : formatGBP(maxPrice)}
                  </strong>
                </span>
                <input
                  type="range"
                  min={250}
                  max={1600}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Maximum price filter"
                  className="oak-slider w-28 sm:w-32"
                />
              </div>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E472A] hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#D5CBB9] bg-white px-6 py-16 text-center">
            <p className="font-serif text-2xl font-medium text-[#1E1A16]">
              No pieces match all selected filters
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5349]">
              Try increasing the maximum price or switching off one of the refinement toggles to browse more solid oak furniture.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1C2D22] cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* GALLERY GRID VIEW */
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => {
              const savePct = getSavingPercent(product.price, product.rrp);
              const isSaved = wishlistIds.includes(product.id);
              const isJustAdded = justAddedId === product.id;
              const v12 =
                product.price >= 500
                  ? calculateV12Monthly(product.price, 10, 12)
                  : null;

              return (
                <article
                  key={product.id}
                  onClick={() => onInspectProduct(product)}
                  className="group flex cursor-pointer flex-col"
                >
                  {/* Image frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EFEAE0]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className={`h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04] ${
                        product.imagePosition ?? 'object-center'
                      }`}
                    />

                    {/* Single restrained corner badge */}
                    <div className="absolute left-3 top-3 flex items-center gap-1.5">
                      {savePct > 0 && (
                        <span className="rounded-full bg-[#FAF6F0]/95 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-[#9E472A] shadow-xs backdrop-blur-xs tabular-nums">
                          Save {savePct}%
                        </span>
                      )}
                      {product.assembly === 'fully-assembled' && (
                        <span className="hidden rounded-full bg-[#1E1A16]/75 px-2.5 py-1 text-[10px] font-medium text-[#FAF8F4] backdrop-blur-xs sm:inline-flex sm:items-center sm:gap-1">
                          <PackageCheck className="h-2.5 w-2.5 text-[#DFC49C]" />
                          Assembled
                        </span>
                      )}
                    </div>

                    {/* Save / Wishlist toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      aria-label={
                        isSaved
                          ? `Remove ${product.name} from saved pieces`
                          : `Save ${product.name}`
                      }
                      className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full transition backdrop-blur-xs cursor-pointer ${
                        isSaved
                          ? 'bg-[#9E472A] text-white'
                          : 'bg-white/85 text-[#3A332C] hover:bg-white hover:text-[#9E472A]'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                      />
                    </button>

                    {/* Hover quick-action bar */}
                    <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 translate-y-1.5 transition duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectProduct(product);
                        }}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-[#1E1A16] shadow-sm backdrop-blur-xs transition hover:bg-white cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Quick View
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(product, e)}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold shadow-sm transition cursor-pointer ${
                          isJustAdded
                            ? 'bg-[#1D7A46] text-white'
                            : 'bg-[#263B2D] text-[#FAF8F4] hover:bg-[#1C2D22]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            Add to Basket
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clean typographic body */}
                  <div className="mt-3.5 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold uppercase tracking-[0.14em] text-[#8C6D46]">
                        {product.rangeName}
                        <span className="ml-1.5 font-mono font-normal text-[#9B9082]">
                          {product.sku}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#4A423A] tabular-nums">
                        <Star className="h-3 w-3 fill-[#B8863B] text-[#B8863B]" />
                        <span className="font-semibold">
                          {product.rating.toFixed(1)}
                        </span>
                        <span className="text-[#8B8073]">
                          ({product.reviewCount})
                        </span>
                      </span>
                    </div>

                    <h3 className="mt-1 font-serif text-[1.32rem] font-medium leading-snug text-[#1E1A16] transition group-hover:text-[#263B2D]">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#6B6155] tabular-nums">
                      {formatDimensionsLine(product.dimensionsCm, unit)}
                      {product.variants && product.variants.length > 1 && (
                        <span className="ml-1.5 text-[#8C6D46]">
                          · {product.variants.length} options
                        </span>
                      )}
                    </p>

                    <div className="mt-auto pt-3 flex items-end justify-between gap-2 border-t border-[#EFEAE0]/90">
                      <div>
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <span className="text-lg font-bold text-[#1E1A16]">
                            {formatGBP(product.price)}
                          </span>
                          {product.rrp > product.price && (
                            <span className="text-xs text-[#91867A] line-through">
                              {formatGBP(product.rrp)}
                            </span>
                          )}
                        </div>
                        {v12 ? (
                          <p className="text-[11px] text-[#5C5349] tabular-nums">
                            or {formatGBP(v12.monthly, true)}/mo at 0% APR
                          </p>
                        ) : (
                          <p className="text-[11px] text-[#6B6155]">
                            {product.isSolidTimber ? '100% solid timber' : 'Solid oak top'}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="hidden items-center gap-1.5 text-[11px] font-medium sm:inline-flex">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              product.inStock ? 'bg-[#1D7A46]' : 'bg-[#B8863B]'
                            }`}
                          />
                          <span
                            className={
                              product.inStock
                                ? 'text-[#1D653C]'
                                : 'text-[#8C6526]'
                            }
                          >
                            {product.inStock ? 'In stock' : '2–3 wks'}
                          </span>
                        </span>

                        {/* Touch-friendly mobile quick add */}
                        <button
                          type="button"
                          onClick={(e) => handleQuickAdd(product, e)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#263B2D] text-white sm:hidden cursor-pointer"
                          aria-label={`Add ${product.name} to basket`}
                        >
                          {isJustAdded ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <ShoppingBag className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* DIMENSION & SPEC COMPARISON TABLE VIEW */
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E4DDD2] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E4DDD2] bg-[#F5F1E9] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6B6155]">
                    <th className="px-5 py-3.5">Piece &amp; SKU</th>
                    <th className="px-3 py-3.5 text-right">Height ({unit})</th>
                    <th className="px-3 py-3.5 text-right">Width ({unit})</th>
                    <th className="px-3 py-3.5 text-right">Depth ({unit})</th>
                    <th className="px-4 py-3.5">Assembly &amp; Stock</th>
                    <th className="px-4 py-3.5 text-right">Price</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {visibleProducts.map((product) => {
                    const isJustAdded = justAddedId === product.id;
                    return (
                      <tr
                        key={product.id}
                        onClick={() => onInspectProduct(product)}
                        className="cursor-pointer transition hover:bg-[#FAF8F4]"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3.5">
                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                              className={`h-14 w-18 shrink-0 rounded-lg object-cover bg-[#EFEAE0] ${
                                product.imagePosition ?? 'object-center'
                              }`}
                            />
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C6D46]">
                                {product.rangeName} · {product.sku}
                              </p>
                              <p className="font-serif text-base font-medium text-[#1E1A16]">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-[#6B6155]">
                                {product.materialLabel}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-right font-medium text-[#1E1A16] tabular-nums">
                          {formatDimValue(product.dimensionsCm.h, unit)}
                        </td>
                        <td className="px-3 py-3.5 text-right font-medium text-[#1E1A16] tabular-nums">
                          {product.dimensionsCm.extendedW
                            ? `${formatDimValue(
                                product.dimensionsCm.w,
                                unit
                              )}–${formatDimValue(
                                product.dimensionsCm.extendedW,
                                unit
                              )}`
                            : formatDimValue(product.dimensionsCm.w, unit)}
                        </td>
                        <td className="px-3 py-3.5 text-right font-medium text-[#1E1A16] tabular-nums">
                          {formatDimValue(product.dimensionsCm.d, unit)}
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-[#1E1A16]">
                            {product.assembly === 'fully-assembled'
                              ? 'Fully assembled'
                              : product.assembly === 'minimal-assembly'
                              ? 'Legs attach'
                              : 'Self assembly'}
                          </p>
                          <p
                            className={`text-[11px] ${
                              product.inStock
                                ? 'text-[#1D653C]'
                                : 'text-[#8C6526]'
                            }`}
                          >
                            {product.leadTimeLabel}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-right tabular-nums">
                          <p className="text-sm font-bold text-[#1E1A16]">
                            {formatGBP(product.price)}
                          </p>
                          <p className="text-[11px] text-[#91867A] line-through">
                            {formatGBP(product.rrp)}
                          </p>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={(e) => handleQuickAdd(product, e)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition cursor-pointer ${
                              isJustAdded
                                ? 'bg-[#1D7A46] text-white'
                                : 'bg-[#263B2D] text-white hover:bg-[#1C2D22]'
                            }`}
                          >
                            {isJustAdded ? 'Added' : 'Add'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Calm Expand/Collapse button when showing default 9 */}
        {!hasActiveFilter && filteredProducts.length > 9 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-[#1E1A16] bg-transparent px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1E1A16] transition hover:bg-[#1E1A16] hover:text-[#FAF8F4] cursor-pointer"
            >
              {showAll
                ? 'Show fewer pieces'
                : `View all ${filteredProducts.length} pieces`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
