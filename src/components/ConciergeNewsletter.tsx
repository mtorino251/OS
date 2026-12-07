import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { InfoModalTopic } from '../types';

interface ConciergeNewsletterProps {
  onOpenInfo: (topic: InfoModalTopic) => void;
}

export const ConciergeNewsletter: React.FC<ConciergeNewsletterProps> = ({
  onOpenInfo,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="border-t border-[#E4DDD2] bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct-to-home promise & specialist phone card */}
          <div className="rounded-2xl border border-[#E4DDD2] bg-[#FAF8F4] p-7 sm:p-10 lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6B3F]">
                Online Direct Since Preston HQ
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.12] text-[#1E1A16] sm:text-4xl">
                No costly retail parks. Just better oak &amp; real advisors.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C5349]">
                Because we operate online without high-street showroom overheads, we put your budget into kiln-dried solid timber — and back every order with a{' '}
                <strong className="font-semibold text-[#1E1A16]">
                  100-day home trial
                </strong>{' '}
                and real UK furniture specialists open seven days a week.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E4DDD2] pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#263B2D] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#7A6F62]">
                      Freephone Advice &amp; Stock Check
                    </p>
                    <a
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-base font-bold text-[#1E1A16] hover:text-[#263B2D] tabular-nums"
                    >
                      {BRAND_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFEAE0] text-[#263B2D]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="text-[11.5px] text-[#5C5349]">
                    <p className="font-semibold text-[#1E1A16]">
                      Open 7 Days a Week
                    </p>
                    <p>Mon–Fri 8am–8pm · Sat 9–8 · Sun 9–6</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenInfo({ type: 'contact' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-6 py-3 text-xs font-semibold text-[#FAF8F4] transition hover:bg-[#1C2D22] cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Ask a Wood Specialist
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo({ type: 'why-online' })}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-5 py-3 text-xs font-medium text-[#1E1A16] transition hover:border-[#1E1A16] cursor-pointer"
              >
                Why we save you up to 35%
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Newsletter & seasonal lookbook card */}
          <div className="relative overflow-hidden rounded-2xl bg-[#263B2D] p-7 text-[#FAF8F4] sm:p-10 lg:col-span-5 flex flex-col justify-between">
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-15"
              style={{
                background: 'radial-gradient(circle, #E6C79C 0%, transparent 70%)',
              }}
            />
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#EBD7B7]">
                <Sparkles className="h-3 w-3" />
                Lookbook &amp; Private Offers
              </div>
              <h3 className="mt-4 font-serif text-3xl font-medium leading-tight">
                Unlock 5% off your first order
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8E1DA]">
                Join our seasonal journal for new solid oak arrivals, room sizing tips, and early access to seasonal savings. Zero spam, unsubscribe anytime.
              </p>
            </div>

            <div className="relative mt-8">
              {subscribed ? (
                <div className="animate-fade-in rounded-xl border border-[#8FC7A2]/40 bg-white/10 p-4 text-xs">
                  <p className="inline-flex items-center gap-2 font-semibold text-white">
                    <Check className="h-4 w-4 text-[#9CE2B4]" />
                    Welcome to Made With Oak
                  </p>
                  <p className="mt-1.5 text-[#D8E1DA]">
                    Use code{' '}
                    <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono font-bold text-[#F7E8D0]">
                      WELCOME5
                    </span>{' '}
                    for 5% off any order, or{' '}
                    <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono font-bold text-[#F7E8D0]">
                      TENOFF
                    </span>{' '}
                    on orders over £1,000.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C8A47B]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      aria-label="Email address for newsletter"
                      className="w-full rounded-full border border-white/25 bg-white/10 py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/60 focus:border-[#E6C79C] focus:bg-white/15 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E1A16] transition hover:bg-[#EFE7DA] cursor-pointer"
                  >
                    Send my 5% code
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <p className="text-center text-[10.5px] text-white/60">
                    We never share your email with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
