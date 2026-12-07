import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_INFO, COLLECTIONS, formatGBP, PRODUCTS, ROOMS } from '../data/catalog';
import { InfoModalTopic, RangeSlug, RoomSlug } from '../types';

interface HeaderProps {
  cartCount: number;
  cartSubtotal: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onSelectRoom: (room: RoomSlug, category?: string | null) => void;
  onSelectRange: (range: RangeSlug) => void;
  onShowBestSellers: () => void;
  onOpenInfo: (topic: InfoModalTopic) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  cartSubtotal,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onSelectRoom,
  onSelectRange,
  onShowBestSellers,
  onOpenInfo,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [openMenu, setOpenMenu] = useState<'rooms' | 'collections' | null>(null);
  const [hoveredRoom, setHoveredRoom] = useState(ROOMS[0]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText(BRAND_INFO.promoCode).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const openMega = (menu: 'rooms' | 'collections') => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setOpenMenu(menu);
  };

  const scheduleCloseMega = () => {
    closeTimeout.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const scrollToSection = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={headerRef} className="sticky top-0 z-40 w-full">
      {/* Slim editorial announcement bar */}
      {showAnnouncement && (
        <div className="bg-[#263B2D] text-[#FAF8F4] text-xs">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-[11.5px] sm:text-xs">
              <span className="text-[#E6DEC8]">
                Spend £1,000 for <strong className="font-semibold text-white">10% off</strong> with code
              </span>
              <button
                type="button"
                onClick={handleCopyPromo}
                className="inline-flex items-center gap-1 rounded border border-[#C8A47B]/60 bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#F7E8D0] transition hover:bg-white/20 cursor-pointer"
                title="Click to copy promo code"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3 w-3 text-[#B6E2C1]" />
                    COPIED
                  </>
                ) : (
                  <>
                    {BRAND_INFO.promoCode}
                    <Copy className="h-2.5 w-2.5 opacity-80" />
                  </>
                )}
              </button>
            </div>

            <div className="hidden items-center gap-5 text-[11.5px] text-[#DCE3DC] md:flex">
              <button
                type="button"
                onClick={() => onOpenInfo({ type: 'delivery' })}
                className="hover:text-white transition cursor-pointer"
              >
                Free UK Mainland Delivery
              </button>
              <span className="text-white/25">·</span>
              <button
                type="button"
                onClick={() => onOpenInfo({ type: 'returns' })}
                className="hover:text-white transition cursor-pointer"
              >
                100-Day Free Returns
              </button>
              <span className="text-white/25">·</span>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#F7E8D0] transition"
              >
                <Phone className="h-3 w-3 text-[#C8A47B]" />
                {BRAND_INFO.phone}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss banner"
              className="rounded p-0.5 text-white/60 transition hover:bg-white/10 hover:text-white cursor-pointer md:ml-1"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Primary sticky navigation bar */}
      <header
        className={`relative border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#DDD4C6] bg-[#FAF8F4]/95 shadow-[0_4px_24px_rgba(30,26,22,0.06)] backdrop-blur-md'
            : 'border-[#E7E0D5] bg-[#FAF8F4]'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile menu trigger + logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1E1A16] hover:bg-[#EFEAE0] lg:hidden cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="focus:outline-none"
            >
              <BrandLogo />
            </a>
          </div>

          {/* Center desktop navigation — calm, focused 5 links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <div
              onMouseEnter={() => openMega('rooms')}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'rooms' ? null : 'rooms')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition cursor-pointer ${
                  openMenu === 'rooms'
                    ? 'bg-[#EFEAE0] text-[#1E1A16]'
                    : 'text-[#3A332C] hover:bg-[#F2EDE4] hover:text-[#1E1A16]'
                }`}
              >
                Shop by Room
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'rooms' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <div
              onMouseEnter={() => openMega('collections')}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'collections' ? null : 'collections')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition cursor-pointer ${
                  openMenu === 'collections'
                    ? 'bg-[#EFEAE0] text-[#1E1A16]'
                    : 'text-[#3A332C] hover:bg-[#F2EDE4] hover:text-[#1E1A16]'
                }`}
              >
                Collections
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'collections' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onShowBestSellers();
              }}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[#3A332C] transition hover:bg-[#F2EDE4] hover:text-[#1E1A16] cursor-pointer"
            >
              Best Sellers
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('craftsmanship')}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[#3A332C] transition hover:bg-[#F2EDE4] hover:text-[#1E1A16] cursor-pointer"
            >
              Craftsmanship
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('finance-delivery')}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[#3A332C] transition hover:bg-[#F2EDE4] hover:text-[#1E1A16] cursor-pointer"
            >
              0% Finance &amp; Delivery
            </button>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search furniture and SKUs"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E4DDD2] bg-white px-3 text-xs text-[#5C5349] transition hover:border-[#C5B9A7] hover:text-[#1E1A16] cursor-pointer sm:px-3.5"
            >
              <Search className="h-4 w-4 text-[#3A332C]" />
              <span className="hidden xl:inline">Search oak or SKU…</span>
              <kbd className="hidden rounded bg-[#F2EDE4] px-1.5 py-0.5 text-[10px] font-medium text-[#6B6155] xl:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Saved pieces (${wishlistCount})`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#3A332C] transition hover:bg-[#EFEAE0] hover:text-[#1E1A16] cursor-pointer"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9A6B3F] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping basket (${cartCount} items)`}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#263B2D] px-3.5 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#1C2D22] cursor-pointer sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="tabular-nums font-semibold">
                {cartCount > 0 ? formatGBP(cartSubtotal) : 'Basket'}
              </span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8A47B] px-1.5 text-[10.5px] font-bold text-[#1E1A16] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu: Shop by Room */}
        {openMenu === 'rooms' && (
          <div
            onMouseEnter={() => openMega('rooms')}
            onMouseLeave={scheduleCloseMega}
            className="animate-fade-in absolute left-0 right-0 top-full hidden border-b border-[#DDD4C6] bg-[#FAF8F4] shadow-[0_24px_48px_rgba(30,26,22,0.12)] lg:block"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
              <div className="col-span-7 grid grid-cols-3 gap-6">
                {ROOMS.map((room) => (
                  <div
                    key={room.slug}
                    onMouseEnter={() => setHoveredRoom(room)}
                    className="group"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onSelectRoom(room.slug);
                      }}
                      className="flex items-center gap-1.5 font-serif text-xl font-semibold text-[#1E1A16] transition group-hover:text-[#263B2D] cursor-pointer"
                    >
                      {room.name}
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0" />
                    </button>
                    <p className="mt-0.5 text-[11px] font-medium text-[#8C6D46]">
                      From {formatGBP(room.startingFrom)}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {room.subcategories.map((sub) => (
                        <li key={sub}>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              onSelectRoom(room.slug, sub);
                            }}
                            className="text-left text-[12.5px] text-[#5C5349] transition hover:text-[#1E1A16] hover:underline underline-offset-4 cursor-pointer"
                          >
                            {sub}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Quick all-furniture link */}
                <div className="flex flex-col justify-between rounded-xl border border-[#E4DDD2] bg-[#F2EDE4]/70 p-4">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#7A6F62]">
                      Seasonal Offer
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold leading-snug text-[#1E1A16]">
                      Extra 10% off orders over £1,000
                    </p>
                    <p className="mt-1 text-xs text-[#5C5349]">
                      Use code <span className="font-mono font-semibold text-[#263B2D]">TENOFF</span> in your basket.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onSelectRoom('all');
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#263B2D] hover:underline cursor-pointer"
                  >
                    Browse all {PRODUCTS.length} pieces
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Editorial live preview */}
              <div className="col-span-5">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onSelectRoom(hoveredRoom.slug);
                  }}
                  className="group relative block h-full min-h-[260px] w-full overflow-hidden rounded-2xl bg-[#E9E2D6] text-left cursor-pointer"
                >
                  <img
                    src={hoveredRoom.image}
                    alt={hoveredRoom.name}
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                      hoveredRoom.imagePosition ?? 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B1916]/80 via-[#1B1916]/15 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#E6D1B1]">
                      Room Guide
                    </p>
                    <p className="mt-1 font-serif text-3xl font-medium">
                      {hoveredRoom.name}
                    </p>
                    <p className="mt-1 max-w-sm text-xs text-white/85">
                      {hoveredRoom.tagline}
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mega Menu: Collections */}
        {openMenu === 'collections' && (
          <div
            onMouseEnter={() => openMega('collections')}
            onMouseLeave={scheduleCloseMega}
            className="animate-fade-in absolute left-0 right-0 top-full hidden border-b border-[#DDD4C6] bg-[#FAF8F4] shadow-[0_24px_48px_rgba(30,26,22,0.12)] lg:block"
          >
            <div className="mx-auto max-w-7xl px-8 py-8">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8C6D46]">
                    Signature Ranges
                  </p>
                  <h3 className="mt-0.5 font-serif text-2xl font-medium text-[#1E1A16]">
                    Handcrafted collections with matching grain &amp; hardware
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onSelectRange('all');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#263B2D] hover:underline cursor-pointer"
                >
                  View all ranges
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {COLLECTIONS.map((col) => (
                  <button
                    key={col.slug}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onSelectRange(col.slug);
                    }}
                    className="group flex items-center gap-4 rounded-xl border border-[#E4DDD2] bg-white p-3 text-left transition hover:border-[#B6A58F] hover:shadow-sm cursor-pointer"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#EFEAE0]">
                      <img
                        src={col.image}
                        alt={col.name}
                        className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                          col.imagePosition ?? 'object-center'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                          style={{
                            background: col.swatchSecondaryHex
                              ? `linear-gradient(135deg, ${col.swatchHex} 50%, ${col.swatchSecondaryHex} 50%)`
                              : col.swatchHex,
                          }}
                        />
                        <span className="font-serif text-lg font-semibold text-[#1E1A16] group-hover:text-[#263B2D]">
                          {col.name}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#5C5349]">
                        {col.subtitle}
                      </p>
                      <p className="mt-1.5 text-[10.5px] font-medium uppercase tracking-wider text-[#8C6D46]">
                        {col.solidBadge}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="animate-fade-in border-t border-[#E4DDD2] bg-[#FAF8F4] px-4 py-6 lg:hidden">
            <div className="space-y-6">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8C6D46]">
                  Shop by Room
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {ROOMS.map((room) => (
                    <button
                      key={room.slug}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onSelectRoom(room.slug);
                      }}
                      className="flex items-center justify-between rounded-xl border border-[#E4DDD2] bg-white px-3.5 py-2.5 text-left text-sm font-medium text-[#1E1A16] cursor-pointer"
                    >
                      {room.name}
                      <ArrowRight className="h-3.5 w-3.5 text-[#8C6D46]" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectRoom('all');
                    }}
                    className="flex items-center justify-between rounded-xl bg-[#263B2D] px-3.5 py-2.5 text-left text-sm font-medium text-white cursor-pointer"
                  >
                    All Furniture
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8C6D46]">
                  Collections
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {COLLECTIONS.map((col) => (
                    <button
                      key={col.slug}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onSelectRange(col.slug);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#DDD4C6] bg-white px-3 py-1.5 text-xs font-medium text-[#1E1A16] cursor-pointer"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: col.swatchHex }}
                      />
                      {col.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t border-[#E4DDD2] pt-4 text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onShowBestSellers();
                  }}
                  className="py-1.5 text-left font-medium text-[#1E1A16] cursor-pointer"
                >
                  Best Sellers
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('craftsmanship')}
                  className="py-1.5 text-left font-medium text-[#1E1A16] cursor-pointer"
                >
                  Solid Oak Craftsmanship
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('finance-delivery')}
                  className="py-1.5 text-left font-medium text-[#1E1A16] cursor-pointer"
                >
                  0% APR V12 Finance &amp; Delivery
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenInfo({ type: 'contact' });
                  }}
                  className="py-1.5 text-left font-medium text-[#263B2D] cursor-pointer"
                >
                  Speak to a Specialist — {BRAND_INFO.phone}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
