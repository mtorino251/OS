import React, { useState } from 'react';
import {
  Calculator,
  CalendarDays,
  CheckCircle2,
  Info,
  MapPin,
  Truck,
} from 'lucide-react';
import {
  calculateV12Monthly,
  DELIVERY_TIERS,
  formatDeliveryWindow,
  formatGBP,
} from '../data/catalog';
import { DeliveryTier, InfoModalTopic } from '../types';

interface FinanceDeliveryToolsProps {
  cartSubtotal: number;
  selectedDeliveryTierId: DeliveryTier['id'];
  onSelectDeliveryTier: (id: DeliveryTier['id']) => void;
  onOpenInfo: (topic: InfoModalTopic) => void;
}

type PostcodeResult = {
  code: string;
  zone: string;
  surcharge: number;
  extraDays: number;
  isFree: boolean;
  note: string;
};

function evaluateUKPostcode(raw: string): PostcodeResult | null {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (!cleaned || cleaned.length < 2) return null;

  const prefix2 = cleaned.slice(0, 2);

  if (['IV', 'KW', 'HS', 'ZE'].includes(prefix2)) {
    return {
      code: cleaned,
      zone: 'Scottish Highlands & Islands',
      surcharge: 45,
      extraDays: 5,
      isFree: false,
      note: 'Specialist carrier service applies. Allow up to 5 extra working days.',
    };
  }
  if (['BT', 'IM', 'GY', 'JE'].includes(prefix2)) {
    return {
      code: cleaned,
      zone: 'Northern Ireland / Offshore Islands',
      surcharge: 65,
      extraDays: 5,
      isFree: false,
      note: 'Ferry transit required. Our Preston team confirms exact sailing dates after booking.',
    };
  }
  if (['AB', 'PH', 'PA', 'DD'].includes(prefix2)) {
    return {
      code: cleaned,
      zone: 'Northern Scotland Mainland',
      surcharge: 25,
      extraDays: 4,
      isFree: false,
      note: 'Reduced regional surcharge applies. Carrier calls directly to book a weekday slot.',
    };
  }
  if (['TR', 'PL', 'TQ', 'EX', 'SA'].includes(prefix2)) {
    return {
      code: cleaned,
      zone: 'South West / West Wales Mainland',
      surcharge: 0,
      extraDays: 2,
      isFree: true,
      note: 'Qualifies for FREE mainland delivery. Please allow 2 additional working days for scheduled coastal runs.',
    };
  }
  return {
    code: cleaned,
    zone: 'UK Mainland Standard Zone',
    surcharge: 0,
    extraDays: 0,
    isFree: true,
    note: 'Qualifies for FREE UK mainland delivery. Carrier contacts you directly to arrange your day.',
  };
}

