import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  CalendarDays,
  Check,
  Heart,
  MessageSquare,
  Minus,
  PackageCheck,
  Percent,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import {
  calculateV12Monthly,
  formatDeliveryWindow,
  formatDimValue,
  formatGBP,
  getSavingPercent,
  PRODUCTS,
} from '../data/catalog';
import { Product, ProductVariant, UnitSystem } from '../types';

interface ProductModalProps {
  product: Product | null;
  unit: UnitSystem;
  onChangeUnit: (unit: UnitSystem) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, variant?: ProductVariant) => void;
  onAskQuestion: (sku: string, productName: string) => void;
  onInspectRelated: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  unit,
  onChangeUnit,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
  onAskQuestion,
  onInspectRelated,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'delivery' | 'reviews' | 'care'>(
    'details'
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants?.[product.variants.length - 1] ?? undefined);
    // Default to variant whose price matches base product price if possible
    if (product.variants?.length) {
      const match = product.variants.find((v) => v.sku === product.sku) ?? product.variants[0];
      setSelectedVariant(match);
    } else {
      setSelectedVariant(undefined);
    }
    setQuantity(1);
    setActiveImage(product.image);
    setActiveTab('details');
    setAddedFeedback(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activePrice = selectedVariant?.price ?? product.price;
  const activeRrp = selectedVariant?.rrp ?? product.rrp;
  const activeSku = selectedVariant?.sku ?? product.sku;
  const activeDims = selectedVariant?.dimensionsCm ?? product.dimensionsCm;
  const saving = Math.max(0, activeRrp - activePrice);
  const savePct = getSavingPercent(activePrice, activeRrp);
  const lineTotal = activePrice * quantity;
  const v12 = lineTotal >= 500 ? calculateV12Monthly(lineTotal, 10, 12) : null;
  const deliveryWindow = formatDeliveryWindow(
    product.leadTimeDays[0],
    product.leadTimeDays[1]
  );

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.range === product.range || p.room === product.room)
  ).slice(0, 3);

  const images = [product.image];
  if (product.secondaryImage) images.push(product.secondaryImage);

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedVariant);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#171411]/65 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="animate-slide-up relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky right-4 top-4 z-20 float-right mr-4 mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DDD2] bg-white/95 text-[#1E1A16] shadow-sm backdrop-blur-xs transition hover:bg-[#1E1A16] hover:text-white cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        <div className="clear-none grid grid-cols-1 gap-8 p-5 pt-3 sm:p-8 lg:grid-cols-12 lg:pt-8">
          {/* Left gallery column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EFEAE0]">
              <img
                src={activeImage || product.image}
                alt={product.name}
                className={`h-full w-full object-cover ${
                  activeImage === product.image
                    ? product.imagePosition ?? 'object-center'
                    : 'object-center'
                }`}
              />
              {savePct > 0 && (
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF6F0]/95 px-3 py-1 text-[11px] font-semibold text-[#9E472A] shadow-xs tabular-nums">
                  Save {formatGBP(saving)} ({savePct}%)
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex items-center gap-2.5">
                {images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`h-16 w-20 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                      activeImage === img
                        ? 'border-[#263B2D]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={i === 0 ? product.name : 'Joinery close-up'}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
                <span className="ml-1 text-[11px] text-[#7A6F62]">
                  {images.length === 2 ? 'Includes dovetail joinery detail' : ''}
                </span>
              </div>
            )}

            {/* Visual Dimension Spec Box */}
            <div className="mt-5 rounded-xl border border-[#E4DDD2] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6155]">
                  <Ruler className="h-3.5 w-3.5 text-[#9A6B3F]" />
                  Exact Dimensions
                </span>
                <div className="inline-flex rounded-full border border-[#E4DDD2] bg-[#FAF8F4] p-0.5 text-[10.5px]">
                  <button
                    type="button"
                    onClick={() => onChangeUnit('cm')}
                    className={`rounded-full px-2 py-0.5 font-semibold cursor-pointer ${
                      unit === 'cm' ? 'bg-[#263B2D] text-white' : 'text-[#5C5349]'
                    }`}
                  >
                    cm
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeUnit('in')}
                    className={`rounded-full px-2 py-0.5 font-semibold cursor-pointer ${
                      unit === 'in' ? 'bg-[#263B2D] text-white' : 'text-[#5C5349]'
                    }`}
                  >
                    in
                  </button>
                </div>
              </div>

              <div
                className={`mt-3 grid gap-2 text-center tabular-nums ${
                  activeDims.extendedW ? 'grid-cols-4' : 'grid-cols-3'
                }`}
              >
                <div className="rounded-lg bg-[#FAF8F4] px-2 py-2.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#8B8073]">
                    Height
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1E1A16]">
                    {formatDimValue(activeDims.h, unit)} {unit}
                  </p>
                </div>
                <div className="rounded-lg bg-[#FAF8F4] px-2 py-2.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#8B8073]">
                    {activeDims.extendedW ? 'Closed W' : 'Width'}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1E1A16]">
                    {formatDimValue(activeDims.w, unit)} {unit}
                  </p>
                </div>
                {activeDims.extendedW && (
                  <div className="rounded-lg bg-[#F2F8F4] px-2 py-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#1D653C]">
                      Extended W
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1D653C]">
                      {formatDimValue(activeDims.extendedW, unit)} {unit}
                    </p>
                  </div>
                )}
                <div className="rounded-lg bg-[#FAF8F4] px-2 py-2.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#8B8073]">
                    Depth
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1E1A16]">
                    {formatDimValue(activeDims.d, unit)} {unit}
                  </p>
                </div>
              </div>

              {product.dimensionsCm.extraNote && (
                <p className="mt-2.5 text-[11px] leading-relaxed text-[#6B6155]">
                  {product.dimensionsCm.extraNote}
                </p>
              )}
            </div>
          </div>

          {/* Right details & purchase column */}
          <div className="flex flex-col lg:col-span-6 lg:pr-6">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-semibold uppercase tracking-[0.16em] text-[#9A6B3F]">
                {product.rangeName}
              </span>
              <span className="text-[#C5B9A7]">·</span>
              <span className="font-mono text-[#7A6F62]">SKU: {activeSku}</span>
              <span className="text-[#C5B9A7]">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#1E1A16] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#B8863B] text-[#B8863B]" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-serif text-3xl font-medium leading-[1.12] text-[#1E1A16] sm:text-[2.2rem]"
            >
              {product.name}
            </h2>

            {/* Stock & estimated delivery banner */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  product.inStock ? 'text-[#1D653C]' : 'text-[#8C6526]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    product.inStock ? 'bg-[#1D7A46]' : 'bg-[#B8863B]'
                  }`}
                />
                {product.inStock ? 'In Stock' : 'Pre-order'} · {product.leadTimeLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-[#5C5349] tabular-nums">
                <CalendarDays className="h-3.5 w-3.5 text-[#8C6D46]" />
                Est. Free Delivery: <strong>{deliveryWindow}</strong>
              </span>
            </div>

            {/* Pricing block */}
            <div className="mt-4 flex flex-wrap items-baseline gap-3 border-y border-[#E7E0D5] py-4 tabular-nums">
              <span className="text-3xl font-bold text-[#1E1A16]">
                {formatGBP(activePrice)}
              </span>
              {activeRrp > activePrice && (
                <span className="text-base text-[#91867A] line-through">
                  RRP {formatGBP(activeRrp)}
                </span>
              )}
              {saving > 0 && (
                <span className="rounded-full bg-[#FAF0EB] px-2.5 py-0.5 text-xs font-semibold text-[#9E472A]">
                  Save {formatGBP(saving)}
                </span>
              )}
              {lineTotal >= 1000 && (
                <p className="w-full text-[11.5px] font-medium text-[#263B2D]">
                  Qualifies for extra 10% off with code{' '}
                  <span className="rounded bg-[#E9F1EC] px-1.5 py-0.5 font-mono font-bold">
                    TENOFF
                  </span>{' '}
                  ({formatGBP(Math.round(lineTotal * 0.9))} after discount)
                </p>
              )}
            </div>

            {/* Variant selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold text-[#1E1A16]">
                  {product.variantGroupLabel ?? 'Choose option'}:
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {product.variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`flex flex-col rounded-xl border px-3.5 py-2.5 text-left transition cursor-pointer ${
                          isSelected
                            ? 'border-[#263B2D] bg-[#F2F7F4] ring-1 ring-[#263B2D]'
                            : 'border-[#DDD4C6] bg-white hover:border-[#B6A58F]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1E1A16]">
                          <span>{variant.label}</span>
                          <span className="tabular-nums">
                            {formatGBP(variant.price)}
                          </span>
                        </div>
                        {variant.sublabel && (
                          <span className="mt-0.5 text-[11px] text-[#6B6155]">
                            {variant.sublabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mini V12 0% Finance callout */}
            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#E4DDD2] bg-white px-3.5 py-2.5 text-xs">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9F1EC] text-[#263B2D]">
                <Percent className="h-3.5 w-3.5" />
              </span>
              {v12 ? (
                <p className="text-[#3A332C] tabular-nums">
                  Or spread over 12 months at{' '}
                  <strong className="text-[#1E1A16]">
                    {formatGBP(v12.monthly, true)}/mo (0% APR)
                  </strong>{' '}
                  with {formatGBP(v12.deposit, true)} deposit via V12 Finance.
                </p>
              ) : (
                <p className="text-[#5C5349] tabular-nums">
                  Add{' '}
                  <strong className="text-[#1E1A16]">
                    {formatGBP(500 - lineTotal)}
                  </strong>{' '}
                  more to your basket to unlock 0% APR V12 Finance.
                </p>
              )}
            </div>

            {/* Quantity + Add to Basket + Wishlist */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex h-12 items-center rounded-full border border-[#DDD4C6] bg-white px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#3A332C] transition hover:bg-[#EFEAE0] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-[#1E1A16] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#3A332C] transition hover:bg-[#EFEAE0] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#1D7A46] text-white'
                    : 'bg-[#263B2D] text-[#FAF8F4] hover:bg-[#1C2D22]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Basket
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Basket · {formatGBP(lineTotal)}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from saved' : 'Save piece'}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition cursor-pointer ${
                  isWishlisted
                    ? 'border-[#9E472A] bg-[#9E472A] text-white'
                    : 'border-[#DDD4C6] bg-white text-[#3A332C] hover:border-[#9E472A] hover:text-[#9E472A]'
                }`}
              >
                <Heart
                  className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-current' : ''}`}
                />
              </button>
            </div>

            {/* Key assurance icons */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10.5px] text-[#5C5349]">
              <div className="rounded-lg bg-[#F2EDE4]/80 px-2 py-2">
                <PackageCheck className="mx-auto h-3.5 w-3.5 text-[#263B2D]" />
                <p className="mt-1 font-medium text-[#1E1A16]">
                  {product.assembly === 'fully-assembled'
                    ? 'Fully Assembled'
                    : product.assembly === 'minimal-assembly'
                    ? 'Legs Attach'
                    : 'Self Assembly'}
                </p>
              </div>
              <div className="rounded-lg bg-[#F2EDE4]/80 px-2 py-2">
                <Truck className="mx-auto h-3.5 w-3.5 text-[#263B2D]" />
                <p className="mt-1 font-medium text-[#1E1A16]">Free Mainland</p>
              </div>
              <div className="rounded-lg bg-[#F2EDE4]/80 px-2 py-2">
                <RotateCcw className="mx-auto h-3.5 w-3.5 text-[#263B2D]" />
                <p className="mt-1 font-medium text-[#1E1A16]">
                  {product.returnDays}-Day Returns
                </p>
              </div>
            </div>

            {/* Clean content tabs */}
            <div className="mt-6 border-t border-[#E4DDD2] pt-4">
              <div className="flex gap-4 border-b border-[#E7E0D5] text-xs">
                {[
                  { id: 'details', label: 'Details' },
                  { id: 'delivery', label: 'Delivery' },
                  { id: 'reviews', label: `Reviews (${product.reviewCount})` },
                  { id: 'care', label: 'Oak Care' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setActiveTab(t.id as typeof activeTab)
                    }
                    className={`border-b-2 pb-2.5 font-semibold transition cursor-pointer ${
                      activeTab === t.id
                        ? 'border-[#263B2D] text-[#1E1A16]'
                        : 'border-transparent text-[#7A6F62] hover:text-[#1E1A16]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 text-xs leading-relaxed text-[#4A423A]">
                {activeTab === 'details' && (
                  <div>
                    <p>{product.description}</p>
                    <ul className="mt-3.5 space-y-1.5">
                      {product.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#263B2D]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-white p-3 border border-[#EAE3D7]">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#8B8073]">
                          Timber
                        </span>
                        <p className="font-medium text-[#1E1A16]">
                          {product.materialLabel}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#8B8073]">
                          Finish
                        </span>
                        <p className="font-medium text-[#1E1A16]">
                          {product.finishLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'delivery' && (
                  <div className="space-y-2.5">
                    <p>
                      <strong className="text-[#1E1A16]">
                        Estimated arrival ({deliveryWindow}):
                      </strong>{' '}
                      Our specialist furniture carrier contacts you directly by phone or SMS to agree a convenient delivery day.
                    </p>
                    <p>
                      <strong className="text-[#1E1A16]">Service tiers:</strong>{' '}
                      Standard 1-man ground-floor delivery is free to most UK mainland postcodes. Optional Two-Man Room of Choice (+£29) and White Glove Unpack &amp; Assembly (+£59) can be chosen in your basket.
                    </p>
                    <p>
                      <strong className="text-[#1E1A16]">
                        {product.returnDays}-Day Money Back Guarantee:
                      </strong>{' '}
                      Keep items unused in original packaging and contact us within {product.returnDays} days for free collection and refund.
                    </p>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-3">
                    {product.reviews.length > 0 ? (
                      product.reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="rounded-xl border border-[#EAE3D7] bg-white p-3.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-0.5 text-[#B8863B]">
                              {Array.from({ length: rev.rating }).map((_, i) => (
                                <Star
                                  key={i}
                                  className="h-3 w-3 fill-current"
                                />
                              ))}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10.5px] text-[#1D653C]">
                              <BadgeCheck className="h-3 w-3" />
                              Verified buyer
                            </span>
                          </div>
                          <p className="mt-1.5 font-semibold text-[#1E1A16]">
                            {rev.title}
                          </p>
                          <p className="mt-1 text-[#5C5349]">{rev.body}</p>
                          <p className="mt-1.5 text-[10.5px] text-[#8B8073]">
                            {rev.author} · {rev.location} · {rev.date}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-xl border border-[#EAE3D7] bg-white p-4 text-center">
                        <p className="font-semibold text-[#1E1A16]">
                          Rated {product.rating.toFixed(1)} / 5 across{' '}
                          {product.reviewCount} verified customer ratings
                        </p>
                        <p className="mt-1 text-[#6B6155]">
                          Customers praise the sturdy joinery, protective satin lacquer, and accurate delivery communication.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'care' && (
                  <div className="space-y-2">
                    <p className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#263B2D]" />
                      Wipe gently with a clean, lightly dampened microfibre cloth following the direction of the oak grain, then buff dry.
                    </p>
                    <p>
                      Always use coasters and trivets beneath hot cups or dishes. Position solid timber away from direct unshaded radiators or underfloor heating hot spots to maintain natural equilibrium moisture.
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onAskQuestion(activeSku, product.name)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#263B2D] hover:underline underline-offset-4 cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Ask a specialist about SKU {activeSku}
              </button>
            </div>
          </div>
        </div>

        {/* Matching / Pair with pieces */}
        {related.length > 0 && (
          <div className="border-t border-[#E4DDD2] bg-[#F2EDE4]/65 px-5 py-6 sm:px-8">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8C6D46]">
              Pairs Naturally With
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onInspectRelated(item)}
                  className="flex items-center gap-3 rounded-xl border border-[#E4DDD2] bg-white p-2.5 text-left transition hover:border-[#B6A58F] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`h-14 w-16 shrink-0 rounded-lg object-cover bg-[#EFEAE0] ${
                      item.imagePosition ?? 'object-center'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-[#8C6D46]">
                      {item.rangeName}
                    </p>
                    <p className="truncate font-serif text-sm font-semibold text-[#1E1A16]">
                      {item.name}
                    </p>
                    <p className="text-xs font-bold text-[#263B2D] tabular-nums">
                      {formatGBP(item.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
