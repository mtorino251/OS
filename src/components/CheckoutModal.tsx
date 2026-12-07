import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  Percent,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  calculateV12Monthly,
  DELIVERY_TIERS,
  formatDeliveryWindow,
  formatGBP,
} from '../data/catalog';
import { CartItem, DeliveryTier } from '../types';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  selectedDeliveryTierId: DeliveryTier['id'];
  appliedPromo: string | null;
  onClose: () => void;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  items,
  selectedDeliveryTierId,
  appliedPromo,
  onClose,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<'details' | 'payment' | 'confirmed'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'v12' | 'bank'>('card');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postcode, setPostcode] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [confirmedCount, setConfirmedCount] = useState(0);

  useEffect(() => {
    if (!open) return;
    setStep('details');
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  let promoDiscount = 0;
  if (appliedPromo === 'TENOFF' && subtotal >= 1000) {
    promoDiscount = Math.round(subtotal * 0.1 * 100) / 100;
  } else if (appliedPromo === 'WELCOME5') {
    promoDiscount = Math.round(subtotal * 0.05 * 100) / 100;
  }
  const deliveryTier =
    DELIVERY_TIERS.find((t) => t.id === selectedDeliveryTierId) ??
    DELIVERY_TIERS[0];
  const grandTotal = Math.max(0, subtotal - promoDiscount + deliveryTier.price);
  const v12Eligible = grandTotal >= 500;
  const v12 = calculateV12Monthly(grandTotal, 10, 12);

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `MWO-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    setConfirmedTotal(grandTotal);
    setConfirmedCount(items.reduce((s, i) => s + i.quantity, 0));
    setStep('confirmed');
    onOrderComplete();
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#171411]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Express checkout"
    >
      <div
        className="animate-slide-up max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4DDD2] bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#263B2D]" />
            <h2 className="font-serif text-2xl font-medium text-[#1E1A16]">
              {step === 'confirmed' ? 'Order Confirmed' : 'Secure UK Checkout'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4A423A] hover:bg-[#EFEAE0] cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {step !== 'confirmed' && (
            <div className="mb-6 flex items-center gap-3 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  step === 'details'
                    ? 'bg-[#263B2D] text-white'
                    : 'bg-[#E9F1EC] text-[#1D653C]'
                }`}
              >
                1. Delivery Details
              </span>
              <span className="h-px flex-1 bg-[#DDD4C6]" />
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  step === 'payment'
                    ? 'bg-[#263B2D] text-white'
                    : 'bg-[#EFEAE0] text-[#7A6F62]'
                }`}
              >
                2. Payment / 0% Finance
              </span>
            </div>
          )}

          {step === 'details' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStep('payment');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-[#3A332C]">
                    Full name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Catherine Harris"
                    className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#3A332C]">
                    Telephone (for delivery booking) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 07700 900123"
                    className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#3A332C]">
                  Email address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.co.uk"
                  className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-[#3A332C]">
                    Street address &amp; town *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House number, street, town"
                    className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#3A332C]">
                    UK Postcode *
                  </label>
                  <input
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="PR2 8BT"
                    className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm uppercase focus:border-[#263B2D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#E4DDD2] bg-[#F2EDE4]/70 p-4 text-xs tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#1E1A16]">
                    {deliveryTier.name}
                  </span>
                  <span className="font-bold">
                    {deliveryTier.price === 0
                      ? 'Free'
                      : formatGBP(deliveryTier.price, true)}
                  </span>
                </div>
                <p className="mt-1 text-[#5C5349]">
                  Est. arrival: <strong>{formatDeliveryWindow(5, 10)}</strong> · Carrier calls directly to book a convenient day.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#E4DDD2] pt-4">
                <div className="text-xs tabular-nums">
                  <span className="text-[#6B6155]">Order total: </span>
                  <strong className="text-lg text-[#1E1A16]">
                    {formatGBP(grandTotal, true)}
                  </strong>
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#263B2D] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1C2D22] cursor-pointer"
                >
                  Continue to Payment
                </button>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handleConfirmOrder} className="space-y-4">
              <p className="text-xs text-[#5C5349]">
                Choose your preferred payment method (demo preview — no real card is charged).
              </p>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#263B2D] bg-white ring-1 ring-[#263B2D]'
                      : 'border-[#E4DDD2] bg-white/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-[#263B2D]" />
                    <div>
                      <p className="text-sm font-semibold text-[#1E1A16]">
                        Debit / Credit Card
                      </p>
                      <p className="text-[11px] text-[#6B6155]">
                        Visa, Mastercard, American Express, Maestro
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#1E1A16] tabular-nums">
                    {formatGBP(grandTotal, true)}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!v12Eligible}
                  onClick={() => v12Eligible && setPaymentMethod('v12')}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                    !v12Eligible
                      ? 'cursor-not-allowed border-[#E4DDD2] bg-[#EFEAE0]/50 opacity-60'
                      : paymentMethod === 'v12'
                      ? 'cursor-pointer border-[#263B2D] bg-[#F2F7F4] ring-1 ring-[#263B2D]'
                      : 'cursor-pointer border-[#E4DDD2] bg-white/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Percent className="h-5 w-5 text-[#263B2D]" />
                    <div>
                      <p className="text-sm font-semibold text-[#1E1A16]">
                        V12 Retail Finance — 0% APR (12 Months)
                      </p>
                      <p className="text-[11px] text-[#6B6155] tabular-nums">
                        {v12Eligible
                          ? `10% deposit today (${formatGBP(
                              v12.deposit,
                              true
                            )}), then 12 × ${formatGBP(v12.monthly, true)}/mo`
                          : 'Available on orders £500 and over'}
                      </p>
                    </div>
                  </div>
                  {v12Eligible && (
                    <span className="rounded-full bg-[#1D7A46] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                      0% APR
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank')}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                    paymentMethod === 'bank'
                      ? 'border-[#263B2D] bg-white ring-1 ring-[#263B2D]'
                      : 'border-[#E4DDD2] bg-white/60'
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1E1A16]">
                      Direct Bank Transfer (BACS)
                    </p>
                    <p className="text-[11px] text-[#6B6155]">
                      We email invoice &amp; Made With Oak Ltd bank instructions within 24 hours.
                    </p>
                  </div>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DDD2] pt-5">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="text-xs font-semibold text-[#5C5349] hover:text-[#1E1A16] cursor-pointer"
                >
                  ← Back to delivery details
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1C2D22] cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Place Demo Order · {formatGBP(grandTotal, true)}
                </button>
              </div>
            </form>
          )}

          {step === 'confirmed' && (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E9F3EC] text-[#1D7A46]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6D46]">
                Reference {orderRef}
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#1E1A16]">
                Thank you, {fullName || 'valued customer'}
              </h3>
              <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#5C5349] tabular-nums">
                Your demo order for <strong>{confirmedCount}</strong> solid oak{' '}
                {confirmedCount === 1 ? 'piece' : 'pieces'} (
                <strong>{formatGBP(confirmedTotal, true)}</strong>) has been received. Within 24 working hours we send order confirmation to{' '}
                <strong>{email || 'your email'}</strong>, and our carrier will call{' '}
                <strong>{phone || 'your telephone'}</strong> to schedule delivery.
              </p>

              <div className="mx-auto mt-6 max-w-sm rounded-xl border border-[#E4DDD2] bg-white p-4 text-left text-xs text-[#5C5349]">
                <p>
                  <strong className="text-[#1E1A16]">Need to amend anything?</strong>{' '}
                  Call our Preston team on{' '}
                  <strong className="text-[#263B2D]">{BRAND_INFO.phone}</strong> quoting{' '}
                  <span className="font-mono font-semibold">{orderRef}</span>.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-7 rounded-full bg-[#263B2D] px-8 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#1C2D22] cursor-pointer"
              >
                Return to Store
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
