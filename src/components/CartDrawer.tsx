import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  calculateV12Monthly,
  DELIVERY_TIERS,
  formatGBP,
} from '../data/catalog';
import { CartItem, DeliveryTier } from '../types';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  selectedDeliveryTierId: DeliveryTier['id'];
  appliedPromo: string | null;
  onClose: () => void;
  onUpdateQty: (sku: string, delta: number) => void;
  onRemoveItem: (sku: string) => void;
  onSelectDeliveryTier: (id: DeliveryTier['id']) => void;
  onApplyPromo: (code: string | null) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  selectedDeliveryTierId,
  appliedPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onSelectDeliveryTier,
  onApplyPromo,
  onCheckout,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const rrpTotal = items.reduce((sum, i) => sum + i.rrp * i.quantity, 0);
  const rrpSaving = Math.max(0, rrpTotal - subtotal);

  // Calculate promo discount
  let promoDiscount = 0;
  let effectivePromo = appliedPromo;
  if (appliedPromo === 'TENOFF') {
    if (subtotal >= BRAND_INFO.promoThreshold) {
      promoDiscount = Math.round(subtotal * 0.1 * 100) / 100;
    } else {
      effectivePromo = null;
    }
  } else if (appliedPromo === 'WELCOME5') {
    promoDiscount = Math.round(subtotal * 0.05 * 100) / 100;
  }

  const deliveryTier =
    DELIVERY_TIERS.find((t) => t.id === selectedDeliveryTierId) ??
    DELIVERY_TIERS[0];
  const deliveryCost = items.length > 0 ? deliveryTier.price : 0;
  const grandTotal = Math.max(0, subtotal - promoDiscount + deliveryCost);
  const totalSavings = rrpSaving + promoDiscount;

  const toFinance = Math.max(0, 500 - subtotal);
  const toTenOff = Math.max(0, 1000 - subtotal);
  const progressPct = Math.min(100, (subtotal / 1000) * 100);
  const v12 = grandTotal >= 500 ? calculateV12Monthly(grandTotal, 10, 12) : null;

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    setPromoError(null);
    if (!code) return;

    if (code === 'TENOFF') {
      if (subtotal < 1000) {
        setPromoError(
          `Add ${formatGBP(1000 - subtotal)} more to use TENOFF (min. spend £1,000).`
        );
        return;
      }
      onApplyPromo('TENOFF');
      setPromoInput('');
    } else if (code === 'WELCOME5') {
      onApplyPromo('WELCOME5');
      setPromoInput('');
    } else {
      setPromoError('Code not recognised. Try TENOFF (£1,000+) or WELCOME5.');
    }
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-[#171411]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping basket"
    >
      <div
        className="animate-slide-in-right flex h-full w-full max-w-md flex-col bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DDD2] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#263B2D]" />
            <h2 className="font-serif text-2xl font-medium text-[#1E1A16]">
              Your Basket
            </h2>
            <span className="rounded-full bg-[#F2EDE4] px-2 py-0.5 text-[11px] font-semibold text-[#5C5349] tabular-nums">
              {items.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close basket"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4A423A] transition hover:bg-[#EFEAE0] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dual Milestone Bar (£500 0% Finance · £1,000 TENOFF) */}
        {items.length > 0 && (
          <div className="border-b border-[#E4DDD2] bg-[#F5F1E9] px-5 py-3.5 text-xs">
            {toTenOff === 0 ? (
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D653C]">
                  <Check className="h-3.5 w-3.5" />
                  Unlocked: 0% APR Finance &amp; 10% off!
                </span>
                {effectivePromo !== 'TENOFF' && (
                  <button
                    type="button"
                    onClick={() => {
                      setPromoError(null);
                      onApplyPromo('TENOFF');
                    }}
                    className="rounded-full bg-[#263B2D] px-2.5 py-1 text-[10.5px] font-semibold text-white transition hover:bg-[#1C2D22] cursor-pointer"
                  >
                    Apply TENOFF
                  </button>
                )}
              </div>
            ) : toFinance === 0 ? (
              <p className="text-[#3A332C] tabular-nums">
                <strong className="text-[#1D653C]">0% APR unlocked!</strong> Add{' '}
                <strong>{formatGBP(toTenOff)}</strong> for an extra{' '}
                <strong>10% off</strong> (<span className="font-mono">TENOFF</span>).
              </p>
            ) : (
              <p className="text-[#3A332C] tabular-nums">
                Add <strong>{formatGBP(toFinance)}</strong> for{' '}
                <strong>0% APR finance</strong>, or{' '}
                <strong>{formatGBP(toTenOff)}</strong> for{' '}
                <strong>10% off</strong>.
              </p>
            )}

            <div className="relative mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E1D8CA]">
              <div
                className="h-full rounded-full bg-[#263B2D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
              {/* £500 midpoint marker */}
              <span
                className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white"
                title="£500 — 0% Finance"
              />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-[#7A6F62] tabular-nums">
              <span>£0</span>
              <span>£500 (0% APR)</span>
              <span>£1,000 (10% Off)</span>
            </div>
          </div>
        )}

        {/* Basket body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFEAE0] text-[#8C6D46]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 font-serif text-2xl font-medium text-[#1E1A16]">
                Your basket is empty
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#6B6155]">
                Explore our solid oak collections with free UK mainland delivery and a 100-day money back guarantee.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#263B2D] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1C2D22] cursor-pointer"
              >
                Continue browsing
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.sku}
                  className="flex gap-3.5 rounded-xl border border-[#E4DDD2] bg-white p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`h-20 w-22 shrink-0 rounded-lg object-cover bg-[#EFEAE0] ${
                      item.imagePosition ?? 'object-center'
                    }`}
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8C6D46]">
                          {item.rangeName} · {item.sku}
                        </p>
                        <h3 className="truncate font-serif text-base font-semibold text-[#1E1A16]">
                          {item.name}
                        </h3>
                        {item.variantLabel && (
                          <p className="text-[11px] text-[#5C5349]">
                            {item.variantLabel}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.sku)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded p-1 text-[#91867A] transition hover:bg-[#FAF0EB] hover:text-[#9E472A] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="mt-0.5 text-[10.5px] text-[#7A6F62]">
                      {item.dimensionsLabel} · {item.leadTimeLabel}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-[#E4DDD2] bg-[#FAF8F4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.sku, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center text-[#3A332C] hover:text-black cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.sku, 1)}
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center text-[#3A332C] hover:text-black cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="text-sm font-bold text-[#1E1A16]">
                          {formatGBP(item.price * item.quantity)}
                        </span>
                        {item.rrp > item.price && (
                          <span className="ml-1.5 text-[11px] text-[#91867A] line-through">
                            {formatGBP(item.rrp * item.quantity)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Delivery tier selector inside basket */}
              <div className="rounded-xl border border-[#E4DDD2] bg-white p-3.5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6155]">
                  <Truck className="h-3.5 w-3.5 text-[#263B2D]" />
                  UK Delivery Option
                </p>
                <div className="mt-2.5 space-y-1.5">
                  {DELIVERY_TIERS.map((tier) => {
                    const active = tier.id === selectedDeliveryTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectDeliveryTier(tier.id)}
                        className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition cursor-pointer ${
                          active
                            ? 'border-[#263B2D] bg-[#F2F7F4] font-semibold text-[#1E1A16]'
                            : 'border-transparent bg-[#FAF8F4] text-[#5C5349] hover:border-[#DDD4C6]'
                        }`}
                      >
                        <span>{tier.name}</span>
                        <span className="tabular-nums">
                          {tier.price === 0 ? 'Free' : `+${formatGBP(tier.price)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Promo code box */}
              <div className="rounded-xl border border-[#E4DDD2] bg-white p-3.5">
                {effectivePromo ? (
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D653C]">
                      <Tag className="h-3.5 w-3.5" />
                      Code <span className="font-mono">{effectivePromo}</span>{' '}
                      applied (-{formatGBP(promoDiscount, true)})
                    </span>
                    <button
                      type="button"
                      onClick={() => onApplyPromo(null)}
                      className="text-[11px] text-[#7A6F62] hover:text-[#9E472A] hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError(null);
                        }}
                        placeholder="Promo code (TENOFF or WELCOME5)"
                        className="flex-1 rounded-full border border-[#DDD4C6] bg-[#FAF8F4] px-3.5 py-2 text-xs uppercase placeholder:normal-case placeholder:text-[#91867A] focus:border-[#263B2D] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-full bg-[#1E1A16] px-4 py-2 text-xs font-semibold text-white hover:bg-[#352E27] cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-[11px] text-[#9E472A]">{promoError}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer totals & CTA */}
        {items.length > 0 && (
          <div className="border-t border-[#E4DDD2] bg-white px-5 py-4">
            <div className="space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-[#5C5349]">
                <span>Subtotal</span>
                <span>{formatGBP(subtotal, true)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between font-medium text-[#1D653C]">
                  <span>Promo ({effectivePromo})</span>
                  <span>-{formatGBP(promoDiscount, true)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C5349]">
                <span>{deliveryTier.name}</span>
                <span>
                  {deliveryCost === 0 ? 'Free' : formatGBP(deliveryCost, true)}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#EFEAE0] pt-2.5 text-base font-bold text-[#1E1A16]">
                <span>Total</span>
                <span>{formatGBP(grandTotal, true)}</span>
              </div>
              {totalSavings > 0 && (
                <p className="text-[11px] font-medium text-[#9E472A]">
                  Total savings vs RRP: {formatGBP(totalSavings, true)}
                </p>
              )}
              {v12 && (
                <p className="text-[11px] text-[#5C5349]">
                  Or from <strong>{formatGBP(v12.monthly, true)}/mo</strong> at 0% APR (V12 Finance)
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#263B2D] py-3.5 text-sm font-semibold text-[#FAF8F4] transition hover:bg-[#1C2D22] cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10.5px] text-[#7A6F62]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#263B2D]" />
              100-day money back guarantee · Secure UK checkout
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
