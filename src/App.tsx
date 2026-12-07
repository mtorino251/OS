import { useCallback, useEffect, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RoomBento } from './components/RoomBento';
import { ShopCatalog } from './components/ShopCatalog';
import { CollectionsShowcase } from './components/CollectionsShowcase';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { FinanceDeliveryTools } from './components/FinanceDeliveryTools';
import { ReviewsSection } from './components/ReviewsSection';
import { ConciergeNewsletter } from './components/ConciergeNewsletter';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { CheckoutModal } from './components/CheckoutModal';
import { InfoModal } from './components/InfoModal';
import { formatDimensionsLine } from './data/catalog';
import {
  CartItem,
  DeliveryTier,
  InfoModalTopic,
  Product,
  ProductVariant,
  RangeSlug,
  RoomSlug,
  UnitSystem,
} from './types';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  // Catalog filter states
  const [selectedRoom, setSelectedRoom] = useState<RoomSlug>('all');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedRange, setSelectedRange] = useState<RangeSlug>('all');
  const [onlyBestSellers, setOnlyBestSellers] = useState(false);
  const [unit, setUnit] = useState<UnitSystem>(() =>
    loadStorage<UnitSystem>('mwo_unit', 'cm')
  );

  // Commerce states (persisted)
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStorage<CartItem[]>('mwo_cart', [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadStorage<string[]>('mwo_wishlist', [])
  );
  const [deliveryTierId, setDeliveryTierId] = useState<DeliveryTier['id']>(() =>
    loadStorage<DeliveryTier['id']>('mwo_delivery', 'standard')
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    loadStorage<string | null>('mwo_promo', null)
  );

  // Overlays & modals
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);

  // Subtle toast notification
  const [toast, setToast] = useState<{ text: string; showCartLink?: boolean } | null>(
    null
  );

  const showToast = useCallback((text: string, showCartLink = false) => {
    setToast({ text, showCartLink });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Persist user preferences & basket
  useEffect(() => {
    try {
      window.localStorage.setItem('mwo_cart', JSON.stringify(cart));
      window.localStorage.setItem('mwo_wishlist', JSON.stringify(wishlistIds));
      window.localStorage.setItem('mwo_delivery', JSON.stringify(deliveryTierId));
      window.localStorage.setItem('mwo_promo', JSON.stringify(appliedPromo));
      window.localStorage.setItem('mwo_unit', JSON.stringify(unit));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart, wishlistIds, deliveryTierId, appliedPromo, unit]);

  // Cmd+K / Ctrl+K shortcut for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToShop = useCallback(() => {
    const el = document.getElementById('shop');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToRoom = useCallback(
    (room: RoomSlug, category: string | null = null) => {
      setSelectedRoom(room);
      setSelectedCategory(category);
      setSelectedRange('all');
      setOnlyBestSellers(false);
      scrollToShop();
    },
    [scrollToShop]
  );

  const handleJumpToRange = useCallback(
    (range: RangeSlug) => {
      setSelectedRange(range);
      setSelectedRoom('all');
      setSelectedCategory(null);
      setOnlyBestSellers(false);
      scrollToShop();
    },
    [scrollToShop]
  );

  const handleJumpToBestSellers = useCallback(() => {
    setSelectedRoom('all');
    setSelectedCategory(null);
    setSelectedRange('all');
    setOnlyBestSellers(true);
    scrollToShop();
  }, [scrollToShop]);

  const handleAddToCart = useCallback(
    (product: Product, quantity = 1, variant?: ProductVariant) => {
      const chosenVariant =
        variant ??
        product.variants?.find((v) => v.sku === product.sku) ??
        product.variants?.[0];

      const sku = chosenVariant?.sku ?? product.sku;
      const price = chosenVariant?.price ?? product.price;
      const rrp = chosenVariant?.rrp ?? product.rrp;
      const dims = chosenVariant?.dimensionsCm ?? product.dimensionsCm;

      setCart((prev) => {
        const idx = prev.findIndex((item) => item.sku === sku);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId: chosenVariant?.id,
            sku,
            name: product.name,
            variantLabel: chosenVariant?.label,
            rangeName: product.rangeName,
            price,
            rrp,
            image: product.image,
            imagePosition: product.imagePosition,
            quantity,
            leadTimeLabel: product.leadTimeLabel,
            dimensionsLabel: formatDimensionsLine(dims, unit),
          },
        ];
      });

      showToast(`Added ${product.name} to basket`, true);
    },
    [unit, showToast]
  );

  const handleUpdateQty = useCallback((sku: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.sku === sku
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((sku: string) => {
    setCart((prev) => prev.filter((item) => item.sku !== sku));
  }, []);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from saved pieces');
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to your room shortlist');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1E1A16]">
      <Header
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectRoom={handleJumpToRoom}
        onSelectRange={handleJumpToRange}
        onShowBestSellers={handleJumpToBestSellers}
        onOpenInfo={setInfoTopic}
      />

      <main>
        <Hero
          onExploreCatalog={() => {
            setSelectedRoom('all');
            setSelectedCategory(null);
            setSelectedRange('all');
            setOnlyBestSellers(false);
            scrollToShop();
          }}
          onBrowseRooms={() => {
            document
              .getElementById('rooms')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          onInspectProduct={setActiveProduct}
          onOpenInfo={setInfoTopic}
        />

        <RoomBento onSelectRoom={handleJumpToRoom} />

        <ShopCatalog
          selectedRoom={selectedRoom}
          selectedCategory={selectedCategory}
          selectedRange={selectedRange}
          onlyBestSellers={onlyBestSellers}
          unit={unit}
          onChangeUnit={setUnit}
          onSelectRoom={setSelectedRoom}
          onSelectCategory={setSelectedCategory}
          onSelectRange={setSelectedRange}
          onToggleBestSellers={setOnlyBestSellers}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onInspectProduct={setActiveProduct}
          onQuickAdd={(product) => handleAddToCart(product, 1)}
        />

        <CollectionsShowcase onSelectRange={handleJumpToRange} />

        <CraftsmanshipSection
          onSelectRange={handleJumpToRange}
          onOpenInfo={setInfoTopic}
        />

        <FinanceDeliveryTools
          cartSubtotal={cartSubtotal}
          selectedDeliveryTierId={deliveryTierId}
          onSelectDeliveryTier={(id) => {
            setDeliveryTierId(id);
            showToast('Delivery option updated for your basket');
          }}
          onOpenInfo={setInfoTopic}
        />

        <ReviewsSection onInspectProduct={setActiveProduct} />

        <ConciergeNewsletter onOpenInfo={setInfoTopic} />
      </main>

      <Footer
        onSelectRoom={handleJumpToRoom}
        onSelectRange={handleJumpToRange}
        onOpenInfo={setInfoTopic}
      />

      {/* Interactive Modals & Drawers */}
      <ProductModal
        product={activeProduct}
        unit={unit}
        onChangeUnit={setUnit}
        isWishlisted={
          activeProduct ? wishlistIds.includes(activeProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onAskQuestion={(sku, productName) => {
          setActiveProduct(null);
          setInfoTopic({ type: 'contact', sku, productName });
        }}
        onInspectRelated={(p) => setActiveProduct(p)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        selectedDeliveryTierId={deliveryTierId}
        appliedPromo={appliedPromo}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onSelectDeliveryTier={setDeliveryTierId}
        onApplyPromo={setAppliedPromo}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        unit={unit}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onInspect={setActiveProduct}
        onMoveToCart={(product) => {
          handleAddToCart(product, 1);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
      />

      <SearchOverlay
        open={searchOpen}
        unit={unit}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setActiveProduct}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        selectedDeliveryTierId={deliveryTierId}
        appliedPromo={appliedPromo}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={() => {
          setCart([]);
          setAppliedPromo(null);
        }}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />

      {/* Subtle floating toast feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-slide-up fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#1E1A16] px-4 py-2.5 text-xs text-[#FAF8F4] shadow-xl"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#263B2D] text-[#9CE2B4]">
            <Check className="h-3 w-3" />
          </span>
          <span className="max-w-[230px] truncate sm:max-w-sm">{toast.text}</span>
          {toast.showCartLink && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setCartOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#C8A47B] px-2.5 py-1 text-[11px] font-bold text-[#1E1A16] transition hover:bg-[#D9B890] cursor-pointer"
            >
              <ShoppingBag className="h-3 w-3" />
              View Basket
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