export const FinanceDeliveryTools: React.FC<FinanceDeliveryToolsProps> = ({
  cartSubtotal,
  selectedDeliveryTierId,
  onSelectDeliveryTier,
  onOpenInfo,
}) => {
  // V12 Finance Calculator state
  const [orderValue, setOrderValue] = useState(1199);
  const [depositPct, setDepositPct] = useState(10);
  const [months, setMonths] = useState(12);

  // Postcode checker state
  const [postcodeInput, setPostcodeInput] = useState('PR2 8BT');
  const [postcodeResult, setPostcodeResult] = useState<PostcodeResult | null>(
    () => evaluateUKPostcode('PR2 8BT')
  );

  const calc = calculateV12Monthly(orderValue, depositPct, months);

  const handleCheckPostcode = (e: React.FormEvent) => {
    e.preventDefault();
    setPostcodeResult(evaluateUKPostcode(postcodeInput));
  };

  return (
    <section
      id="finance-delivery"
      className="scroll-mt-20 border-y border-[#E4DDD2] bg-[#F2EDE4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6B3F]">
            Plan with Clarity
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-[-0.01em] text-[#1E1A16] sm:text-4xl lg:text-[2.75rem]">
            Transparent 0% finance &amp; UK delivery
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5349]">
            Spread the cost across 12 interest-free monthly payments with V12 Retail Finance, and check exact delivery dates for your postcode before ordering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: V12 0% APR Finance Calculator */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#DFD7CA] bg-white p-6 shadow-[0_6px_28px_rgba(30,26,22,0.04)] sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#263B2D]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9F1EC]">
                    <Calculator className="h-4 w-4" />
                  </span>
                  V12 Retail Finance · 0% APR
                </div>
                {cartSubtotal >= 500 && (
                  <button
                    type="button"
                    onClick={() =>
                      setOrderValue(Math.min(4000, Math.max(500, cartSubtotal)))
                    }
                    className="rounded-full bg-[#F2EDE4] px-3 py-1 text-[11px] font-semibold text-[#263B2D] transition hover:bg-[#E7DFD2] cursor-pointer tabular-nums"
                  >
                    Use basket ({formatGBP(cartSubtotal)})
                  </button>
                )}
              </div>

              <h3 className="mt-4 font-serif text-2xl font-medium text-[#1E1A16]">
                Interest-free monthly calculator
              </h3>
              <p className="mt-1 text-xs text-[#6B6155]">
                Available on orders over £500 · Minimum 10% deposit · Repayments start 1 month after delivery.
              </p>

              {/* Controls */}
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="v12-order"
                      className="font-medium text-[#4A423A]"
                    >
                      Purchase price
                    </label>
                    <span className="font-semibold text-[#1E1A16] tabular-nums">
                      {formatGBP(orderValue)}
                    </span>
                  </div>
                  <input
                    id="v12-order"
                    type="range"
                    min={500}
                    max={4000}
                    step={25}
                    value={orderValue}
                    onChange={(e) => setOrderValue(Number(e.target.value))}
                    className="oak-slider mt-2.5"
                  />
                  <div className="mt-1 flex justify-between text-[10.5px] text-[#8B8073] tabular-nums">
                    <span>£500 min</span>
                    <span>£2,250</span>
                    <span>£4,000</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="v12-deposit"
                      className="font-medium text-[#4A423A]"
                    >
                      Deposit ({depositPct}%)
                    </label>
                    <span className="font-semibold text-[#1E1A16] tabular-nums">
                      {formatGBP(calc.deposit, true)}
                    </span>
                  </div>
                  <input
                    id="v12-deposit"
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={depositPct}
                    onChange={(e) => setDepositPct(Number(e.target.value))}
                    className="oak-slider mt-2.5"
                  />
                  <div className="mt-1 flex justify-between text-[10.5px] text-[#8B8073] tabular-nums">
                    <span>10% min</span>
                    <span>30%</span>
                    <span>50% max</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#4A423A]">
                    Repayment term
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {[6, 9, 10, 12].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        className={`rounded-xl border py-2 text-xs font-semibold transition cursor-pointer tabular-nums ${
                          months === m
                            ? 'border-[#263B2D] bg-[#263B2D] text-white'
                            : 'border-[#E4DDD2] bg-[#FAF8F4] text-[#3A332C] hover:border-[#BEB19D]'
                        }`}
                      >
                        {m} mos
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation readout */}
            <div className="mt-7 rounded-xl border border-[#E4DDD2] bg-[#FAF8F4] p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E7E0D5] pb-4">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8C6D46]">
                    Monthly Repayment
                  </p>
                  <p className="mt-0.5 text-3xl font-bold text-[#1E1A16] tabular-nums">
                    {formatGBP(calc.monthly, true)}
                    <span className="text-sm font-normal text-[#6B6155]">
                      {' '}
                      / month
                    </span>
                  </p>
                </div>
                <span className="rounded-full bg-[#E9F3EC] px-3 py-1 text-[11px] font-semibold text-[#1D653C] tabular-nums">
                  0.00% APR · £0.00 interest
                </span>
              </div>

              <dl className="mt-3.5 grid grid-cols-3 gap-3 text-xs tabular-nums">
                <div>
                  <dt className="text-[10.5px] text-[#7A6F62]">Deposit today</dt>
                  <dd className="mt-0.5 font-semibold text-[#1E1A16]">
                    {formatGBP(calc.deposit, true)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] text-[#7A6F62]">Amount of credit</dt>
                  <dd className="mt-0.5 font-semibold text-[#1E1A16]">
                    {formatGBP(calc.credit, true)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] text-[#7A6F62]">Total payable</dt>
                  <dd className="mt-0.5 font-semibold text-[#1E1A16]">
                    {formatGBP(orderValue, true)}
                  </dd>
                </div>
              </dl>

              <p className="mt-3.5 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-[#7A6F62]">
                <Info className="mt-0.5 h-3 w-3 shrink-0" />
                Subject to status, UK residents 18+ (3+ yrs). Credit provided by V12 Retail Finance. Select V12 at checkout for an instant online decision.
              </p>
            </div>
          </div>

          {/* RIGHT: UK Postcode Delivery Estimator & Upgrade Picker */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#DFD7CA] bg-white p-6 shadow-[0_6px_28px_rgba(30,26,22,0.04)] sm:p-8 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#263B2D]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9F1EC]">
                  <Truck className="h-4 w-4" />
                </span>
                UK Delivery &amp; White Glove Service
              </div>

              <h3 className="mt-4 font-serif text-2xl font-medium text-[#1E1A16]">
                Check delivery to your postcode
              </h3>
              <p className="mt-1 text-xs text-[#6B6155]">
                In-stock solid oak arrives within 5–10 working days. Our carrier telephones you ahead of time to book a convenient day.
              </p>

              {/* Postcode lookup form */}
              <form
                onSubmit={handleCheckPostcode}
                className="mt-5 flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6D46]" />
                  <input
                    type="text"
                    value={postcodeInput}
                    onChange={(e) => setPostcodeInput(e.target.value)}
                    placeholder="Enter UK postcode (e.g. SW1, M1, IV1)"
                    aria-label="UK postcode"
                    className="w-full rounded-full border border-[#DDD4C6] bg-[#FAF8F4] py-2.5 pl-10 pr-4 text-xs font-semibold uppercase tracking-wider text-[#1E1A16] placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#91867A] focus:border-[#263B2D] focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#1E1A16] px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] transition hover:bg-[#352E27] cursor-pointer"
                >
                  Check
                </button>
              </form>

              {/* Sample postcode result */}
              {postcodeResult && (
                <div
                  className={`mt-4 rounded-xl border p-4 text-xs ${
                    postcodeResult.isFree
                      ? 'border-[#C5DFCD] bg-[#F2F8F4]'
                      : 'border-[#E7D3B3] bg-[#FCF7EE]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E1A16]">
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          postcodeResult.isFree
                            ? 'text-[#1D7A46]'
                            : 'text-[#A06A22]'
                        }`}
                      />
                      {postcodeResult.code} — {postcodeResult.zone}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums ${
                        postcodeResult.isFree
                          ? 'bg-[#1D7A46] text-white'
                          : 'bg-[#A06A22] text-white'
                      }`}
                    >
                      {postcodeResult.isFree
                        ? 'FREE'
                        : `+${formatGBP(postcodeResult.surcharge)}`}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] text-[#4A423A]">
                    {postcodeResult.note}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#263B2D] tabular-nums">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Est. arrival for in-stock pieces:{' '}
                    {formatDeliveryWindow(5, 10, postcodeResult.extraDays)}
                  </p>
                </div>
              )}

              {/* Interactive delivery upgrade tiers (synced with basket!) */}
              <div className="mt-5">
                <p className="text-xs font-medium text-[#4A423A]">
                  Select preferred delivery service{' '}
                  <span className="font-normal text-[#8B8073]">
                    (applies to your basket)
                  </span>
                </p>
                <div className="mt-2.5 space-y-2.5">
                  {DELIVERY_TIERS.map((tier) => {
                    const selected = tier.id === selectedDeliveryTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectDeliveryTier(tier.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                          selected
                            ? 'border-[#263B2D] bg-[#F5F9F6] ring-1 ring-[#263B2D]'
                            : 'border-[#E4DDD2] bg-[#FAF8F4]/70 hover:border-[#C5B9A7]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              selected
                                ? 'border-[#263B2D] bg-[#263B2D]'
                                : 'border-[#BDB2A3]'
                            }`}
                          >
                            {selected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-semibold text-[#1E1A16]">
                                {tier.name}
                              </span>
                              {tier.badge && (
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider ${
                                    tier.id === 'two-man'
                                      ? 'bg-[#263B2D] text-white'
                                      : 'bg-[#E9E2D6] text-[#4A423A]'
                                  }`}
                                >
                                  {tier.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#5C5349]">
                              {tier.summary}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-[#1E1A16] tabular-nums">
                          {tier.price === 0 ? 'Free' : `+${formatGBP(tier.price)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFEAE0] pt-4 text-[11px] text-[#7A6F62]">
              <span>Saturday &amp; choice-of-day upgrades also available</span>
              <button
                type="button"
                onClick={() => onOpenInfo({ type: 'delivery' })}
                className="font-semibold text-[#263B2D] hover:underline cursor-pointer"
              >
                Full delivery guide
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
