import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { BRAND_INFO, DELIVERY_TIERS, formatGBP } from '../data/catalog';
import { InfoModalTopic } from '../types';

interface InfoModalProps {
  topic: InfoModalTopic;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ topic, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sku, setSku] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!topic) return;
    setSent(false);
    if (topic.type === 'contact') {
      setSku(topic.sku ?? '');
      setMessage(
        topic.productName
          ? `Hello, I have a question about the ${topic.productName} (${topic.sku}): `
          : ''
      );
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [topic, onClose]);

  if (!topic) return null;

  const titles: Record<NonNullable<InfoModalTopic>['type'], string> = {
    contact: 'Speak to a Wood Specialist',
    care: 'Solid Oak Care Guide',
    delivery: 'UK Delivery Information',
    returns: '100-Day Free Returns Guarantee',
    'why-online': 'Why Direct Online Saves You Up to 35%',
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#171411]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={titles[topic.type]}
    >
      <div
        className="animate-slide-up max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4DDD2] bg-white px-6 py-4">
          <h2 className="font-serif text-2xl font-medium text-[#1E1A16]">
            {titles[topic.type]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4A423A] hover:bg-[#EFEAE0] cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 text-sm leading-relaxed text-[#4A423A]">
          {topic.type === 'contact' && (
            <div>
              <div className="mb-6 grid grid-cols-1 gap-3 rounded-xl border border-[#E4DDD2] bg-white p-4 text-xs sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 text-[#263B2D]" />
                  <div>
                    <p className="font-semibold text-[#1E1A16]">{BRAND_INFO.phone}</p>
                    <p className="text-[#6B6155]">Freephone sales &amp; stock check</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 text-[#263B2D]" />
                  <div>
                    <p className="font-semibold text-[#1E1A16]">Open 7 Days</p>
                    <p className="text-[#6B6155]">Mon–Fri 8–8 · Sat 9–8 · Sun 9–6</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 text-[#263B2D]" />
                  <div>
                    <p className="font-semibold text-[#1E1A16]">{BRAND_INFO.salesEmail}</p>
                    <p className="text-[#6B6155]">Replies within 48 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#263B2D]" />
                  <div>
                    <p className="font-semibold text-[#1E1A16]">Preston Head Office</p>
                    <p className="text-[#6B6155]">38 Kennington Rd, PR2 8BT</p>
                  </div>
                </div>
              </div>

              {sent ? (
                <div className="rounded-xl border border-[#C5DFCD] bg-[#F2F8F4] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-[#1D7A46]" />
                  <p className="mt-2 font-serif text-2xl font-medium text-[#1E1A16]">
                    Message received
                  </p>
                  <p className="mt-1 text-xs text-[#4A423A]">
                    Thank you, {name || 'friend'}. Our Preston furniture specialists will respond to{' '}
                    <strong>{email}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-3.5 text-xs"
                >
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="font-medium text-[#1E1A16]">Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-[#1E1A16]">Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="font-medium text-[#1E1A16]">Telephone</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-[#1E1A16]">
                        Product Code / SKU (optional)
                      </label>
                      <input
                        type="text"
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        placeholder="e.g. ZNEST, FRB60"
                        className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 font-mono text-sm uppercase focus:border-[#263B2D] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-medium text-[#1E1A16]">Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about exact dimensions, doorway access, handle finishes, or live warehouse stock…"
                      className="mt-1 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 py-2.5 text-sm focus:border-[#263B2D] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#263B2D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#1C2D22] cursor-pointer"
                  >
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          )}

          {topic.type === 'delivery' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3 rounded-xl border border-[#C5DFCD] bg-[#F2F8F4] p-4">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#1D7A46]" />
                <p>
                  <strong className="text-[#1E1A16]">Free UK Mainland Delivery:</strong>{' '}
                  All in-stock furniture is delivered within <strong>5–10 working days</strong> (allow up to 15 working days during peak seasons, and +5 extra working days for Highland/offshore surcharge zones).
                </p>
              </div>
              <div className="space-y-2.5">
                {DELIVERY_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-xl border border-[#E4DDD2] bg-white p-4"
                  >
                    <div className="flex items-center justify-between font-semibold text-[#1E1A16]">
                      <span>{tier.name}</span>
                      <span className="tabular-nums">
                        {tier.price === 0 ? 'Free' : formatGBP(tier.price)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5C5349]">{tier.detail}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6B6155]">
                Orders under 30kg may dispatch via tracked parcel service. Before delivery day, please measure doorways, stair turns, and corridors against the exact H×W×D dimensions printed on every product page.
              </p>
            </div>
          )}

          {topic.type === 'returns' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#E4DDD2] bg-white p-4">
                <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-[#263B2D]" />
                <p>
                  <strong className="text-[#1E1A16]">100-Day Money Back Guarantee:</strong>{' '}
                  We want you to love your solid oak in your own daylight. If you change your mind, return eligible orders for free within 100 days of delivery.
                </p>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>• Keep furniture unused, in its original condition, and inside its original protective packaging.</li>
                <li>• Email <strong className="text-[#1E1A16]">{BRAND_INFO.serviceEmail}</strong> with photos of the repackaged piece so we can schedule free collection.</li>
                <li>• Full refund is issued once collected (less any optional upgrade charges such as two-man, white glove, or regional surcharges).</li>
                <li>• Purchased with V12 Retail Finance? We coordinate directly with V12 to update or cancel your credit agreement automatically.</li>
              </ul>
            </div>
          )}

          {topic.type === 'care' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#E4DDD2] bg-white p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B3F]" />
                <p>
                  Every solid oak range leaves our workshop sealed in a hand-worked clear satin lacquer — requiring minimal maintenance while staying resilient for decades.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-xl border border-[#E4DDD2] bg-white p-4">
                  <p className="font-semibold text-[#1E1A16]">Daily Cleaning</p>
                  <p className="mt-1 text-[#5C5349]">
                    Dust with a dry lint-free cloth or wipe lightly dampened along the timber grain. Never use silicone spray polishes or abrasive cleaners.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DDD2] bg-white p-4">
                  <p className="font-semibold text-[#1E1A16]">Heat &amp; Moisture</p>
                  <p className="mt-1 text-[#5C5349]">
                    Always use mats under hot mugs and serving dishes. Mop spills promptly so liquid cannot settle into natural oak joins.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DDD2] bg-white p-4">
                  <p className="font-semibold text-[#1E1A16]">Natural Movement</p>
                  <p className="mt-1 text-[#5C5349]">
                    Solid kiln-dried wood breathes slightly with indoor humidity. Avoid positioning chests or tables directly beside hot radiators.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DDD2] bg-white p-4">
                  <p className="font-semibold text-[#1E1A16]">Sunlight Patina</p>
                  <p className="mt-1 text-[#5C5349]">
                    Rotate ornaments or table runners periodically during the first year as genuine oak gently mellows into a richer golden hue.
                  </p>
                </div>
              </div>
            </div>
          )}

          {topic.type === 'why-online' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#E4DDD2] bg-white p-4">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B3F]" />
                <p>
                  Traditional retail park oak chains spend 30–40% of each ticket price on glass showroom rent, business rates, and commission sales floors. We invest that directly into heavier timber.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center text-xs tabular-nums">
                <div className="rounded-xl bg-white p-4 border border-[#E4DDD2]">
                  <p className="font-serif text-3xl font-semibold text-[#263B2D]">£0</p>
                  <p className="mt-1 text-[#6B6155]">Showroom overheads passed to you</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[#E4DDD2]">
                  <p className="font-serif text-3xl font-semibold text-[#263B2D]">4.9★</p>
                  <p className="mt-1 text-[#6B6155]">Across 2,977 verified Trustpilot reviews</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[#E4DDD2]">
                  <p className="font-serif text-3xl font-semibold text-[#263B2D]">100</p>
                  <p className="mt-1 text-[#6B6155]">Days free home return guarantee</p>
                </div>
              </div>
              <p className="text-xs text-[#5C5349]">
                Questions about grain tone, room fit, or exact shade matching? Call our Preston team on <strong>{BRAND_INFO.phone}</strong> — we handle these ranges every single day and give candid, pressure-free guidance.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
