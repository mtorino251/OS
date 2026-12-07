import React, { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatDimensionsLine, formatGBP, PRODUCTS } from '../data/catalog';
import { Product, UnitSystem } from '../types';

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  unit: UnitSystem;
  onClose: () => void;
  onRemove: (productId: string) => void;
  onInspect: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  unit,
  onClose,
  onRemove,
  onInspect,
  onMoveToCart,
}) => {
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

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const combinedTotal = savedProducts.reduce((s, p) => s + p.price, 0);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-[#171411]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved pieces"
    >
      <div
        className="animate-slide-in-right flex h-full w-full max-w-md flex-col bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4DDD2] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-[#9E472A]" />
            <h2 className="font-serif text-2xl font-medium text-[#1E1A16]">
              Saved Pieces
            </h2>
            <span className="rounded-full bg-[#F2EDE4] px-2 py-0.5 text-[11px] font-semibold text-[#5C5349] tabular-nums">
              {savedProducts.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved pieces"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4A423A] transition hover:bg-[#EFEAE0] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFEAE0] text-[#8C6D46]">
                <Heart className="h-7 w-7" />
              </div>
              <p className="mt-4 font-serif text-2xl font-medium text-[#1E1A16]">
                Shortlist your room plan
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#6B6155]">
                Tap the heart icon on any piece to compare exact dimensions, timber ranges, and pricing side by side.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#263B2D] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1C2D22] cursor-pointer"
              >
                Explore furniture
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {savedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-xl border border-[#E4DDD2] bg-white p-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspect(product);
                    }}
                    className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#EFEAE0] cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`h-full w-full object-cover ${
                        product.imagePosition ?? 'object-center'
                      }`}
                    />
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onInspect(product);
                        }}
                        className="min-w-0 text-left cursor-pointer"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8C6D46]">
                          {product.rangeName} · {product.sku}
                        </p>
                        <p className="truncate font-serif text-base font-semibold text-[#1E1A16] hover:text-[#263B2D]">
                          {product.name}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="rounded p-1 text-[#91867A] hover:bg-[#FAF0EB] hover:text-[#9E472A] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#6B6155] tabular-nums">
                      {formatDimensionsLine(product.dimensionsCm, unit)}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="text-sm font-bold text-[#1E1A16] tabular-nums">
                        {formatGBP(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onMoveToCart(product)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#263B2D] px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#1C2D22] cursor-pointer"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        Add to Basket
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {savedProducts.length > 0 && (
          <div className="border-t border-[#E4DDD2] bg-white px-5 py-4 text-xs">
            <div className="flex items-center justify-between text-[#5C5349] tabular-nums">
              <span>Combined room shortlist</span>
              <strong className="text-base text-[#1E1A16]">
                {formatGBP(combinedTotal)}
              </strong>
            </div>
            {combinedTotal >= 1000 && (
              <p className="mt-1 text-[11px] text-[#1D653C] tabular-nums">
                Order together with <span className="font-mono font-bold">TENOFF</span> to save an extra {formatGBP(Math.round(combinedTotal * 0.1))}.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
